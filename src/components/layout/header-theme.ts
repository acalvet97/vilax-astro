/**
 * Header color modes, as in production: dark by default, light on blog,
 * cases, archives, authors and 404. Only design tokens.
 *
 *            dark                      light
 * surface    bg-inverse / text-inverse bg / text
 * muted      text-inverse-subtle       text-subtle
 * hover      text-inverse-subtle       text-muted
 * border     border-inverse            border
 * focus      focus-inverse             focus
 * Text colors follow the Figma Header / NavLink components (dark text = text-inverse).
 */
export type HeaderSurface = 'light' | 'dark';

export type HeaderTheme = {
  surface: string;
  border: string;
  /** Color of muted items (tabs, mega links, drawer titles). */
  muted: string;
  /** Hover / current color of the drawer links. */
  drawerLink: string;
  /** Hover / "open" color of nav links and buttons. */
  hoverMuted: string;
  /** Muted items (tabs, mega links) that turn to the main color on hover. */
  hoverFg: string;
  selectedFg: string;
  currentFg: string;
};

export function headerTheme(surface: HeaderSurface): HeaderTheme {
  return surface === 'dark'
    ? {
        surface: 'bg-bg-inverse text-text-inverse focus-ring-inverse',
        border: 'border-border-inverse',
        muted: 'text-text-inverse-subtle',
        drawerLink: 'hover:text-text-inverse-subtle aria-[current=page]:text-text-inverse-subtle',
        hoverMuted: 'hover:text-text-inverse-subtle aria-expanded:text-text-inverse-subtle',
        hoverFg: 'hover:text-text-inverse',
        selectedFg: 'aria-selected:text-text-inverse',
        currentFg: 'aria-[current=page]:text-text-inverse',
      }
    : {
        surface: 'bg-bg text-text focus-ring-base',
        border: 'border-border',
        muted: 'text-text-subtle',
        drawerLink: 'hover:text-text-subtle aria-[current=page]:text-text-subtle',
        hoverMuted: 'hover:text-text-muted aria-expanded:text-text-muted',
        hoverFg: 'hover:text-text',
        selectedFg: 'aria-selected:text-text',
        currentFg: 'aria-[current=page]:text-text',
      };
}
