# Content model

Where each piece of content lives, and the WordPress fields Astro depends on.

## Who decides

WordPress content-model decisions (fields, taxonomies, menus, where content lives) belong to the tech lead
(Albert): propose a recommended option and ask. ACF field groups are created and edited by the tech lead in
the ACF Pro UI. Editors manage content, not structure.

## Where content lives

- **WordPress** manages only: blog posts, authors, categories, case studies (planned), navigation menus and
  the ACF fields listed below.
- **Astro** owns everything else: Home, services, about, contact, legal pages and landings (copy in Astro,
  3 languages):
  - page copy: `src/content/` (e.g. `contact.ts`, `clients.ts`);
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
| ACF "CTA" | `Post.cta { eyebrow title text }` |
| ACF "Menú: imagen de categoría" | `MenuItem.megaMenu { image { node { … } } imagePosition }` |
| Menus | `menuItems(where: { location: PRIMARY\|FOOTER\|LEGAL, language })` |

## ACF field groups

Spec (field names, types, GraphQL names, WPML settings): `docs/wordpress/acf.md`.

- JSON copies in `wordpress/acf-json/` (author profile, CTA, menu item image). "Artículos Insights" exists
  only in WordPress (tech lead's group).

## Planned (not built yet)

Each item needs the tech lead's decision before it is implemented.

- **Case studies**: `casos` custom post type with taxonomies `tipo_de_caso`, `sector`, `area`, `servicio`,
  `target` (as in production), plus the CTA group (add the post type to its location). Route `cases`
  (`/casos/`, `/ca/casos/`, `/en/cases/`) is already in the route map.
- **Service pages** (6 categories + sub-services): built in Astro (decision 0002) with copy in
  `src/content/`. Whether production's per-service custom post types (`agencia-seo`, …) are kept is still to
  be decided before launch.
- **Author pages** (`/author/…`): waiting for the Figma design; until then, temporary redirects are an option.

## Menus

Spec (locations, items per language, mega-menu images): `docs/wordpress/menus.md`.

- Three locations (`primary`, `footer`, `legal`), one menu per language.
- Items are **custom links** with relative paths (leading and trailing slash, `/ca/…` `/en/…` prefixes).
  Don't use WPML menu sync.
