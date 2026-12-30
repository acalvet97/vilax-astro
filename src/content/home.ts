/**
 * Home page copy.
 *
 * - ES: approved Figma page (Home, 2233:2353); the sectors, from its SectorTabs component (2254:1272). From production
 *   (www.vilax.es): SEO title and description, and the text of the areas that Figma shows closed (all but the first).
 * - CA and EN: production's translation where it still matches the Spanish text. Needs translation review:
 *   `about.eyebrow`, `about.clients`, `cases.eyebrow`, `sectors` (not on production), `areas.items.strategyGrowth` (shortened like the
 *   Spanish one, with a mistake fixed in CA), `areas.items.creativeMedia` (mistake fixed in CA) and `about.title` and `about.text[0]` (production's text,
 *   shortened like the Spanish one).
 */
import type { Locale } from '../i18n/config';
import type { RouteKey } from '../i18n/routes';

/** Service areas, in order. The keys are routes (src/i18n/routes.ts). */
export const areaKeys = [
  'strategyGrowth',
  'performanceMarketing',
  'brandExperience',
  'webDevelopment',
  'creativeMedia',
] as const satisfies RouteKey[];

/** Sectors, in order. */
export const sectorKeys = [
  'retail',
  'health',
  'education',
  'hospitality',
  'food',
  'automotive',
  'industry',
  'professional',
] as const;
export type SectorKey = (typeof sectorKeys)[number];

type Item = { title: string; text: string };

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
  areas: {
    eyebrow: string;
    title: string;
    text: string;
    /** Link of every area. */
    cta: string;
    items: Record<(typeof areaKeys)[number], Item>;
  };
  /** The cases themselves: src/lib/cases.ts. */
  cases: { eyebrow: string; title: string; cta: string };
  sectors: { eyebrow: string; title: string; items: Record<SectorKey, Item> };
  /** The logos: src/content/partners.ts. */
  partners: { eyebrow: string };
  /** The posts: src/lib/blog.ts. Not shown in a language without posts (now, Catalan). */
  insights: { eyebrow: string; title: string; cta: string };
  cta: { eyebrow: string; title: string; button: string };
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
    areas: {
      eyebrow: 'Servicios',
      title: 'Nuestro ecosistema de crecimiento digital',
      text: 'Conectamos estrategia, creatividad y tecnología para impulsar negocios que quieren crecer con dirección y resultados reales.',
      cta: 'Más información',
      items: {
        strategyGrowth: {
          title: 'Estrategia y Growth',
          text: 'Crecer no va de estar en todos los canales, sino de saber dónde actuar. Analizamos el punto de partida, detectamos oportunidades y definimos planes de crecimiento claros y medibles.',
        },
        performanceMarketing: {
          title: 'Performance Marketing',
          text: 'El marketing digital solo tiene sentido cuando genera resultados. Creamos estrategias enfocadas en datos, optimización constante y retorno real para maximizar cada euro invertido.',
        },
        brandExperience: {
          title: 'Brand Experience',
          text: 'Una marca se construye en cada mensaje, diseño y punto de contacto. En VILAX creamos identidades, narrativas y experiencias de marca pensadas para diferenciar y conectar.',
        },
        webDevelopment: {
          title: 'Desarrollo Web',
          text: 'Estar online no basta si tu presencia digital no impulsa el negocio. Diseñamos webs, ecommerce, landings y plataformas que aportan claridad, eficiencia y nuevas oportunidades.',
        },
        creativeMedia: {
          title: 'Creative Media',
          text: 'El contenido visual debe captar atención y comunicar con intención. Creamos fotografía, vídeo, podcasts, animaciones y experiencias 360 para que tu marca conecte mejor en cada canal.',
        },
      },
    },
    cases: {
      eyebrow: 'Proyectos',
      title: 'Casos de éxito',
      cta: 'Ver todos los casos de éxito',
    },
    sectors: {
      eyebrow: 'Sectores',
      title: 'Soluciones digitales para diferentes sectores',
      items: {
        retail: {
          title: 'Retail y eCommerce',
          text: 'Ayudamos a marcas y comercios a desarrollar sus canales de venta digitales, con experiencias de compra intuitivas y estrategias para captar, convertir y fidelizar clientes.',
        },
        health: {
          title: 'Salud y Belleza',
          text: 'Ayudamos a empresas de salud y belleza a ganar presencia y confianza, con estrategias de marca, comunicación y captación para dar a conocer sus servicios.',
        },
        education: {
          title: 'Educación y formación',
          text: 'Trabajamos con centros educativos y empresas de formación que quieren ganar visibilidad, explicar mejor su propuesta y atraer nuevos alumnos.',
        },
        hospitality: {
          title: 'Restauración y hostelería',
          text: 'Creamos estrategias para restaurantes, hoteles y negocios de hostelería que quieren ganar visibilidad, atraer nuevos clientes y potenciar las reservas.',
        },
        food: {
          title: 'Alimentación',
          text: 'Damos visibilidad a marcas de alimentación y las conectamos con nuevos consumidores, combinando estrategia, branding, contenidos y eCommerce.',
        },
        automotive: {
          title: 'Automoción y movilidad',
          text: 'Reforzamos la presencia digital de empresas de automoción y movilidad con marketing, desarrollo web y contenidos para llegar a nuevos compradores.',
        },
        industry: {
          title: 'Industria',
          text: 'Acompañamos a empresas industriales con marketing B2B, webs corporativas y contenidos especializados que comunican su valor y generan oportunidades.',
        },
        professional: {
          title: 'Servicios profesionales',
          text: 'Ayudamos a empresas de servicios a diferenciarse, transmitir credibilidad y conectar con los clientes adecuados a través de su marca y su web.',
        },
      },
    },
    partners: {
      eyebrow: 'Partners digitales',
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Últimos artículos',
      cta: 'Ver todos los artículos',
    },
    cta: {
      eyebrow: 'Hablemos de tu proyecto',
      title: '¿Hablamos de cómo hacer crecer tu negocio?',
      button: 'Agenda una primera reunión',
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
    areas: {
      eyebrow: 'Serveis',
      title: 'El nostre ecosistema de creixement digital',
      text: 'Connectem estratègia, creativitat i tecnologia per impulsar negocis que volen créixer amb direcció i resultats reals.',
      cta: 'Més informació',
      items: {
        strategyGrowth: {
          title: 'Estratègia i Growth',
          text: 'Créixer no va d’estar a tots els canals, sinó de saber on actuar. Analitzem el punt de partida, detectem oportunitats i definim plans de creixement clars i mesurables.',
        },
        performanceMarketing: {
          title: 'Performance Marketing',
          text: 'El marketing digital només té sentit quan genera resultats. Creem estratègies enfocades en dades, optimització constant i retorn real per maximitzar cada euro invertit.',
        },
        brandExperience: {
          title: 'Brand Experience',
          text: 'Una marca es construeix a cada missatge, disseny i punt de contacte. A VILAX creem identitats, narratives i experiències de marca pensades per diferenciar i connectar.',
        },
        webDevelopment: {
          title: 'Desenvolupament Web',
          text: 'Estar en línia no és suficient si la teva presència digital no impulsa el negoci. Dissenyem webs, ecommerce, landings i plataformes que aporten claredat, eficiència i noves oportunitats.',
        },
        creativeMedia: {
          title: 'Creative Media',
          text: 'El contingut visual ha de captar atenció i comunicar amb intenció. Creem fotografia, vídeo, podcasts, animacions i experiències 360 perquè la teva marca connecti millor a cada canal.',
        },
      },
    },
    cases: {
      eyebrow: 'Projectes',
      title: 'Casos d’èxit',
      cta: 'Veure tots els casos d’èxit',
    },
    sectors: {
      eyebrow: 'Sectors',
      title: 'Solucions digitals per a diferents sectors',
      items: {
        retail: {
          title: 'Retail i eCommerce',
          text: 'Ajudem marques i comerços a desenvolupar els seus canals de venda digitals, amb experiències de compra intuïtives i estratègies per captar, convertir i fidelitzar clients.',
        },
        health: {
          title: 'Salut i Bellesa',
          text: 'Ajudem empreses de salut i bellesa a guanyar presència i confiança, amb estratègies de marca, comunicació i captació per donar a conèixer els seus serveis.',
        },
        education: {
          title: 'Educació i formació',
          text: 'Treballem amb centres educatius i empreses de formació que volen guanyar visibilitat, explicar millor la seva proposta i atraure nous alumnes.',
        },
        hospitality: {
          title: 'Restauració i hostaleria',
          text: 'Creem estratègies per a restaurants, hotels i negocis d’hostaleria que volen guanyar visibilitat, atraure nous clients i potenciar les reserves.',
        },
        food: {
          title: 'Alimentació',
          text: 'Donem visibilitat a marques d’alimentació i les connectem amb nous consumidors, combinant estratègia, branding, continguts i eCommerce.',
        },
        automotive: {
          title: 'Automoció i mobilitat',
          text: 'Reforcem la presència digital d’empreses d’automoció i mobilitat amb marketing, desenvolupament web i continguts per arribar a nous compradors.',
        },
        industry: {
          title: 'Indústria',
          text: 'Acompanyem empreses industrials amb marketing B2B, webs corporatives i continguts especialitzats que comuniquen el seu valor i generen oportunitats.',
        },
        professional: {
          title: 'Serveis professionals',
          text: 'Ajudem empreses de serveis a diferenciar-se, transmetre credibilitat i connectar amb els clients adequats a través de la seva marca i el seu web.',
        },
      },
    },
    partners: {
      eyebrow: 'Partners digitals',
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Últims articles',
      cta: 'Veure tots els articles',
    },
    cta: {
      eyebrow: 'Parlem del teu projecte',
      title: 'Parlem de com fer créixer el teu negoci?',
      button: 'Agenda una primera reunió',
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
    areas: {
      eyebrow: 'Services',
      title: 'Our ecosystem of digital growth',
      text: 'We connect strategy, creativity, and technology to drive businesses that want to grow with direction and real results.',
      cta: 'More information',
      items: {
        strategyGrowth: {
          title: 'Strategy & Growth',
          text: 'Growth isn’t about being on every channel, but about knowing where to focus your efforts. We analyze your starting point, identify opportunities, and define clear and measurable growth plans.',
        },
        performanceMarketing: {
          title: 'Performance Marketing',
          text: 'Digital marketing only makes sense when it delivers results. We create strategies focused on data, continuous optimization, and real returns to maximize every euro invested.',
        },
        brandExperience: {
          title: 'Brand Experience',
          text: 'A brand is built through every message, design, and touchpoint. At VILAX, we create brand identities, narratives, and experiences designed to set brands apart and connect with their audience.',
        },
        webDevelopment: {
          title: 'Web Development',
          text: 'Being online isn’t enough if your digital presence doesn’t drive business. We design websites, e-commerce platforms, landing pages, and other platforms that deliver clarity, efficiency, and new opportunities.',
        },
        creativeMedia: {
          title: 'Creative Media',
          text: 'Visual content must capture attention and communicate with purpose. We create photography, video, podcasts, animations, and 360 experiences to help your brand connect better across every channel.',
        },
      },
    },
    cases: {
      eyebrow: 'Projects',
      title: 'Case studies',
      cta: 'View all case studies',
    },
    sectors: {
      eyebrow: 'Sectors',
      title: 'Digital solutions for different sectors',
      items: {
        retail: {
          title: 'Retail and eCommerce',
          text: 'We help brands and retailers develop their digital sales channels, with intuitive shopping experiences and strategies to attract, convert, and retain customers.',
        },
        health: {
          title: 'Health and Beauty',
          text: 'We help health and beauty companies gain presence and trust, with branding, communication, and acquisition strategies that make their services known.',
        },
        education: {
          title: 'Education and training',
          text: 'We work with schools and training companies that want to gain visibility, explain their offering better, and attract new students.',
        },
        hospitality: {
          title: 'Restaurants and hospitality',
          text: 'We create strategies for restaurants, hotels, and hospitality businesses that want to gain visibility, attract new customers, and boost bookings.',
        },
        food: {
          title: 'Food',
          text: 'We give food brands visibility and connect them with new consumers, combining strategy, branding, content, and eCommerce.',
        },
        automotive: {
          title: 'Automotive and mobility',
          text: 'We strengthen the digital presence of automotive and mobility companies with marketing, web development, and content to reach new buyers.',
        },
        industry: {
          title: 'Industry',
          text: 'We support industrial companies with B2B marketing, corporate websites, and specialized content that communicate their value and generate opportunities.',
        },
        professional: {
          title: 'Professional services',
          text: 'We help service companies stand out, convey credibility, and connect with the right clients through their brand and website.',
        },
      },
    },
    partners: {
      eyebrow: 'Digital partners',
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Latest articles',
      cta: 'View all articles',
    },
    cta: {
      eyebrow: 'Let’s talk about your project',
      title: 'Shall we talk about how to grow your business?',
      button: 'Schedule an initial meeting',
    },
  },
};
