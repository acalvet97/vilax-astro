# VILAX website

Static [Astro](https://astro.build) site for [www.vilax.es](https://www.vilax.es) with a headless
WordPress (WPML + ACF + Yoast + WPGraphQL) for blog posts, authors, categories, case studies (planned) and menus.
Languages: `es` (root), `ca` (`/ca/`), `en` (`/en/`).

## Setup

Before starting, install the tools and get the accesses in [docs/tooling.md](docs/tooling.md), and read
[docs/workflows.md](docs/workflows.md) (roles, git and pull requests, how to add a page).

```sh
cp .env.example .env   # WP_GRAPHQL_URL of the headless WordPress
npm install
npm run dev
```

## Commands

| Command                               | Action                                                         |
| :------------------------------------ | :------------------------------------------------------------- |
| `npm run dev`                         | Dev server (mock WordPress data when `WP_GRAPHQL_URL` is unset) |
| `npm run lint`                        | Token lint (no default Tailwind classes, arbitrary colors or hex) |
| `WP_USE_MOCKS=true npx astro check`   | Type check with mock data                                      |
| `WP_USE_MOCKS=true npx astro build`   | Build with mock data                                           |
| `npm run build`                       | Production build against WordPress (fails if data is missing)  |

## Documentation

- [AGENTS.md](AGENTS.md): rules for AI coding agents and the index of the project documentation.
- [CLAUDE.md](CLAUDE.md): Claude Code extras (imports AGENTS.md).
- [docs/](docs/): architecture, conventions, design system, content model, workflows, gotchas, roadmap,
  decisions, and the WordPress setup specs ([docs/wordpress/](docs/wordpress/)).
- [wordpress/](wordpress/): mu-plugin and ACF JSON exports for the headless WordPress.
