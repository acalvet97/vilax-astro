# VILAX website — Astro frontend + headless WordPress

Static Astro site for www.vilax.es. WordPress (WPML + ACF + Yoast + WPGraphQL) is used only for
blog posts, authors, case studies and navigation menus. All other pages live in Astro. Figma is the source of truth for all visual design decisions.
Languages: `es` (root), `ca` (`/ca/`), `en` (`/en/`), with translated slugs.

## Sources of truth

- Design: Figma design system and approved frames.
- Architecture: docs/architecture.md.
- Content: docs/content-model.md and WordPress.
- Implementation: https://github.com/acalvet97/vilax-astro.git

## Before implementing a task

1. Read the relevant project documentation.
2. Inspect existing components and patterns.
3. Retrieve the relevant Figma design if applicable.
4. Identify the acceptance criteria.

## Engineering constraints

- Reuse existing components before creating new ones.
- Design tokens and Figma text styles (`t-*`) only. Tailwind's default palette, spacing and type scale are
  reset, so default utilities and arbitrary values are not allowed.
- Icons: Remix Icon only, through `astro-icon`. No custom SVG icon files.
- Never hard-code localized URLs: use `src/i18n/routes.ts`.
- Astro components only: no UI framework (React, Vue, Svelte…) is installed. Only introduce client-side
  JavaScript when necessary (plain scripts in `src/scripts/`).
- Keep WordPress data fetching in `src/lib/wp/`. Missing data or GraphQL errors must fail the build, never
  ship partial data.
- Preserve accessibility, SEO and multilingual support.

## Before completing a task

- Run the project validation commands.
- Verify affected pages at mobile and desktop sizes.
- Compare visual changes with approved Figma designs.
- Document any relevant architectural decisions in `docs/decisions/`.

## Validation commands

```
WP_USE_MOCKS=true npx astro check    # types (mock data, no WordPress needed)
WP_USE_MOCKS=true npx astro build    # build with mock data; the link checker reports broken internal links
npx astro build                      # build against WordPress (WP_GRAPHQL_URL in .env); fails if data is missing
```

## Development server

- The project owner runs `npm run dev` in their own terminal. Astro allows only one dev server per
  project, so don't start a second one and never stop theirs (no `astro dev stop`).
- `npx astro dev status` tells you whether a server is running; `npx astro dev logs` shows the output of a background server.
- Start one yourself (`npx astro dev --background`) only if none is running and you need it; stop it when done.
- WordPress data loads only at startup: after changes in WordPress or in the loaders, ask for a restart.

## Documentation

- docs/workflows.md: collaboration with the project owner, git workflow, verification, WordPress changes. Read before starting any task.
- docs/conventions.md: coding conventions (tokens, styling, icons, focus, i18n, WordPress data, navigation, pages). Read before writing code.
- docs/architecture.md: stack, environments, source map, data flow, routes, images, WordPress server.
- docs/design-system.md: Figma file map, foundations, current implementation of components and sections.
- docs/content-model.md: what lives in WordPress vs Astro, GraphQL contract, ACF groups, menus.
- docs/wordpress/: WordPress setup specs, in Spanish, for whoever edits WordPress (`acf.md`: ACF field groups; `menus.md`: menus).
- docs/decisions/: architectural decision records.

Full Astro documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
