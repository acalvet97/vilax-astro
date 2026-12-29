# 0010. The header follows the Figma Header

- Status: Superseded by 0016
- Date: 2026-12-14
- Decided by: Albert (Tech Lead)

## Context

When the header was built, Figma had no design for the mega menu, the mobile menu or the responsive
behavior, so the code replicated production (`wordpress/reference/production-header/`). The Figma component
library now has a full Header set (`1268:15100`: Surface × Display, with Header/MegaMenu, Header/Dropdown and
Header/Drawer).

## Decision

The header follows the Figma Header set, like the rest of the site (decision 0003). Production is no longer
the reference for the header.

## Consequences

- The current header code has to be compared with the Figma Header and aligned (task in `docs/roadmap.md`).
- `wordpress/reference/production-header/` remains only as a reference for behavior Figma doesn't describe
  (e.g. keyboard interactions), not for visuals.
