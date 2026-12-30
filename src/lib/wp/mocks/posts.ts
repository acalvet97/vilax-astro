/**
 * TEMPORARY mock blog data, used only when the data source is 'mock'
 * (see src/lib/wp/source.ts). Raw WPGraphQL shapes, so mocks go through the
 * same normalization as WordPress data. Content based on the Figma
 * "ArtículoBlog" design.
 */
import type { Locale } from '../../../i18n/config';
import type { WpAuthor, WpCategory, WpPost } from '../queries';
import { mockImage } from './images';

const author: WpAuthor = {
  databaseId: 1,
  slug: 'blai',
  name: 'Blai Torras',
  description: 'Marketing Manager en VILAX.',
  avatar: { url: mockImage('author'), foundAvatar: true },
  authorProfile: { jobTitle: 'Marketing Manager', linkedinUrl: null },
  seo: null,
};

/** Without a photo or job title, which are optional. */
const albert: WpAuthor = {
  databaseId: 2,
  slug: 'albert',
  name: 'Albert Calvet',
  description: null,
  avatar: null,
  authorProfile: null,
  seo: null,
};

const ARTICLE_ES = `
<p>En VILAX llevamos años ayudando a empresas a mejorar su posicionamiento. Y si algo hemos notado, es esto: <strong>hay muchísima confusión con los conceptos básicos del dominio</strong>.</p>
<p>Hoy vamos a dejarlo claro. Nada de tecnicismos innecesarios: qué es un subdominio, qué es un subdirectorio y cuándo conviene usar cada uno.</p>
<h2 class="wp-block-heading">Qué es un subdominio (y por qué podrías usar uno)</h2>
<p>Un <strong>subdominio</strong> es como una rama independiente de tu web principal. Funciona como una “miniweb” dentro del mismo dominio, pero con su propia estructura.</p>
<p>Ejemplo típico: blog.tusitio.com o tienda.tusitio.com. Google lo trata como si fuera un sitio separado.</p>
<h2 class="wp-block-heading">Qué es un subdirectorio (y cuándo es la opción ganadora)</h2>
<p>Un <strong>subdirectorio</strong> es simplemente una carpeta dentro de tu dominio principal, como tusitio.com/blog.</p>
<blockquote class="wp-block-quote"><p>Todo lo que pongas aquí hereda la autoridad del dominio raíz.</p><cite>Equipo SEO de VILAX</cite></blockquote>
<h2 class="wp-block-heading">Cuándo usar subdominios: lo bueno, lo malo y lo que nadie te cuenta</h2>
<p>Hay situaciones donde un subdominio tiene todo el sentido del mundo:</p>
<ul class="wp-block-list"><li>Si operas en varios países (es.tusitio.com, fr.tusitio.com)</li><li>Si tienes una app o sistema técnico separado (app.tusitio.com)</li><li>Si haces testing o staging (dev.tusitio.com)</li></ul>
<figure class="wp-block-image size-large"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 708 398'%3E%3Crect width='708' height='398' fill='gainsboro'/%3E%3C/svg%3E" alt="" width="708" height="398"/><figcaption class="wp-element-caption">Imagen de ejemplo, con su pie.</figcaption></figure>
<figure class="wp-block-table"><table class="has-fixed-layout"><thead><tr><th>Estructura</th><th>Autoridad</th><th>Tráfico</th><th>Total</th></tr></thead><tbody><tr><td>Subdominio</td><td>40,2 %</td><td>48,1 %</td><td>19,3 %</td></tr><tr><td>Subdirectorio</td><td>22,3 %</td><td>33,4 %</td><td>Sin datos</td></tr></tbody></table></figure>
<h3 class="wp-block-heading">¿Y para el blog?</h3>
<p>Ahora bien: <strong>olvídate del subdominio para cosas como el blog</strong>. Aunque se puede, es más costoso en términos de SEO.</p>
<h2 class="wp-block-heading">Conclusión: no es blanco o negro, pero sí hay decisiones malas</h2>
<p>Tanto subdominios como subdirectorios <strong>pueden funcionar</strong>. Lo importante es la lógica detrás de tu sitio. <a href="/contacto/">Hablemos</a> si quieres revisarlo.</p>
`;

const ARTICLE_EN = `
<p>At VILAX we have spent years helping companies improve their rankings. And if there is one thing we have noticed, it is this: <strong>there is a lot of confusion about basic domain concepts</strong>.</p>
<h2 class="wp-block-heading">What is a subdomain (and why you might use one)</h2>
<p>A <strong>subdomain</strong> is like an independent branch of your main website, with its own structure.</p>
<h2 class="wp-block-heading">What is a subdirectory (and when it wins)</h2>
<p>A <strong>subdirectory</strong> is simply a folder inside your main domain, such as yoursite.com/blog.</p>
<ul class="wp-block-list"><li>Blog → yoursite.com/blog</li><li>Resources → yoursite.com/resources</li></ul>
<h2 class="wp-block-heading">Conclusion</h2>
<p>Both can work, but <strong>subdirectories are your best friend</strong> for most cases.</p>
`;

const SHORT = (topic: string) => `
<p>Contenido de ejemplo sobre <strong>${topic}</strong>.</p>
<h2 class="wp-block-heading">Introducción</h2>
<p>Texto de ejemplo para el primer apartado del artículo.</p>
<h2 class="wp-block-heading">Claves</h2>
<ol class="wp-block-list"><li>Primera clave</li><li>Segunda clave</li></ol>
`;

const faqsEs = [
  { question: '¿Cambiar de dominio afecta al SEO?', answer: '<p>Sí, si no se hace con redirecciones 301 y un plan de migración. Bien hecho, el impacto es temporal.</p>' },
  { question: '¿Todas las páginas de una web deben indexarse?', answer: '<p>No. Páginas legales, de agradecimiento o duplicadas suelen marcarse como <em>noindex</em>.</p>' },
  { question: '¿Qué pasa si tengo varias versiones del dominio?', answer: '<p>Hay que unificarlas con redirecciones a una única versión canónica.</p>' },
];

const cat = (slug: string, name: string) => ({ slug, name });

const listPost = (
  databaseId: number,
  slug: string,
  title: string,
  day: string,
  category: ReturnType<typeof cat>,
  postAuthor = author,
): WpPost => ({
  databaseId,
  slug,
  title,
  excerpt: `<p>${title}</p>`,
  content: SHORT(title),
  date: `${day}T09:00:00`,
  modified: `${day}T09:00:00`,
  translations: [],
  categories: { nodes: [category] },
  postFields: { tldr: null, faqs: null },
  author: { node: postAuthor },
  seo: null,
});

/** Enough posts for a second page of the list (titles from Figma's Insights page). */
const morePosts: WpPost[] = [
  listPost(107, 'chatgpt-perfiles-empresa', 'ChatGPT lanza perfiles de empresa: la ficha de Google Business llega a la IA', '2026-08-12', cat('marketing', 'Marketing'), albert),
  listPost(108, 'fundamentos-marketing-tradicional-ia', 'Los fundamentos del marketing tradicional en tiempos de la IA', '2026-08-05', cat('marketing', 'Marketing')),
  listPost(109, 'mejores-campanas-black-friday', 'Las mejores campañas de Black Friday de grandes marcas', '2026-07-29', cat('campanas', 'Campañas')),
  listPost(110, 'entidad-de-marca-ia', 'Entidad de marca: por qué la IA te obliga a gestionar tu marca de otra manera', '2026-07-22', cat('marketing', 'Marketing')),
  listPost(111, 'seo-para-ia-2026', 'SEO para IA en 2026: qué funciona según Google (y cómo optimizar para ChatGPT, Gemini y otras IAs)', '2026-07-15', cat('seo', 'SEO'), albert),
  listPost(112, 'que-son-los-instastories', '¿Qué son los Instastories y qué hemos aprendido gestionándolos para marcas reales?', '2026-07-08', cat('contenido', 'Contenido')),
  listPost(113, 'ai-summit-2026', 'AI Summit 2026: de la experimentación a la integración real de la IA', '2026-07-01', cat('tecnologia', 'Tecnología'), albert),
  listPost(114, 'tipos-de-influencers', 'Tipos de influencers: micro, macro o mega, ¿cuál necesita tu marca?', '2026-06-24', cat('contenido', 'Contenido')),
  listPost(115, 'wordpress-agentes-ia', 'WordPress en la era de los agentes de IA: Abilities API, AI Client y MCP', '2026-06-17', cat('tecnologia', 'Tecnología'), albert),
  listPost(116, 'elegir-agencia-marketing-digital', 'Cómo elegir una agencia de marketing digital: claves para acertar con tu elección', '2026-06-10', cat('marketing', 'Marketing')),
  listPost(117, 'automatizaciones-email-ecommerce', '¿Qué automatizaciones de email son imprescindibles en un ecommerce?', '2026-06-03', cat('campanas', 'Campañas')),
  listPost(118, 'wordpress-7-2', 'WordPress 7.2: más margen en el editor y mucho trabajo bajo el capó', '2026-05-27', cat('web', 'Web'), albert),
];

const posts: Record<Locale, WpPost[]> = {
  es: [
    {
      databaseId: 101,
      slug: 'subdominios-vs-subdirectorios-seo',
      title: 'Subdominios vs Subdirectorios: ¿Importa de Verdad Para el SEO?',
      excerpt: '<p>Qué es un subdominio, qué es un subdirectorio y cuándo conviene usar cada uno.</p>',
      content: ARTICLE_ES,
      date: '2026-10-28T09:00:00',
      modified: '2026-10-28T09:00:00',      translations: [{ slug: 'subdomains-vs-subdirectories-seo', language: { code: 'en-us' } }],
      categories: { nodes: [cat('seo', 'SEO')] },
      postFields: {
        tldr: 'Subdominios, subdirectorios, dominios raíz… A veces parece que hay que ser ingeniero para entender cómo organizar bien una web. Y lo peor es que cada experto dice algo distinto.',
        faqs: faqsEs,
      },
      cta: {
        title: '¿Quieres que tu web gane posiciones en Google?',
      },
      author: { node: author },
      seo: null,
    },
    {
      databaseId: 102,
      slug: 'figma-config-2026-diseno-digital',
      title: 'Figma Config 2026: La Revolución del Diseño Digital',
      excerpt: '<p>Lo más destacado de Figma Config.</p>',
      content: SHORT('Figma Config'),
      date: '2026-10-14T09:00:00',
      modified: '2026-10-14T09:00:00',      translations: [],
      categories: { nodes: [cat('tecnologia', 'Tecnología')] },
      postFields: { tldr: null, faqs: null },
      author: { node: author },
      seo: null,
    },
    {
      databaseId: 103,
      slug: 'una-super-noche-vilax-team',
      title: '¡Una super noche para recordar con todo el VILAX Team!',
      excerpt: '<p>Así fue nuestra cena de equipo.</p>',
      content: SHORT('el VILAX Team'),
      date: '2026-09-30T09:00:00',
      modified: '2026-09-30T09:00:00',      translations: [],
      categories: { nodes: [cat('noticias', 'Noticias')] },
      postFields: { tldr: null, faqs: null },
      author: { node: author },
      seo: null,
    },
    {
      databaseId: 104,
      slug: 'direccion-marketing-externa',
      title: '¿Qué pasa cuando contratas una dirección de marketing externa?',
      excerpt: '<p>Qué cambia al contratar una dirección de marketing externa.</p>',
      content: SHORT('la dirección de marketing externa'),
      date: '2026-09-16T09:00:00',
      modified: '2026-09-16T09:00:00',
      translations: [],
      categories: { nodes: [cat('noticias', 'Noticias')] },
      postFields: { tldr: null, faqs: null },
      author: { node: author },
      seo: null,
    },
    {
      databaseId: 105,
      slug: 'estructura-agencia-marketing-digital',
      title: 'Estructura de una agencia de marketing digital: áreas y perfiles profesionales',
      excerpt: '<p>Las áreas y los perfiles de una agencia.</p>',
      content: SHORT('la estructura de una agencia'),
      date: '2026-09-02T09:00:00',
      modified: '2026-09-02T09:00:00',
      translations: [],
      categories: { nodes: [cat('noticias', 'Noticias')] },
      postFields: { tldr: null, faqs: null },
      author: { node: author },
      seo: null,
    },
    {
      databaseId: 106,
      slug: 'campanas-b2b-leads-calidad',
      title: 'Campañas B2B: cómo conseguir leads de calidad y convertirlos en clientes',
      excerpt: '<p>Cómo conseguir leads de calidad.</p>',
      content: SHORT('las campañas B2B'),
      date: '2026-08-19T09:00:00',
      modified: '2026-08-19T09:00:00',
      translations: [],
      categories: { nodes: [cat('seo', 'SEO')] },
      postFields: { tldr: null, faqs: null },
      author: { node: author },
      seo: null,
    },
    ...morePosts,
  ],
  ca: [],
  en: [
    {
      databaseId: 201,
      slug: 'subdomains-vs-subdirectories-seo',
      title: 'Subdomains vs Subdirectories: Does It Really Matter for SEO?',
      excerpt: '<p>What a subdomain is, what a subdirectory is and when to use each.</p>',
      content: ARTICLE_EN,
      date: '2026-10-28T09:00:00',
      modified: '2026-10-28T09:00:00',      translations: [{ slug: 'subdominios-vs-subdirectorios-seo', language: { code: 'es' } }],
      categories: { nodes: [cat('seo-en', 'SEO')] },
      postFields: {
        tldr: 'Subdomains, subdirectories, root domains… Sometimes it feels like you need to be an engineer to organise a website properly.',
        faqs: [{ question: 'Does changing domain affect SEO?', answer: '<p>Yes, unless it is done with 301 redirects and a migration plan.</p>' }],
      },
      author: { node: { ...author, description: 'Marketing Manager at VILAX.' } },
      seo: null,
    },
  ],
};

const categories: Record<Locale, WpCategory[]> = {
  es: [
    { databaseId: 11, slug: 'seo', name: 'SEO', description: null, translations: [{ slug: 'seo-en', language: { code: 'en-us' } }], seo: null },
    { databaseId: 12, slug: 'tecnologia', name: 'Tecnología', description: null, translations: [], seo: null },
    { databaseId: 13, slug: 'noticias', name: 'Noticias', description: null, translations: [], seo: null },
    {
      databaseId: 14,
      slug: 'marketing',
      name: 'Marketing',
      description: 'Estrategia, captación y organización del marketing, explicadas desde nuestros proyectos.',
      translations: [],
      seo: null,
    },
    { databaseId: 15, slug: 'campanas', name: 'Campañas', description: null, translations: [], seo: null },
    { databaseId: 16, slug: 'contenido', name: 'Contenido', description: null, translations: [], seo: null },
    { databaseId: 17, slug: 'web', name: 'Web', description: null, translations: [], seo: null },
  ],
  ca: [],
  en: [{ databaseId: 21, slug: 'seo-en', name: 'SEO', description: null, translations: [{ slug: 'seo', language: { code: 'es' } }], seo: null }],
};

export const getMockPosts = (locale: Locale): WpPost[] => posts[locale];
export const getMockCategories = (locale: Locale): WpCategory[] => categories[locale];
