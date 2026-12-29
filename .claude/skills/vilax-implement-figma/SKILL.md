---
name: vilax-implement-figma
description: "Implement an approved Figma frame, section or component in the VILAX Astro site with design-system tokens and existing components. Not for copy-only changes, reviewing without implementing (vilax-visual-review), whole new pages (vilax-create-page) or editing Figma. Triggers: 'implementa este frame', 'maqueta esta sección', 'pasa este diseño a código', 'implement this Figma design', a figma.com link to build. Validates and fixes deviations in up to 3 review cycles; delegated mode when vilax-create-page calls it."
---

# VILAX implement Figma

Turn an approved Figma node into Astro code that uses only the design system: tokens, `t-*` text styles and
existing components.

Rules this skill follows, without restating them: `docs/conventions.md` (Styling, Components, Client-side
scripts, Pages and copy, Accessibility), `docs/design-system.md` (Figma map, Figma ↔ code table, tokens),
`docs/workflows.md` (tasks, "Findings and visual review"), decisions 0003 and 0014 (Figma is the source of truth for design only).

## Modes

| Mode | When | Scope |
|---|---|---|
| **Standalone** | The developer asks for it directly | Steps 1–6: implement, validate, visual review loop, report |
| **Delegated** | Another workflow calls it (e.g. `vilax-create-page` for one section) | Steps 1–4 and the delegated report. No build, no visual review: the parent validates the assembled page once |

Assume standalone unless the calling workflow says delegated.

## 1. Gate

- The node must be in file `ApPqvsOYopHJrV7zmD39IF` and approved for implementation (`docs/design-system.md` → Figma
  file). An unapproved Explorations section, a component marked "por decidir" or another file → stop and ask for
  an approved frame.
- Restate the acceptance criteria in 2–4 lines, in your message and **before editing any file**: what, where in
  the site, breakpoints and states covered, which locales get copy, and **the shared components you will change
  with every page that uses them** (search the imports). Required even when the task looks small: it is how
  the developer learns what else changes before it changes. Then proceed without waiting for an answer.
- Stop and ask only when: the criteria are ambiguous, there is no mobile design and no agreed responsive
  behavior, a Figma gap blocks the work, or the task needs a new route, a new dependency or an architectural
  change.
- Check `docs/roadmap.md` and open PRs (`gh pr list`) for overlapping work.

## 2. Read the design

- Figma MCP: `create_session`, then `get_metadata` (structure, frame widths), `get_screenshot` (desktop and
  mobile frames), `get_design_context` and `get_variable_defs` for the nodes to build.
  Claude Code: load the `figma-design-to-code` skill before `get_design_context`. Its generated code is a
  reference to adapt, never pasted as-is (no raw hex, px or default Tailwind classes).
- Note component instances (their main component name tells you the code component), variables and text styles.

## 3. Map before coding

Write a mapping table and include it in your report:

| Figma layer | Figma source | Code |
|---|---|---|
| Hero / CTA | instance of Button (Style=Primary, Size=Large, Surface=Dark) | `ui/Button.astro` `variant="primary" size="large" surface="dark"` |
| Hero / title | text style Display XL | `t-display-xl` |
| Hero / gap | Espaciado `space-xl` | `gap-xl` |
| Testimonial card | no library component | **new**: `sections/Testimonials.astro` (needs approval?) / or **Figma gap** |

- Code components come from the Figma ↔ code table in `docs/design-system.md`; read the component's props
  before using it. Reuse or extend with a variant prop before creating a new component.
- Every color, spacing and type value maps to a token or `t-*` style. A value with no token is either an
  allowed arbitrary value (`docs/conventions.md` → Styling) or a **Figma gap**: flag it, don't invent it, and
  don't swap it for the nearest token without saying so (e.g. a raw `#181818` is not `bg-inverse`).
- A layer that is not a library component and appears on more than one page should probably be a component in
  Figma first: flag it.

## 4. Implement

- Mobile first; breakpoints `md` 768px and `lg` 1025px; content in `wrapper`.
- New components: placement, naming, doc comment (with the Figma node ID), props and variants per
  `docs/conventions.md` → Components.
- Icons: Remix via astro-icon. Images: `astro:assets`. Client JS only if needed, in `src/scripts/`.
- Figma gives the design, not the data: menus, contact details, URLs, posts and cases come from their owners (AGENTS.md →
  Sources of truth), and so do the texts, except the approved copy of finished pages.
- Page copy in `src/content/<page>.ts` for es, ca and en; interface strings in `src/i18n/ui.ts`. Copy missing in a
  language is flagged in the report, not silently invented.
- Links through `src/i18n/routes.ts`. Semantics, heading levels and ARIA per `docs/conventions.md`.
- Docs in the same branch: Figma ↔ code table and "Components and sections" in `docs/design-system.md` for new
  or renamed components.

**Delegated mode ends here.** Return: the mapping table, the files created/changed, Figma gaps, open questions.

## 5. Validate and review (standalone)

Bounded loop, at most **3 review cycles**:

```
cycle = 1
loop:
  npm run lint                        → fix errors (token lint)
  WP_USE_MOCKS=true npx astro check   → fix errors
  WP_USE_MOCKS=true npx astro build   → fix errors, read link-checker output for new links
  vilax-visual-review on the implemented node(s), on every page that shows them
    (viewports: 375, 768 and 1440 always, the frame width, 1024 + 1025 when `lg:` classes change)
  no blocking or major findings → exit loop
  cycle == 3 → exit loop with findings unresolved
  fix blocking and major findings; cycle += 1
```

- Fix only what the findings point to; don't refactor unrelated code between cycles.
- Minor findings are reported, fixed only if trivial.
- Figma gaps are never "fixed" in code: they go to the report.
- If the same finding survives two cycles, stop treating it as a code bug: re-read the design value and the
  token, and report it with what you tried.

## 6. Report (standalone)

Use this format as written: every line is required, including the criteria verdict and the review cycle count.

```md
## Implemented: <node name> (<node id>) → <files>

Criteria: <restated> — met / partially met
Mapping: <table from step 3>
Validation: lint ✓/✗ · astro check ✓/✗ · build ✓/✗ (link checker: …)
Visual review: <verdict>, <N> cycles; remaining findings: <table or "none">
Figma gaps: <list or "none">
Docs updated: <files>
Needs the developer: <decisions, unresolved findings, copy to translate>
```

When findings remain after 3 cycles, say so first, list them, and ask the developer how to proceed.
