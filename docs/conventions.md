# Project conventions

Coding conventions for the VILAX Astro frontend. Read this before writing or changing code.

- **Design tokens**: `src/styles/tokens.css` mirrors the Figma variables collection
  (file `lGA43mUhbfRsDzOPQpNZfS`, "VILAX WEB ASTRO"). Tailwind's default palette/spacing/type scale is reset:
  use only tokens (`text-text-muted`, `bg-bg-inverse`, `p-xl`, `gap-sm`…) and the Figma text
  styles as utilities (`t-display-xl`, `t-heading-lg`, `t-body-md`, `t-label`, `t-caption`…).
  **Arbitrary values**: never for colors, spacing or typography. Allowed only for Figma dimensions that have
  no token (e.g. `w-[49.375rem]`, `h-[2px]`, `grid-cols-[minmax(0,925fr)_minmax(0,520fr)]`, `aspect-[4/5]`),
  for `calc()` built from token variables (`top-[calc(var(--header-height)+var(--spacing-xl))]`) and for
  attribute variants (`aria-[current=page]:`).
  Page content goes in a `wrapper` (max 1440px of content, centered; gutter 1rem mobile / 2rem tablet ≥768px /
  4rem desktop ≥1025px). Full-bleed backgrounds on an outer element. `lg` = 1025px (desktop, as production).
- **Styling**: Tailwind classes in components. Scoped `<style>` only where markup can't take classes
  (e.g. WordPress HTML in `src/components/content/Prose.astro`, using `:global()` + `var(--…)` tokens).
- **Icons**: Remix Icon only, via `astro-icon` (`<Icon name="ri:arrow-right-line" />`), brand/social icons
  included (`ri:linkedin-fill`…). No custom SVG icon files. In Figma they are the `Icon/<name>` components.
- **Focus**: no focus outline. Every `hover:` utility also applies on `:focus-visible` (custom `hover` variant
  in `global.css`), so keyboard focus looks like hover; form fields switch to `border-border-strong` on focus.
- **i18n**: never hard-code localized URLs. Use `src/i18n/routes.ts` (route map, `getRoutePath`,
  `buildPath`), UI strings in `src/i18n/ui.ts`, WPML codes in `src/i18n/config.ts` (`en` = `en-us` in WPML).
- **WordPress data** (`src/lib/wp/`): fetched at build time through Content Layer loaders
  (`src/content.config.ts`). `source.ts` decides the source:
  `WP_GRAPHQL_URL` set → WordPress; `astro dev` without it → mocks; `astro build` without it → fails
  (unless `WP_USE_MOCKS=true`). Missing menus or GraphQL errors must fail the build, never ship partial data.
- **Navigation**: menus come from WordPress locations `primary`, `footer`, `legal`
  (see `docs/wordpress/menus.md`); components use `src/lib/navigation.ts`, never the collection directly.
  Logo, language switcher, Contact CTA and site info (`src/config/site.ts`) are fixed in Astro.
- **Pages**: thin route files in `src/pages/` (ES root, `ca/`, `en/`) that render a template from `src/templates/`.
- **WordPress side**: `wordpress/mu-plugins/vilax-headless.php` (menu locations, ACF Local JSON,
  rebuild trigger, frontend redirect) is installed in `wp-content/mu-plugins/` on the WP server.
  ACF field groups are managed in the ACF Pro UI; the GraphQL names Astro depends on are listed in
  `docs/wordpress/acf.md`, and JSON copies of the groups live in `wordpress/acf-json/`.
- **Reference code**: `wordpress/reference/` holds code from the current production site (e.g. the header)
  to replicate its behavior; it is never installed on the headless WordPress.
