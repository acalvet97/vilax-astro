# Roadmap

Project status and next steps. Update it when a step is done or plans change.

## Status (2026-12-18)

Done (merged into `main`):

- Foundation: tokens, layout, i18n route map, WordPress loaders + mocks, SEO component, link checker.
- Header (mega menu, mobile drawer, language switcher), footer.
- Blog: archive + article (TOC, TL;DR, FAQs + JSON-LD, CTA band, related insights).
- Contact page + form (Astro Action; email provider pending).
- `components/site/`: AiLinks (`getAiLinks(locale, prompt)` + `footerAiPrompt`), SocialLinks (Remix icons).
- Figma component library steps 1–4 (Basics, Small parts, Combined parts, Sections), code aligned with them
  (PRs #6, #8).
- Agent harness: AGENTS.md, `docs/`, decision records, new Figma file "VILAX WEB ASTRO" (PRs #9–#11);
  doc gaps, tooling and shared MCP configs (PRs #12–#15); project skills (decision 0011, PR #16), tested at
  levels 1–4 (`.claude/skills/EVALS.md`, PRs #16–#23). Feedback loops: shared Claude Code permissions, token lint
  (decision 0012), CI with a weekly WordPress build, failing link checker (decision 0013), Claude Code hooks
  (PRs #24–#28).
- Wrapper max width 1440px (PR #10). Logo 136px on desktop (PR #17). Windows-safe lockfile (PR #18).

Pending in WordPress (tech lead): real categories on the test posts, TL;DR/FAQs/author on the EN test post,
Yoast title separator `|`, fill CTA fields.

## Next steps

0. Align the header (desktop, mega menu, dropdown, mobile drawer) with the Figma Header set `1268:15100`
   (decision 0010). Waiting for the header redesign in Figma. Known bug: at 1025px the Contact button and
   the language switcher overflow by ~40px (the page scrolls sideways).
1. Blog: author pages (wait for Figma) or temporary redirects of `/author/…`; RSS feed (`/feed/`,
   `/en/feed/`); full build against WordPress; visual review (mobile is not designed).
2. Astro-owned pages: Home, services (6 categories + sub-services), about, contact, legal.
3. Case studies (`casos` CPT, taxonomies tipo_de_caso/sector/area/servicio/target), hosting + rebuild
   webhook, contact email provider, draft previews.
4. Migration: 78 ES posts + EN translations, authors, categories, Yoast meta, inline images. Production posts
   are Gutenberg blocks inside an Elementor single template; their TL;DR/FAQs come from ACF (Dynamic Content
   for Elementor): confirm field names match "Artículos Insights". Redirects: `/category/contenido/` →
   `/insights/`, `/category/seo/` → SEO service page, hidden default categories, Yoast sitemaps, author pages,
   feeds if not kept, `/en/web-developement/…` → `/en/web-development/…` (production typo, fixed in the new
   site).
5. Before launch: `src/integrations/planned-pages.ts` empty (every linked page built, or its link removed); decide the per-service CPTs (`agencia-seo`, …);
   service pages use the light header.

## Open minor issues

- Large buttons are 51.2px tall vs 53px in Figma: Figma counts the 1px border in the size, `Button.astro` draws
  it as an inset ring. Affects every button: decide which one is right.
- `text-muted` (#414141 in Figma, #5a5a5a in code) and `t-heading-sm` line height (1.32 in Figma, 1.2 in code):
  confirm the right values with design, then align the tokens or Figma.
- Figma "Trabaja con nosotros" (2034:8489): the "Experiencia" field shows "Teléfono de contacto" as placeholder.
