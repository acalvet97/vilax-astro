# 0007. Menus per language with custom links, no WPML sync

- Status: Accepted
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

Most menu targets are Astro pages that don't exist in WordPress, and slugs are translated per language.
WPML menu sync copies the Spanish URLs to the other languages.

## Decision

- Three menu locations (`primary`, `footer`, `legal`) registered by the mu-plugin, one menu per language.
- Every item is a custom link with a relative path (leading and trailing slash, `/ca/…` `/en/…` prefixes).
- WPML menu sync is not used.
- Logo, language switcher, Contact CTA and site info are fixed in Astro, not in menus.

## Consequences

- Editors can change texts, order and links without a developer (spec in `docs/wordpress/menus.md`).
- A relative link typed without the leading slash becomes `http://ca/…` and fails the build on purpose.
- Mocks in `src/lib/wp/mocks/` mirror the production menus.
