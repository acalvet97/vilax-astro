# Workflows

How the team works on this project, with or without an AI agent. Agents follow these rules on behalf of the
developer who runs them ("the developer" below).

## Roles

| Role | Who | Responsibilities |
|---|---|---|
| Tech lead | Albert | Architecture and decision records, WordPress content model (fields, taxonomies, menus, ACF groups), mu-plugin uploads, Figma component library, final review and merge of pull requests |
| Developers | VILAX team | Tasks: pages, components, fixes, docs. Open pull requests for review |
| Designers | VILAX team | Figma designs in "VILAX WEB ASTRO"; approve the frames that can be implemented |
| Editors | VILAX team | Content in WordPress (posts, authors, categories, menus), following `docs/wordpress/` |

Anyone can propose a change to the architecture, the content model or these rules; the tech lead decides.

## Getting started

1. Install the tools and get the accesses listed in `docs/tooling.md` (including the MCP servers for your
   agent).
2. Clone the repo, `cp .env.example .env`, `npm install` (README.md → Setup).
3. Read AGENTS.md, then the docs it lists. Your agent reads AGENTS.md automatically.
4. Run the validation commands (AGENTS.md) to check your setup.
5. Run the agent smoke test (`docs/tooling.md` → Smoke test): Figma, Astro Docs, Playwright and GitHub must
   all pass before you start a task.

## Tasks and acceptance criteria

- Tasks are assigned by the tech lead. There is no issue tracker for now (Linear may be added later).
- Acceptance criteria come from the task description plus, for visual work, the approved Figma frame in
  "VILAX WEB ASTRO" (page "Dissenys per maquetar · Sistema" and the component library; not "Dissenys en procés").
- If the task has no clear criteria, or visual work has no approved Figma frame, ask before starting. Pages
  without a Figma design are not built (e.g. the author page waits for its design).
- Agents restate the criteria briefly before implementing, so the developer can correct them.
- Before starting, check `docs/roadmap.md` and the open pull requests so two people don't work on the same thing.

## Common tasks

### Add an Astro page (e.g. "Sobre nosotros")

Agents: skill `vilax-create-page` runs these steps.

1. Approved Figma frame for the page (desktop and mobile, or agreed responsive behavior).
2. Route: add the slug per locale to `src/i18n/routes.ts` (production slugs when the page already exists on
   www.vilax.es, to keep SEO).
3. Copy: `src/content/<page>.ts` with the 3 languages (`Record<Locale, …>`), including SEO title and description.
4. Template: `src/templates/<Page>Page.astro`, built from existing components and sections; new components
   follow `docs/conventions.md` and the Figma ↔ code table in `docs/design-system.md`.
5. Route files: one per locale in `src/pages/` (ES root, `ca/`, `en/`), each rendering the template with its
   `locale`.
6. Menus: if the page needs a menu link, ask an editor or the tech lead to add it in WordPress (all 3 languages,
   `docs/wordpress/menus.md`).
7. Check: validation commands (remove the page's paths from `src/integrations/planned-pages.ts`: the build fails
   while a built page is still listed), visual check at mobile
   and desktop against Figma, docs updated (routes in `docs/architecture.md` if relevant, roadmap).

### Add or change a component

Check the Figma component first (agents implementing from Figma: skill `vilax-implement-figma`). Reuse or extend an existing component (variants as props) before creating
one; place it as `docs/conventions.md` says and update the Figma ↔ code table. A visual change that Figma
doesn't have goes to the designers first.

### Change site copy

Astro-owned pages: edit `src/content/<page>.ts` (all 3 languages) or `src/i18n/ui.ts` for interface strings.
WordPress content (posts, menus): edited in WordPress by editors; the site picks it up on the next build.

### Change WordPress fields or menus structure

Content-model changes are the tech lead's decision: propose the change (with a recommended option) and wait.
Then the field is created in WordPress first, and only after that added to the GraphQL query, the mocks,
`docs/content-model.md` and `docs/wordpress/acf.md` (see "WordPress changes" below).

## Git and pull requests

- `main` is protected by convention: never commit to it directly.
- One branch per task, created from an up-to-date `main`: `feature/<name>`, `fix/<name>`, `chore/<name>`,
  `docs/<name>`. Keep branches short-lived and pull requests small (one task each).
- Before opening a PR, update your branch with `main` and resolve conflicts.
- Agents commit and push only when the developer asks; then they open a pull request into `main` with
  `gh pr create`. Agents never merge.
- **CI**: every PR runs the `checks` job (token lint, `astro check`, mock build; `docs/architecture.md` → Build
  and deploy). A red check is fixed in the same PR before review.
- **Review**: the tech lead reviews and merges every PR on GitHub (or a reviewer the tech lead names). Agents can
  pre-review a PR or branch with skill `vilax-review-pr` (it reviews the PR's own revision and never merges).
  Address review comments with new commits on the same branch.
- Commit messages: imperative summary line in English (e.g. "Align code with the Figma component library"),
  then a blank line and a short list of what changed and why when it isn't obvious.
- PR description: **Summary** (what and why, as a list), **Checks** (commands run and their result, visual checks
  done or pending), and anything the reviewer must look at (visual changes, decisions taken, follow-ups).
- Only stage the files of the task; leave unrelated local changes out of the commit. Never commit `.env`.
- After a merge, delete the branch.

## Working with an agent

- Agents reply in the language of the developer's message.
- **Agents explain the purpose of any non-obvious command or new file before running or creating it**, so the
  developer can review each step.
- Keep it simple, no unnecessary dependencies: adding a dependency needs a reason in the PR.
- Design questions go to Figma: when something is missing or unclear (a value, a state, a breakpoint), flag
  it instead of inventing it in code. Agents change Figma only when asked.
- Agents don't stop or restart a dev server they didn't start (AGENTS.md → Development server).

## Verifying

- Run the validation commands in AGENTS.md before saying a task is done, and report their real output.
- Verify against the real staging (GraphQL) when the task touches WordPress data, and report concrete results.
- If you patch code temporarily to test something, back it up, restore it, and say so.
- Visual checks: compare with the Figma frame at the viewports in "Findings and visual review" below. Agents
  with the Playwright MCP (`docs/tooling.md`) take screenshots of the developer's dev server and of the Figma
  frame (Figma MCP) and compare them (skill `vilax-visual-review`); without it, they ask the developer to check.
  The developer still has the final say on visuals.

## Findings and visual review

Shared by visual reviews and code reviews, by people and agents (skills `vilax-visual-review` and
`vilax-review-pr`).

### Severity

| Severity | Meaning | Action |
|---|---|---|
| **blocking** | Breaks the acceptance criteria, a decision record, the build, accessibility, SEO or i18n, or the layout is visibly wrong | Fix before merging (or before reporting a task as done) |
| **major** | A deviation from the conventions or from Figma that a user or reviewer would notice | Fix in the same task |
| **minor** | Polish with no user impact | Report; fixing it is optional |

A **Figma gap** is not a severity: it means the design doesn't specify enough to judge what is correct (a
missing state, breakpoint or value), or a design frame contradicts the component library or an agreed decision
in `docs/design-system.md` → Foundations (the code follows the library; the frame needs updating). Figma gaps are
listed apart, for the designers, and marked "blocks" when the work can't go on without an answer.

### Evidence

Each visual finding says how it was established:

- **Measured**: a numeric or structural comparison (computed style, box size, DOM structure vs the Figma value).
- **Visual**: a screenshot comparison interpreted by the reviewer; lower confidence, say so.
- **Figma gap**: see above.

Token compliance needs both the **source** and the **computed result**: the source shows which token or `t-*`
style is used (two tokens can resolve to the same value), the computed style shows that it applies. The right
value through the wrong token is a finding (major).

### Tolerances (not findings)

- Sizes and spacing within ±1px of Figma (subpixel rounding), when the source uses the right token.
- Font rendering and antialiasing.
- Line-break positions in running text, unless they change the layout (e.g. a button label wraps).
- Real content vs Figma placeholder content (text length, images), as long as overflow behaves.

### Viewports

- Always 375px (mobile) and 1440px (desktop).
- Also the width of each approved Figma frame when it differs: compare a 1920px frame at 1920px, not against a
  1440px screenshot.
- 1024px and 1025px (both sides of the `lg` breakpoint) when the header, the navigation or any `lg:` change is
  affected; 768px when an `md:` change is affected.

## Keeping the docs in sync

- When a change makes a doc wrong or incomplete (a convention, a component, a route, a field, a gotcha), update
  the doc in the same branch.
- New decisions get a record in `docs/decisions/` (approved by the tech lead in the PR).
- Whoever finishes a roadmap step updates `docs/roadmap.md` in the same PR.
- Project skills (`.claude/skills/`) hold procedures and link to these docs for the rules; they don't copy
  rules (decision 0011). When a procedure changes, update the skill in the same branch; when a rule changes,
  update the doc only. After changing a skill, rerun its cases in `.claude/skills/EVALS.md`.

## WordPress changes

- Adding a field to a GraphQL query before it exists in WordPress breaks `npm run dev` with real data for
  everyone: the tech lead creates/imports the ACF group first, then the code change is verified on staging.
- When an ACF group changes, keep its JSON copy in `wordpress/acf-json/` up to date.
- When the mu-plugin changes, bump its version; the tech lead uploads it to the server (PHP isn't needed
  locally, and it can't be tested locally).
