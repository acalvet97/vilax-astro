---
name: vilax-create-page
description: "Create a new Astro-owned VILAX page in es, ca and en from an approved Figma frame. Not for blog posts, authors, categories or case studies (WordPress), one section of an existing page (vilax-implement-figma) or copy changes. Triggers: 'crea la página Sobre nosotros', 'añade la página de servicios', 'nueva página legal', 'create the about page'. Covers translated slugs, copy, template, route files, SEO and hreflang, then validates the assembled page."
---

# VILAX create page

Build a static page owned by Astro (not WordPress), in es (root), ca (`/ca/`) and en (`/en/`). This skill
follows `docs/workflows.md` → "Add an Astro page" and owns the final validation of the whole page.

Rules: `docs/conventions.md` (Pages and copy, SEO), `docs/architecture.md` (Routes, SEO), decision 0002 (what
lives in WordPress), `docs/workflows.md` → "Findings and visual review".

## 1. Gate

- Approved Figma frame for the page in page "Dissenys per maquetar · Sistema" `2034:684` (desktop and mobile, or
  agreed responsive behavior). None → stop: pages without a design are not built.
- The page is Astro-owned (not blog, author, category, case study: decision 0002).
- Check `docs/roadmap.md` and `gh pr list` for overlapping work.
- Restate the criteria in a few lines (page, Figma frame, sections, locales, SEO) and proceed.

## 2. Route

- If the page exists on www.vilax.es, use its production slugs per language (keeps SEO). Find them on the
  production site (language switcher, or the page in each language) and state the source in your message.
- New slugs (page not in production, or production slug unclear) need the developer's approval: propose es/ca/en
  slugs and wait.
- Add the route key to `src/i18n/routes.ts` (it may already exist: `about`, `privacy`…).

## 3. Copy

- `src/content/<page>.ts`, typed, `Record<Locale, …>` (model: `src/content/contact.ts`): every text of the page
  plus `seo.title` and `seo.description` per locale.
- Top comment: where the copy comes from (Figma, production, translated by whom).
- Copy that exists only in one language: take production's translation if there is one; otherwise flag it in
  the report ("needs translation: …"). Don't present machine translations as final copy.
- Interface strings shared with other pages go in `src/i18n/ui.ts`, site info in `src/config/site.ts`.

## 4. Sections and template

- List the frame's sections. For each, check the Figma ↔ code table in `docs/design-system.md`: existing sections
  (CtaBanner, FaqSection, ClientLogos…) are reused with props.
- New or changed sections: run `vilax-implement-figma` in **delegated mode** for each (implementation only). Collect
  their mapping tables and Figma gaps.
- Assemble `src/templates/<Page>Page.astro` (model: `src/templates/ContactPage.astro`):
  - `type Props = { locale: Locale }`; doc comment with the Figma frame name and node ID and the section order.
  - `BaseLayout` with `locale`, `title` and `description` from the copy, `alternates={getRouteAlternates('<key>')}`,
    and `headerSurface` as the Figma frame shows it.
  - One `<h1>`; heading levels follow the structure. JSON-LD in the `head` slot when the page has FAQs
    (`buildFaqJsonLd()`) or other structured data.

## 5. Route files

One thin file per locale, rendering the template (model: `src/pages/contacto.astro`):

- `src/pages/<es-slug>.astro` → `<XPage locale="es" />`
- `src/pages/ca/<ca-slug>.astro` → `locale="ca"`
- `src/pages/en/<en-slug>.astro` → `locale="en"`

## 6. Menus

Don't edit menus (they live in WordPress). If the page needs a menu link, tell the developer exactly what to ask
an editor or the tech lead: menu location, label and URL per language (`docs/wordpress/menus.md`).

## 7. Validate the assembled page

Run once, on the whole page, after all sections are in place:

1. `WP_USE_MOCKS=true npx astro check` and `WP_USE_MOCKS=true npx astro build`; the link checker must not report
   links from or to the new page.
2. Built HTML in `.vercel/output/static/` for each locale (`<slug>/index.html`, `ca/<slug>/index.html`,
   `en/<slug>/index.html`): `<html lang>`, `<title>`, meta description, canonical (own URL, trailing slash),
   hreflang alternates to the three locales plus `x-default`, one `<h1>`, JSON-LD if expected.
3. Visual review loop on the full page, at most **3 cycles**: `vilax-visual-review` (viewports from
   `docs/workflows.md`, longest locale for overflow) → fix blocking and major findings → rebuild → review again.
   After 3 cycles, stop and report what is left.
4. Docs: `docs/architecture.md` → Routes if the route map changed, `docs/design-system.md` for new components,
   `docs/roadmap.md` if a step is done.

## 8. Report

```md
## New page: <name> (<es> · <ca> · <en>)

Figma: <frame> (<id>) · Slugs: <source: production / approved>
Files: <list>
Validation: astro check … · build … · link checker … · HTML per locale: lang/title/description/canonical/hreflang ✓/✗
Visual review: <verdict>, <N> cycles; remaining findings: …
Figma gaps: … · Needs translation: … · Menu links to request: …
```
