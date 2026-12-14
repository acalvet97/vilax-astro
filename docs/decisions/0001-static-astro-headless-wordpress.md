# 0001. Static Astro site with a headless WordPress

- Status: Accepted
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

www.vilax.es runs on WordPress + Elementor Pro + WPML + ACF + Yoast. The site is to be rebuilt with the Figma
Astro design system. The editorial team already knows WordPress, and the blog (78 ES posts + EN translations)
lives there.

## Decision

Build the site with Astro as a static site (`output: 'static'`). Keep WordPress as a headless CMS, read at
build time through WPGraphQL. Server code is limited to what can't be static (today only the contact form,
see 0005).

## Consequences

- Fast, cacheable pages; no WordPress on the public request path.
- Content changes need a rebuild: the mu-plugin sends a debounced rebuild webhook (not set up until hosting
  is chosen).
- Draft previews need extra work (planned).
- WordPress keeps WPML, ACF and Yoast; their GraphQL fields become a contract with the code
  (`docs/content-model.md`).
