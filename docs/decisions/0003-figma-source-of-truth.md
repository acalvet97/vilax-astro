# 0003. Figma is the visual source of truth

- Status: Accepted (file and library levels updated by 0014)
- Date: 2026-11-09 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

The new site uses the Figma 2026 design system (originally file `g5P0oB7Hi3HO2zHTx7bV11` "VILAX WEB 2026";
since 2026-12-14 its clone `lGA43mUhbfRsDzOPQpNZfS` "VILAX WEB ASTRO"). Without a single source,
code and design drift apart, and the component library will be used to design new pages.

## Decision

- No style exists in code unless it exists in Figma (variables, `t-*` text styles, components).
- When a value is missing in Figma, flag it and add it to Figma first (new token or component), then use it
  in code.
- The component library lives in the same Figma file (one Components page per level: Basics, Small parts,
  Combined parts, Sections), not in a separate published library.
- Responsive behavior uses variable modes (Tipografía/Espaciado Desktop/Mobile), plus a `Display` variant
  only where the layout really changes (Header, Footer, Drawer…).
- Figma component names are in English and match the code components (Code Connect later).

## Consequences

- Design changes start in Figma; code follows.
- Where Figma has no design yet (parts of the mega menu, mobile menu), production was used as the reference
  until Figma covers it.
- Tokens in `src/styles/tokens.css` must stay in sync with the Figma variables.
