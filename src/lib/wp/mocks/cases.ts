/**
 * TEMPORARY case studies, used with every data source until the `casos` post type exists in WordPress
 * (decision 0017, docs/roadmap.md phase 5). Real cases from production (www.vilax.es): title, slug and featured
 * image; the sectors use the names of the Home sectors (src/content/home.ts). Newest first.
 */
import type { Locale } from '../../../i18n/config';

type MockCase = {
  image: { src: string; width: number; height: number };
  text: Record<Locale, { slug: string; title: string; sector: string }>;
};

const MEDIA = 'https://www.vilax.es/wp-content/uploads/2026';

export const mockCases: MockCase[] = [
  {
    image: { src: `${MEDIA}/10/mantas-ezcaray-VILAX.webp`, width: 1822, height: 863 },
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
    image: { src: `${MEDIA}/10/Ronkari-ftd.webp`, width: 1254, height: 1254 },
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
    image: { src: `${MEDIA}/09/LANCINA_Proyecto-Web-01_banner.webp`, width: 1024, height: 1024 },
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
    image: { src: `${MEDIA}/11/proyecto-torregra-VILAX-4.webp`, width: 2048, height: 1155 },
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
    image: { src: `${MEDIA}/10/jm-cableados-VILAX-scaled.webp`, width: 2560, height: 1707 },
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
