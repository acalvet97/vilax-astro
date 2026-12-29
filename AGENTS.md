# VILAX website — Astro frontend + headless WordPress

Static Astro site for www.vilax.es. WordPress (WPML + ACF + Yoast + WPGraphQL) is used only for
blog posts, authors, categories, case studies and location pages (both planned) and navigation menus. All other pages live in Astro. Figma is the source of truth for design only.
Languages: `es` (root), `ca` (`/ca/`), `en` (`/en/`), with translated slugs.

## Sources of truth

Each topic has one owner. Figma owns the design, nothing else.

| What | Source of truth |
|---|---|
| Design (tokens, components, layout, visual states, motion) | Figma file "VILAX ASTRO" (`ApPqvsOYopHJrV7zmD39IF`, map in docs/design-system.md). The only one for design: a design from another Figma file is wrong by default |
| Texts of fixed pages (Spanish) | Approved copy: the finished pages on the Figma page "Pages", except obvious placeholders. Pages that aren't there: www.vilax.es. The final text lives in `src/content/` |
| Catalan and English texts | Production's translation if it still matches the Spanish text; otherwise flag "needs translation" |
| Posts, authors, categories, cases, locations, menus | WordPress (docs/content-model.md). In Figma they are sample data |
| Contact details, social links | `src/config/site.ts` |
| URLs and slugs | `src/i18n/routes.ts` and the WordPress slugs, following production |
| Architecture, data, SEO, accessibility | docs/ and docs/decisions/ |

- Texts in Figma's Templates, Organisms and smaller components are examples, not copy.
- When Figma disagrees with the owner of something that isn't design, the owner wins: report the difference.
- Implementation: https://github.com/acalvet97/vilax-astro.git

## Before implementing a task

1. Read the relevant project documentation.
2. Inspect existing components and patterns.
3. Retrieve the relevant Figma design if applicable.
4. Identify the acceptance criteria: the task description plus, for visual work, the approved Figma frame. If
   either is missing, ask before starting (docs/workflows.md).

## Engineering constraints

- Reuse existing components before creating new ones.
- Design tokens and Figma text styles (`t-*`) only. Tailwind's default palette, spacing and type scale are
  reset. Colors, spacing and typography always come from tokens; arbitrary values (`w-[…]`) only for Figma
  dimensions that have no token (widths, grid templates, aspect ratios) and for `calc()` with token variables.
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
- Update the docs that the change makes wrong or incomplete, in the same branch.
- Document any relevant architectural decisions in `docs/decisions/`.

## Language

- Code, code comments and agent docs (`AGENTS.md`, `CLAUDE.md`, `docs/`): English.
- `docs/wordpress/`: Spanish (for whoever edits WordPress).
- Site copy: the 3 site languages (es, ca, en).
- Replies to the developer: the language of their message.

## Validation commands

```
npm run lint                         # token lint: no default Tailwind classes, arbitrary colors or hex in src/
WP_USE_MOCKS=true npx astro check    # types (mock data, no WordPress needed)
WP_USE_MOCKS=true npx astro build    # build with mock data; fails on broken internal links (except src/integrations/planned-pages.ts)
npx astro build                      # build against WordPress (WP_GRAPHQL_URL in .env); fails if data is missing
```

## Development server

- The developer you work with usually runs `npm run dev` in their own terminal. Astro allows only one dev
  server per project, so don't start a second one and never stop theirs (no `astro dev stop`).
- `npx astro dev status` tells you whether a server is running; `npx astro dev logs` shows the output of a background server.
- Start one yourself (`npx astro dev --background`) only if none is running and you need it; stop it when done.
- WordPress data loads only at startup: after changes in WordPress or in the loaders, ask for a restart.

## Documentation

- docs/workflows.md: roles, getting started, tasks and acceptance criteria, common tasks (add a page, a component, copy, WordPress fields), git and pull requests, verification, keeping the docs in sync. Read before starting any task.
- docs/tooling.md: tools, accesses and MCP servers needed to work on the project.
- docs/conventions.md: coding conventions (styling, components, client scripts, pages and copy, SEO, images, accessibility, WordPress data, code style). Read before writing code.
- docs/architecture.md: stack, environments, source map, data flow, env vars, build and deploy, Actions, SEO, routes, images.
- docs/design-system.md: Figma file map (node IDs), Figma ↔ code components, tokens, foundations, working in Figma, current implementation.
- docs/content-model.md: what lives in WordPress vs Astro, GraphQL contract, ACF groups, planned content, menus.
- docs/gotchas.md: known problems and how to avoid them. Check it when something behaves unexpectedly.
- docs/roadmap.md: project status and next steps.
- docs/decisions/: decision records (why things are the way they are). Read the index before changing architecture.
- .claude/skills/: project skills (visual review, implement Figma, create page, review PR), procedures that
  follow these docs; list in docs/tooling.md → Project skills.
- docs/wordpress/: WordPress setup specs, in Spanish, for whoever edits WordPress (`setup.md`: plugins and mu-plugin; `acf.md`: ACF field groups; `menus.md`: menus).

Astro: this project uses Astro 7. Before using an Astro API, check it in the Astro Docs MCP server (or
https://docs.astro.build if it isn't available) instead of relying on memory.
