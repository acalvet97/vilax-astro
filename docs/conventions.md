# Project conventions

Coding conventions for the VILAX Astro frontend. Read this before writing or changing code. Follow the
existing code when something isn't covered here, and add the rule here when you settle a new one.

## Styling

- **Design tokens**: `src/styles/tokens.css` mirrors the Figma variables collection
  (file `ApPqvsOYopHJrV7zmD39IF`, "VILAX ASTRO"). Tailwind's default palette/spacing/type scale is reset:
  use only tokens (`text-text-muted`, `bg-bg-inverse`, `p-xl`, `gap-sm`…) and the Figma text
  styles as utilities (`t-display-xl`, `t-heading-xl`, `t-body-md`, `t-label`, `t-caption`…). Token catalog:
  `docs/design-system.md`.
  **Arbitrary values**: never for colors, spacing or typography. Allowed only for Figma dimensions that have
  no token (e.g. `w-[49.375rem]`, `h-[2px]`, `grid-cols-[minmax(0,925fr)_minmax(0,520fr)]`, `aspect-[4/5]`),
  for `calc()` built from token variables (`top-[calc(var(--header-height)+var(--spacing-xl))]`) and for
  attribute variants (`aria-[current=page]:`).
- **Token lint** (`npm run lint`, `eslint.config.mjs`): fails on classes Tailwind doesn't generate (default
  palette, spacing or type scale, e.g. `text-gray-500`, `p-4`), arbitrary colors (`text-[#7a7a7a]`), conflicting
  classes (`text-text text-text-muted`) and hex colors in any string in `src/`. It checks `class` and
  `class:list` attributes, variables named `…Class` / `…Classes`, and the `looks`, `tones`, `sizes`, `variants`
  and `surfaces` objects: keep class strings in those so they get checked. A valid token used in the wrong place
  (e.g. `text-text-on-accent` on a light surface) still needs review against Figma.
- **Layout**: page content goes in a `wrapper` (max 1440px of content, centered; gutter 24px mobile / 32px
  tablet ≥768px / 48px desktop ≥1025px). Full-bleed backgrounds on an outer element. Breakpoints: `md` = 768px,
  `lg` = 1025px (desktop, as production). Mobile first: base classes for mobile, `md:`/`lg:` for larger screens.
- **Tailwind classes in components**. Scoped `<style>` only where markup can't take classes
  (e.g. WordPress HTML in `src/components/content/Prose.astro`, using `:global()` + `var(--…)` tokens).
- **Icons**: Remix Icon only, via `astro-icon` (`<Icon name="ri:arrow-right-line" />`), brand/social icons
  included (`ri:linkedin-fill`…). No custom SVG icon files. In Figma they are the `Icon/<name>` components.
  Decorative icons get `aria-hidden="true"`.
- **Responsive tokens**: spacing and `t-*` sizes change by themselves at `md` and `lg`, as the Figma modes. Don't pair
  text styles or spacing per breakpoint (`t-heading-xl lg:t-display-lg`) unless Figma really uses another style.
- **Focus**: a visible ring on `:focus-visible` for everything interactive (decision 0015, values in
  `docs/design-system.md` → Foundations). Never remove it without an equivalent indicator. `global.css` draws it: components
  add nothing, except `focus-ring-inverse` on every dark surface (`focus-ring-base` on a light one inside it). `hover:` is
  mouse only. A container with `overflow` needs at least 6px of inner padding, or it clips the ring.
- **Cursor**: `global.css` gives buttons and `<summary>` the pointer (not when disabled); components add nothing.
- **Motion**: color changes use `transition-colors duration-200` (buttons `duration-300`). Anything that moves
  or fades by itself respects reduced motion (`motion-reduce:` classes, or `prefers-reduced-motion` in scripts). Scripts
  that move something on a timer use `autoMotion()` (`src/scripts/auto-motion.ts`), which has the rules for stopping;
  if an animation is the clock (HomeSectors), `watchAutoMotion()`.

## Components

- **Where a component goes** (`src/components/`):
  - `ui/`: generic building blocks with no page knowledge (Figma Atoms and generic Molecules:
    Button, IconTile, SectionHeading).
  - `sections/`: full-width blocks reused across pages (Figma Organisms: CtaBanner, FaqSection, ClientLogos).
  - `layout/`: the page shell (Header, Footer, MegaMenu, MobileDrawer, LanguageSwitcher, Logo).
  - `site/`: site-wide pieces driven by `src/config/site.ts` (SocialLinks, AiLinks).
  - Feature folders for parts of one area: `blog/`, `cases/`, `contact/`, `content/` (WordPress HTML), `navigation/`,
    `seo/`.
- **Names match Figma** (component and file name in PascalCase: Figma "PostCard" → `PostCard.astro`).
- **Doc comment** at the top of the frontmatter: what the component is, its Figma component or frame (name +
  node ID), its variants, and anything non-obvious.
- **Props**: `type Props = { … }` in the frontmatter, defaults in the destructuring. Components that wrap an
  element extend `HTMLAttributes<'a'>` etc. and pass the rest through. Accept `class` and merge it with
  `class:list`.
- **Variants** (Figma variant properties) become props with string unions, mapped to class strings in an
  object (see `src/components/ui/Button.astro`).

## Client-side scripts

- Only when needed. Code lives in `src/scripts/<name>.ts` and is imported from the component's `<script>` tag
  (Astro bundles it once per page).
- Scripts find their elements through `data-*` attributes (`[data-contact-form]`), named in the doc comment of
  both the script and the component. Don't select by Tailwind classes.
- No inline JavaScript, except JSON-LD (`<script is:inline type="application/ld+json">`).

## Pages and copy

- **Pages**: thin route files in `src/pages/` (ES root, `ca/`, `en/`) that render a template from
  `src/templates/` with a `locale` prop. The template does the work; the route file only picks the locale.
- **i18n**: never hard-code localized URLs. Use `src/i18n/routes.ts` (route map, `getRoutePath`,
  `buildPath`, `getRouteAlternates`), UI strings in `src/i18n/ui.ts` (`useTranslations(locale)`), WPML codes in
  `src/i18n/config.ts` (`en` = `en-us` in WPML).
- **Copy of Astro-owned pages**: `src/content/<page>.ts`, typed, as `Record<Locale, …>` with the 3 languages.
  Which text to use: AGENTS.md → Sources of truth. The file's comment says where the copy comes from (approved Figma
  page, production, translated). Interface strings shared
  across pages go in `ui.ts`, site info (address, email, phone, social links) in `src/config/site.ts`.

## SEO

- Every page renders through `BaseLayout`, which passes `title`, `description` and `alternates` to the `Seo`
  component. Canonical and hreflang come from the Astro URL, never from WordPress.
- Page JSON-LD goes in the layout's `head` slot (`<script is:inline slot="head" type="application/ld+json">`).
  FAQ blocks use `buildFaqJsonLd()` from `src/lib/faq.ts`.
- One `<h1>` per page; heading levels follow the page structure, not the visual size (`t-*` styles set the size).

## Images

- Use `astro:assets` `<Image>`: local images in `src/assets/`, remote images only from the hosts configured in
  `astro.config.mjs` (WordPress media, Gravatar).
- Set `width` and `densities`, or `widths` + `sizes` for fluid images. `loading="lazy"` except above the fold.
- Meaningful `alt` text; `alt=""` for decorative images.

## Accessibility

- Semantic elements first (`<nav>`, `<button>`, `<a>`, lists, landmarks), ARIA only to fill gaps.
- Toggles expose state (`aria-expanded`, `aria-controls`); the current page link has `aria-current="page"`.
- Interactive widgets work with the keyboard (e.g. mega-menu tabs with arrow keys); Escape closes menus and
  drawers and returns focus to the button that opened them (see `src/scripts/header.ts`).
- Form fields have visible labels and localized error messages linked with `aria-describedby`.

## WordPress data

- Fetched at build time through Content Layer loaders (`src/content.config.ts`, `src/lib/wp/`); the source
  rules are in `docs/architecture.md`. Missing menus or GraphQL errors must fail the build, never ship partial
  data.
- Components never query WordPress or read collections directly: they use the helpers in `src/lib/`
  (`navigation.ts`, `blog.ts`). Menus come from the locations `primary`, `footer`, `legal`
  (`docs/wordpress/menus.md`).
- A new field is created in WordPress first (by the tech lead), then added to the query, the mocks and
  `docs/content-model.md`.

## Code style

- Code and comments in English. Comments explain why, not what.
- TypeScript everywhere (`.ts` modules, typed props); no `any` without a reason in a comment.
