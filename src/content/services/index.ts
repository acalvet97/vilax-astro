/**
 * Service pages: one file per service, plus the texts that every service page shares.
 * To add one: its file, its key here and its route in src/i18n/routes.ts (same key).
 */
import type { Locale } from '../../i18n/config';
import type { RouteKey } from '../../i18n/routes';
import { corporateWebsites } from './corporate-websites';
import { paidMedia } from './paid-media';
import type { Service } from './types';

export const services = { corporateWebsites, paidMedia } satisfies Partial<Record<RouteKey, Service>>;
export type ServiceKey = keyof typeof services;

type ServiceShared = {
  button: string;
  cases: { eyebrow: string; title: string };
  /** Text next to the partner logos. */
  partners: string;
};

/**
 * ES: approved Figma pages (Webs Corporativas, 2212:920; `partners`, Paid Media, 2212:2125). CA and EN of `button`:
 * production. Needs translation review: CA and EN of `cases` and `partners`.
 */
export const serviceShared: Record<Locale, ServiceShared> = {
  es: {
    button: 'Cuéntanos tu proyecto',
    cases: { eyebrow: 'Casos', title: 'Proyectos recientes' },
    partners: 'Partners certificados',
  },
  ca: {
    button: 'Explica’ns el teu projecte',
    cases: { eyebrow: 'Casos', title: 'Projectes recents' },
    partners: 'Partners certificats',
  },
  en: {
    button: 'Tell us about your project',
    cases: { eyebrow: 'Case studies', title: 'Recent projects' },
    partners: 'Certified partners',
  },
};
