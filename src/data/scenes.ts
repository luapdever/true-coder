import { projects } from './projects'
import type { Mood } from './profile'

export type SceneId =
  | 'intro'
  | 'about'
  | 'education'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact'

/** A transform target for the portrait / thought bubble, in stage-relative units. */
export type Placement = {
  xPercent: number
  yPercent: number
  scale: number
  rotate: number
}

export type SceneDef = {
  id: SceneId
  label: string
  /** Ordinal shown in the floating navigation. */
  num: string
  /** How much scroll the scene holds before handing over, in timeline units. */
  hold: number
  /** Default thought while the scene is active and nothing is hovered. */
  thought: string
  mood: Mood
  portrait: Placement
  portraitCompact: Placement
  /** Bubble anchor, relative to the centre of the stage. */
  bubble: { x: number; y: number }
  bubbleCompact: { x: number; y: number }
}

export const scenes: SceneDef[] = [
  {
    id: 'intro',
    label: 'Intro',
    num: '01',
    hold: 1,
    thought: 'Bienvenue. Fais défiler, je te montre.',
    mood: 'smile',
    portrait: { xPercent: 0, yPercent: 5, scale: 1, rotate: 0 },
    portraitCompact: { xPercent: 0, yPercent: -4, scale: 0.62, rotate: 0 },
    bubble: { x: 22, y: -32 },
    bubbleCompact: { x: 0, y: -34 },
  },
  {
    id: 'about',
    label: 'About',
    num: '02',
    hold: 1,
    thought: 'Ah, tu veux savoir qui je suis ?',
    mood: 'calm',
    portrait: { xPercent: 26, yPercent: 2, scale: 0.84, rotate: 1 },
    portraitCompact: { xPercent: 22, yPercent: 23, scale: 0.52, rotate: 1 },
    bubble: { x: 30, y: -20 },
    bubbleCompact: { x: 0, y: 14 },
  },
  {
    id: 'education',
    label: 'Education',
    num: '03',
    hold: 1.15,
    thought: 'J’ai commencé par l’ingénierie avant de me spécialiser dans le logiciel.',
    mood: 'serious',
    portrait: { xPercent: -30, yPercent: 4, scale: 0.7, rotate: -1.5 },
    portraitCompact: { xPercent: -22, yPercent: 23, scale: 0.52, rotate: -1.5 },
    bubble: { x: -30, y: -22 },
    bubbleCompact: { x: 0, y: 14 },
  },
  {
    id: 'skills',
    label: 'Skills',
    num: '04',
    hold: 1.25,
    thought: 'Alors là, on parle de ce que j’aime vraiment faire.',
    mood: 'amused',
    portrait: { xPercent: 0, yPercent: -2, scale: 0.66, rotate: 0 },
    portraitCompact: { xPercent: 0, yPercent: 23, scale: 0.5, rotate: 0 },
    bubble: { x: 16, y: -22 },
    bubbleCompact: { x: 0, y: 14 },
  },
  {
    id: 'experience',
    label: 'Experience',
    num: '05',
    hold: 1.15,
    thought: 'Quelques années à transformer des idées en interfaces.',
    mood: 'focus',
    portrait: { xPercent: 32, yPercent: 6, scale: 0.66, rotate: 1.5 },
    portraitCompact: { xPercent: 22, yPercent: 23, scale: 0.52, rotate: 1.5 },
    bubble: { x: 30, y: -20 },
    bubbleCompact: { x: 0, y: 14 },
  },
  {
    id: 'projects',
    label: 'Projects',
    num: '06',
    // One extra unit of scroll per project, so each one gets its own moment.
    hold: 1 + projects.length * 0.62,
    thought: 'C’est probablement la partie que tu veux voir.',
    mood: 'surprise',
    portrait: { xPercent: -38, yPercent: 26, scale: 0.36, rotate: -2 },
    portraitCompact: { xPercent: -24, yPercent: 24, scale: 0.42, rotate: -2 },
    bubble: { x: -36, y: 13 },
    bubbleCompact: { x: 0, y: 15 },
  },
  {
    id: 'contact',
    label: 'Contact',
    num: '07',
    hold: 1,
    thought: 'Alors… on commence ?',
    mood: 'smile',
    portrait: { xPercent: 0, yPercent: 2, scale: 0.88, rotate: 0 },
    portraitCompact: { xPercent: 0, yPercent: 23, scale: 0.52, rotate: 0 },
    bubble: { x: 28, y: -22 },
    bubbleCompact: { x: 0, y: 14 },
  },
]

export const sceneIds = scenes.map((scene) => scene.id)

export const navScenes = scenes.filter((scene) => scene.id !== 'intro')
