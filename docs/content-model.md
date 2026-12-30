# Content model

Where each piece of content lives, and the WordPress fields Astro depends on.

## Who decides

WordPress content-model decisions (fields, taxonomies, menus, where content lives) belong to the tech lead
(Albert): propose a recommended option and ask. ACF field groups are created and edited by the tech lead in
the ACF Pro UI. Editors manage content, not structure.

## Where content lives

- **WordPress** manages only: blog posts, authors, categories, case studies and location pages (both planned),
  navigation menus and the ACF fields listed below.
- **Astro** owns everything else: Home, services, about, contact, and legal pages (copy in Astro,
  3 languages):
  - page copy: `src/content/` (e.g. `contact.ts`, `clients.ts`); where new copy comes from: AGENTS.md → Sources of truth;
  - UI strings and default copy: `src/i18n/ui.ts`;
  - site info (address, email, phone, social links, "Ask AI" prompt): `src/config/site.ts`;
  - logo, language switcher and Contact CTA are fixed in Astro, not in menus.

## GraphQL contract

Astro reads these fields at build time. Renaming them in WordPress breaks the build.

| Source | GraphQL |
|---|---|
| Yoast (WPGraphQL Yoast SEO) | `seo { title metaDesc metaRobotsNoindex opengraphImage schema { raw } }` |
| WPML | `language { code }`, `translations { slug language { code } }` |
| ACF "Perfil de autor" | `User.authorProfile { jobTitle linkedinUrl }` (photo = Gravatar `avatar { url foundAvatar }`) |
| ACF "Artículos Insights" (tech lead's group) | `Post.postFields { tldr faqs { tituloFaq textFaq } }` (aliased to question/answer) |
| ACF "CTA" | `Post.cta { title }` (its eyebrow and text aren't read any more) |
| ACF "Menú: imagen de categoría" | `MenuItem.megaMenu { image { node { … } } imagePosition }` |
| Menus | `menuItems(where: { location: PRIMARY\|FOOTER\|LEGAL, language })` |

## ACF field groups

Spec (field names, types, GraphQL names, WPML settings): `docs/wordpress/acf.md`.

- JSON copies in `wordpress/acf-json/` (author profile, CTA, menu item image). "Artículos Insights" exists
  only in WordPress (tech lead's group).

## Planned (not built yet)

Each item needs the tech lead's decision before it is implemented.

- **Case studies** (decision 0017): `casos` custom post type with a template field (`visual` / `articulo`) and taxonomies `tipo_de_caso`, `sector`, `area`, `servicio`,
  `target` (as in production), plus the CTA group (add the post type to its location). Route `cases`
  (`/casos/`, `/ca/casos/`, `/en/cases/`) is already in the route map.
- **Service pages** (5 areas + their services): built in Astro (decision 0002) with copy in `src/content/`.
- **Location pages** (decision 0018): one post type with taxonomies service and city (parent term = zone), replacing
  production's per-service post types (`agencia-seo`, …). Fields: hero title and text, local block (title, text,
  image), FAQs, CTA title, URL override, Yoast.
- **Author pages** (`/author/…`): the template is designed; built in phase 4 of the roadmap.

## Menus

Spec (locations, items per language, mega-menu images): `docs/wordpress/menus.md`.

- Three locations (`primary`, `footer`, `legal`), one menu per language.
- Items are **custom links** with relative paths (leading and trailing slash, `/ca/…` `/en/…` prefixes).
  Don't use WPML menu sync.
