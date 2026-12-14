# Gotchas

Non-obvious problems already hit in this project, and how to avoid them.

## Tailwind and styles

- Resetting Tailwind's spacing removes zero/numeric utilities → keep `--spacing-0` in `tokens.css`. When a
  class "doesn't apply", check that it exists in the built CSS.
- astro-icon warns "Failed to load icons from src/icons" because that folder no longer exists. Harmless; the
  local collection can't be disabled.

## WordPress and GraphQL

- Adding a field to a GraphQL query before it exists in WordPress breaks `npm run dev` with real data for
  everyone: ask the tech lead to create/import the ACF group first, then verify on staging.
- Public GraphQL introspection is disabled on staging: discover field names by querying a guess and reading
  the "Did you mean …?" suggestion in the error.
- Images uploaded from an ACF field on a menu item are attached to the menu item, and WPGraphQL hides them
  (fixed by the mu-plugin `graphql_data_is_private` filter).
- WordPress turns a relative custom link typed without the leading slash into `http://ca/…` (the build fails
  on purpose).
- WordPress data loads only when the dev server starts: restart it after changes in WordPress or the loaders.

## Astro, build and preview

- Astro allows only one dev server per project; the developer's own `npm run dev` is the one (see AGENTS.md).
- The Vercel adapter doesn't support `astro preview` (it exits with "does not support the preview command",
  checked 2026-12-14). For HTML checks, read the built pages in `.vercel/output/static/` (e.g.
  `insights/index.html`) or use the developer's dev server.
- Astro registers Actions only if `src/actions/` exists when the dev server starts: restart it after creating
  that folder (otherwise `/_actions/*` returns 404).
- To test the built Action function, import
  `.vercel/output/functions/_render.func/.vercel/output/server/entry.mjs` and call its `fetch(request)`.

## Environment

- Brave/Chrome headless screenshots from the shell failed on the tech lead's Windows machine (no display): use
  the Playwright MCP for screenshots (`docs/tooling.md`), or ask the developer to check visuals.
- On Windows, a clean install from `main`'s `package-lock.json` (rolldown 1.3.0) breaks every Astro command with
  "Cannot find native binding" (rolldown falls back to `@rolldown/binding-wasm32-wasi`); `npm install` doesn't fix
  it. A lockfile that pins rolldown 1.2.19 works (seen on 2026-12-14). Until the lockfile is fixed on `main`,
  install a fresh checkout or worktree from a working lockfile, then restore the committed one.
- PHP isn't part of the local setup: the mu-plugin isn't run locally; the tech lead uploads it to staging.
