# CLAUDE.md — VILAX website (Astro + headless WordPress)

Shared agent instructions live in AGENTS.md (imported below) and project knowledge in `docs/` (listed in
AGENTS.md → Documentation). This file adds a quick reference, gotchas and the current status.

@AGENTS.md

## Quick reference

| What | Where |
|---|---|
| Production (reference) | https://www.vilax.es |
| Headless WordPress (staging) | https://vilaxheadless.staging.vilax.es (GraphQL: `/graphql`) |
| Figma | file `g5P0oB7Hi3HO2zHTx7bV11` ("VILAX WEB 2026"); map in `docs/design-system.md` |
| Repo | github.com/acalvet97/vilax-astro (private), default branch `main` |

## Gotchas

- Resetting Tailwind's spacing removes zero/numeric utilities → keep `--spacing-0`; check that used classes
  exist in the built CSS when something "doesn't apply".
- Images uploaded from an ACF field on a menu item are attached to the menu item and WPGraphQL hides them
  (fixed by the mu-plugin filter).
- WP turns a relative custom link typed without the leading slash into `http://ca/…`.
- Adding a field to a GraphQL query before it exists in WP breaks `npm run dev` with real data: ask Albert to
  create/import the ACF group first, then verify on staging.
- Brave/Chrome headless screenshots fail here (no display).
- The Vercel adapter doesn't support `astro preview` (it exits with "does not support the preview command",
  checked 2026-12-14). For HTML checks, read the built pages in `.vercel/output/static/` (e.g.
  `insights/index.html`) or use the owner's dev server.
- Astro registers Actions only if `src/actions/` exists when the dev server starts: restart it after
  creating that folder (otherwise `/_actions/*` returns 404). To test the built Action function, import
  `.vercel/output/functions/_render.func/.vercel/output/server/entry.mjs` and call its `fetch(request)`.

## Status (2026-11-09)

Done (pushed to `setup/foundation`): foundation, header, footer, blog archive + article, CTA band, sticky TOC,
`components/site/` (AiLinks with a `prompt` prop — `getAiLinks(locale, prompt)` + `footerAiPrompt`;
SocialLinks with Remix glyphs in accent tiles; ChatGPT uses `ri:openai-fill`), this CLAUDE.md.
Figma component library steps 1–4 done (Basics, Small parts, Combined parts, Sections; Header and Footer
rebuilt from library parts, so the design instances use them). Code aligned with steps 1–2 (PR #6) and
3–4 (2026-11-10: FAQ toggle accent on hover/focus, PostCard meta date · CATEGORY, dark dividers
`border-border-inverse`, mega-menu tab marker on hover/focus, drawer CTA = `<Button>`).

Pending in WordPress (Albert): real categories on the test posts, TL;DR/FAQs/author on the EN test post, Yoast title separator `|`, fill CTA fields.

Next steps:
1. Blog: author pages (wait for Figma) or temporary redirects of `/author/…`; RSS feed (`/feed/`,
   `/en/feed/`); full build against WP; visual review (mobile is not designed).
2. Astro-owned pages: Home, services (6 categories + sub-services), about, contact, legal.
3. Case studies (`casos` CPT, taxonomies tipo_de_caso/sector/area/servicio/target), contact form,
   hosting + rebuild webhook, draft previews.
4. Migration: 78 ES posts + EN translations, authors, categories, Yoast meta, inline images. Production posts
   are Gutenberg blocks inside an Elementor single template; their TL;DR/FAQs come from ACF (Dynamic Content
   for Elementor) — confirm field names match "Artículos Insights". Redirects: `/category/contenido/` →
   `/insights/`, `/category/seo/` → SEO service page, hidden default categories, Yoast sitemaps, author pages,
   feeds if not kept.
5. Before launch: link checker `failOnBrokenLinks: true`; decide the per-service CPTs (`agencia-seo`, …).

Open minor issues: `/en/web-developement/` typo kept from production URLs.
