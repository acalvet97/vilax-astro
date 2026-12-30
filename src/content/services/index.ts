/**
 * Service pages: one file per service, plus the texts that every service page shares.
 * To add one: its file, its key here and its route in src/i18n/routes.ts (same key).
 */
import type { Locale } from '../../i18n/config';
import type { RouteKey } from '../../i18n/routes';
import { corporateWebsites } from './corporate-websites';
import type { Service } from './types';

export const services = { corporateWebsites } satisfies Partial<Record<RouteKey, Service>>;
export type ServiceKey = keyof typeof services;

/**
 * ES: approved Figma page (Webs Corporativas, 2212:920). CA and EN of `button`: production. Needs translation review:
 * CA and EN of `cases`.
 */
export const serviceShared: Record<Locale, { button: string; cases: { eyebrow: string; title: string } }> = {
  es: { button: 'Cuéntanos tu proyecto', cases: { eyebrow: 'Casos', title: 'Proyectos recientes' } },
  ca: { button: 'Explica’ns el teu projecte', cases: { eyebrow: 'Casos', title: 'Projectes recents' } },
  en: { button: 'Tell us about your project', cases: { eyebrow: 'Case studies', title: 'Recent projects' } },
};
