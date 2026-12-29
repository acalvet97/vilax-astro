/**
 * Home page copy.
 *
 * - ES: approved Figma page (Home, 2233:2353). SEO title and description: production (www.vilax.es).
 * - CA and EN: production's translation where it still matches the Spanish text. Needs translation review:
 *   `about.eyebrow`, `about.clients` (not on production) and `about.title` and `about.text[0]` (production's text,
 *   shortened like the Spanish one).
 */
import type { Locale } from '../i18n/config';

type HomeContent = {
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    /** One sentence per line. */
    title: string[];
    lead: string;
    contactCta: string;
    casesCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    /** One item per paragraph. */
    text: string[];
    cta: string;
    /** Text above the client logos. */
    clients: string;
  };
};

export const homeContent: Record<Locale, HomeContent> = {
  es: {
    seo: {
      title: 'VILAX | Agencia de Marketing Digital',
      description:
        'En VILAX unimos estrategia, creatividad y ejecución para ayudar a empresas a crecer con una presencia digital sólida, coherente y rentable.',
    },
    hero: {
      eyebrow: 'Agencia de Marketing Digital',
      title: ['Te hacemos crecer.', 'Crecemos contigo.'],
      lead: 'Impulsamos el crecimiento digital de tu negocio desde una visión 360º.',
      contactCta: 'Agenda una primera reunión',
      casesCta: 'Ver casos de éxito',
    },
    about: {
      eyebrow: 'Quiénes somos',
      title: 'Unimos creatividad, datos y tecnología',
      text: [
        'Acompañamos a empresas que quieren crecer con una presencia digital más sólida, coherente y rentable. Trabajamos desde la estrategia hasta la ejecución: marketing, diseño, desarrollo web, contenidos, campañas y analítica.',
        'No creemos en fórmulas genéricas. Creemos en entender, proponer, medir y evolucionar contigo.',
      ],
      cta: 'Descubre quiénes somos',
      clients: 'Con la confianza de grandes empresas',
    },
  },
  ca: {
    seo: {
      title: 'VILAX | Agència de Marketing Digital',
      description:
        "A VILAX acompanyem empreses que volen créixer amb una presència digital més sòlida, coherent i rendible. Treballem des de l'estratègia fins a l'execució.",
    },
    hero: {
      eyebrow: 'Agència de Marketing Digital',
      title: ['Et fem créixer.', 'Creixem amb tu.'],
      lead: 'Impulsem el creixement digital del teu negoci des d’una visió 360º.',
      contactCta: 'Agenda una primera reunió',
      casesCta: "Veure casos d'èxit",
    },
    about: {
      eyebrow: 'Qui som',
      title: 'Unim creativitat, dades i tecnologia',
      text: [
        'Acompanyem empreses que volen créixer amb una presència digital més sòlida, coherent i rendible. Treballem des de l’estratègia fins a l’execució: marketing, disseny, desenvolupament web, continguts, campanyes i analítica.',
        'No creiem en fórmules genèriques. Creiem en entendre, proposar, mesurar i evolucionar amb tu.',
      ],
      cta: 'Descobreix qui som',
      clients: 'Amb la confiança de grans empreses',
    },
  },
  en: {
    seo: {
      title: 'VILAX | Digital Marketing Agency',
      description:
        'At VILAX, we partner with companies looking to grow through a more robust, consistent, and profitable digital presence. We handle everything from strategy to execution.',
    },
    hero: {
      eyebrow: 'Digital Marketing Agency',
      title: ['We help you grow.', 'We grow with you.'],
      lead: 'We drive your business’s digital growth with a 360° approach.',
      contactCta: 'Schedule an initial meeting',
      casesCta: 'View case studies',
    },
    about: {
      eyebrow: 'Who we are',
      title: 'We combine creativity, data, and technology',
      text: [
        'We support companies that want to grow with a stronger, more consistent, and more profitable digital presence. We work from strategy to execution: marketing, design, web development, content, campaigns, and analytics.',
        'We don’t believe in generic formulas. We believe in understanding, proposing, measuring, and evolving with you.',
      ],
      cta: 'Discover who we are',
      clients: 'Trusted by leading companies',
    },
  },
};
