/**
 * Copy of the Insights pages that isn't in WordPress.
 *
 * - ES: Figma, "Insights / Desktop" (2298:3359) and "Categoría de Insights / Desktop" (2298:5397).
 * - CA and EN: translated from it (production has no intro). Catalan isn't shown while it has no posts.
 */
import type { Locale } from '../i18n/config';

type BlogContent = {
  /** Text under the title of the list, and its meta description. */
  intro: string;
  /** Title of a category page. */
  categoryTitle: (category: string) => string;
  /** Title of the contact card at the end of the lists. */
  ctaTitle: string;
};

export const blogContent: Record<Locale, BlogContent> = {
  es: {
    intro: 'Ideas, análisis y aprendizajes de nuestros proyectos de marketing digital.',
    categoryTitle: (category) => `Insights sobre ${category}`,
    ctaTitle: '¿Hablamos de tu proyecto?',
  },
  ca: {
    intro: 'Idees, anàlisis i aprenentatges dels nostres projectes de màrqueting digital.',
    categoryTitle: (category) => `Insights sobre ${category}`,
    ctaTitle: 'Parlem del teu projecte?',
  },
  en: {
    intro: 'Ideas, analysis and knowledge from our digital marketing projects.',
    categoryTitle: (category) => `Insights on ${category}`,
    ctaTitle: 'Shall we talk about your project?',
  },
};
