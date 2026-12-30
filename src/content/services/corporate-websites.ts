/**
 * Webs Corporativas (service page).
 *
 * - ES: approved Figma page (2212:920). From production (www.vilax.es): SEO title and description, the FAQ answers
 *   that Figma shows closed (all but the first) and the video.
 * - CA and EN: production's translation, shortened like the Spanish text where Figma shortens it. Needs translation
 *   review: `hero.text`, `includes`, `about.text`, `process.steps`, `faq.items[0]` and, in CA, `seo.title` (Spanish on
 *   production) and `process.title` (gender fixed).
 */
import image from '../../assets/services/corporate-websites.jpg';
import videoCover from '../../assets/services/corporate-websites-video.jpg';
import type { Service } from './types';

export const corporateWebsites: Service = {
  image,
  videoCover,
  content: {
    es: {
      seo: {
        title: 'Diseño y Desarrollo de Webs Corporativas | VILAX',
        description:
          'En VILAX, diseñamos y desarrollamos webs corporativas alineadas con los objetivos de crecimiento de cada empresa.',
      },
      hero: {
        eyebrow: 'Desarrollo Web',
        title: 'Diseño y Desarrollo de Webs Corporativas',
        text: [
          'Una web corporativa debe explicar quién eres, qué haces y por qué tu empresa es una opción fiable. También debe posicionarte mejor y convertir visitas en oportunidades.',
          'En VILAX trabajamos la estrategia, la estructura, el diseño, el contenido y la parte técnica para crear una web profesional, clara y preparada para crecer.',
        ],
      },
      includes: {
        eyebrow: 'Qué incluye',
        title: 'Todo lo que incluye tu web corporativa',
        items: [
          {
            title: 'Estrategia y estructura web',
            text: 'Definimos la arquitectura, los mensajes principales y el recorrido del usuario, con una navegación sencilla y orientada a convertir visitas en contactos.',
          },
          {
            title: 'Diseño UX/UI',
            text: 'Creamos una experiencia visual coherente con tu marca. Cada bloque ayuda al usuario a entender, avanzar y tomar una decisión.',
          },
          {
            title: 'Desarrollo web corporativo',
            text: 'Construimos webs rápidas y estables, con una base técnica sólida para que sean fáciles de gestionar, escalar y mantener.',
          },
          {
            title: 'Contenidos para web',
            text: 'Redactamos y ordenamos los textos para explicar mejor tus servicios, reforzar la confianza y mejorar el posicionamiento orgánico.',
          },
          {
            title: 'Optimización y lanzamiento',
            text: 'Antes de publicar, comprobamos diseño, contenidos, versión móvil, velocidad, formularios y aspectos técnicos.',
          },
        ],
      },
      about: {
        eyebrow: 'Agencia de diseño web',
        title: '¿Qué diferencia a VILAX como agencia de diseño web?',
        text: 'Más de 20 años desarrollando proyectos digitales nos han enseñado que una web no puede trabajarse solo desde el diseño. Combinamos diseño, desarrollo, SEO, analítica, contenidos y marketing para que tu web forme parte de todo el ecosistema digital de la empresa.',
      },
      process: {
        eyebrow: 'Nuestro enfoque',
        title: '¿Cómo trabajamos un proyecto de web corporativa?',
        steps: [
          {
            title: 'Entender',
            text: 'Conocemos el negocio, los objetivos de la empresa y el tipo de cliente al que quiere dirigirse.',
          },
          {
            title: 'Definir y construir',
            text: 'Fijamos la estructura y los mensajes, y desarrollamos cuidando la parte visual, técnica y de contenidos.',
          },
          {
            title: 'Lanzar y crecer',
            text: 'Optimizamos y publicamos una web fácil de navegar y preparada para evolucionar con la empresa.',
          },
        ],
      },
      video: {
        youtubeId: 'hYx4FV8W0y0',
        quote:
          '“Una web corporativa es mucho más que una presentación digital. Es una herramienta estratégica para comunicar valor, generar confianza y acompañar al negocio en su crecimiento.”',
        speaker: { name: 'Albert Calvet', role: 'Web Project Manager' },
      },
      cta: { eyebrow: 'Impulsa tu presencia digital' },
      faq: {
        eyebrow: 'Preguntas frecuentes',
        title: 'FAQs sobre Webs Corporativas',
        items: [
          {
            question: '¿Qué es una web corporativa?',
            answer:
              '<p>Es la página principal de una empresa en internet. Presenta la marca, explica sus servicios, genera confianza y facilita el contacto con potenciales clientes.</p>',
          },
          {
            question: '¿Qué incluye un proyecto de web corporativa?',
            answer:
              '<p>Un proyecto de web corporativa puede incluir estrategia, arquitectura web, diseño UX/UI, desarrollo, redacción de contenidos, optimización SEO, configuración técnica, formularios y lanzamiento.</p>',
          },
          {
            question: '¿Con qué tecnología desarrolláis las webs corporativas?',
            answer:
              '<p>Somos especialistas en WordPress y desarrollamos webs totalmente a medida, adaptadas a la estructura, diseño y necesidades de cada empresa. No trabajamos con plantillas, sino que ofrecemos siempre una solución personalizada.</p><p>Cuando el proyecto lo necesita, también podemos trabajar con otros stacks tecnológicos, como WordPress Headless con Astro o React, o desarrollar webs sin CMS para proyectos más pequeños, ligeros o muy específicos.</p>',
          },
          {
            question: '¿Podéis rediseñar una web corporativa existente?',
            answer:
              '<p>Sí. Podemos rediseñar una web corporativa existente para mejorar su imagen, estructura, rendimiento, contenidos, experiencia de usuario y capacidad para generar contactos.</p>',
          },
          {
            question: '¿Una web corporativa también debe trabajar el SEO?',
            answer:
              '<p>Sí. Una web corporativa debe trabajarse con una base SEO clara: estructura correcta, contenidos optimizados, velocidad, jerarquía de encabezados, enlazado interno y una buena experiencia de usuario.</p>',
          },
          {
            question: '¿Cuánto tarda en desarrollarse una web corporativa?',
            answer:
              '<p>El plazo depende del tamaño de la web, el número de páginas, los contenidos, el nivel de personalización y las funcionalidades necesarias. Una web corporativa profesional suele requerir varias semanas de trabajo.</p>',
          },
        ],
      },
    },
    ca: {
      seo: {
        title: 'Disseny i Desenvolupament de Webs Corporatives | VILAX',
        description:
          'A VILAX, dissenyem i desenvolupem webs corporatives alineades amb els objectius de creixement de cada empresa.',
      },
      hero: {
        eyebrow: 'Desenvolupament Web',
        title: 'Disseny i Desenvolupament de Webs Corporatives',
        text: [
          'Una web corporativa ha d’explicar qui ets, què fas i per què la teva empresa és una opció fiable. També t’ha de posicionar millor i convertir visites en oportunitats.',
          'A VILAX treballem l’estratègia, l’estructura, el disseny, el contingut i la part tècnica per crear una web professional, clara i preparada per créixer.',
        ],
      },
      includes: {
        eyebrow: 'Què inclou',
        title: 'Tot el que inclou la teva web corporativa',
        items: [
          {
            title: 'Estratègia i estructura web',
            text: 'Definim l’arquitectura, els missatges principals i el recorregut de l’usuari, amb una navegació senzilla i orientada a convertir visites en contactes.',
          },
          {
            title: 'Disseny UX/UI',
            text: 'Creem una experiència visual coherent amb la teva marca. Cada bloc ajuda l’usuari a entendre, avançar i prendre una decisió.',
          },
          {
            title: 'Desenvolupament web corporatiu',
            text: 'Construïm webs ràpides i estables, amb una base tècnica sòlida perquè siguin fàcils de gestionar, escalar i mantenir.',
          },
          {
            title: 'Continguts per a web',
            text: 'Redactem i ordenem els textos per explicar millor els teus serveis, reforçar la confiança i millorar el posicionament orgànic.',
          },
          {
            title: 'Optimització i llançament',
            text: 'Abans de publicar, comprovem disseny, continguts, versió mòbil, velocitat, formularis i aspectes tècnics.',
          },
        ],
      },
      about: {
        eyebrow: 'Agència de disseny web',
        title: 'Què diferencia VILAX com a agència de disseny web?',
        text: 'Més de 20 anys desenvolupant projectes digitals ens han ensenyat que una web no es pot treballar només des del disseny. Combinem disseny, desenvolupament, SEO, analítica, continguts i màrqueting perquè la teva web formi part de tot l’ecosistema digital de l’empresa.',
      },
      process: {
        eyebrow: 'El nostre enfocament',
        title: 'Com treballem un projecte de web corporativa?',
        steps: [
          {
            title: 'Entendre',
            text: 'Coneixem el negoci, els objectius de l’empresa i el tipus de client al qual es vol adreçar.',
          },
          {
            title: 'Definir i construir',
            text: 'Fixem l’estructura i els missatges, i desenvolupem cuidant la part visual, tècnica i de continguts.',
          },
          {
            title: 'Llançar i créixer',
            text: 'Optimitzem i publiquem una web fàcil de navegar i preparada per evolucionar amb l’empresa.',
          },
        ],
      },
      video: {
        youtubeId: 'C4xpLOigfLs',
        quote:
          '“Una web corporativa és molt més que una presentació digital. És una eina estratègica per comunicar valor, generar confiança i acompanyar el negoci en el seu creixement.”',
        speaker: { name: 'Albert Calvet', role: 'Web Project Manager' },
      },
      cta: { eyebrow: 'Impulsa la teva presència digital' },
      faq: {
        eyebrow: 'Preguntes freqüents',
        title: 'FAQs sobre Webs Corporatives',
        items: [
          {
            question: 'Què és una web corporativa?',
            answer:
              '<p>És la pàgina principal d’una empresa a internet. Presenta la marca, explica els seus serveis, genera confiança i facilita el contacte amb clients potencials.</p>',
          },
          {
            question: 'Què inclou un projecte de web corporativa?',
            answer:
              '<p>Un projecte de web corporativa pot incloure estratègia, arquitectura web, disseny UX/UI, desenvolupament, redacció de continguts, optimització SEO, configuració tècnica, formularis i llançament.</p>',
          },
          {
            question: 'Amb quina tecnologia desenvolupeu les webs corporatives?',
            answer:
              '<p>Som especialistes en WordPress i desenvolupem webs totalment a mida, adaptades a l’estructura, el disseny i les necessitats de cada empresa. No treballem amb plantilles, sinó que sempre oferim una solució personalitzada.</p><p>Quan el projecte ho necessita, també podem treballar amb altres stacks tecnològics, com WordPress Headless amb Astro o React, o desenvolupar webs sense CMS per a projectes més petits, lleugers o molt específics.</p>',
          },
          {
            question: 'Podeu redissenyar una web corporativa existent?',
            answer:
              '<p>Sí. Podem redissenyar una web corporativa existent per millorar la seva imatge, estructura, rendiment, continguts, experiència d’usuari i capacitat per generar contactes.</p>',
          },
          {
            question: 'Una web corporativa també ha de treballar el SEO?',
            answer:
              '<p>Sí. Una web corporativa s’ha de treballar amb una base SEO clara: estructura correcta, continguts optimitzats, velocitat, jerarquia de capçaleres, enllaçat intern i una bona experiència d’usuari.</p>',
          },
          {
            question: 'Quant triga a desenvolupar-se una web corporativa?',
            answer:
              '<p>El termini depèn de la mida de la web, el nombre de pàgines, els continguts, el nivell de personalització i les funcionalitats necessàries. Una web corporativa professional sol requerir diverses setmanes de treball.</p>',
          },
        ],
      },
    },
    en: {
      seo: {
        title: 'Corporate Website Design and Development | VILAX',
        description:
          'At VILAX, we design and develop corporate websites aligned with the growth objectives of each company.',
      },
      hero: {
        eyebrow: 'Web Development',
        title: 'Corporate Website Design and Development',
        text: [
          'A corporate website should explain who you are, what you do, and why your company is a reliable option. It should also improve your search engine ranking and convert visits into opportunities.',
          'At VILAX, we work on strategy, structure, design, content, and technical aspects to create a professional, clear website ready for growth.',
        ],
      },
      includes: {
        eyebrow: 'What’s included',
        title: 'Everything your corporate website includes',
        items: [
          {
            title: 'Web strategy and structure',
            text: 'We define the architecture, the main messages, and the user journey, with simple navigation designed to convert visits into leads.',
          },
          {
            title: 'UX/UI Design',
            text: 'We create a visual experience consistent with your brand. Each section helps the user understand, progress, and make a decision.',
          },
          {
            title: 'Corporate web development',
            text: 'We build fast, stable websites with a solid technical foundation, so they are easy to manage, scale, and maintain.',
          },
          {
            title: 'Web content',
            text: 'We write and organize the texts to better explain your services, build trust, and improve organic search engine ranking.',
          },
          {
            title: 'Optimization and launch',
            text: 'Before publishing, we check design, content, the mobile version, speed, forms, and technical aspects.',
          },
        ],
      },
      about: {
        eyebrow: 'Web design agency',
        title: 'What sets VILAX apart as a web design agency?',
        text: 'Over 20 years of developing digital projects have taught us that a website cannot be built solely on design. We combine design, development, SEO, analytics, content, and marketing so that your website is part of the company’s entire digital ecosystem.',
      },
      process: {
        eyebrow: 'Our approach',
        title: 'How do we work on a corporate website project?',
        steps: [
          {
            title: 'Understand',
            text: 'We get to know the business, the company’s objectives, and the type of customer it wants to target.',
          },
          {
            title: 'Define and build',
            text: 'We set the structure and the messages, and develop with care for the visual, technical, and content aspects.',
          },
          {
            title: 'Launch and grow',
            text: 'We optimize and publish a website that is easy to navigate and ready to evolve with the company.',
          },
        ],
      },
      video: {
        youtubeId: 'Imiue0BJDVY',
        quote:
          '“A corporate website is much more than a digital presentation. It’s a strategic tool for communicating value, building trust, and supporting the business as it grows.”',
        speaker: { name: 'Albert Calvet', role: 'Web Project Manager' },
      },
      cta: { eyebrow: 'Boost your digital presence' },
      faq: {
        eyebrow: 'Frequently asked questions',
        title: 'FAQs about Corporate Websites',
        items: [
          {
            question: 'What is a corporate website?',
            answer:
              '<p>It is a company’s main page on the internet. It presents the brand, explains its services, builds trust, and facilitates contact with potential customers.</p>',
          },
          {
            question: 'What does a corporate website project include?',
            answer:
              '<p>A corporate website project can include strategy, web architecture, UX/UI design, development, content writing, SEO optimization, technical configuration, forms, and launch.</p>',
          },
          {
            question: 'What technology do you use to develop corporate websites?',
            answer:
              '<p>We specialize in WordPress and develop fully customized websites, tailored to the structure, design, and needs of each company. We don’t work with templates; we always offer a personalized solution.</p><p>When the project requires it, we can also work with other technology stacks, such as WordPress Headless with Astro or React, or develop websites without a CMS for smaller, lightweight, or very specific projects.</p>',
          },
          {
            question: 'Can you redesign an existing corporate website?',
            answer:
              '<p>Yes. We can redesign an existing corporate website to improve its image, structure, performance, content, user experience, and lead generation capabilities.</p>',
          },
          {
            question: 'Should a corporate website also work on SEO?',
            answer:
              '<p>Yes. A corporate website should be built with a clear SEO foundation: correct structure, optimized content, speed, heading hierarchy, internal linking, and a good user experience.</p>',
          },
          {
            question: 'How long does it take to develop a corporate website?',
            answer:
              '<p>The timeframe depends on the website’s size, the number of pages, the content, the level of customization, and the required functionalities. A professional corporate website typically requires several weeks of work.</p>',
          },
        ],
      },
    },
  },
};
