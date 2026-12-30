/**
 * Case study helpers. The data is mocked until the `casos` post type exists in WordPress
 * (src/lib/wp/mocks/cases.ts); only this file has to change then.
 */
import type { Locale } from '../i18n/config';
import { getRoutePath } from '../i18n/routes';
import { mockCases } from './wp/mocks/cases';

export type CaseCard = {
  title: string;
  path: string;
  sector: string;
  image: { src: string; width: number; height: number };
};

/** The latest cases of a locale, newest first. */
export async function getRecentCases(locale: Locale, count = 5): Promise<CaseCard[]> {
  return mockCases.slice(0, count).map(({ image, text }) => {
    const { slug, title, sector } = text[locale];
    return { title, sector, image, path: getRoutePath('cases', locale, slug) };
  });
}
