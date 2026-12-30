# Architecture

Rebuild of **www.vilax.es** (today: WordPress + Elementor Pro + WPML + ACF + Yoast) as a **static Astro 7
site** with a **headless WordPress**. The goal is the content and URLs of production with the redesign in the Figma
design system.

## Stack

- **Astro 7**, static output. The only on-demand code is the `contact` Astro Action (`src/actions/`), served
  by the `@astrojs/vercel` adapter for now (hosting not decided; Cloudflare = swap the adapter).
- **Tailwind CSS 4** with its defaults reset to the Figma tokens (see `docs/design-system.md`).
- **astro-icon** + Remix Icon (`@iconify-json/ri`), **@astrojs/sitemap**.
- **Headless WordPress**: WPML (+ String Translation), ACF Pro, WPGraphQL, WPGraphQL for ACF, Yoast +
  WPGraphQL Yoast SEO. Permalinks "Post name".

## Environments

| What | Where |
|---|---|
| Production (reference) | https://www.vilax.es |
| Headless WordPress (staging) | https://vilaxheadless.staging.vilax.es (GraphQL: `/graphql`) |
| Repo | github.com/acalvet97/vilax-astro (private), default branch `main` |
| Production header code | `wordpress/reference/production-header/` (reference only) |

## Source map

```
src/
  pages/            index.astro, ca/index.astro, en/index.astro (Home placeholder)
                    contacto.astro, ca/contacte.astro, en/contact.astro
                    desarrollo-web/, ca/desenvolupament-web/, en/web-development/, [ca/|en/]performance-marketing/ → service pages,
                    one file each
                    [...path].astro → every WordPress-driven blog URL (see lib/blog.ts)
  templates/        HomePage, ServicePage, ContactPage, BlogArchive, BlogPost
  actions/          index.ts → Astro Actions (`contact`; the only on-demand code)
  content/          Astro-owned copy: home.ts, contact.ts, blog.ts (page copy per locale), clients.ts (client logos), partners.ts (partner logos),
                    services/ (one file per service, with its images; index.ts lists them and has the texts they share)
  layouts/          BaseLayout (fonts, <Seo>, Header, <main>, Footer; head slot; headerSurface prop)
  components/
    layout/         Header, MegaMenu, MobileDrawer, LanguageSwitcher, Logo, Footer, header-theme.ts
    blog/           PostCard (in InsightsCarousel), PostListHeader and PostListItem (table of the lists), ArchivePostCard (previous design,
                    related posts of the article until its redesign), AuthorByline, TableOfContents, Faqs, TagList, Pagination
    cases/          CaseCard
    content/        Prose (WordPress HTML, scoped :global styles)
    sections/       CtaBanner (contact CTA with CtaMosaic, rotating projects, CSS only; reusable), CtaCard (contact CTA of the reading pages), ArticleCtaBanner
                    (previous design, blog articles until phase 4), ClientLogos (rotating; goes inside
                    a `wrapper`), FaqSection, HomeHero (moving project photos, CSS only), HomeAbout, HomeAreas,
                    HomeSectors (tabs that advance by themselves; carousel below lg), CasesCarousel,
                    PartnerRow (partner logos; they move by themselves when they don't fit), InsightsCarousel
                    (latest posts; hidden in a language without posts), and those of the service pages: Hero (title and client
                    logos), ServiceList, MediaText (text and square photo), Process (numbered steps, and partner logos on some services), ServiceVideo (YouTube on
                    click, decision 0019)
    contact/        ContactForm, FormField, OfficeMap (Google Maps embed)
    ui/             Button (Figma "Button": `variant` primary/secondary, `size` large/medium, `surface`
                    light/dark; used by the header Contact (medium), the CTA banners and forms),
                    Accordion (`variant` question/area; used by blog Faqs, FaqSection and HomeAreas), Carousel (goes outside
                    `wrapper`),
                    IconTile (40px icon link, `tone` accent/inverse; used by SocialLinks and AiLinks)
    site/           AiLinks ("Ask AI" tiles, takes a prompt), SocialLinks
    navigation/     MenuLink (one WP menu item → link)
    seo/            Seo (title, canonical, hreflang, OG, JSON-LD)
  lib/
    wp/             client.ts (GraphQL), queries.ts, normalize.ts, loaders.ts, source.ts, mocks/
    blog.ts         blog queries + getBlogPaths()
    navigation.ts   getMenu(), isMegaItem(), getServiceGroups()
    cases.ts        getRecentCases() (mock data until the `casos` post type exists)
    faq.ts          FaqItem + buildFaqJsonLd() (FAQPage JSON-LD)
    contact/        notify.ts (notification email; provider pending)
  i18n/             config.ts (locales, WPML codes), routes.ts (route map), ui.ts (UI strings, default copy)
  config/site.ts    address, email, phone, social links, "Ask AI" prompt + getAiLinks()
  scripts/          header.ts (mega menu, tabs, drawer), logo-rotator.ts, contact-form.ts, carousel.ts, sector-tabs.ts, marquee.ts (PartnerRow), video-embed.ts, auto-motion.ts
                    (timer for anything that moves by itself)
  styles/           tokens.css (Figma variables), global.css (wrapper, focus ring, --header-height)
  integrations/     link-check.ts (broken internal links fail the build), planned-pages.ts (pages linked, not built yet)
  assets/           brand/ (production logo PNGs), clients/ (white client logos, trimmed), partners/ (black partner logos, trimmed), home/ (project photos), services/ (photos of the service pages), decor/map-dots.svg
wordpress/
  mu-plugins/vilax-headless.php   installed on the WP server (wp-content/mu-plugins/)
  acf-json/                       exports of the ACF groups Astro depends on (import in ACF → Tools)
  reference/                      production code kept as reference (never installed)
docs/               project documentation (see AGENTS.md → Documentation)
```

## Data flow (WordPress → Astro)

- **Source** (`src/lib/wp/source.ts`): `WP_USE_MOCKS=true` → mocks; `WP_GRAPHQL_URL` set → WordPress;
  `astro dev` without it → mocks; `astro build`/`astro check` without it → error. `.env` (git-ignored) has
  `WP_GRAPHQL_URL=https://vilaxheadless.staging.vilax.es/graphql`.
- **Mocks** (`src/lib/wp/mocks/`) use the raw WPGraphQL shapes, so they go through the same normalization.
  Menu mocks mirror production menus (incl. the 5 mega-menu images); post mocks are 3 ES + 1 EN sample posts.
  Their images are files in `mocks/images/` (`mocks/images.ts`), so a mock build doesn't download any: never put a remote
  image URL in a mock.
- **Collections** (`src/content.config.ts`): `posts`, `authors`, `categories` (ids `<locale>/<slug>`) and
  `menus` (ids `<location>/<locale>`). Posts are fetched once per locale and shared by the posts and authors
  loaders; an author exists in a locale only if they have posts there.
- **Normalization** (`normalize.ts`): WP links → site-relative paths (media `/wp-content/` stays on the WP
  host); Yoast canonical ignored (canonical comes from the Astro URL); Yoast JSON-LD URLs rewritten;
  `<h2>` get ids + TOC list; reading time (~200 wpm); entities decoded; menu URLs normalized (internal hosts →
  relative path with trailing slash; a host without a dot, e.g. `http://ca/…`, fails the build).
- **Failure policy**: GraphQL errors or an empty menu location in any locale fail `astro build` and
  `astro dev` (no per-menu mock fallback; mocks are only used when the whole source is `mock`).
- **WPML**: language codes `es`, `ca`, **`en-us`** (English URL dir is still `/en/`); mapping in
  `src/i18n/config.ts` (`wpmlCodes`, `localeFromWpml`). Queries filter with `where: { language }`.
- The GraphQL fields Astro depends on are listed in `docs/content-model.md`.

## Environment variables

Declared in `astro.config.mjs` (`env.schema`); documented for developers in `.env.example`.

| Variable | Context | Default | Purpose |
|---|---|---|---|
| `WP_GRAPHQL_URL` | server, secret | — | WPGraphQL endpoint. Set → real WordPress data |
| `WP_USE_MOCKS` | server, secret | `false` | Build with mock data (previews, checks without WordPress) |
| `CONTACT_TO_EMAIL` | server, public | `vilax@vilax.es` | Inbox that receives contact form submissions |

The email provider (and its API key) is not chosen yet (`src/lib/contact/notify.ts`).

## Build and deploy

- `astro build` prerenders every page to static HTML and bundles the `contact` Action as one serverless
  function (`@astrojs/vercel`; output in `.vercel/output/`).
- Integrations run at build time: `astro-icon`, `@astrojs/sitemap` and `src/integrations/link-check.ts`
  (fails the build on broken internal links, except the exact paths in `src/integrations/planned-pages.ts`:
  pages that are linked but not built yet; decision 0013). The mock build checks the links in code and in the
  mock menus; the weekly `wordpress-contract` build checks the staging WordPress menus and posts.
- Hosting is not decided (Vercel or Cloudflare). Once it is: set the env vars there, point
  `VILAX_DEPLOY_HOOK_URL` in WordPress to the host's build hook (rebuild on content changes, see
  `docs/wordpress/setup.md`), and set `VILAX_FRONTEND_URL` so public WordPress pages redirect to the site.
- **CI** (`.github/workflows/ci.yml`, GitHub Actions):
  - `checks`: on every pull request and push to `main`, the validation commands with mock data (token lint,
    `astro check`, build). Pull requests are merged only when it passes.
  - `wordpress-contract`: Mondays and on demand (Actions → CI → Run workflow), a build against the staging
    WordPress. It fails when WordPress stops returning what the queries in `src/lib/wp/` expect (failure policy
    above). When WordPress moves, change `WP_GRAPHQL_URL` in the workflow.
- The WordPress media host allowed for image optimization (`image.domains`) comes from `WP_GRAPHQL_URL`
  (staging when it's unset).

## Server code (Astro Actions)

`src/actions/index.ts` defines the `contact` Action (decision 0005). The static page posts the form with
`actions.contact(formData)` from `src/scripts/contact-form.ts`; the Action validates the input (honeypot +
schema) and sends the notification through `src/lib/contact/notify.ts`.

## SEO

- `src/components/seo/Seo.astro` renders title, description, canonical, hreflang alternates, robots, Open
  Graph, Twitter and JSON-LD. Canonical always comes from the Astro URL.
- Blog posts take title, description, robots, OG image and JSON-LD from Yoast (URLs rewritten to the site).
- `@astrojs/sitemap` generates the sitemap without its `i18n` option (it assumes identical paths per locale;
  slugs are translated), so hreflang lives in each page's `<head>`.
- hreflang alternates only point to pages that are generated (e.g. no Catalan blog).

## Routes

- Route map with translated slugs: `src/i18n/routes.ts` (`home`, `about` sobre-nosotros/sobre-nosaltres/
  about-us, `contact` contacto/contacte/contact, `blog` insights, `category`, `author`, `cases` casos/casos/cases, the five service areas, and each service that is built, e.g. `corporateWebsites`, `paidMedia`).
  Trailing slashes always (`trailingSlash: 'always'`), ES at the root.
- Blog URLs (`getBlogPaths()` in `src/lib/blog.ts`, rendered by `src/pages/[...path].astro`):
  `/insights/`, `/insights/page/N/` (15 per page), `/category/<slug>/` (+ pages), `/<post-slug>/`, with
  `/ca/` `/en/` prefixes. A locale gets a blog only if it has posts (production has **no Catalan blog**).
  Post slugs colliding with fixed routes fail the build. hreflang alternates only point to generated pages.
  WP default categories ("Sin categoría"/"Uncategorized") are hidden.
- Astro-owned pages: thin route file per locale → template.

## Images

WP media is optimized at build (`image.domains`: staging host + `www.vilax.es`); Gravatar via
`remotePatterns`. Logos are production PNGs (TODO: SVG). `map-dots.svg` is the Figma dots layer only.

## WordPress server

The mu-plugin `wordpress/mu-plugins/vilax-headless.php` (menu locations, ACF Local JSON, public menu images
in GraphQL, debounced rebuild webhook, optional frontend redirect) and the plugin setup are described in
`docs/wordpress/setup.md`.
