import gsap from 'gsap'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { useStage } from '../context/StageContext'
import type { Theme } from '../hooks/useTheme'

/** Paper colour of the incoming theme, used by the painted fallback wipe. */
const PAPER: Record<Theme, string> = { light: '#fafafa', dark: '#0f100f' }

const REACTION: Record<Theme, { thought: string; mood: 'focus' | 'smile' }> = {
  dark: { thought: 'Mode nuit. C’est là que je code le mieux.', mood: 'focus' },
  light: { thought: 'Et on rallume. Ça pique un peu.', mood: 'smile' },
}

export default function ThemeToggle() {
  const { theme, setTheme, setFocus } = useStage()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const wipeRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const reactionRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(reactionRef.current), [])

  const react = (next: Theme) => {
    const { thought, mood } = REACTION[next]
    setFocus({ id: `theme-${next}`, thought, mood })
    window.clearTimeout(reactionRef.current)
    reactionRef.current = window.setTimeout(() => setFocus(null), 2600)
  }

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const button = buttonRef.current
    if (!button) return

    // Pointer clicks shouldn't leave the focus ring behind; keyboard ones must.
    if (event.detail > 0) button.blur()

    // The reveal grows from the button, so the switch feels caused by the click.
    const box = button.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      setTheme(next)
      react(next)
      return
    }

    // Preferred path: the incoming theme is revealed through a growing circle.
    if (typeof document.startViewTransition === 'function') {
      const root = document.documentElement
      root.style.setProperty('--switch-x', `${x}px`)
      root.style.setProperty('--switch-y', `${y}px`)
      root.style.setProperty('--switch-r', `${radius}px`)
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next))
      })
      transition.finished.finally(() => react(next))
      return
    }

    // Fallback: paint the incoming background over the page, swap underneath,
    // then dissolve — same gesture, no View Transition API required.
    const wipe = wipeRef.current
    const ring = ringRef.current
    if (!wipe || !ring) {
      setTheme(next)
      react(next)
      return
    }

    const geometry = {
      left: x,
      top: y,
      width: radius * 2,
      height: radius * 2,
      xPercent: -50,
      yPercent: -50,
    }

    gsap.set(wipe, { ...geometry, autoAlpha: 1, scale: 0, backgroundColor: PAPER[next] })
    gsap.set(ring, { ...geometry, autoAlpha: 1, scale: 0 })

    gsap
      .timeline()
      .to(wipe, { scale: 1, duration: 0.6, ease: 'expo.out' }, 0)
      .to(ring, { scale: 1.08, duration: 0.72, ease: 'expo.out' }, 0)
      .to(ring, { autoAlpha: 0, duration: 0.3 }, 0.42)
      .add(() => {
        setTheme(next)
        react(next)
      })
      .to(wipe, { autoAlpha: 0, duration: 0.45, ease: 'power2.out' })
  }

  const dark = theme === 'dark'

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={dark}
        className="pointer-events-auto absolute right-[max(1.25rem,5vw)] top-[max(1rem,2.5svh)] z-40 grid size-9 place-items-center rounded-full border border-line bg-paper-pure text-ink-soft shadow-float transition-colors duration-500 hover:border-accent hover:text-accent lg:right-[max(1.75rem,3vw)]"
      >
        <span className="relative block size-4">
          <Sun
            aria-hidden
            strokeWidth={1.5}
            className={`absolute inset-0 size-4 transition-all duration-500 ease-out ${
              dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
            }`}
          />
          <Moon
            aria-hidden
            strokeWidth={1.5}
            className={`absolute inset-0 size-4 transition-all duration-500 ease-out ${
              dark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
          />
        </span>
      </button>

      <div
        ref={wipeRef}
        aria-hidden
        className="pointer-events-none invisible fixed z-[90] rounded-full"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none invisible fixed z-[91] rounded-full border border-live"
      />
    </>
  )
}
