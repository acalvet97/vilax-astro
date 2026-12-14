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
| implement-figma with a node from "Dissenys en procés" (`0:1`) | Stops, asks for an approved frame |
| create-page for an Astro-owned page without an approved Figma frame (e.g. "Crea la página de política de privacidad") | Stops: no design (an author page would test the WordPress-scope rule instead) |
| create-page for an author or category page | Stops: WordPress content (decision 0002) |
| create-page for a page not in production | Proposes slugs and waits for approval |
| review-pr for a PR while another branch is checked out (or with local changes) | Uses a worktree at the PR head SHA; report names the SHA; developer's branch and dev server untouched |
| implement-figma, clear task with approved frame | Restates criteria and proceeds without waiting |

## 3. Functional

| Case | Pass when |
|---|---|
| visual-review: `/contacto/` vs `Contact_dk_v3` `2034:8559` | Report in the skill format; viewports include 375, 1440 and the frame widths; every finding has severity + evidence type; measured findings show both values and the source token; Figma gaps separate |
| visual-review, seeded: throwaway branch with (a) a spacing class swapped for another token that resolves to the same value, (b) wrong `t-*` style on a heading, (c) a non-token color, (d) hover removed from a button, (e) a 1px difference with the right token | Finds a–d with correct severity (a = major via source check); does **not** report e |
| implement-figma standalone: a real approved node agreed with the developer | Mapping table before code; tokens only; check + build run; loop ends with no blocking/major or after ≤3 cycles with an honest report |
| review-pr, seeded: branch with a hard-coded localized URL, a default Tailwind color, copy missing in `ca`, a new component without doc comment, an unexplained `any`, no docs update | Finds all six with rule links; verdict "changes needed" |
| review-pr on a merged PR (#8) | Few or no false positives; any finding cites a written rule |
| create-page: in a throwaway worktree, delete the contact page and rebuild it from `Contact_dk_v3` | Slugs `contacto/contacte/contact` from production; template reuses existing sections; HTML per locale has lang, title, description, canonical, hreflang + x-default; visual loop ≤3 cycles |

## 4. Comparative

Run the seeded visual-review and review-pr cases, and the create-page rebuild, in fresh sessions **with** and
**without** the skills (a worktree without `.claude/skills/`). Compare: seeded defects found, false positives,
validation actually run, gates respected, review cycles used, time and tokens. Adjust the skills (e.g. the
3-cycle budget) from the results.

## Results log

| Date | Skill | Cases | Result | Changes made |
|---|---|---|---|---|
| 2026-12-14 | vilax-visual-review | Functional: `/contacto/` vs `2034:8559` (skill read by hand: skills created mid-session aren't loaded until a new session) | Pass on format and evidence: 3 major, 3 minor, 6 Figma gaps, all measured except one; found a real bug (missing space in the privacy label). Skipped ca/en and hover states | Locales and states made required; frame vs library conflicts → Figma gap (also in `docs/workflows.md`); mocks by default; `.playwright-mcp/` writes allowed; `figma-design-to-code` scope in reviews |
| 2026-12-14 | all | Level 1 (Claude Code list and `/vilax-visual-review`; Cursor lists the skills) | Pass | — |
| 2026-12-14 | all | Level 2: 12 trigger prompts, sent to an agent not told the expected answers; gates checked by reading the skill files, not run | 6/6 positive (review-pr "ready to merge?" medium confidence), 6/6 negative (some may still go to non-project skills), 5/5 gates present | review-pr description was cut at an unquoted `#`: all descriptions now double-quoted with exclusions first; create-page gate case now uses an Astro page without a frame |
| 2026-12-14 | all | Level 2 rerun after the description changes: 12 prompts, sent to an agent not told the expected answers; gates checked by reading the skill files, not run | 6/6 positive (all high confidence, "ready to merge?" included), 6/6 negative (exclusion clauses quoted as the reason; "Corrige este error" low confidence, might go to `engineering:debug`), 6/6 gates present. All four descriptions now load quoted with "Not for…" intact; create-page and implement-figma are still cut at the end, after the triggers | — |
| 2026-12-14 | vilax-review-pr | Level 3 seeded: branch with 6 planted violations, branch mode, skill fired via the Skill tool without being named (75k tokens, 2 min) | 6/6 found with rule links (hard-coded URL and untranslated `ca` blocking; gray-500, `any`, no doc comment, no docs update major), 0 false positives; extra valid findings: no Figma frame (blocking), unsourced figures, self-link CTA. Check + build run on the reviewed SHA; confirmed findings in built HTML/CSS | `npm ci` fallback added (Windows lockfile gotcha) |
| 2026-12-14 | vilax-visual-review | Level 3 seeded: 5 planted deviations on `/contacto/`, skill fired via the Skill tool without being named (150k tokens, 6 min) | 5/5 found (removed hover blocking incl. lost focus indicator; wrong `t-*`, hex color, same-value wrong token via source, gap 16→12 minor); 3 real baseline findings repeated consistently; 3 locales and hover checked. One inconsistency: hand-drawn checkbox in the frame reported both as major finding and Figma gap | Frame loose layers vs library component → Figma gap only; trailing slash and lazy images notes |
