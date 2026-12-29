/**
 * Header color modes (Figma Header 12:214): light on every page, dark only on Home
 * (decision 0016). Only design tokens.
 *
 *            dark                      light
 * surface    bg-inverse / text-inverse bg / text
 * muted      text-inverse-subtle       text-subtle
 * hover/open text-inverse-subtle       text-muted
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
  /** Hover / "open" color of nav links and buttons. */
  hoverMuted: string;
  /** Muted items (tabs, mega links) turn to the main color on hover. */
  hoverFg: string;
  selectedFg: string;
  currentFg: string;
};

/**
 * Label of a menu link inside a `group`: the current page gets a line under the text
 * (NavLink State=Current). The transparent line keeps the text in place.
 */
export const menuLabelClass = '-mb-px border-b border-transparent group-aria-[current=page]:border-current';

export function headerTheme(surface: HeaderSurface): HeaderTheme {
  return surface === 'dark'
    ? {
        surface: 'bg-bg-inverse text-text-inverse focus-ring-inverse',
        border: 'border-border-inverse',
        muted: 'text-text-inverse-subtle',
        hoverMuted: 'hover:text-text-inverse-subtle aria-expanded:text-text-inverse-subtle',
        hoverFg: 'hover:text-text-inverse',
        selectedFg: 'aria-selected:text-text-inverse',
        currentFg: 'aria-[current=page]:text-text-inverse',
      }
    : {
        surface: 'bg-bg text-text focus-ring-base',
        border: 'border-border',
        muted: 'text-text-subtle',
        hoverMuted: 'hover:text-text-muted aria-expanded:text-text-muted',
        hoverFg: 'hover:text-text',
        selectedFg: 'aria-selected:text-text',
        currentFg: 'aria-[current=page]:text-text',
      };
}
