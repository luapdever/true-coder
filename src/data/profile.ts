export type Mood = 'calm' | 'smile' | 'focus' | 'surprise' | 'amused' | 'serious'

export const profile = {
  firstName: 'Fresnel',
  lastName: 'AGLOSSI',
  role: 'Frontend Developer',
  /** One-line positioning used under the name on the intro scene. */
  positioning: 'Building interfaces, connecting ideas to APIs.',
  tagline: 'I build interfaces that feel alive.',
  location: 'Benin — working remotely',
  since: 2022,
  portrait: '/portrait.png',
  cv: '/Fresnel_Aglossi_CV.pdf',
  links: {
    email: 'fresnelcresusaglossi@gmail.com',
    phone: '+229 50368698',
    github: 'https://github.com/Truecoder513',
    linkedin: 'https://www.linkedin.com/in/fresnel-aglossi-0a2774240',
  },
} as const

export const about = {
  label: 'About',
  lines: [
    'Since 2022, I turn complex product ideas',
    'into clear, reliable, engaging interfaces.',
  ],
  paragraph:
    'Engineering-trained, software-focused. I design and build modern web interfaces for medical and fintech products — where clarity is not decoration, it is a requirement.',
  facts: [
    { key: 'Focus', value: 'Interface design & frontend architecture' },
    { key: 'Fields', value: 'Medical · Fintech' },
    { key: 'Also', value: 'API integration, auth, backend touch-ups' },
  ],
} as const

export const contact = {
  headline: 'Let’s build something together.',
  sentence:
    'From medical products to fintech platforms, I build interfaces that make complex ideas easier to use.',
} as const
