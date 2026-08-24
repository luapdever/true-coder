import type { CSSProperties } from 'react'
import { useStage } from '../context/StageContext'
import { navScenes } from '../data/scenes'

/**
 * Intro-only navigation: the sections orbit the character instead of sitting
 * in a bar. Coordinates only apply from `lg` up; below that the items fall back
 * to a quiet two-column list.
 */
const orbit: Record<string, { x: string; y: string }> = {
  about: { x: '14%', y: '27%' },
  education: { x: '9%', y: '48%' },
  skills: { x: '16%', y: '69%' },
  experience: { x: '82%', y: '33%' },
  projects: { x: '87%', y: '51%' },
  contact: { x: '80%', y: '69%' },
}

export default function FloatingNavigation() {
  const { setFocus, goToScene, activeIndex } = useStage()

  return (
    <ul className="pointer-events-auto absolute inset-x-0 bottom-[13svh] z-20 mx-auto grid w-[min(84vw,24rem)] grid-cols-2 gap-x-5 gap-y-2 lg:bottom-auto lg:top-0 lg:block lg:h-full lg:w-full">
      {navScenes.map((scene) => (
        <li
          key={scene.id}
          data-a="orbit"
          style={{ '--x': orbit[scene.id].x, '--y': orbit[scene.id].y } as CSSProperties}
          className="lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:-translate-x-1/2 lg:-translate-y-1/2"
        >
          <button
            type="button"
            onClick={() => goToScene(scene.id)}
            onMouseEnter={() => setFocus({ id: scene.id, thought: scene.thought, mood: scene.mood })}
            onMouseLeave={() => setFocus(null)}
            onFocus={() => setFocus({ id: scene.id, thought: scene.thought, mood: scene.mood })}
            onBlur={() => setFocus(null)}
            tabIndex={activeIndex === 0 ? 0 : -1}
            className="group flex items-baseline gap-2 whitespace-nowrap text-left"
          >
            <span className="label text-ink-soft/50 transition-colors group-hover:text-accent">
              {scene.num}
            </span>
            <span className="relative font-slab text-[clamp(1.15rem,0.9rem+0.9vw,1.75rem)] font-light text-ink transition-colors group-hover:text-accent">
              {scene.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
