import type { Locale } from '../../i18n/config';
import type { FaqItem } from '../../lib/faq';
import type { Partner } from '../partners';

/** Copy of a service page (src/templates/ServicePage.astro), in the order of its sections. */
export type ServiceContent = {
  seo: { title: string; description: string };
  hero: {
    /** The area of the service. */
    eyebrow: string;
    title: string;
    /** One item per paragraph. */
    text: string[];
  };
  /** What the service includes, or the platforms it covers. */
  includes: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  /** Why VILAX, next to `Service.image`. */
  about: { eyebrow: string; title: string; text: string };
  process: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  /** Second text with a photo, next to `Service.approachImage`. */
  approach?: { eyebrow: string; title: string; text: string };
  video?: {
    /** YouTube video ID; each language has its own video. */
    youtubeId: string;
    /** With its quotation marks. */
    quote: string;
    speaker: { name: string; role: string };
  };
  /** Text above the title of the contact CTA (the title is the one of Home). */
  cta: { eyebrow: string };
  faq: { eyebrow: string; title: string; items: FaqItem[] };
};

export type Service = {
  /** Square photo next to `about`. */
  image: ImageMetadata;
  /** Square photo next to `approach`. */
  approachImage?: ImageMetadata;
  /** Logos below the steps of `process`. */
  partners?: Partner[];
  /** Cover of the video. */
  videoCover?: ImageMetadata;
  content: Record<Locale, ServiceContent>;
};
