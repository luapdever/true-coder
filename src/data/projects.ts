import type { Mood } from './profile'

export type Project = {
  id: string
  name: string
  sector: string
  /** The product problem the interface had to solve. */
  challenge: string
  description: string
  technologies: string[]
  link: string | null
  /** Screenshot captured from the live product. `null` renders a typographic panel. */
  image: string | null
  thought: string
  mood: Mood
}

export const projects: Project[] = [
  {
    id: 'proximiti',
    name: 'Proximiti',
    sector: 'Medical',
    challenge: 'Make a whole care dashboard readable at a glance.',
    description:
      'A healthcare product prototype built as a technical assessment before joining Kea Medical. Activity charts, patient records, appointments and documents — a lot of sensitive data, one calm hierarchy.',
    technologies: ['React', 'JavaScript', 'Charts', 'Maps'],
    link: 'https://proximiti.netlify.app/',
    image: '/projects/proximiti.jpg',
    thought: 'C’est ce prototype qui m’a ouvert la porte du médical.',
    mood: 'focus',
  },
  {
    id: 'kloo-card-simulator',
    name: 'Kloo Card Simulator',
    sector: 'Fintech',
    challenge: 'Give card configuration an instant, trustworthy preview.',
    description:
      'A guided card builder: pick a format, personalise it, watch the rendered card follow every keystroke. Controlled state and step flows — the kind of live feedback financial products live on.',
    technologies: ['React', 'JavaScript', 'State management'],
    link: 'https://kloo-card-simulator.vercel.app/',
    image: '/projects/kloo-card-simulator.jpg',
    thought: 'Chaque frappe met à jour la carte. C’est là que ça devient amusant.',
    mood: 'amused',
  },
  {
    id: 'cv-createur',
    name: 'CV Créateur',
    sector: 'Product tool',
    challenge: 'Turn a dreaded form into a guided, finishable flow.',
    description:
      'A résumé builder split into steps, with templates and live customisation. The whole design problem was pacing: how much to ask on one screen without losing the person filling it in.',
    technologies: ['React', 'JavaScript', 'Form design'],
    link: 'https://cv-createur.netlify.app',
    image: '/projects/cv-createur.jpg',
    thought: 'Un formulaire long, mais qu’on a envie de finir.',
    mood: 'calm',
  },
  {
    id: 'cryptmaster',
    name: 'CryptMaster',
    sector: 'Security',
    challenge: 'Expose a cryptographic operation without hiding what it does.',
    description:
      'A hashing tool built around SHA-1 and MD5. A small surface, but one where states, feedback and correctness matter far more than decoration.',
    technologies: ['React', 'JavaScript', 'Hashing'],
    link: 'https://cryptmaster.netlify.app',
    image: '/projects/cryptmaster.jpg',
    thought: 'Les données sensibles, ça se manipule avec prudence.',
    mood: 'serious',
  },
  {
    id: 'furnish-your-home',
    name: 'Furnish Your Home',
    sector: 'E-commerce',
    challenge: 'Hold a catalogue together across every breakpoint.',
    description:
      'A furniture storefront: hero, catalogue, product pages and cart. An early project, and the one where responsive layout stopped being a checklist and became a habit.',
    technologies: ['React', 'JavaScript', 'Responsive UI'],
    link: 'https://furnish-your-home.netlify.app',
    image: '/projects/furnish-your-home.jpg',
    thought: 'Celui-là m’a appris le responsive pour de vrai.',
    mood: 'smile',
  },
  {
    id: 'woman-avatar-maker',
    name: 'Woman Avatar Maker',
    sector: 'Creative',
    challenge: 'Make customisation feel playful, never overwhelming.',
    description:
      'An avatar generator with layered options — face, hair, eyes, clothing — and a live preview. An exercise in progressive configuration and inclusive defaults.',
    technologies: ['React', 'JavaScript', 'SVG'],
    link: 'https://woman-avatar-maker.netlify.app/',
    image: '/projects/woman-avatar-maker.jpg',
    thought: 'Celui-ci, je l’ai fait avec le sourire.',
    mood: 'smile',
  },
]

export type ClientWork = { name: string; sector: string; link: string | null }

/**
 * Delivered for clients. Kept as a list rather than a case study because the
 * live sites have since moved on (rebrands, maintenance, private back-offices).
 */
export const clientWork: ClientWork[] = [
  { name: 'Africa Innov Plus', sector: 'Corporate', link: 'https://africainnov.netlify.app/' },
  { name: 'Refi', sector: 'Real estate', link: 'https://refi.bj/' },
  { name: 'Backlinko', sector: 'SEO', link: 'https://backlinko.connectxlab.io/' },
  { name: 'Alogor', sector: 'Creator platform', link: null },
]
