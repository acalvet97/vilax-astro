# 0008. Remix Icon only

- Status: Accepted
- Date: 2026-11-09 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

Icons came from mixed sources, including hand-made SVG files for social networks.

## Decision

Every icon is a Remix Icon: `<Icon name="ri:…" />` through `astro-icon` in code, `Icon/<remix-name>`
components in Figma. Brand and social icons included (`ri:linkedin-fill`…). No custom SVG icon files.

## Consequences

- One consistent icon style; icon paths come from `@iconify-json/ri`.
- An icon that Remix doesn't have needs a design decision, not a custom SVG.
