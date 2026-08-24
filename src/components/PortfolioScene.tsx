import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { StageContext, type Focus, type StageValue } from '../context/StageContext'
import { useTheme } from '../hooks/useTheme'
import { projects } from '../data/projects'
import { scenes, type SceneId } from '../data/scenes'
import AboutScene from '../scenes/AboutScene'
import ContactScene from '../scenes/ContactScene'
import EducationScene from '../scenes/EducationScene'
import ExperienceScene from '../scenes/ExperienceScene'
import IntroScene from '../scenes/IntroScene'
import ProjectsScene from '../scenes/ProjectsScene'
import SkillsScene from '../scenes/SkillsScene'
import CustomCursor from './CustomCursor'
import Portrait from './Portrait'
import SceneIndex from './SceneIndex'
import ThemeToggle from './ThemeToggle'
import ThoughtBubble from './ThoughtBubble'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

/** Timeline units. One unit of hold ≈ one deliberate beat of scroll. */
const ENTER = 0.6
const EXIT = 0.5
/** Gap between a scene starting to leave and the next starting to arrive. */
const HANDOVER = 0.38
/** Scroll distance, in viewport heights, bought by one timeline unit. */
const UNIT_VH = 0.85

const PROJECTS_INDEX = scenes.findIndex((scene) => scene.id === 'projects')

/**
 * Declarative entrance vocabulary. Elements opt in with `data-a="…"`, which
 * keeps the scenes free of animation code.
 */
const ENTRANCES: Record<string, { from: gsap.TweenVars; to: gsap.TweenVars }> = {
  up: { from: { y: 30, opacity: 0 }, to: { y: 0, opacity: 1 } },
  down: { from: { y: -26, opacity: 0 }, to: { y: 0, opacity: 1 } },
  left: { from: { x: -38, opacity: 0 }, to: { x: 0, opacity: 1 } },
  right: { from: { x: 38, opacity: 0 }, to: { x: 0, opacity: 1 } },
  fade: { from: { opacity: 0 }, to: { opacity: 1 } },
  scale: { from: { scale: 0.94, opacity: 0 }, to: { scale: 1, opacity: 1 } },
  orbit: { from: { scale: 0.86, opacity: 0 }, to: { scale: 1, opacity: 1 } },
  reveal: { from: { yPercent: 115 }, to: { yPercent: 0 } },
  mask: { from: { scaleX: 0, transformOrigin: 'left center' }, to: { scaleX: 1 } },
}

export default function PortfolioScene() {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const goToSceneRef = useRef<(id: SceneId) => void>(() => {})
  const goToProjectRef = useRef<(index: number) => void>(() => {})

  const [activeIndex, setActiveIndex] = useState(0)
  const [activeProject, setActiveProject] = useState(0)
  const [focus, setFocus] = useState<Focus>(null)
  const [compact, setCompact] = useState(false)
  const { theme, commit } = useTheme()

  useLayoutEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return

    const mm = gsap.matchMedia()

    const build = (isCompact: boolean) => () => {
      setCompact(isCompact)

      const sceneEls = scenes.map(
        (scene) => stage.querySelector<HTMLElement>(`[data-scene="${scene.id}"]`)!,
      )
      const portraitLayer = stage.querySelector<HTMLElement>('[data-portrait-layer]')!
      const portraitScale = stage.querySelector<HTMLElement>('[data-portrait-scale]')!
      const bubbleLayer = stage.querySelector<HTMLElement>('[data-bubble-layer]')!

      const place = (i: number) => (isCompact ? scenes[i].portraitCompact : scenes[i].portrait)
      const anchor = (i: number) => (isCompact ? scenes[i].bubbleCompact : scenes[i].bubble)
      // Percentages resolve against the live stage box, so a resize just refreshes.
      const px = (value: number) => () => (stage.clientWidth * value) / 100
      const py = (value: number) => () => (stage.clientHeight * value) / 100

      // Lay out the timeline in units before anything is animated.
      const starts: number[] = []
      const ends: number[] = []
      let cursor = 0
      scenes.forEach((scene, i) => {
        starts[i] = cursor
        ends[i] = cursor + scene.hold
        cursor = ends[i] + (i < scenes.length - 1 ? HANDOVER : 0)
      })
      const total = cursor

      gsap.set([portraitLayer, bubbleLayer], { xPercent: -50, yPercent: -50 })
      gsap.set(portraitScale, { transformOrigin: 'center bottom' })
      gsap.set(portraitLayer, { x: px(place(0).xPercent), y: py(place(0).yPercent) })
      gsap.set(portraitScale, { scale: place(0).scale, rotate: place(0).rotate })
      gsap.set(bubbleLayer, { x: px(anchor(0).x), y: py(anchor(0).y) })
      sceneEls.forEach((el, i) => gsap.set(el, { autoAlpha: i === 0 ? 1 : 0 }))

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${total * UNIT_VH * window.innerHeight}`,
          scrub: 0.7,
          pin: stage,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const time = self.progress * total
            let index = 0
            for (let i = 0; i < scenes.length; i += 1) if (time >= starts[i]) index = i
            setActiveIndex((previous) => (previous === index ? previous : index))

            if (index === PROJECTS_INDEX) {
              const span = ends[PROJECTS_INDEX] - starts[PROJECTS_INDEX] - ENTER
              const local = (time - starts[PROJECTS_INDEX] - ENTER) / span
              const next = Math.min(
                projects.length - 1,
                Math.max(0, Math.floor(local * projects.length)),
              )
              setActiveProject((previous) => (previous === next ? previous : next))
            }
          },
        },
      })

      sceneEls.forEach((el, i) => {
        const items = Array.from(el.querySelectorAll<HTMLElement>('[data-a]'))

        if (i > 0) {
          tl.to(el, { autoAlpha: 1, duration: 0.01 }, starts[i])
          items.forEach((item, k) => {
            const entrance = ENTRANCES[item.dataset.a ?? 'up'] ?? ENTRANCES.up
            tl.fromTo(
              item,
              { ...entrance.from },
              { ...entrance.to, duration: ENTER, ease: 'power3.out' },
              starts[i] + Math.min(k, 14) * 0.035,
            )
          })
        }

        if (i < scenes.length - 1) {
          tl.to(
            items,
            { opacity: 0, y: -20, duration: EXIT, stagger: 0.015, ease: 'power2.in' },
            ends[i],
          )
          tl.to(el, { autoAlpha: 0, duration: 0.01 }, ends[i] + EXIT)

          // The character glides between compositions while the content swaps.
          const next = place(i + 1)
          const nextAnchor = anchor(i + 1)
          const glide = { duration: HANDOVER + ENTER, ease: 'power2.inOut' }
          tl.to(
            portraitLayer,
            { x: px(next.xPercent), y: py(next.yPercent), ...glide },
            ends[i],
          )
          tl.to(portraitScale, { scale: next.scale, rotate: next.rotate, ...glide }, ends[i])
          tl.to(bubbleLayer, { x: px(nextAnchor.x), y: py(nextAnchor.y), ...glide }, ends[i])
        }
      })

      // Pad the timeline so its duration matches the scroll length exactly.
      tl.to({}, { duration: 0.01 }, total - 0.01)

      const jumpTo = (time: number) => {
        const trigger = tl.scrollTrigger
        if (!trigger) return
        const y = trigger.start + (time / total) * (trigger.end - trigger.start)
        gsap.to(window, { scrollTo: { y, autoKill: true }, duration: 1, ease: 'power2.inOut' })
      }

      goToSceneRef.current = (id) => {
        const i = scenes.findIndex((scene) => scene.id === id)
        if (i < 0) return
        jumpTo(starts[i] + Math.min(scenes[i].hold * 0.5, ENTER + 0.15))
      }

      goToProjectRef.current = (index) => {
        const span = ends[PROJECTS_INDEX] - starts[PROJECTS_INDEX] - ENTER
        jumpTo(starts[PROJECTS_INDEX] + ENTER + ((index + 0.5) / projects.length) * span)
      }

      // Opening beat: the intro assembles itself once, on load.
      const introItems = Array.from(
        sceneEls[0].querySelectorAll<HTMLElement>('[data-a]'),
      )
      gsap.fromTo(
        introItems,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.045,
          ease: 'power3.out',
          delay: 0.12,
          clearProps: 'transform',
        },
      )
    }

    mm.add('(min-width: 1024px)', build(false))
    mm.add('(max-width: 1023.98px)', build(true))

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [])

  const value = useMemo<StageValue>(() => {
    const scene = scenes[activeIndex]
    return {
      activeIndex,
      activeScene: scene,
      activeProject,
      focus,
      setFocus,
      goToScene: (id) => goToSceneRef.current(id),
      goToProject: (index) => goToProjectRef.current(index),
      compact,
      theme,
      setTheme: commit,
      thought: focus
        ? { text: focus.thought, mood: focus.mood, key: focus.id }
        : { text: scene.thought, mood: scene.mood, key: scene.id },
    }
  }, [activeIndex, activeProject, focus, compact, theme, commit])

  return (
    <StageContext.Provider value={value}>
      <div ref={rootRef}>
        <div
          ref={stageRef}
          className="relative h-[100svh] max-h-[100svh] w-full overflow-hidden bg-paper"
        >
          <div
            data-portrait-layer
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 will-change-transform"
          >
            <Portrait />
          </div>

          <div
            data-bubble-layer
            className="absolute left-1/2 top-1/2 z-40 will-change-transform"
          >
            <ThoughtBubble />
          </div>

          <IntroScene />
          <AboutScene />
          <EducationScene />
          <SkillsScene />
          <ExperienceScene />
          <ProjectsScene />
          <ContactScene />

          <SceneIndex />
          <ThemeToggle />
        </div>
      </div>

      {/* Inside the provider so it can follow the theme. */}
      <CustomCursor />
    </StageContext.Provider>
  )
}
