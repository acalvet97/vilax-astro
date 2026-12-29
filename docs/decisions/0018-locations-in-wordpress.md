# 0018. Location pages live in WordPress

- Status: Accepted (extends 0002)
- Date: 2026-12-29
- Decided by: Albert (Tech Lead)

## Context

Production has about 446 location pages (10 services, up to about 55 cities each, mostly in Spanish) across several
post types. Figma has one Localidad template for all of them. Decision 0002 leaves landings in Astro.

## Decision

- Location pages are managed in WordPress, in one post type with two taxonomies: service and city. The parent of a city
  is its zone, which groups the links to other locations.
- WordPress holds only what is local: hero, local block, FAQs, CTA title and Yoast. Areas, sectors and layout come from
  Astro.
- The URL is `/<service>/<city>/`, as in production, built from the term slugs. An override field covers the
  production URLs that don't follow the pattern.

## Consequences

- A new city or service is an entry, not a code change, and editors can change local copy.
- Pages stay static: only the build takes longer.
- The other fixed pages stay in Astro (0002).
- URLs built from terms must not collide with posts or fixed routes: the build fails if they do.
