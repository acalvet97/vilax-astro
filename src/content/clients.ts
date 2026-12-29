/**
 * Client logos (ClientLogos.astro). Production's files (www.vilax.es) without their empty margins, except
 * Re-Read (from Figma): white logos on a transparent background.
 *
 * Order matters: the first six are shown on load (as in Figma), the rest rotate in.
 * `width` is the size on screen, in px: from the Figma LogoTile for the first six; for the others, chosen to
 * look even with them (they aren't in Figma).
 * To add a client: put its logo, white and without margins, in src/assets/clients/ and add it here.
 */
import ajuntamentSantBoi from '../assets/clients/ajuntament-sant-boi.png';
import ajuntamentViladecans from '../assets/clients/ajuntament-viladecans.png';
import bugaboo from '../assets/clients/bugaboo.png';
import interflon from '../assets/clients/interflon.png';
import mesoestetic from '../assets/clients/mesoestetic.png';
import nestle from '../assets/clients/nestle.png';
import proteinK from '../assets/clients/protein-k.png';
import radheShyam from '../assets/clients/radhe-shyam.png';
import reRead from '../assets/clients/re-read.png';
import tgt from '../assets/clients/tgt.png';
import universitatBarcelona from '../assets/clients/universitat-barcelona.png';

export type Client = { name: string; logo: ImageMetadata; width: number };

export const clients: Client[] = [
  { name: 'Mesoestetic', logo: mesoestetic, width: 120 },
  { name: 'Nestlé', logo: nestle, width: 54 },
  { name: 'Ajuntament de Viladecans', logo: ajuntamentViladecans, width: 120 },
  { name: 'Bugaboo', logo: bugaboo, width: 120 },
  { name: 'Universitat de Barcelona', logo: universitatBarcelona, width: 120 },
  { name: 'Re-Read', logo: reRead, width: 100 },
  { name: 'Interflon', logo: interflon, width: 120 },
  { name: 'Ajuntament de Sant Boi', logo: ajuntamentSantBoi, width: 110 },
  { name: 'ProteinK', logo: proteinK, width: 110 },
  { name: 'Radhe Shyam', logo: radheShyam, width: 120 },
  { name: 'Tgt', logo: tgt, width: 80 },
];
