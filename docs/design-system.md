# Design system

**Figma is the source of truth for visual design** (decision 0003): no style in code that isn't in Figma
(variables, `t-*` text styles, components). When a value is missing in Figma, flag it and add it to Figma
first. The coding rules that follow from it are in `docs/conventions.md`.

## Figma file

File **`lGA43mUhbfRsDzOPQpNZfS` ("VILAX WEB ASTRO")**:
https://www.figma.com/design/lGA43mUhbfRsDzOPQpNZfS/VILAX-WEB-ASTRO. Always work with this file. It started
on 2026-12-14 as a clone of "VILAX WEB 2026" (`g5P0oB7Hi3HO2zHTx7bV11`, now outdated: don't use it) and
will change. The clone kept the node IDs below (checked 2026-12-14); if one is not found, search by name.

The file also has the legacy page "Estils" `312:598` (don't use) and "Dissenys en procés" `0:1` (work in
progress, not approved for implementation).

**Pages**: designs "Dissenys per maquetar · Sistema" `2034:684` · Components · Basics `2122:2` ·
Small parts `2122:3` · Combined parts `2122:4` · Sections `16:2`.

**Variables**: collections Color, Paleta, Tipografía (Desktop/Mobile), Espaciado (Desktop/Mobile), Bordes,
Opacidad (`opacity-hover` VariableID:2133:3); bg hover tokens VariableID:2133:4 / 2133:5.

**Component library** (levels: each one only uses the levels above it; building blocks `Name/Item` stay
next to their parent; `#id` = component property):

- **Basics** (no library component inside): `Icon/<remix-name>` (Icons section 2123:2), Logo set 2123:62,
  Button 2124:27 (Label#2124:0; Style × Size × Surface × State), NavLink 2125:35 (Label#2125:0,
  Chevron#2125:9).
- **Small parts** (one element using Basics): Pill 2129:87, PaginationItem 2129:100, SocialTile 2134:16
  (Icon#2134:0), AiTile 2129:117 (Icon#2129:16), AuthorByline 2142:11, FaqItem 2141:59 (Question#2141:0,
  Answer#2141:9), FormField 2130:66 (Label#2130:0, Value#2130:7), Checkbox 2130:83 (Label#2130:21),
  MegaMenu/Tab 2143:47 (Label#2143:0), MegaMenu/Link 2143:68 (Label#2143:7), MegaMenu/SeeAll 2143:93
  (Label#2143:14), DrawerItem 2143:141 (Label#2143:19, Chevron#2143:30).
- **Combined parts** (groups of parts): LanguageSwitcher 2129:76 (+ /Option 2129:53), PostCard 2142:35,
  TableOfContents 2142:42 (+ /Item 2142:39), ContactForm 2151:2699.
- **Sections** (full-width blocks): Header 1268:15100 (Surface × Display Desktop/Mobile), Header/MegaMenu
  2150:109, Header/Dropdown 2150:129, Header/Drawer 2150:289 (Surface × Level), Footer 1428:2349,
  CtaBanner 2151:211, FaqSection 2151:2633, ClientLogos 2151:2672.

**Designs**: ArchivoBlog 2034:3381, ArtículoBlog v3.3 2034:823, Contact_dk_v3 2034:8559.

## Working in Figma (Plugin API)

- Build components bound to the existing variables and text styles; the library is built step by step, with
  the tech lead's review at each step.
- Pass the resolved variable value as the fallback color in `setBoundVariableForPaint` (a black fallback can
  render black).
- `setProperties` on an INSTANCE_SWAP with the component it already shows resets nested overrides: create
  fresh instances instead.
- Overriding `textCase` or `textDecoration` detaches the text style (`t-label` already includes uppercase).

## Figma ↔ code components

| Figma component (level) | Code |
|---|---|
| `Icon/<remix-name>` (Basics) | `<Icon name="ri:<remix-name>" />` (astro-icon) |
| Logo (Basics) | `layout/Logo.astro` |
| Button (Basics) | `ui/Button.astro` |
| NavLink (Basics) | link classes in `layout/Header.astro` + `navigation/MenuLink.astro` |
| Pill (Small parts) | `blog/TagList.astro` |
| PaginationItem (Small parts) | `blog/Pagination.astro` |
| SocialTile, AiTile (Small parts) | `ui/IconTile.astro` (used by `site/SocialLinks.astro`, `site/AiLinks.astro`) |
| AuthorByline (Small parts) | `blog/AuthorByline.astro` |
| FaqItem (Small parts) | `ui/FaqAccordion.astro` (used by `blog/Faqs.astro`, `sections/FaqSection.astro`) |
| FormField (Small parts) | `contact/FormField.astro` |
| Checkbox (Small parts) | inline in `contact/ContactForm.astro` |
| MegaMenu/Tab, /Link, /SeeAll (Small parts) | `layout/MegaMenu.astro` |
| DrawerItem (Small parts) | `layout/MobileDrawer.astro` |
| LanguageSwitcher (Combined parts) | `layout/LanguageSwitcher.astro` |
| PostCard (Combined parts) | `blog/PostCard.astro` |
| TableOfContents (Combined parts) | `blog/TableOfContents.astro` |
| ContactForm (Combined parts) | `contact/ContactForm.astro` |
| Header, Header/Dropdown (Sections) | `layout/Header.astro` |
| Header/MegaMenu (Sections) | `layout/MegaMenu.astro` |
| Header/Drawer (Sections) | `layout/MobileDrawer.astro` |
| Footer (Sections) | `layout/Footer.astro` |
| CtaBanner, FaqSection, ClientLogos (Sections) | `sections/CtaBanner.astro`, `sections/FaqSection.astro`, `sections/ClientLogos.astro` |

When a Figma component is added or renamed, update this table (and the code component name).

## Tokens

Defined in `src/styles/tokens.css` (Figma variables); Tailwind defaults are reset.

- **Colors**: text (`text`, `text-muted`, `text-subtle`, `text-inverse`, `text-inverse-muted`,
  `text-on-accent`), backgrounds (`bg`, `bg-alt`, `bg-highlight`, `bg-inverse`, `bg-inverse-alt`, hover:
  `bg-alt-hover`, `bg-inverse-alt-hover`), `accent`, borders (`border`, `border-strong`, `border-inverse`,
  `border-inverse-strong`).
- **Spacing**: `0`, `3xs`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl` … `7xl` (Desktop/Mobile modes in Figma).
- **Text styles**: `t-display-xl/lg/sm`, `t-heading-xl/lg/md/sm`, `t-lead`, `t-body-lg/md/sm`, `t-label`,
  `t-label-sm`, `t-caption`.
- **Other**: `radius-full`, `border-width-default`/`-thick`, `opacity-hover`.
- **Breakpoints**: `md` 768px (tablet gutter), `lg` 1025px (desktop). Figma has Desktop and Mobile only.
- **Motion** (code practice, not in Figma yet): color transitions 200ms (buttons 300ms); client logo fades
  800ms every 2s; everything respects reduced motion.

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

- **Header**: follows the **Figma Header** set (`1268:15100`, decision 0010). The current code was built
  replicating production and still has to be aligned with Figma (see `docs/roadmap.md`). Today: sticky; logo
  108/124/136px (136 = Figma Logo); segmented language switcher `ES · CA · EN` (same height as the medium
  Contact button); dark by default (text `text-inverse`, as the Figma Header), **light on blog, contact and
  service pages** (`headerSurface="light"`; colors in `header-theme.ts`). Mega menu: category tabs (hover/click/arrow keys), services, "Ver …", 4:5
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
