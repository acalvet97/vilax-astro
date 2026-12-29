# 0016. The header follows Figma and keeps the mega menu

- Status: Accepted (supersedes 0010)
- Date: 2026-12-29
- Decided by: Albert (Tech Lead)

## Context

The new Figma Header (`12:214`) and MobileMenu (`12:215`) show the bar and the first menu level. The open panel of
"Servicios" and the mobile submenus aren't designed.

## Decision

- The bar and the first mobile level follow Figma: light on every page, dark only on Home.
- The existing mega menu, dropdown and multi-level drawer stay, restyled with the new tokens. That is the final
  version, and it is added to Figma afterwards: an agreed exception to decision 0003.

## Consequences

- For the open panels the code is the reference until Figma has them. A visual review reports them as a Figma gap,
  not as a deviation.
- The ACF image of the menu categories is still needed.
