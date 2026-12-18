# 0012. Token rules are enforced by ESLint

- Status: Accepted
- Date: 2026-12-18
- Decided by: Tech lead

## Context

The styling rules (only design tokens and Figma text styles, no arbitrary colors) were checked only by people
and by the review skills. Breaking them doesn't fail anything: Tailwind's default palette, spacing and type scale
are reset, so a class like `text-gray-500` generates no CSS and the element silently loses its style. Seeded
review tests (level 3 and 4 in `.claude/skills/EVALS.md`) showed that an agent without the skills misses such
defects when it can't read them from a diff.

## Decision

- ESLint with `eslint-plugin-astro` and `eslint-plugin-better-tailwindcss`, configured in `eslint.config.mjs`
  and run with `npm run lint` on `src/`. It reads the Tailwind entry point (`src/styles/global.css`), so it knows
  the tokens and the `t-*` utilities.
- Errors: unknown classes, conflicting classes, arbitrary colors (`[#…]`, `[rgb(…)]`…) and hex colors in any
  string in `src/`.
- Only token rules for now: no general JavaScript or accessibility rule sets, so the lint stays quiet and
  every error means a real token violation.
- Class strings are checked in `class` / `class:list` attributes, variables named `…Class` / `…Classes` and the
  `looks`, `tones`, `sizes`, `variants` and `surfaces` objects. Exceptions are listed in the config with the
  reason (today: `prose`, a scoped class of `Prose.astro`).

## Consequences

- `npm run lint` is part of the validation commands (AGENTS.md) and of the skills' validation steps.
- Six dev dependencies (ESLint, the two plugins and the parsers they need). Editors with the ESLint extension show the errors inline.
- A valid token in the wrong place (e.g. `text-text-on-accent` on a light surface) passes the lint: Figma
  review still catches those.
- Class strings kept elsewhere aren't checked: name them so a selector matches, or add a selector.
