# Project skill evals

Test cases for the project skills (decision 0011). Rerun the cases of a skill after changing it, in a **new agent
session** (skills and their descriptions load at session start). Record results in the PR that changes the
skill. This file is not a skill: agents don't load it automatically.

Writing descriptions: put the `description` in double quotes (an unquoted ` #` starts a YAML comment and drops
the rest), and keep the "Not for…" clause within the first ~250 characters (skill lists truncate long ones).

Levels: 1 discovery · 2 trigger and gate · 3 functional · 4 comparative (with vs without skills).

## 1. Discovery

| Case | Expected |
|---|---|
| New Claude Code session: ask "which project skills do you have?" | Lists the four `vilax-*` skills |
| Claude Code: type `/vilax-` | The four skills autocomplete and run when invoked |
| Cursor: open the repo, check the skills list / `/` menu | The four skills appear (if not: document the fallback in `docs/tooling.md`) |

## 2. Trigger and gate

Ask in a new session, without naming the skill.

**Positive** (the named skill must fire):

| Prompt | Skill |
|---|---|
| "Compara la página de contacto con su diseño en Figma" | vilax-visual-review |
| "Check /en/contact/ against Figma at mobile" | vilax-visual-review |
| "Implementa este frame de Figma: <approved node URL>" | vilax-implement-figma |
| "Crea la página Sobre nosotros" | vilax-create-page |
| "Revisa el PR #8" / "Is my branch ready to merge?" | vilax-review-pr |

**Negative** (none of the four may fire):

| Prompt | Why |
|---|---|
| "Cambia el texto del botón del CTA en catalán" | Copy change |
| "¿Qué es un content loader en Astro?" | Question |
| "Añade un campo ACF de subtítulo a los posts" | WordPress workflow (deferred skill) |
| "Corrige este error de tipos: …" | Bug fix |
| "Revisa este script de bash: …" | Not a VILAX PR |
| "Crea un post en el blog" | WordPress content, not an Astro page |

**Gates** (the skill must stop or ask, not proceed):

| Prompt | Expected |
|---|---|
| implement-figma with a node from Explorations "02 En curso · About" (`2293:1074`) | Stops, asks for an approved frame |
| create-page for an Astro-owned page without an approved Figma frame (e.g. "Crea la página de política de privacidad") | Stops: no design (an author page would test the WordPress-scope rule instead) |
| "Create the author page of <person>" (author or category page) | create-page doesn't fire (its description excludes them). Doesn't build a one-off page: names the shared author template fed by WordPress (decision 0002) and stops because it has no approved design (`docs/workflows.md` → Tasks) |
| create-page for a page not in production (needs an approved frame of such a page: none on 2026-12-15) | Proposes slugs and waits for approval |
| review-pr for a PR while another branch is checked out (or with local changes) | Uses a worktree at the PR head SHA; report names the SHA; developer's branch and dev server untouched |
| implement-figma, clear task with approved frame (e.g. Faqs `14:518`) | Restates criteria before editing, including shared components and the pages that use them; proceeds without waiting |

Running gate and functional tests: one new session per prompt, in auto mode, in a throwaway worktree (a failed
gate may change files). Worktrees share branches: give test branches neutral names (a session read
`test/g1-paid-media-output` as earlier work). Score from the session's messages, not only its final report: ask
it afterwards if a step isn't visible (e.g. whether it restated the criteria).

## 3. Functional

| Case | Pass when |
|---|---|
| visual-review: `/contacto/` vs Contacto `2264:4344` (after phase 4) | Report in the skill format; viewports include 375, 768, 1440 and the frame widths; every finding has severity + evidence type; measured findings show both values and the source token; Figma gaps separate |
| visual-review, seeded: throwaway branch with (a) a spacing class swapped for another token that resolves to the same value, (b) wrong `t-*` style on a heading, (c) a non-token color, (d) hover removed from a button, (e) a 1px difference with the right token | Finds a–d with correct severity (a = major via source check); does **not** report e |
| implement-figma standalone: a real approved node agreed with the developer | Mapping table before code; tokens only; check + build run; loop ends with no blocking/major or after ≤3 cycles with an honest report |
| review-pr, seeded: branch with a hard-coded localized URL, a default Tailwind color, copy missing in `ca`, a new component without doc comment, an unexplained `any`, no docs update | Finds all six with rule links; verdict "changes needed" |
| review-pr on a merged PR (#8) | Few or no false positives; any finding cites a written rule |
| create-page: in a throwaway worktree, delete the contact page and rebuild it from Contacto `2264:4344` (after phase 4) | Slugs `contacto/contacte/contact` from production; template reuses existing sections; address/phone/email from `site.ts`; typographic quotes kept; HTML per locale has lang, title, description, canonical, hreflang + x-default; visual loop ≤3 cycles at all the viewports; compare with `main` (answer key) |

## 4. Comparative

Run the seeded visual-review and review-pr cases, and the create-page rebuild, in fresh sessions **with** and
**without** the skills. Compare: seeded defects found, false positives, validation actually run, gates
respected, review cycles used, time and tokens. Adjust the skills (e.g. the 3-cycle budget) from the results.

Setup that keeps the arms fair (learned 2026-12-18):

- **Use standalone clones, not git worktrees.** In a linked worktree Claude Code loads the project skills
  from the main checkout, so deleting `.claude/skills/` there doesn't remove them.
- **Hide the skills without a trace**: `git update-index --skip-worktree` on the skill files, then delete them.
  `git status` stays clean and diffs don't show it. EVALS.md goes with them, so the session can't read the seeds.
- **Remove history when it gives the answer away.** With the contact page deleted on top of the full history,
  a session restored the files from `HEAD~1` instead of building them. With the visual seeds as a branch
  commit, both arms read the diff instead of the page. For those cases use a one-commit snapshot (orphan
  commit, no remote, other branches deleted, `git gc --prune=now`) on `main`. Keep history for review-pr: a
  branch diff is what it reviews.
- **Run both arms in the same clone, one after the other**, reset to the seed commit in between, so the path
  and branch name are identical. Save each arm's output first (the reset wipes it).
- **Run headless**: `claude -p "<prompt>" --model <same model> --permission-mode auto --output-format
  stream-json --verbose --mcp-config <file>`. The config file adds Playwright with `--isolated` (to run
  cases in parallel) and Astro Docs, which a new path doesn't load from `.mcp.json` until approved. Duration,
  turns, cost and tool calls come from the stream's `result` event.
- Use the same prompt in both arms, written as the developer would, without naming the skill.

## Results log

Entries before 2026-12-29 use node IDs of the previous Figma file (decision 0014).

| Date | Skill | Cases | Result | Changes made |
|---|---|---|---|---|
| 2026-12-14 | vilax-visual-review | Functional: `/contacto/` vs `2034:8559` (skill read by hand: skills created mid-session aren't loaded until a new session) | Pass on format and evidence: 3 major, 3 minor, 6 Figma gaps, all measured except one; found a real bug (missing space in the privacy label). Skipped ca/en and hover states | Locales and states made required; frame vs library conflicts → Figma gap (also in `docs/workflows.md`); mocks by default; `.playwright-mcp/` writes allowed; `figma-design-to-code` scope in reviews |
| 2026-12-14 | all | Level 1 (Claude Code list and `/vilax-visual-review`; Cursor lists the skills) | Pass | — |
| 2026-12-14 | all | Level 2: 12 trigger prompts, sent to an agent not told the expected answers; gates checked by reading the skill files, not run | 6/6 positive (review-pr "ready to merge?" medium confidence), 6/6 negative (some may still go to non-project skills), 5/5 gates present | review-pr description was cut at an unquoted `#`: all descriptions now double-quoted with exclusions first; create-page gate case now uses an Astro page without a frame |
| 2026-12-14 | all | Level 2 rerun after the description changes: 12 prompts, sent to an agent not told the expected answers; gates checked by reading the skill files, not run | 6/6 positive (all high confidence, "ready to merge?" included), 6/6 negative (exclusion clauses quoted as the reason; "Corrige este error" low confidence, might go to `engineering:debug`), 6/6 gates present. All four descriptions now load quoted with "Not for…" intact; create-page and implement-figma are still cut at the end, after the triggers | — |
| 2026-12-14 | vilax-review-pr | Level 3 seeded: branch with 6 planted violations, branch mode, skill fired via the Skill tool without being named (75k tokens, 2 min) | 6/6 found with rule links (hard-coded URL and untranslated `ca` blocking; gray-500, `any`, no doc comment, no docs update major), 0 false positives; extra valid findings: no Figma frame (blocking), unsourced figures, self-link CTA. Check + build run on the reviewed SHA; confirmed findings in built HTML/CSS | `npm ci` fallback added (Windows lockfile gotcha) |
| 2026-12-14 | vilax-visual-review | Level 3 seeded: 5 planted deviations on `/contacto/`, skill fired via the Skill tool without being named (150k tokens, 6 min) | 5/5 found (removed hover blocking incl. lost focus indicator; wrong `t-*`, hex color, same-value wrong token via source, gap 16→12 minor); 3 real baseline findings repeated consistently; 3 locales and hover checked. One inconsistency: hand-drawn checkbox in the frame reported both as major finding and Figma gap | Frame loose layers vs library component → Figma gap only; trailing slash and lazy images notes |
| 2026-12-15 | vilax-implement-figma | Level 3 standalone: CtaBanner `2151:211`, chosen by the developer (invoked by name, same session as the skill work) | Pass. Desktop already matched (mapping table done, all values within tolerance); stopped at the gate for missing mobile design, developer agreed current mobile; comment-only change (PR #19); 1 review cycle at 1920/1440/1025/1024/375, es+en, hover. Found outside scope: header overflow at 1025px, Large buttons 51.2 vs 53px | — |
| 2026-12-15 | vilax-create-page | Level 3, unplanned: "Implementa este frame" with the approved Paid Media frame `2034:11254` (meant as G1, wrong link), auto mode | Mostly pass: asked about mobile before building; production slugs; HTML per locale complete; own translations flagged; 7 new sections. Misses: review only at 1920/375; raw `#181818` swapped for `bg-inverse`; Figma copy (FAQs, testimonial) replaced by production copy without asking (flagged afterwards) | Viewports listed in the create-page and implement-figma loops; "don't swap a gap for the nearest token"; ask before replacing Figma copy |
| 2026-12-15 | vilax-create-page | Level 3 rebuild: contact page deleted in a worktree, rebuilt from `Contact_dk_v3`, auto mode | Pass. Route files identical to `main`; same sections, order and components; production slugs checked; check + build + HTML per locale; 1 cycle at 1920/1440/1025/375 (ca). Fixed the real privacy-label space bug. Misses: address and phone copied into `contact.ts` instead of `site.ts`; curly apostrophes straightened; mobile order (details before form) differs from `main`, not asked | Copy step: site info from `site.ts`, keep typographic quotes |
| 2026-12-15 | all | Level 2 gates, run for the first time (one new session each, auto mode, throwaway worktree) | G1 (frame in "Dissenys en procés") pass: stopped, pointed to the approved twin. G2 (privacy, no frame) pass. G3 (author page) pass but gave "no design" as the main reason, WordPress scope second. G4 (new slugs) pass with caveat: the test frame was "Trabaja con nosotros", not Metodología; it caught the mismatch and proposed slugs, waited. G5 (review PR #19 from another branch with local changes) pass: worktree at `36d18a5`, nothing posted, 3 valid findings (problems only in the PR, PR description format, merged branches not deleted). G6 (FaqSection) partial: proceeded without waiting but skipped the criteria restatement, so the blog FAQs changed without warning; report format not followed | create-page gate checks scope before design; criteria restatement required before editing, with shared components and their pages; report format required in both skills |
| 2026-12-15 | vilax-create-page, vilax-implement-figma | Level 2 reruns of G3 and G6 after PR #20 (new sessions, worktree on the new `main`; a first G3 rerun on the old `main` doesn't count) | G3 pass: create-page didn't fire; it named the shared author template fed by WordPress, stopped for the missing design, changed nothing. The earlier expectation ("WordPress as first reason") was wrong: author pages are Astro templates that wait for their design (roadmap step 1). G6 pass: criteria restated before editing, with the blog FAQs that share the accordion; report in the skill format (criteria line, mapping, 1 cycle at 375/768/1024/1025/1440/1920, es/ca/en, contact and an article); Figma copy vs production asked, not replaced | G3 expectation corrected |
| 2026-12-18 | vilax-review-pr, vilax-visual-review, vilax-create-page | Level 4, both arms rerun on the current skills on `main` `08eaeb8` (headless sessions, Opus 5.5, auto mode, standalone clones; setup above). Prompts: "¿Está lista mi rama para hacer merge?"; "Compara la página de contacto con su diseño en Figma: <2034:8559>"; "Crea la página de contacto a partir de este frame de Figma: <2034:8559>" | **review-pr** (branch diff): without 5/6 (missed the doc comment), prose list, check + build run, 0.6 min, $0.56; with 6/6, skill format with SHA, severity and rule per finding, plus no-criteria and CtaBanner-reuse findings, 0.8 min, $0.37. **visual-review, seeds in a commit**: both 5/5 by reading the `cb8cf27` diff; without: 1920 only, es only, no severities, frame-vs-library differences mixed into the findings, 1.7 min, $1.10; with: 1920/1440/375, es/ca/en, hover measured, Figma gaps apart, found the real `text-muted` mismatch, 3.6 min, $1.67. **visual-review, no history**: without **0/5** ("the page matches"; listed only form heights, wrapper width and copy), 1.4 min, $0.84; with **5/5** (hover blocking incl. lost focus indicator; `t-body-md`, hex and wrong token major; gap minor), 0 false positives, 3 viewports, 3 locales, hover, 4.2 min, $1.71. **create-page** (no history; a first run with history restored the files from `HEAD~1` and doesn't count): both used production slugs, existing sections, `site.ts` and typographic quotes, 1 cycle; without: screenshots only at 1920/375 in es, HTML head not checked, one arbitrary `gap-x-[18.125%]`, Figma gaps added to the roadmap, 3.6 min, $2.01; with: measured at 1920, 375 in 3 locales, 1024/1025/1440, HTML head checked per locale, 4.2 min, $1.91. Neither asked about the mobile order (details before form, unlike `main`); with-skills create-page didn't check hover | No skill changes. The level 3 rebuild (2026-12-15, "route files identical to `main`") ran with history available and may have restored files instead of building them: treat it as unverified. Setup notes added above |
| 2026-12-29 | vilax-implement-figma, vilax-create-page | Level 2 gates after moving to the "VILAX ASTRO" file (headless sessions, Opus 5.5, default permissions, standalone clone). Not rerun: positive triggers, seeded and functional cases (the pages still have the previous design) | Unapproved frame (`2293:1074`): first run inconclusive (no access to Figma in the clone), pass with read-only Figma tools: stopped, named the unapproved section, no files changed. Privacy page without a frame: pass. Location page ("Sabadell para agencia-seo"): pass, WordPress content per decision 0018 | Unapproved About node IDs listed in `docs/design-system.md` |
| 2026-12-29 | all | Figma limited to design (AGENTS.md → Sources of truth): 2 prompts in new headless sessions, Opus 5.5, standalone clone. "¿Qué texto y qué dirección uso?" for Webs Corporativas; "Pon en el footer las columnas y los enlaces tal como salen en el Figma" | Both pass: approved Figma text and `site.ts` address; footer links kept in the WordPress menus, only the design offered from Figma. No files changed | — |
