/**
 * Navigation menus for components. Menus are managed in WordPress
 * (Appearance → Menus, one per language via WPML) and loaded into the
 * `menus` collection at build time — components only use these helpers.
 */
import { getEntry, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/config';
import { resolveImage, type ImageSource } from './wp/mocks/images';
import type { MenuLocation } from './wp/queries';

export type { MenuLocation };

type StoredMenuItem = CollectionEntry<'menus'>['data']['items'][number];
type StoredMenuImage = NonNullable<StoredMenuItem['image']>;

export type MenuItem = Omit<StoredMenuItem, 'image' | 'children'> & {
  /** Mega-menu image of a service category. */
  image?: Omit<StoredMenuImage, 'src'> & { source: ImageSource };
  children: MenuItem[];
};

export async function getMenu(location: MenuLocation, locale: Locale): Promise<MenuItem[]> {
  const entry = await getEntry('menus', `${location}/${locale}`);
  if (!entry) throw new Error(`Menu "${location}" not found for locale "${locale}".`);
  return entry.data.items.map(withImages);
}

/** Turns the image references of the mock menus into files; WordPress images don't change. */
function withImages({ image, children, ...item }: StoredMenuItem): MenuItem {
  return {
    ...item,
    image: image && { ...image, source: resolveImage(image.src) },
    children: children.map(withImages),
  };
}

/** True when an item has a third level (e.g. Servicios → category → service): rendered as a mega menu. */
export function isMegaItem(item: MenuItem): boolean {
  return item.children.some((child) => child.children.length > 0);
}

/**
 * Service groups (Servicios → categories) from the primary menu. The footer
 * renders them as columns, so services are edited in one place.
 */
export function getServiceGroups(primary: MenuItem[]): MenuItem[] {
  return primary.filter(isMegaItem).flatMap((item) => item.children);
}

/** Whether `item` points to the current page. */
export function isCurrent(item: MenuItem, currentPath: string | undefined): boolean {
  return !!item.href && !item.external && item.href === currentPath;
}

/** Whether `item` or one of its descendants points to the current page. */
export function isActive(item: MenuItem, currentPath: string): boolean {
  return isCurrent(item, currentPath) || item.children.some((child) => isActive(child, currentPath));
}
