# Design system

**Figma is the source of truth for visual design**: no style in code that isn't in Figma (variables, `t-*`
text styles, components). The coding rules that follow from it are in `docs/conventions.md`.

## Figma file

File `g5P0oB7Hi3HO2zHTx7bV11` ("VILAX WEB 2026"):

- **Designs**: page "Dissenys per maquetar · Sistema".
- **Component library**:
  - "Components · Basics": no library component inside (icons, Logo, Button, NavLink).
  - "· Small parts": one element using Basics (Pill, PaginationItem, tiles, AuthorByline, FaqItem,
    FormField, Checkbox, mega-menu/drawer items).
  - "· Combined parts": groups of parts (LanguageSwitcher, PostCard, TableOfContents, ContactForm).
  - "· Sections": full-width blocks built from parts (Header set 1268:15100 — Surface × Display
    Desktop/Mobile — with Header/MegaMenu, Header/Dropdown, Header/Drawer; Footer 1428:2349; CtaBanner;
    FaqSection; ClientLogos).
  - Building blocks (`Name/Item`) stay next to their parent.

## Foundations

- **Agreed Figma decisions** (2026-11-09): focus = hover look, no outline (custom `hover` variant in
  `global.css`); form fields/checkbox: `border-border` at rest, `border-border-strong` on focus; hover
  backgrounds use `bg-alt-hover` / `bg-inverse-alt-hover`; dimmed hover = `opacity-(--opacity-hover)`.
- **Tokens** (`src/styles/tokens.css`): Figma variables collection, Geist font. Tailwind defaults are reset;
  `--spacing-0` exists so zero utilities (`inset-0`, `top-0`, `min-h-0`) are generated.
- **Text styles**: always the project `t-*` utilities, no fluid type (production uses clamp(); Figma will be
  aligned later).
- **Layout**: `wrapper` (max width `--wrapper-max` in `global.css`), gutter 1/2/4rem (mobile / ≥768px /
  ≥1025px; Figma `layout-gutter` Mobile 16 / Desktop 64, no tablet mode); `lg` = 1025px;
  `--header-height` 5rem (80px, as Figma) at every width (used by the header, drawer, sticky TOC and heading
  `scroll-margin-top`).

## Components and sections (current implementation)

- **Header** currently replicates **production**: sticky; logo 108/124/136px (136 = Figma Logo);
  segmented language switcher `ES · CA · EN` (same height as the medium Contact button); dark by default
  (text `text-inverse`, as the Figma Header), **light on blog and service pages** (`headerSurface="light"`;
  colors in `header-theme.ts`). Mega menu: category tabs (hover/click/arrow keys), services, "Ver …", 4:5
  image with crop position from ACF. ≤1024px: left drawer with level navigation, "Volver", scroll lock,
  CTA "Hablemos de tu proyecto".
- **Footer**: Figma design; service columns come from the `primary` menu's Servicios subtree + `footer` menu
  ("About") + `legal` menu; same logo size as the header; social tiles and "Ask AI" buttons in
  `components/site/`.
- **Blog** (Figma ArchivoBlog 2034:3381, ArtículoBlog v3.3 2034:823): archive with category pills and
  2-column cards; article with categories, reading time, author byline (Gravatar, optimized at build),
  TOC from h2 (12px between items, sticky below the header, scrolls if too tall), TL;DR, Prose content,
  FAQ accordion + `FAQPage` JSON-LD, **CtaBanner**, related insights (same category first). No featured images.
- **CtaBanner** is shared: articles (and cases later) pass ACF copy (default copy `cta.*` in `ui.ts` when
  empty; button fixed → Contact); Astro pages pass their own copy.
- **Contact** (Figma Contact_dk_v3 2034:8559): static page; the form posts to the `contact` Astro Action.
  Kept simple on purpose: honeypot + server validation only, no captcha until spam shows up. Email provider
  not chosen: `lib/contact/notify.ts` prints to the terminal in dev and fails (form shows the email address)
  in production. Client logos: 10 production PNGs, 4 slots, slots change in shuffled rounds every 2s (800ms
  fades; static with reduced motion). FAQs: production ES copy, CA/EN translated (pending review). Map:
  lazy-loaded Google Maps embed.
