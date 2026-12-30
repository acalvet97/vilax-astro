/**
 * TEMPORARY case studies, used with every data source until the `casos` post type exists in WordPress
 * (decision 0017, docs/roadmap.md phase 5). Real cases from production (www.vilax.es): title, slug and featured
 * image; the sectors use the names of the Home sectors (src/content/home.ts). Newest first.
 */
import type { Locale } from '../../../i18n/config';
import jmCableados from './images/case-jm-cableados.webp';
import lancina from './images/case-lancina.webp';
import mantasEzcaray from './images/case-mantas-ezcaray.webp';
import packaging from './images/case-packaging.webp';
import torregra from './images/case-torregra.webp';

type MockCase = {
  image: ImageMetadata;
  text: Record<Locale, { slug: string; title: string; sector: string }>;
};

export const mockCases: MockCase[] = [
  {
    image: mantasEzcaray,
    text: {
      es: {
        slug: 'mantas-ezcaray-una-experiencia-digital-fiel-a-cada-detalle-del-diseno',
        title: 'Mantas Ezcaray: una experiencia digital fiel a cada detalle del diseño',
        sector: 'Retail y eCommerce',
      },
      ca: {
        slug: 'mantas-ezcaray-una-experiencia-digital-fidel-a-cada-detall-del-disseny',
        title: 'Mantas Ezcaray: una experiència digital fidel a cada detall del disseny',
        sector: 'Retail i eCommerce',
      },
      en: {
        slug: 'mantas-ezcaray-a-digital-experience-faithful-to-every-detail-of-the-design',
        title: 'Mantas Ezcaray: a digital experience faithful to every detail of the design',
        sector: 'Retail and eCommerce',
      },
    },
  },
  {
    image: packaging,
    text: {
      es: {
        slug: 'proyecto-de-packaging-diseno-de-ediciones-limitadas',
        title: 'Proyecto de Packaging: Diseño de Ediciones Limitadas',
        sector: 'Alimentación',
      },
      ca: {
        slug: 'projecte-de-packaging-disseny-dedicions-limitades',
        title: 'Projecte de Packaging: Disseny d’Edicions Limitades',
        sector: 'Alimentació',
      },
      en: {
        slug: 'limited-edition-packaging-design-project',
        title: 'Limited Edition Packaging Design Project',
        sector: 'Food',
      },
    },
  },
  {
    image: lancina,
    text: {
      es: {
        slug: 'curtidos-lancina-rebranding-para-una-curtiembre-con-historia',
        title: 'Curtidos LANCINA: rebranding para una curtiembre con historia',
        sector: 'Servicios profesionales',
      },
      ca: {
        slug: 'curtidos-lancina-rebranding-per-a-una-adoberia-amb-historia',
        title: 'Curtits LANCINA: rebranding per a una adoberia amb història',
        sector: 'Serveis professionals',
      },
      en: {
        slug: 'curtidos-lancina-rebranding-for-a-historic-tannery',
        title: 'Curtidos LANCINA: rebranding for a historic tannery',
        sector: 'Professional services',
      },
    },
  },
  {
    image: torregra,
    text: {
      es: {
        slug: 'torregra-una-nueva-web-para-comunicar-experiencia-y-soluciones-de-aislamiento',
        title: 'Torregra: una nueva web para comunicar experiencia y soluciones de aislamiento',
        sector: 'Servicios profesionales',
      },
      ca: {
        slug: 'torregra-una-nova-web-per-comunicar-experiencia-i-solucions-daillament',
        title: 'Torregra: una nova web per comunicar experiència i solucions d’aïllament',
        sector: 'Serveis professionals',
      },
      en: {
        slug: 'torregra-a-new-website-for-sharing-expertise-and-insulation-solutions',
        title: 'Torregra: a new website for sharing expertise and insulation solutions',
        sector: 'Professional services',
      },
    },
  },
  {
    image: jmCableados,
    text: {
      es: {
        slug: 'jm-cableados-una-web-tecnica-para-conectar-industria-y-soluciones-a-medida',
        title: 'JM Cableados: una web técnica para conectar industria y soluciones a medida',
        sector: 'Industria',
      },
      ca: {
        slug: 'jm-cableados-una-web-tecnica-per-connectar-industria-i-solucions-a-mida',
        title: 'JM Cableados: una web tècnica per connectar indústria i solucions a mida',
        sector: 'Indústria',
      },
      en: {
        slug: 'jm-cableados-a-technical-website-for-connecting-industry-and-custom-solutions',
        title: 'JM Cableados: a technical website for connecting industry and custom solutions',
        sector: 'Industry',
      },
    },
  },
];
