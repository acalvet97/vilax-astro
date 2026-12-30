/**
 * Paid Media (service page).
 *
 * - ES: approved Figma page (2212:2125). From production (www.vilax.es): SEO title and description, the FAQ answers
 *   that Figma shows closed (all but the first), the video and the photos (Figma has web design mockups).
 * - CA and EN: production's translation, shortened like the Spanish text where Figma shortens it; EN in American
 *   spelling, like the other pages. Needs translation review: `hero.text`, `includes`, `about.text`, `process`,
 *   `approach` and `faq.items[0]`.
 */
import image from '../../assets/services/paid-media.webp';
import approachImage from '../../assets/services/paid-media-approach.webp';
import videoCover from '../../assets/services/paid-media-video.jpg';
import { adPartners } from '../partners';
import type { Service } from './types';

export const paidMedia: Service = {
  image,
  approachImage,
  partners: adPartners,
  videoCover,
  content: {
    es: {
      seo: {
        title: 'Agencia Paid Media | VILAX',
        description:
          'Agencia paid media especializada en Google Ads, Meta Ads, TikTok, LinkedIn y Microsoft Ads. Campañas orientadas a resultados reales de negocio.',
      },
      hero: {
        eyebrow: 'Performance Marketing',
        title: 'Agencia Paid Media: Google Ads, Meta Ads y más',
        text: [
          'Diseñamos y gestionamos campañas en Google, Meta, TikTok, LinkedIn y Microsoft Ads. Una campaña bien construida no empieza con el anuncio: empieza con entender el negocio.',
          'Analizamos quién es tu cliente, cómo decide y qué mensaje necesita ver en cada momento. A partir de ahí definimos campañas, plataformas y presupuestos.',
        ],
      },
      includes: {
        eyebrow: '¿En qué plataformas trabajamos?',
        title: 'La elección depende siempre del negocio, el público y el objetivo',
        items: [
          {
            title: 'Google Ads',
            text: 'La referencia para captar demanda activa. Trabajamos Search, Shopping, Display, YouTube y Performance Max según tu negocio y el recorrido de compra.',
          },
          {
            title: 'Meta Ads',
            text: 'Facebook e Instagram para construir audiencias, generar demanda y acompañar al usuario hasta la conversión, tanto en B2B como en B2C.',
          },
          {
            title: 'TikTok Ads',
            text: 'Publicidad nativa, adaptada al formato y al ritmo de la plataforma, para conectar con audiencias jóvenes o en expansión.',
          },
          {
            title: 'LinkedIn Ads',
            text: 'Canal enfocado a B2B, con segmentación por cargo, sector y tamaño de empresa para captar leads cualificados.',
          },
          {
            title: 'Microsoft Ads',
            text: 'Cobertura adicional en el ecosistema Bing, que en ciertos sectores permite captar demanda a menor coste.',
          },
        ],
      },
      about: {
        eyebrow: 'Agencia de Paid Media',
        title: '¿Por qué contratar a VILAX como agencia paid media?',
        text: 'Gestionamos las campañas con visión de negocio, no solo de plataforma. Trabajamos con pymes que lanzan su primera campaña y con marcas nacionales que quieren escalar su inversión, y esa experiencia nos permite anticipar problemas y detectar oportunidades.',
      },
      process: {
        eyebrow: 'Cómo trabajamos',
        title: '¿Cómo trabajamos en VILAX una estrategia paid media?',
        steps: [
          {
            title: 'Punto de partida',
            text: 'Analizamos el negocio y el público, y definimos los objetivos antes de activar ninguna campaña.',
          },
          {
            title: 'Arquitectura de campañas',
            text: 'Construimos la estructura, elegimos las plataformas y repartimos el presupuesto con criterio.',
          },
          {
            title: 'Optimización continua',
            text: 'Desde el lanzamiento ajustamos con datos. Sin automatismos ciegos y sin configurar y olvidar.',
          },
        ],
      },
      approach: {
        eyebrow: 'Nuestro enfoque',
        title: 'Paid Media adaptado a cada negocio',
        text: 'No existe una estrategia válida para todos los sectores ni para todos los momentos. Un e-commerce en fase de lanzamiento necesita una estructura diferente a la de una empresa B2B que quiere captar más leads.',
      },
      video: {
        youtubeId: 'H0YnPj7V_9c',
        quote:
          '“Una campaña no se mide por estar activa, sino por lo que aporta al negocio: datos claros, optimización constante y resultados que justifican cada euro invertido.”',
        speaker: { name: 'Blai Torras', role: 'Marketing Manager' },
      },
      cta: { eyebrow: 'Consigue más resultados' },
      faq: {
        eyebrow: 'Preguntas frecuentes',
        title: 'FAQs sobre Paid Media',
        items: [
          {
            question: '¿Qué es una agencia paid media?',
            answer:
              '<p>Es un equipo especializado en planificar, gestionar y optimizar campañas de publicidad digital de pago para generar tráfico cualificado, leads o ventas.</p>',
          },
          {
            question: '¿El paid media funciona tanto para B2B como para B2C?',
            answer:
              '<p>Sí, aunque la estrategia varía significativamente. En B2C el foco suele estar en la conversión directa y el volumen. En B2B el objetivo es la captación de leads cualificados, los ciclos son más largos y las plataformas más efectivas suelen ser Google Ads y LinkedIn Ads.</p>',
          },
          {
            question: '¿Cuánto presupuesto necesito para empezar con paid media?',
            answer:
              '<p>No existe una cifra mínima universal. Depende del sector, la competencia y el objetivo. Lo que sí es determinante es que el presupuesto esté alineado con los objetivos de negocio y que exista una estructura de campañas que lo rentabilice. En VILAX ayudamos a definir ese punto de partida en función del contexto real de cada empresa.</p>',
          },
          {
            question: '¿En cuánto tiempo se ven resultados con paid media?',
            answer:
              '<p>Las primeras señales de rendimiento suelen aparecer entre las 2 y 4 semanas del lanzamiento. Sin embargo, para que una campaña alcance su punto de optimización real y genere resultados sostenibles, recomendamos un período mínimo de 3 meses de gestión continua.</p>',
          },
        ],
      },
    },
    ca: {
      seo: {
        title: 'Agència Paid Media | VILAX',
        description:
          'Agència de paid media especialitzada en Google Ads, Meta Ads, TikTok, LinkedIn i Microsoft Ads. Campanyes orientades a resultats reals de negoci.',
      },
      hero: {
        eyebrow: 'Performance Marketing',
        title: 'Agència de paid media: Google Ads, Meta Ads i més',
        text: [
          'Dissenyem i gestionem campanyes a Google, Meta, TikTok, LinkedIn i Microsoft Ads. Una campanya ben construïda no comença amb l’anunci: comença entenent el negoci.',
          'Analitzem qui és el teu client, com decideix i quin missatge necessita veure en cada moment. A partir d’aquí definim campanyes, plataformes i pressupostos.',
        ],
      },
      includes: {
        eyebrow: 'En quines plataformes treballem?',
        title: 'L’elecció depèn sempre del negoci, el públic i l’objectiu',
        items: [
          {
            title: 'Google Ads',
            text: 'La referència per captar demanda activa. Treballem Search, Shopping, Display, YouTube i Performance Max segons el teu negoci i el recorregut de compra.',
          },
          {
            title: 'Meta Ads',
            text: 'Facebook i Instagram per construir audiències, generar demanda i acompanyar l’usuari fins a la conversió, tant en B2B com en B2C.',
          },
          {
            title: 'TikTok Ads',
            text: 'Publicitat nativa, adaptada al format i al ritme de la plataforma, per connectar amb audiències joves o en expansió.',
          },
          {
            title: 'LinkedIn Ads',
            text: 'Canal enfocat a B2B, amb segmentació per càrrec, sector i mida d’empresa per captar leads qualificats.',
          },
          {
            title: 'Microsoft Ads',
            text: 'Cobertura addicional a l’ecosistema Bing, que en certs sectors permet captar demanda a un cost més baix.',
          },
        ],
      },
      about: {
        eyebrow: 'Agència de Paid Media',
        title: 'Per què contractar VILAX com a agència paid media?',
        text: 'Gestionem les campanyes amb visió de negoci, no només de plataforma. Treballem amb pimes que llancen la seva primera campanya i amb marques nacionals que volen escalar la seva inversió, i aquesta experiència ens permet anticipar problemes i detectar oportunitats.',
      },
      process: {
        eyebrow: 'Com treballem',
        title: 'Com treballem a VILAX una estratègia de paid media?',
        steps: [
          {
            title: 'Punt de partida',
            text: 'Analitzem el negoci i el públic, i definim els objectius abans d’activar cap campanya.',
          },
          {
            title: 'Arquitectura de campanyes',
            text: 'Construïm l’estructura, triem les plataformes i repartim el pressupost amb criteri.',
          },
          {
            title: 'Optimització contínua',
            text: 'Des del llançament ajustem amb dades. Sense automatismes cecs i sense configurar i oblidar.',
          },
        ],
      },
      approach: {
        eyebrow: 'El nostre enfocament',
        title: 'Paid Media adaptat a cada negoci',
        text: 'No hi ha cap estratègia vàlida per a tots els sectors ni per a tots els moments. Un e-commerce en fase de llançament necessita una estructura diferent de la d’una empresa B2B que vol captar més leads.',
      },
      video: {
        youtubeId: 'Hm-k5Lz7Eq0',
        quote:
          '“Una campanya no es mesura per estar activa, sinó pel que aporta al negoci: dades clares, optimització constant i resultats que justifiquen cada euro invertit.”',
        speaker: { name: 'Blai Torras', role: 'Marketing Manager' },
      },
      cta: { eyebrow: 'Aconsegueix més resultats' },
      faq: {
        eyebrow: 'Preguntes freqüents',
        title: 'FAQs sobre Paid Media',
        items: [
          {
            question: 'Què és una agència de paid media?',
            answer:
              '<p>És un equip especialitzat a planificar, gestionar i optimitzar campanyes de publicitat digital de pagament per generar trànsit qualificat, leads o vendes.</p>',
          },
          {
            question: 'El paid media funciona tant per a B2B com per a B2C?',
            answer:
              '<p>Sí, tot i que l’estratègia varia significativament. En B2C, el focus acostuma a estar en la conversió directa i el volum. En B2B, l’objectiu és la captació de leads qualificats, els cicles són més llargs i les plataformes més efectives solen ser Google Ads i LinkedIn Ads.</p>',
          },
          {
            question: 'Quin pressupost necessito per començar amb paid media?',
            answer:
              '<p>No hi ha una xifra mínima universal. Depèn del sector, la competència i l’objectiu. El que sí que és determinant és que el pressupost estigui alineat amb els objectius de negoci i que hi hagi una estructura de campanyes que el faci rendible. A VILAX ajudem a definir aquest punt de partida segons el context real de cada empresa.</p>',
          },
          {
            question: 'En quant temps es veuen resultats amb paid media?',
            answer:
              '<p>Els primers senyals de rendiment solen aparèixer entre les 2 i 4 setmanes posteriors al llançament. Tot i això, perquè una campanya arribi al seu punt real d’optimització i generi resultats sostenibles, recomanem un període mínim de 3 mesos de gestió continuada.</p>',
          },
        ],
      },
    },
    en: {
      seo: {
        title: 'Paid Media Agency | VILAX',
        description:
          'Paid media agency specializing in Google Ads, Meta Ads, TikTok, LinkedIn, and Microsoft Ads. Campaigns focused on real business results.',
      },
      hero: {
        eyebrow: 'Performance Marketing',
        title: 'Paid Media Agency: Google Ads, Meta Ads and more',
        text: [
          'We design and manage campaigns on Google, Meta, TikTok, LinkedIn, and Microsoft Ads. A well-built campaign doesn’t start with the ad: it starts with understanding the business.',
          'We analyze who your customer is, how they make decisions, and what message they need to see at any given moment. From there, we define campaigns, platforms, and budgets.',
        ],
      },
      includes: {
        eyebrow: 'Which platforms do we work with?',
        title: 'The choice always depends on the business, the audience, and the objective',
        items: [
          {
            title: 'Google Ads',
            text: 'The go-to platform for capturing active demand. We work with Search, Shopping, Display, YouTube, and Performance Max depending on your business and the buying journey.',
          },
          {
            title: 'Meta Ads',
            text: 'Facebook and Instagram to build audiences, generate demand, and guide users through to conversion, in both B2B and B2C.',
          },
          {
            title: 'TikTok Ads',
            text: 'Native advertising, adapted to the format and pace of the platform, to connect with younger or growing audiences.',
          },
          {
            title: 'LinkedIn Ads',
            text: 'A B2B-focused channel, with segmentation by job title, industry, and company size to capture qualified leads.',
          },
          {
            title: 'Microsoft Ads',
            text: 'Additional coverage in the Bing ecosystem, which can capture demand at a lower cost in certain sectors.',
          },
        ],
      },
      about: {
        eyebrow: 'Paid Media Agency',
        title: 'Why choose VILAX as your paid media agency?',
        text: 'We manage campaigns with a business perspective, not just a platform perspective. We work with SMEs launching their first campaign and with national brands that want to scale their investment, and that experience allows us to anticipate problems and identify opportunities.',
      },
      process: {
        eyebrow: 'How we work',
        title: 'How do we approach a paid media strategy at VILAX?',
        steps: [
          {
            title: 'Starting point',
            text: 'We analyze the business and the audience, and define the objectives before activating any campaign.',
          },
          {
            title: 'Campaign architecture',
            text: 'We build the structure, choose the platforms, and allocate the budget with sound judgment.',
          },
          {
            title: 'Continuous optimization',
            text: 'From launch, we adjust based on data. No blind automation and no set-and-forget approach.',
          },
        ],
      },
      approach: {
        eyebrow: 'Our approach',
        title: 'Paid Media tailored to each business',
        text: 'There is no single strategy that works for every sector or every stage. An e-commerce in its launch phase needs a different structure from a B2B company looking to capture more leads.',
      },
      video: {
        youtubeId: 'A8Zu6KmBFDk',
        quote:
          '“A campaign is not measured by being active, but by what it contributes to the business: clear data, constant optimization, and results that justify every euro invested.”',
        speaker: { name: 'Blai Torras', role: 'Marketing Manager' },
      },
      cta: { eyebrow: 'Get better results' },
      faq: {
        eyebrow: 'Frequently asked questions',
        title: 'FAQs about Paid Media',
        items: [
          {
            question: 'What is a paid media agency?',
            answer:
              '<p>It is a team specialized in planning, managing, and optimizing paid digital advertising campaigns to generate qualified traffic, leads, or sales.</p>',
          },
          {
            question: 'Does paid media work for both B2B and B2C?',
            answer:
              '<p>Yes, although the strategy varies significantly. In B2C, the focus is usually on direct conversion and volume. In B2B, the goal is to generate qualified leads, decision cycles are longer, and the most effective platforms are often Google Ads and LinkedIn Ads.</p>',
          },
          {
            question: 'What budget do I need to start with paid media?',
            answer:
              '<p>There is no universal minimum budget. It depends on the sector, competition, and objective. What matters most is that the budget is aligned with the business goals and supported by a campaign structure designed to make it profitable. At VILAX, we help define that starting point based on the real context of each company.</p>',
          },
          {
            question: 'How long does it take to see results with paid media?',
            answer:
              '<p>The first signs of performance usually appear between 2 and 4 weeks after launch. However, for a campaign to reach its real optimization point and generate sustainable results, we recommend a minimum period of 3 months of continuous management.</p>',
          },
        ],
      },
    },
  },
};
