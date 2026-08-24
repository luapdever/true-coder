import type { Mood } from './profile'

export type Experience = {
  id: string
  company: string
  role: string
  startYear: number
  /** Contract horizon. `null` means open-ended. */
  endYear: number | null
  sector: string
  description: string
  technologies: string[]
  note?: string
  thought: string
  mood: Mood
}

export const experiences: Experience[] = [
  {
    id: 'kea-medical',
    company: 'Kea Medical',
    role: 'Frontend Developer — freelance',
    startYear: 2022,
    endYear: null,
    sector: 'Medical',
    description:
      'Designing and building modern web interfaces for digital health solutions, with a constant focus on user experience, interface clarity and the reliability of every flow.',
    technologies: ['React', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
    thought: 'Quelques années à transformer des idées en interfaces.',
    mood: 'calm',
  },
  {
    id: 'open-si',
    company: 'Open SI',
    role: 'Frontend Developer',
    startYear: 2025,
    endYear: 2027,
    sector: 'Fintech & Medical',
    description:
      'Building interfaces and web solutions for fintech and medical products, working alongside product, design and backend teams.',
    technologies: [
      'React',
      'Vue.js',
      'Nuxt.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'REST APIs',
      'Backend integrations',
    ],
    note: 'Planned through 2027',
    thought: 'Fintech et médical : deux mondes, une même exigence.',
    mood: 'focus',
  },
]

/**
 * Renders `2022 → NOW` while an engagement is running and `2022 → 2027`
 * once the horizon is behind us, so the timeline never lies about itself.
 */
export function formatPeriod(experience: Experience, currentYear = new Date().getFullYear()) {
  const { startYear, endYear } = experience
  if (endYear === null || currentYear < endYear) return `${startYear} → NOW`
  return `${startYear} → ${endYear}`
}
