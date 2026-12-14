# Roadmap

Project status and next steps. Update it when a step is done or plans change.

## Status (2026-12-14)

Done (merged into `main`):

- Foundation: tokens, layout, i18n route map, WordPress loaders + mocks, SEO component, link checker.
- Header (mega menu, mobile drawer, language switcher), footer.
- Blog: archive + article (TOC, TL;DR, FAQs + JSON-LD, CTA band, related insights).
- Contact page + form (Astro Action; email provider pending).
- `components/site/`: AiLinks (`getAiLinks(locale, prompt)` + `footerAiPrompt`), SocialLinks (Remix icons).
- Figma component library steps 1–4 (Basics, Small parts, Combined parts, Sections), code aligned with them
  (PRs #6, #8).
- Agent harness: AGENTS.md, `docs/`, decision records, new Figma file "VILAX WEB ASTRO" (PRs #9–#11);
  doc gaps, tooling and shared MCP configs (PRs #12–#15); project skills (decision 0011). Next: feedback loops.
- Wrapper max width 1440px (PR #10).

In progress:

- Logo 136px on desktop (Figma "Logo"): uncommitted change in `Logo.astro`, to go in the next feature branch.

Pending in WordPress (tech lead): real categories on the test posts, TL;DR/FAQs/author on the EN test post,
Yoast title separator `|`, fill CTA fields.

## Next steps

0. Align the header (desktop, mega menu, dropdown, mobile drawer) with the Figma Header set `1268:15100`
   (decision 0010).
1. Blog: author pages (wait for Figma) or temporary redirects of `/author/…`; RSS feed (`/feed/`,
   `/en/feed/`); full build against WordPress; visual review (mobile is not designed).
2. Astro-owned pages: Home, services (6 categories + sub-services), about, contact, legal.
3. Case studies (`casos` CPT, taxonomies tipo_de_caso/sector/area/servicio/target), hosting + rebuild
   webhook, contact email provider, draft previews.
4. Migration: 78 ES posts + EN translations, authors, categories, Yoast meta, inline images. Production posts
   are Gutenberg blocks inside an Elementor single template; their TL;DR/FAQs come from ACF (Dynamic Content
   for Elementor): confirm field names match "Artículos Insights". Redirects: `/category/contenido/` →
   `/insights/`, `/category/seo/` → SEO service page, hidden default categories, Yoast sitemaps, author pages,
   feeds if not kept.
5. Before launch: link checker `failOnBrokenLinks: true`; decide the per-service CPTs (`agencia-seo`, …);
   service pages use the light header.

## Open minor issues

- `/en/web-developement/` typo kept from production URLs.
