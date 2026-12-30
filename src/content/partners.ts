/**
 * Partner logos (PartnerRow.astro and, for some services, Process.astro), in the order and at the size of Figma: `width` is the size on screen, in px.
 * Black logos on a transparent background, without margins: the SVGs come from Figma, the PNGs from production
 * (www.vilax.es), recolored from light gray to the near-black that Figma shows.
 */
import googlePartner from '../assets/partners/google-partner.png';
import metaBusinessPartner from '../assets/partners/meta-business-partner.png';
import microsoftAdvertising from '../assets/partners/microsoft-advertising.svg';
import river from '../assets/partners/river.svg';
import semrush from '../assets/partners/semrush.png';
import shopify from '../assets/partners/shopify.svg';
import tiktokMarketingPartner from '../assets/partners/tiktok-marketing-partner.png';

export type Partner = { name: string; logo: ImageMetadata; width: number };

export const partners: Partner[] = [
  { name: 'Shopify', logo: shopify, width: 98 },
  { name: 'River', logo: river, width: 103 },
  { name: 'Google Partner', logo: googlePartner, width: 92 },
  { name: 'Meta Business Partner', logo: metaBusinessPartner, width: 80 },
  { name: 'TikTok Marketing Partner', logo: tiktokMarketingPartner, width: 149 },
  { name: 'Microsoft Advertising', logo: microsoftAdvertising, width: 110 },
  { name: 'Semrush', logo: semrush, width: 127 },
];

/** Partners that certify the team in advertising (Paid Media). */
export const adPartners = partners.filter(({ logo }) =>
  [googlePartner, metaBusinessPartner, tiktokMarketingPartner, microsoftAdvertising].includes(logo),
);
