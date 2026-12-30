/**
 * Copy of the Insights pages that isn't in WordPress.
 *
 * - ES: Figma, "Insights / Desktop" (2298:3359), "Categoría de Insights / Desktop" (2298:5397) and
 *   "Artículo / Desktop" (2300:4525). There the FAQs have a title about each article; WordPress has no field for it
 *   (tech lead, 2026-12-30), so every article uses the one below.
 * - CA and EN: translated from it (production has no intro). Catalan isn't shown while it has no posts.
 */
import type { Locale } from '../i18n/config';

type BlogContent = {
  /** Text under the title of the list, and its meta description. */
  intro: string;
  /** Title of a category page. */
  categoryTitle: (category: string) => string;
  /** Title of the contact card at the end of the lists, and of the articles without their own. */
  ctaTitle: string;
  article: {
    /** Question for the AI assistants of "Resumir con IA". */
    aiPrompt: (title: string, url: string) => string;
    /** Invitation to add VILAX as a preferred source on Google. */
    source: { title: string; text: string; button: string };
    faqs: { eyebrow: string; title: string };
    /** `cta`: link to every post. */
    related: { eyebrow: string; title: string; cta: string };
  };
};

export const blogContent: Record<Locale, BlogContent> = {
  es: {
    intro: 'Ideas, análisis y aprendizajes de nuestros proyectos de marketing digital.',
    categoryTitle: (category) => `Insights sobre ${category}`,
    ctaTitle: '¿Hablamos de tu proyecto?',
    article: {
      aiPrompt: (title, url) => `Lee ${url} y resume las ideas principales del artículo «${title}» de VILAX.`,
      source: {
        title: '¿Te parece interesante?',
        text: 'Añade VILAX como fuente preferida en Google y encontrarás antes nuestros artículos.',
        button: 'Añadir como fuente',
      },
      faqs: { eyebrow: 'FAQs', title: 'Algunas preguntas frecuentes' },
      related: { eyebrow: 'Insights', title: 'Artículos relacionados', cta: 'Ver todos los artículos' },
    },
  },
  ca: {
    intro: 'Idees, anàlisis i aprenentatges dels nostres projectes de màrqueting digital.',
    categoryTitle: (category) => `Insights sobre ${category}`,
    ctaTitle: 'Parlem del teu projecte?',
    article: {
      aiPrompt: (title, url) => `Llegeix ${url} i resumeix les idees principals de l’article «${title}» de VILAX.`,
      source: {
        title: 'Et sembla interessant?',
        text: 'Afegeix VILAX com a font preferida a Google i trobaràs abans els nostres articles.',
        button: 'Afegir com a font',
      },
      faqs: { eyebrow: 'FAQs', title: 'Algunes preguntes freqüents' },
      related: { eyebrow: 'Insights', title: 'Articles relacionats', cta: 'Veure tots els articles' },
    },
  },
  en: {
    intro: 'Ideas, analysis and knowledge from our digital marketing projects.',
    categoryTitle: (category) => `Insights on ${category}`,
    ctaTitle: 'Shall we talk about your project?',
    article: {
      aiPrompt: (title, url) => `Read ${url} and summarise the main ideas of the VILAX article “${title}”.`,
      source: {
        title: 'Finding this interesting?',
        text: 'Add VILAX as a preferred source on Google and you’ll find our articles sooner.',
        button: 'Add as a source',
      },
      faqs: { eyebrow: 'FAQs', title: 'Some frequently asked questions' },
      related: { eyebrow: 'Insights', title: 'Related articles', cta: 'View all articles' },
    },
  },
};
