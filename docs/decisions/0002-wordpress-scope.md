# 0002. WordPress manages only the blog, authors, case studies and menus

- Status: Accepted (location pages added by 0018)
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

In production every page is built in Elementor, which mixes content and design. In a headless setup each
piece of content in WordPress needs fields, GraphQL exposure, mocks and normalization in Astro.

## Decision

WordPress manages only blog posts, authors, categories, case studies (planned), navigation menus and the
ACF fields listed in `docs/content-model.md`. Home, services, about, contact, legal pages and landings are
built entirely in Astro, with their copy in Astro in the 3 languages.

## Consequences

- Design and copy of fixed pages change through code (pull requests), not the WordPress editor.
- The WordPress content model stays small; new fields or taxonomies are the owner's decision.
- Per-service custom post types (`agencia-seo`, …) are still to be decided before launch.
