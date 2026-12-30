# Roadmap

Project status and next steps. Update it when a step is done or plans change.

## Status (2026-12-30)

The site is being rebuilt on the new Figma file "VILAX ASTRO" (decision 0014). What was built before (header, blog,
contact) works, but follows the previous design until its phase below.

Done (merged into `main`, previous design):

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

Pending translation review: CA and EN of Home (`src/content/home.ts`) and Webs Corporativas
(`src/content/services/corporate-websites.ts` and `index.ts`) and Paid Media (`paid-media.ts`), listed in each file's comment.

Pending in WordPress (tech lead): real categories on the test posts, TL;DR/FAQs/author on the EN test post,
Yoast title separator `|`, fill CTA fields.

## Next steps

Small pull requests, one branch each. Every phase deletes the components and styles it replaces, after checking that
nothing imports them. Node IDs: `docs/design-system.md`.

1. **Foundation**: tokens with three modes and text styles, focus ring (0015), Button, IconTile, header with mega menu
   and drawer (0016), footer, new `ui/` components, shared scripts for carousels and automatic motion.
   - Done: tokens, text styles, focus ring, Button, IconTile, header with mega menu and mobile menu, footer, static `ui/`
     components (TextLink, BackLink, Eyebrow, Tag, FilterTag, PlayButton, Checkbox, SectionHeading), Accordion,
     Carousel, shared scripts for carousels (`carousel.ts`) and automatic motion (`auto-motion.ts`).
2. **Home**: its sections, CasesCarousel (mock cases until phase 5), InsightsCarousel, CtaBanner.
   - Done: HomeHero, HomeAbout, ClientLogos (also on Contact), HomeAreas, HomeSectors (photos of 4 sectors missing),
     CasesCarousel (5 production cases as mock data, `src/lib/wp/mocks/cases.ts`), PartnerRow,
     InsightsCarousel (hidden in Catalan, which has no posts), CtaBanner. All sections built.
3. **Services**: Servicio and Área templates. First Webs Corporativas and Paid Media (approved copy in
   Figma) and Performance Marketing (production copy: its Figma text is a template example), then the other services
   and areas by area, with production copy.
   - Done: Servicio template (`ServicePage.astro`) with Webs Corporativas and Paid Media. Next: Performance Marketing
     (Área template).
4. **Insights and Contact** (Insights goes before the rest of phase 3): list, category and article with the new design (InsightsCarousel in the article;
   delete `ArchivePostCard`), author pages (new), search, CtaCard (delete `ArticleCtaBanner` and `map-dots.svg`); Contact
   with the new form. RSS feed (`/feed/`, `/en/feed/`) and a full build against WordPress.
   - Done: list and category pages, without the search field; CtaCard (not on the article yet). Next: article, then author
     pages and search.
5. **Cases** (0017): post type and fields in WordPress (tech lead), `src/lib/cases.ts` reading them instead of the mocks
   (and those paths out of `planned-pages.ts`), then listing with filters and the two templates.
6. **Locations** (0018): post type, taxonomies and fields in WordPress (tech lead), import of the production content,
   template.
7. **Pages waiting for an approved design**: About, Trabaja con nosotros, legal pages, 404.
8. **Migration**: 78 ES posts + EN translations, authors, categories, Yoast meta, inline images. Production posts
   are Gutenberg blocks inside an Elementor single template; their TL;DR/FAQs come from ACF (Dynamic Content
   for Elementor): confirm field names match "Artículos Insights". Check the counts first: on 2026-12-29 the production
   sitemap also lists Catalan posts. Redirects: `/category/contenido/` → `/insights/`, `/category/seo/` → SEO service
   page, hidden default categories, Yoast sitemaps, feeds if not kept, `/en/web-developement/…` →
   `/en/web-development/…` (production typo, fixed in the new site).
9. **Before launch**: hosting + rebuild webhook, contact email provider, draft previews;
   `src/integrations/planned-pages.ts` empty (every linked page built, or its link removed); every URL in the
   production sitemaps exists or redirects.

## Open questions

Decide before the phase in brackets:

- [4] WordPress fields for the FAQ title of an article and the author's quote; where "Añadir como fuente" links to.
- [6] About 34 production URLs in `motion-graphics`, `videomarketing` and `fotografia-marketing` don't look like
  locations: keep or redirect.

## To fix or add in Figma

None of these block the code: for menus, contact details and texts the owners in AGENTS.md → Sources of truth win.

- Footer: "Estrategia y Growth" appears twice and Brand Experience is missing; "Producto Digital" vs "Desarrollo Web"
  elsewhere; year 2025; content wider than the 1440px container. In code the columns come from the WordPress menu, the year is
  automatic and the width follows Figma.
- Address: "C/ Sant Climent 34" (footer) vs "Ctra. de Sant Climent, 34" (Contacto). The code uses
  `src/config/site.ts`.
- Paid Media: the photos are web design mockups (one is also the cover of the video, and is on Webs Corporativas too); the code
  uses production's, of ad campaigns. As on Webs Corporativas, the answers of the closed questions come from
  production and CtaBanner uses the title of Home.
- Artículo: H3 uses `t-heading-xs`, but Foundations says article H3 is `t-heading-sm` (the code follows Foundations).
- MobileMenu: only drawn on light, but Home is dark (the code follows the page); "Servicios" has no sign that it opens a
  submenu (the code adds a chevron).
- CarouselNav: no hover, and no example of the counter at the end of the track. AccordionItem and AreaItem: no hover for
  the toggle (the code turns it accent).
- Foundations → "Movimiento automático" says it stops on touch: add that this is only for interactive elements.
- HomeHero: which way each column moves and how fast (the code moves them in opposite directions, one loop per
  minute). On tablet the wall ends 16px before the container (the code fills it).
- HomeSectors: no photo for Educación, Automoción, Industria and Servicios profesionales (gray box, also in the code);
  the mobile frame has shorter texts for two sectors (the code uses those of SectorTabs).
- PartnerRow: the desktop row needs 1232px, so it doesn't fit between 1025px and about 1330px (the code keeps the moving
  row there); no speed for the moving row (40px per second in the code); four logos are light PNGs shown dark with a
  blend mode (dark files in the code); some logos are cropped, like River (better files pending, for
  `src/assets/partners/` too).
- Webs Corporativas: at 768 and 390 the space between ServiceList and CasesCarousel is `section-space-md` twice, but both
  are white, as on desktop, where it is `sm` (the code uses `sm` everywhere). The answers of the closed questions aren't
  in Figma (production's in the code). CtaBanner shows its own title (the code uses the one of Home).
- ServiceVideo: no design for the video while it plays (the YouTube player takes the place of the cover).
- PostCard: on hover the title also turns `text-subtle` in the code, like CaseCard; the component only changes the arrow.
- LogoTile: Re-Read is no longer shown on the site; the Nestlé logo is stretched (the code keeps its proportions); Wolf
  Group, Instituto Rubí, Interflon, Ajuntament de Sant Boi, ProteinK,
  Radhe Shyam and Tgt rotate on the site but have no tile.
- Missing: open mega menu and mobile submenus, form sending and success states, empty results of search and filters.
