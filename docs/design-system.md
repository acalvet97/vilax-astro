# Design system

**Figma is the source of truth for visual design** (decisions 0003 and 0014): no style in code that isn't in
Figma (variables, `t-*` text styles, components). When a value is missing in Figma, flag it and add it to Figma
first. The coding rules that follow from it are in `docs/conventions.md`.

Figma decides the design only. Texts, menus, contact details, URLs and data have other owners: AGENTS.md → Sources of
truth.

> **Migration in progress** (`docs/roadmap.md` → Next steps). This doc describes the new design. Code that hasn't
> been migrated yet still follows the previous Figma file: bring it to this doc, don't copy its styles.

## Figma file

File **`ApPqvsOYopHJrV7zmD39IF` ("VILAX ASTRO")**:
https://www.figma.com/design/ApPqvsOYopHJrV7zmD39IF/VILAX-ASTRO. It is the only design file to work with. Earlier files
("VILAX WEB ASTRO", "VILAX WEB 2026") are obsolete, and so are their node IDs. If a node ID below is not found,
search by name.

| Page | Node | Contents |
|---|---|---|
| Foundations | `9:140` | Color, type, spacing, grid, borders and focus, usage rules (documented on the canvas, in Spanish) |
| Atoms | `9:141` | Smallest components and icons |
| Molecules | `9:142` | Combinations of atoms |
| Organisms | `9:143` | Full-width sections |
| Templates | `9:144` | Page types filled from data or repeated |
| Pages | `0:1` | Individual pages |
| Explorations | `2172:6` | Only section "01 Vigente · Referencias para desarrollo" `2389:7452` is a reference (table below) |

**Approved for implementation**: everything on Foundations, Atoms, Molecules, Organisms, Templates and Pages, plus
section 01 of Explorations. **Not approved**: the other Explorations sections ("En curso", "Por decidir",
"Material", "Archivo") and components marked "por decidir" (ServicesGrid, ServiceCard, NumberBadge).
**Not needed**: ServicesGrid, ServiceCard, NumberBadge and PartnerStrip `2211:829` won't be built (tech lead, 2026-12-29).
Where a frame shows one of them, leave it out.

**Variables**: collections Primitivos (never used directly), Color, Espaciado, Tipografía (Desktop / Tablet / Mobile
modes) and Bordes.

### Designs

| Design | Desktop (1920) | Mobile (390) |
|---|---|---|
| Home | `2233:2353` | `2233:2810` |
| Servicio (template) | `14:862` | `14:1284` |
| Webs Corporativas | `2212:920` | `2212:1399` |
| Paid Media | `2212:2125` | `2212:2609` |
| Área de servicio (template) | `2218:1472` | `2218:1952` |
| Proyectos | `2264:3721` | `2264:4045` |
| Caso visual (template) | `2262:3721` | `2262:4064` |
| Caso artículo (template) | `2262:4383` | `2262:4723` |
| Insights | `2298:3359` | `2298:4438` |
| Categoría de Insights (template) | `2298:5397` | `2298:5714` |
| Artículo (template) | `2300:4525` | `2300:5753` |
| Autor (template) | `2298:6012` | `2298:6372` |
| Localidad (template) | `2358:5639` | `2358:6877` |
| Contacto | `2264:4344` | `2264:4687` |

Other widths (Explorations, section 01): Home at 1440 `2369:11562`, Home at 768 `2383:7309`, Webs Corporativas at
768 `2383:7975`. Each organism's description in Figma says which variant it uses at 768.

Without an approved design yet: About (two options in Explorations, `2293:1074` and `2293:2731`), Trabaja con
nosotros, legal pages, 404, the open mega menu and mobile submenus (decision 0016).

## Usage rules

From Foundations → "06 Criterios de uso" (`2277:173`). A page that needs to break one is discussed first.

- **Signals**: a plus expands content on the same page; an arrow links to another page (no link, no arrow); a number
  means the order matters (e.g. process steps).
- **Hover**: the primary button goes from accent to black on light surfaces and to white on dark ones. In rows and
  cards with a link only the arrow button changes, to accent (PostListItem also gets a gray background).
  In CaseCard, which has no arrow, only the title changes, to `text-subtle`. PostCard changes both (developer,
  2026-12-30).
- **Black hero and dark header**: Home only.
- **Lists**: the first item has no line above. They are repeaters, without a fixed number of items.
- **Accent** is never used for text.
- **Automatic motion** stops on touch, on mouse over, with focus inside and with `prefers-reduced-motion`. Touch only
  stops it if there is something interactive inside (a link, a button), so not the client logos (tech lead, 2026-12-29).
  No pause button for now (decided 2026-12-29), although WCAG 2.2.2 asks for a way to pause anything that moves longer than
  5 seconds, and touch screens have no hover.
- **Calls to action**: one contact CTA per page.
  - `CtaBanner`: the person is considering working with VILAX (Home, Servicio, Área, Proyectos, Casos, Localidad,
    About). Never next to a black block, except the footer: reorder the sections if they meet. For now every page
    uses the title of Home, not its own from Figma: long ones don't fit next to the mosaic (developer, 2026-12-30).
  - `CtaCard`: reading pages (Insights, Categoría, Artículo, Autor), or an action other than contact, with the
    secondary button.
  - None: Contacto, Trabaja con nosotros, legal pages.
- **CtaMosaic**: the white square never touches the top or bottom edge.
- **Form fields**: FormRow in Contact; FormField (box) for filters and other forms. Never both in one form.

## Figma ↔ code components

"Phase" is the step of `docs/roadmap.md` that builds or restyles the code component.

| Figma component | Code | Phase |
|---|---|---|
| `Icon/<remix-name>` (Atoms) | `<Icon name="ri:<remix-name>" />` (astro-icon) | done |
| Logo `9:451` | `layout/Logo.astro` | 1 |
| Button `10:188` | `ui/Button.astro` | 1 |
| IconTile `10:263` | `ui/IconTile.astro` (used by `site/SocialLinks.astro`, `site/AiLinks.astro`) | 1 |
| NavLink `10:230`, LanguageOption `10:243`, LanguageSwitcher `11:227` | `layout/Header.astro`, `layout/LanguageSwitcher.astro` | 1 |
| FooterLink `11:160`, FooterColumn `11:252` | `layout/Footer.astro` | 1 |
| TextLink `10:197`, BackLink `2322:289`, Eyebrow `10:244`, Tag `10:247`, FilterTag `2297:778`, PlayButton `10:270` | `ui/<Name>.astro` | 1 |
| Checkbox `2156:1480` | `ui/Checkbox.astro` | 1 |
| SectionHeading `11:176` | `ui/SectionHeading.astro` | 1 |
| AccordionItem `11:205`, AreaItem `2232:74` | `ui/Accordion.astro` | 1 |
| CarouselNav `11:206` | `ui/Carousel.astro` | 1 |
| Header `12:214`, MobileMenu `12:215` | `layout/Header.astro`, `layout/MegaMenu.astro`, `layout/MobileDrawer.astro` | 1 |
| Footer `14:836` | `layout/Footer.astro` | 1 |
| HomeHero `2256:3663`, HomeAbout `2256:3704`, HomeAreas `2256:3731`, HomeSectors `2256:3759` (SectorTabs `2254:1272`, SectorItem `2239:241`), PartnerRow `2256:3880` | `sections/<Name>.astro` (new) | 2 |
| CasesCarousel `12:462` (CaseCard `11:242`) | `sections/CasesCarousel.astro`, `cases/CaseCard.astro` | 2 |
| InsightsCarousel `2256:3907` (PostCard `2239:82`) | `sections/InsightsCarousel.astro`, `blog/PostCard.astro` | 2 |
| CtaBanner `14:447` (CtaMosaic `2192:807`) | `sections/CtaBanner.astro`, `sections/CtaMosaic.astro` | 2 |
| LogoTile `10:283` | `sections/ClientLogos.astro` | 2 |
| Hero `12:298`, ServiceList `2180:713` (ServiceListItem `2177:493`; its Link variant not built yet), MediaText `12:513` (ChecklistItem `11:187` not built yet), Process `14:393` (Step `11:183`), ServiceVideo `14:421` (VideoThumb `11:243`, SpeakerCard `11:247`) | `sections/<Name>.astro` | 3 |
| Faqs `14:518` | `sections/FaqSection.astro` | 3 |
| PostListItem `2297:500`, PostListHeader `2311:565` | `blog/<Name>.astro` (Insights and category pages) | 4 |
| AuthorCard `2297:501` | `blog/AuthorCard.astro` (without its link until the author pages exist) | 4 |
| SearchField `2311:656` | `blog/SearchField.astro` (new, not built yet) | 4 |
| Pagination `2297:523` | `blog/Pagination.astro` | 4 |
| ArticleIndex `2328:574` | `blog/ArticleIndex.astro` | 4 |
| CtaCard `2360:1479` | `sections/CtaCard.astro` | 4 |
| ContactForm `2270:1555` (FormRow `2270:104`) | `contact/ContactForm.astro`, `contact/FormRow.astro` (new, replaces `contact/FormField.astro`) | 4 |
| FormField `2157:203` | `ui/FormField.astro` (new, Proyectos filters) | 5 |

When a Figma component is added or renamed, update this table (and the code component name).

## Tokens

Defined in `src/styles/tokens.css` with the Figma variable names; Tailwind defaults are reset. The value of a token
changes with the mode (Desktop / Tablet / Mobile), so components don't switch text styles or spacing per breakpoint.

- **Text colors**: `text`, `text-muted`, `text-subtle`, `text-error`, `text-on-accent`, `text-inverse`,
  `text-inverse-muted`, `text-inverse-subtle`.
- **Backgrounds**: `bg`, `bg-alt`, `bg-inverse`, `bg-inverse-alt`, `bg-inverse-alt-hover`, `accent`.
- **Borders and focus**: `border`, `border-medium`, `border-strong`, `border-control` (fields, 3:1), `border-error`,
  `border-inverse`, `border-inverse-strong`, `focus`, `focus-inverse`.
- **Spacing** (desktop / tablet / mobile px): `3xs` 4, `2xs` 8, `xs` 12, `sm` 16, `md` 20, `lg` 24 (same in all modes),
  `xl` 32/28/28, `2xl` 48/40/32, `3xl` 64/48/40, `4xl` 80/64/48, `5xl` 96/72/56, `6xl` 128/96/64, `7xl` 160/120/80.
- **Section spacing** (above and below each section): `section-space-sm` (= `3xl`) between two sections with the same
  background, `section-space-md` (= `5xl`, the default) when the background changes or there is a dividing line,
  `section-space-lg` (= `7xl`) for highlights.
- **Text styles** (Geist, Regular unless noted. Geist Mono only for data and eyebrows: never in buttons, menus, tags,
  large figures or numbers inside a sentence; px desktop / tablet / mobile):

  | Style | Size | Line height | Tracking | Use |
  |---|---|---|---|---|
  | `t-display-xl` | 84/64/48 | 90% | -5% | Full-width banner title |
  | `t-display-lg` | 68/52/40 | 100% | -4% | Page H1 |
  | `t-heading-xl` | 52/42/34 | 110% | -2% | Section title |
  | `t-heading-md` | 32/28/24 | 120% | 0 | Card or step title |
  | `t-heading-sm` | 24/24/22 | 130% | 0 | Section subtitle, article H3 |
  | `t-heading-xs` | 20 | 132% | 0 | Case title, small titles |
  | `t-body-md` | 18 | 150% | 0 | Lead, quotes, questions |
  | `t-body-sm`, `t-body-sm-medium` | 16 | 150% | 0 | Base text (Medium: emphasis) |
  | `t-label` | 16, uppercase | 120% | 0 | Column titles, mobile menu |
  | `t-nav` | 14, uppercase | 120% | 0 | Main menu, language |
  | `t-button-lg` / `t-button-md` | 16 / 14, Medium, uppercase | 120% | 0 | Large button / small and medium button, links |
  | `t-caption`, `t-caption-medium` | 14 | 120% | 0 | Categories, job titles, notes, table headers (Medium: field labels) |
  | `t-tag` | 12, uppercase | 120% | 0 | Tags |
  | `t-eyebrow` | 12, Geist Mono, uppercase | 120% | 4% | Eyebrow |
  | `t-data-sm`, `t-data-sm-medium` | 14, Geist Mono | 120% | 0 | Dates, reading time, step numbers (Medium: carousel counter) |
  | `t-data-md` | 16, Geist Mono | 150% | 0 | Pagination, article date, figures in tables |

- **Radius**: square corners; `radius-full` only for Tag, FilterTag and small author photos.

## Foundations

- **Layout**: `wrapper` (content max 1440px, `layout-container-max`), gutter 24 / 32 / 48px (mobile / tablet /
  desktop). Desktop grid: 12 columns, 24px gap.
- **Breakpoints**: `md` 768px (Tablet mode), `lg` 1025px (Desktop mode).
- **Focus** (decision 0015): 2px ring, 4px from the element, `focus` on light and `focus-inverse` on dark; on fields
  and checkboxes the ring touches the border. FormRow marks focus with a thicker black bottom line instead.
- **Type**: sizes change at the breakpoints, no fluid type (decision 0006).
- **Motion** (code practice, not in Figma): color transitions 200ms (buttons 300ms). Sectors advance every 5s.
- **Carousels**: desktop shows 2 whole cases, card width `(container - 24) / 2`, or 3 whole articles,
  `(container - 48) / 3`, with the next one peeking; mobile and tablet use 300px cards 12px apart. The
  counter shows the first whole card, and the total at the end of the track; the arrows stop at both ends.

## Working in Figma (Plugin API)

- Build components bound to the existing variables and text styles; library changes are reviewed step by step by the
  tech lead.
- Pass the resolved variable value as the fallback color in `setBoundVariableForPaint` (a black fallback can
  render black).
- `setProperties` on an INSTANCE_SWAP with the component it already shows resets nested overrides: create
  fresh instances instead.
- Overriding `textCase` or `textDecoration` detaches the text style (`t-label`, `t-nav`, `t-tag`, `t-eyebrow` and `t-button-*`
  already include uppercase).
