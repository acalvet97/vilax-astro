/**
 * Images of the mock data, kept in the repo (./images/) so that a build with mock data doesn't depend on
 * www.vilax.es or Gravatar answering.
 *
 * Menus and posts go through the content collections, which only store text: there the mocks put
 * `mockImage('name')` where WordPress puts a URL, and src/lib/ turns it into the file with `resolveImage()`.
 */
const files = import.meta.glob<ImageMetadata>('./images/*.webp', { eager: true, import: 'default' });

/** `src` of an `<Image>`, to spread on it: Astro types local files and URLs separately, so `src` can't be either. */
export type ImageSource = { src: string } | { src: ImageMetadata };

const PREFIX = 'mock-image:';

/** Reference to ./images/<name>.webp, for data that has to be text. */
export const mockImage = (name: string) => `${PREFIX}${name}`;

/** The image file of a mock reference; any other URL (WordPress, Gravatar) is returned as is. */
export function resolveImage(src: string): ImageSource {
  if (!src.startsWith(PREFIX)) return { src };
  const name = src.slice(PREFIX.length);
  const file = files[`./images/${name}.webp`];
  if (!file) throw new Error(`Mock image not found: src/lib/wp/mocks/images/${name}.webp`);
  return { src: file };
}
