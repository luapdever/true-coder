import type { Mood } from './profile'

export type Education = {
  id: string
  degree: string
  field: string
  status: string
  ongoing: boolean
  school?: string
  annotation: string
  description: string
  thought: string
  mood: Mood
}

export const education: Education[] = [
  {
    id: 'licence',
    degree: 'Licence en génie',
    field: 'Engineering',
    status: 'Diplômé',
    ongoing: false,
    school: 'ESGIS',
    annotation: 'Engineering background',
    description:
      'An engineering curriculum that built the base: technical reasoning, problem solving, systems thinking and solution design.',
    thought: 'J’ai commencé par l’ingénierie avant de me spécialiser dans le logiciel.',
    mood: 'serious',
  },
  {
    id: 'master',
    degree: 'Master en génie logiciel',
    field: 'Software Engineering',
    status: 'En cours',
    ongoing: true,
    annotation: 'Software focus',
    description:
      'A specialisation in software development, application architecture, design methods and building reliable digital products.',
    thought: 'Et maintenant, je creuse la partie architecture.',
    mood: 'focus',
  },
]
