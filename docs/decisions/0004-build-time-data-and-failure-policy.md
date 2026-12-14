# 0004. Build-time data, mocks and failure policy

- Status: Accepted
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

Pages are built from WordPress data. A failed or partial fetch could publish a site with an empty header,
missing posts or broken links. Developers also need to work without WordPress.

## Decision

- WordPress data is fetched at build time through Content Layer loaders (`src/lib/wp/`).
- `src/lib/wp/source.ts` picks the source: `WP_GRAPHQL_URL` set → WordPress; `astro dev` without it → mocks;
  `astro build`/`check` without it → error, unless `WP_USE_MOCKS=true`.
- Mocks use the raw WPGraphQL shapes and go through the same normalization as real data.
- GraphQL errors or an empty menu location in any locale fail the build. There is no per-item fallback to mocks.

## Consequences

- A broken WordPress never ships a broken site; the previous deploy stays live.
- Adding a field to a query before it exists in WordPress breaks the build: the field is created first.
- Mocks must be updated when queries change.
