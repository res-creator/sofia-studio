import type { ImageMetadata } from 'astro';
import boxes from '../assets/formerly/boxes.jpg';
import numbCover from '../assets/numb/cover.jpg';
import halfCover from '../assets/halfpast/cover.jpg';
import ledge from '../assets/avern/ledge.jpg';

export interface Project {
  slug: string;
  name: string;
  discipline: string;
  /** The one idea, as a sentence. Used as the project's headline everywhere. */
  idea: string;
  /** Short form of the idea, shown on the slider tab in the first screen. */
  tab: string;
  summary: string;
  role: string[];
  year: string;
  cover: { src: ImageMetadata; alt: string; focus: string };
  /** Page ground and text colour while this project is on screen. */
  ground: string;
  ink: string;
  /** Printed at the end of the case. Keep it: it is what makes the work honest. */
  disclosure: string;
}

/** Order here is the order on the homepage and in "next project". */
export const projects: Project[] = [
  {
    slug: 'formerly',
    name: 'Formerly',
    discipline: 'Brand identity and packaging',
    idea: 'A prune brand that admits it used to be a plum.',
    tab: 'a prune that used to be a plum',
    summary:
      'Stanley is a plum on the back of the box and a prune on the front. In the shop, a slider dries him out and the wordmark shrinks with him.',
    role: ['Identity', 'Packaging', 'Illustration', 'Posters', 'Online shop'],
    year: '2026',
    cover: { src: boxes, alt: 'Two lilac Formerly boxes on ochre: the back shows a cheerful plum, the front a wrinkled prune', focus: '52% 50%' },
    ground: '#E5A452',
    ink: '#3B1029',
    disclosure:
      'Independent concept for a fictional brand. The photography was made with AI and the sticker scene is a 3D render.',
  },
  {
    slug: 'numb',
    name: 'NUMB.',
    discipline: 'E-commerce design and art direction',
    idea: 'A swim shop that starts by asking how cold the sea is.',
    tab: 'a shop that asks how cold the sea is',
    summary:
      'Set the water temperature and the page changes colour and suggests what to bring. From 4° to 16°, six pieces become one.',
    role: ['UX', 'UI design', 'Art direction', 'Desktop and mobile'],
    year: '2026',
    cover: { src: numbCover, alt: 'NUMB. homepage and phone screen on coral, with the water temperature set to 6 degrees', focus: '60% 50%' },
    ground: '#D27D69',
    ink: '#202328',
    disclosure: 'Independent concept. The brand, prices and orders are fictional and there was no client.',
  },
  {
    slug: 'half-past',
    name: 'Half Past',
    discipline: 'Fashion e-commerce and art direction',
    idea: 'A wardrobe for Friday at five and the last train home.',
    tab: 'dressed from five until the last train',
    summary:
      'One evening in London, from 17:00 to 23:30, told as a fashion campaign you can shop from any frame.',
    role: ['Art direction', 'Web design', 'Interaction design', 'Desktop and mobile'],
    year: '2026',
    cover: { src: halfCover, alt: 'Half Past campaign portrait: two women cheek to cheek in navy coats and red scarves', focus: '50% 50%' },
    ground: '#111216',
    ink: '#F1EFEC',
    disclosure:
      'Independent concept for a fictional label. Design and copy were AI-assisted, the photography is AI-generated, and the shop is a prototype.',
  },
  {
    slug: 'avern',
    name: 'AVERN',
    discipline: 'Jewellery e-commerce concept',
    idea: 'Jewellery shown at the size it really is.',
    tab: 'silver shown at its real size',
    summary:
      'A browser can’t tell how big your screen is. AVERN asks for a one-euro coin, then shows every piece at its true size.',
    role: ['Art direction', 'Logo', 'UX', 'UI design', 'Desktop and mobile'],
    year: '2026',
    cover: { src: ledge, alt: 'A silver cuff, an earring on a graphite block and a pendant in a wine-red niche, on one stone ledge', focus: '58% 50%' },
    ground: '#CFD0C9',
    ink: '#242628',
    disclosure:
      'Self-initiated concept. The brand, prices and measurements are invented. Jewellery and portrait photos were made with AI, and the rooms are 3D renders.',
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
export const nextOf = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
