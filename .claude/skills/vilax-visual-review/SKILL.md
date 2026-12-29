---
name: vilax-visual-review
description: "Compare a VILAX page or component with its approved Figma design and report actionable deviations. Not for code-only reviews without a visual change, implementing (vilax-implement-figma) or editing Figma. Triggers: 'compara con Figma', 'revisión visual', '¿se parece al diseño?', 'check this page against Figma', 'visual QA'. Findings carry severity, measured or visual evidence and a fix with file:line. Also run by the other vilax-* skills."
---

# VILAX visual review

Compare a Figma node with what the browser renders and report deviations. **Read-only**: don't change code
unless the developer (or the calling skill) asks for fixes.

Shared definitions, used as-is: `docs/workflows.md` → "Findings and visual review" (severity, evidence,
tolerances, viewports). Visual rules: `docs/design-system.md`, `docs/conventions.md` → Styling.

## Inputs

- Figma node(s) in file `ApPqvsOYopHJrV7zmD39IF` (URL or node ID; `-` in URLs becomes `:`). If only a page
  name is given, find its frame in `docs/design-system.md` → Designs.
- The page URL. Default: the developer's dev server. Run `npx astro dev status`; if none is running, start
  one with `npx astro dev --background` and stop it at the end (never stop a server you didn't start). Start it
  with `WP_USE_MOCKS=true` unless the page shows WordPress data that the review must cover.
- Optional scope (a section or component). Without scope, review the whole frame.

If the node is not approved for implementation (`docs/design-system.md` → Figma file), say so: the review can still run, but findings against an unapproved design are provisional.

## Procedure

### 1. Read the design

- Figma MCP: `create_session` for the file, then `get_metadata` (frame widths and structure: note every
  frame's width, desktop and mobile), `get_screenshot`, and `get_design_context` / `get_variable_defs` for the
  exact values (spacing, text style, color variable, sizes, radii) of the elements in scope.
  Claude Code: load the `figma-design-to-code` skill before `get_design_context` (required by the Figma MCP);
  in a review only its reading rules apply, not its implementation steps.
- Check whether the frame uses library component instances. Where a frame's own value disagrees with the
  component library or with an agreed decision in `docs/design-system.md` → Foundations, the code follows the
  library: report it as a **Figma gap** (the frame needs updating), not as a code deviation. The same applies when
  the frame draws loose layers where the library has a component (e.g. a hand-drawn checkbox): compare the code with
  the library component, and list the frame's differences only as a Figma gap, never also in the findings table.
- Map each Figma variable to its token in `src/styles/tokens.css` and each text style to its `t-*` utility.
- Decide the viewports from `docs/workflows.md` → Viewports (always 375, 768 and 1440, plus frame widths and
  breakpoint pairs as applicable). List them in the report.

### 2. Render and measure

For each viewport, with the Playwright MCP:

1. `browser_resize` to the viewport width, `browser_navigate` to the URL (always with the trailing slash:
   `trailingSlash: 'always'` makes `/contacto` a 404), wait for fonts/images. Lazy images below the fold load only
   when scrolled into view: scroll before judging them missing.
2. `browser_take_screenshot` (full page; save under `.playwright-mcp/` with the viewport in the name). That folder
   is git-ignored and is the only place Playwright can write: writing there doesn't count as changing the project.
3. `browser_evaluate` to read computed styles and boxes of the key elements in scope, e.g.:

   ```js
   () => [...document.querySelectorAll('SELECTOR')].map((el) => {
     const s = getComputedStyle(el), r = el.getBoundingClientRect();
     return { el: el.tagName + '.' + el.className.toString().slice(0, 60),
       w: r.width, h: r.height, x: r.x, y: r.y,
       font: `${s.fontFamily} ${s.fontWeight} ${s.fontSize}/${s.lineHeight}`, ls: s.letterSpacing,
       tt: s.textTransform, color: s.color, bg: s.backgroundColor,
       pad: s.padding, margin: s.margin, gap: s.gap, radius: s.borderRadius, border: s.border };
   })
   ```

4. States (required when the scope has interactive elements): `browser_hover` on buttons, links and fields;
   keyboard focus (Tab) shows the focus ring (decision 0015); open toggles (menus, accordions). Skipped states go under
   "Not checked" with the reason.
5. Locales (required): render every locale of the page at 375px at least, and check tight elements (buttons,
   nav, cards, form labels) for overflow and wrapping. Routes per locale come from `src/i18n/routes.ts`.

Then read the source of the components in scope (Figma ↔ code table in `docs/design-system.md`) to see which
tokens, `t-*` styles and components are actually used.

### 3. Compare

Check, in this order: structure (sections, order, element count), layout (widths, columns, alignment,
wrapper), spacing, typography, colors, sizes and radii, icons (Remix name), images (aspect ratio, crop),
states, header surface (light/dark), responsive behavior between viewports.

For each difference:

- Apply the tolerances. Within tolerance → not a finding.
- Classify the evidence: **measured** (you have both numbers) or **visual** (screenshot only; say why it
  couldn't be measured). A missing or ambiguous design value is a **Figma gap**, not a deviation.
- Check source *and* computed result: the right value through the wrong token is a finding (major).
- Assign severity from the shared table. Find the fix: the file and line, and the token, `t-*` style or
  component that should be used.
- Text: a difference is a finding only against approved copy (a finished page on the Figma page "Pages"). Menus, contact
  details, posts, cases and template texts in Figma are sample data (AGENTS.md → Sources of truth).

Don't report the same root cause several times: group, and list the affected viewports.

### 4. Report

```md
## Visual review: <page/section> vs Figma <node name> (<node id>)

URL: … · Viewports: 375, 768, 1440, … · Locales checked: … · Screenshots: .playwright-mcp/…

**Verdict**: matches | minor deviations only | doesn't match (N blocking, N major, N minor)

| # | Severity | Evidence | Viewport | Element | Figma | Rendered (source) | Fix |
|---|---|---|---|---|---|---|---|
| 1 | major | measured | 1440 | <element> | <text style / variable + value> | <computed value> (`<class or token in source>`) | `<file>:<line>` → `<token, t-* style or component>` |

### Figma gaps
- <what is missing> — <where> — blocks: yes/no

### Not checked
- <anything you couldn't verify and why>
```

Keep the table sorted by severity. Say plainly when something couldn't be checked (e.g. a state not reachable,
a frame without mobile design). The developer has the final say on visuals.
