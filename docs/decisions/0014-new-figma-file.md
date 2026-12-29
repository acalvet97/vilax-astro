# 0014. "VILAX ASTRO" is the only source for design

- Status: Accepted (updates 0003)
- Date: 2026-12-29
- Decided by: Albert (Tech Lead)

## Context

The website was redesigned in a new Figma file, `ApPqvsOYopHJrV7zmD39IF` "VILAX ASTRO", with its own tokens,
components, templates and pages. The code followed the previous file, `lGA43mUhbfRsDzOPQpNZfS` "VILAX WEB ASTRO".

## Decision

- "VILAX ASTRO" is the only source of truth for design. A design taken from another file is wrong by default.
- It is not the source for anything else: content, menus, contact details, URLs, data, SEO and architecture keep their
  own owners (AGENTS.md → Sources of truth). If Figma disagrees with one of them, the owner wins and the difference is
  reported.
- One exception: the Spanish texts of the finished pages on the Figma page "Pages" are approved copy, except obvious
  placeholders. Texts in Templates and components are examples.
- The rules of decision 0003 stay, applied to this file. Its library is organized as Foundations, Atoms, Molecules,
  Organisms, Templates and Pages, and its variables have Desktop, Tablet and Mobile modes.
- The code is migrated in phases (`docs/roadmap.md`). Components and styles the new design doesn't have are deleted in
  the phase that replaces them.

## Consequences

- Approved copy is moved to `src/content/` when the page is built, and is edited there afterwards.
- Old node IDs (in comments, evals and earlier records) are history, not references.
- Code folders keep their names (`ui/`, `sections/`, `layout/`…): they don't copy the atomic levels.
- Until the migration ends, unmigrated pages mix new tokens with old layouts. The site isn't live, so that is fine.
