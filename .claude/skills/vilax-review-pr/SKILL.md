---
name: vilax-review-pr
description: "Review a VILAX pull request or branch against decision records, conventions and acceptance criteria, on the exact revision submitted. Not for a single snippet or a non-VILAX script, visual-only checks (vilax-visual-review), or approving/merging. Triggers: 'revisa el PR 12', 'revisa mi rama', '¿está listo para merge?', 'review PR 12', 'is my branch ready to merge?'. Reports findings by severity with file:line and the rule broken."
---

# VILAX review PR

Review a change the way the tech lead would: against what was asked, the decision records and the
conventions. **Read-only**: report findings; post them on GitHub only when the developer asks
(`gh pr review N --comment --body-file …`). Never approve, request changes formally, merge or push.

Shared definitions: `docs/workflows.md` → "Findings and visual review" (severity) and "Git and pull requests"
(branch, commit and PR format).

## 1. Revision gate: review the code that was submitted

The review must evaluate the PR's head commit, not whatever is checked out locally.

**PR mode** (`N` given):

1. `gh pr view N --json number,title,body,headRefOid,headRefName,baseRefName,state,files` → note the head SHA.
2. `git fetch origin pull/N/head` and `git rev-parse HEAD`; `git status --porcelain`.
3. Choose where to run checks:
   - **In place** if local `HEAD` equals the head SHA and the working tree is clean (untracked files that the
     PR doesn't touch are fine). The developer's dev server, if running, serves this revision.
   - **Worktree** otherwise. Explain to the developer what you are doing, then:
     ```
     git worktree add --detach ../vilax-astro-pr-N <head SHA>
     cd ../vilax-astro-pr-N && cp .env.example .env && npm ci
     ```
     If Astro commands then fail with "Cannot find native binding", the branch predates the lockfile fix
     (`docs/gotchas.md` → Environment): report it as a finding (rebase on `main`) instead of changing the lockfile.
     Run the validation commands there. For visual checks, start a dev server inside the worktree
     (`npx astro dev --background --port 4322`), point the visual review at `http://localhost:4322`, then stop it
     (`npx astro dev stop` *inside the worktree*) and remove the worktree (`git worktree remove ../vilax-astro-pr-N`).
     Never switch the developer's branch, stash their changes, or stop their dev server.
   - **Diff only** if the worktree can't be created (e.g. the developer declines): review the diff and mark
     validation and visual checks as "not run on the PR revision".
4. Diff: `git diff <base>...<head SHA>` (base from `baseRefName`, fetched from origin).

**Branch mode** (no `N`): review `git diff origin/main...HEAD` plus uncommitted changes, and state in the report
whether uncommitted changes were included.

The report always names the SHA reviewed and where checks ran (in place / worktree / not run).

## 2. Acceptance criteria

- From the PR description and the task (ask the developer if the task isn't in the PR). For visual work, the
  approved Figma frame is part of the criteria (`docs/workflows.md` → Tasks and acceptance criteria).
- List each criterion as met / not met / can't tell. No criteria at all is a finding (major).

## 3. Load the rules that apply

Only what the diff touches: `docs/decisions/README.md` and the records it affects, the relevant sections of
`docs/conventions.md`, `docs/architecture.md` and `docs/content-model.md`, and `docs/gotchas.md`. Cite the doc
and section in each finding.

## 4. Checklist

Go through the diff file by file:

- **Decisions**: nothing contradicts an accepted record (e.g. WordPress scope 0002, Figma source of truth for design 0003 and 0014,
  build-time failure policy 0004, Remix icons 0008, header and mega menu 0016). A new architectural choice
  without a record is a finding.
- **Styling**: tokens and `t-*` styles only; no default Tailwind palette/spacing/type, no raw hex/px; arbitrary
  values only in the allowed cases; mobile first; `wrapper`; visible focus ring (decision 0015).
- **Components**: reused before created; placement, Figma name, doc comment with node ID, typed props, variants
  as unions; Figma ↔ code table updated.
- **i18n**: no hard-coded localized URLs (`src/i18n/routes.ts`); copy in all 3 locales; interface strings in
  `ui.ts`.
- **WordPress data**: fetching only in `src/lib/wp/` and helpers in `src/lib/`; missing data fails the build;
  new fields only after they exist in WordPress (`docs/workflows.md` → WordPress changes); mocks updated.
- **SEO**: `BaseLayout` with title, description, alternates; one `<h1>`; hreflang only to generated pages;
  JSON-LD in the `head` slot.
- **Accessibility**: semantic elements, labels, ARIA state on toggles, keyboard and Escape behavior, alt text.
- **Client JS**: only when needed, in `src/scripts/`, `data-*` selectors, reduced motion.
- **Code**: TypeScript, no unexplained `any`, comments explain why, English.
- **Dependencies**: any new one is justified in the PR.
- **Docs**: docs made wrong or incomplete by the change are updated in the same branch; roadmap step updated;
  decision record if needed.
- **PR hygiene**: branch name, commit messages, PR description (Summary, Checks), scope limited to the task, no
  `.env` or unrelated files.

## 5. Run the checks (on the revision chosen in step 1)

```
npm run lint                         # token lint (cite it for token violations)
WP_USE_MOCKS=true npx astro check
WP_USE_MOCKS=true npx astro build    # read the link checker output
```

Report the real output (errors, warnings that the change introduced). If the diff changes anything visible,
run `vilax-visual-review` on the affected pages against their Figma frames, at the URL from step 1.

## 6. Report

```md
## Review: PR #N <title>

Revision: <SHA> · Checks ran: in place | worktree | not run (diff only)
**Verdict**: ready to merge | changes needed (N blocking, N major, N minor)

### Acceptance criteria
- [x] … · [ ] … · [?] …

### Findings
| # | Severity | File | Finding | Rule | Fix |
|---|---|---|---|---|---|
| 1 | blocking | `src/…:12` | … | `docs/conventions.md` → i18n | … |

### Figma gaps
- …

### Checks
- lint: … · astro check: … · build: … · link checker: … · visual review: <verdict or "not needed">
```

Verdict: "ready to merge" only with no blocking or major findings and all checks run on the PR revision. Keep
findings concrete (what, where, why it matters, how to fix); no style preferences that the docs don't state.
