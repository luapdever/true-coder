import type { IconType } from 'react-icons'
import {
  SiJavascript,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxt,
  SiPostgresql,
  SiReact,
  SiStrapi,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si'
import type { Mood } from './profile'

export type Skill = {
  id: string
  name: string
  icon: IconType
  /** Visual weight in the ecosystem: core technologies read louder than the rest. */
  tier: 'core' | 'support'
  thought: string
  mood: Mood
}

export const frontendSkills: Skill[] = [
  {
    id: 'react',
    name: 'React',
    icon: SiReact,
    tier: 'core',
    thought: 'Celui-là, je le connais plutôt bien.',
    mood: 'smile',
  },
  {
    id: 'vue',
    name: 'Vue.js',
    icon: SiVuedotjs,
    tier: 'core',
    thought: 'J’aime aussi beaucoup celui-ci.',
    mood: 'amused',
  },
  {
    id: 'nuxt',
    name: 'Nuxt.js',
    icon: SiNuxt,
    tier: 'core',
    thought: 'Quand Vue a besoin de structure.',
    mood: 'focus',
  },
  {
    id: 'next',
    name: 'Next.js',
    icon: SiNextdotjs,
    tier: 'core',
    thought: 'Rendu, routes, performance. On y gagne.',
    mood: 'focus',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: SiTypescript,
    tier: 'core',
    thought: 'Depuis, je dors beaucoup mieux.',
    mood: 'smile',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: SiJavascript,
    tier: 'core',
    thought: 'La base de tout ce que je fais.',
    mood: 'calm',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    tier: 'core',
    thought: 'Rapide, cohérent, et ça reste maintenable.',
    mood: 'amused',
  },
]

export const backendSkills: Skill[] = [
  {
    id: 'nestjs',
    name: 'NestJS',
    icon: SiNestjs,
    tier: 'support',
    thought: 'Et oui… je sais aussi ce qui se passe derrière.',
    mood: 'surprise',
  },
  {
    id: 'node',
    name: 'Node.js',
    icon: SiNodedotjs,
    tier: 'support',
    thought: 'Assez pour comprendre l’équipe backend.',
    mood: 'calm',
  },
  {
    id: 'strapi',
    name: 'Strapi',
    icon: SiStrapi,
    tier: 'support',
    thought: 'Parfois, inutile de réinventer le backend.',
    mood: 'amused',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    icon: SiPostgresql,
    tier: 'support',
    thought: 'Les données aussi méritent une bonne structure.',
    mood: 'serious',
  },
]

export type Practice = {
  id: string
  name: string
  thought: string
  mood: Mood
}

/** Engineering-side practices, shown as quiet annotations around the ecosystem. */
export const practices: Practice[] = [
  {
    id: 'rest',
    name: 'REST APIs',
    thought: 'Un beau frontend sans une bonne API derrière ? Hmm…',
    mood: 'serious',
  },
  {
    id: 'architecture',
    name: 'Software architecture',
    thought: 'C’est là que le master sert vraiment.',
    mood: 'focus',
  },
  {
    id: 'auth',
    name: 'Authentication',
    thought: 'En médical et en fintech, ça ne se bricole pas.',
    mood: 'serious',
  },
  {
    id: 'performance',
    name: 'Performance',
    thought: 'Une interface lente, c’est une interface cassée.',
    mood: 'focus',
  },
  {
    id: 'components',
    name: 'Reusable components',
    thought: 'Écrire une fois, réutiliser partout.',
    mood: 'calm',
  },
  {
    id: 'product',
    name: 'Product thinking',
    thought: 'Je code, mais je pense produit d’abord.',
    mood: 'smile',
  },
]

export const allSkills = [...frontendSkills, ...backendSkills]
