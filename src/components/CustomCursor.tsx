import gsap from 'gsap'
import { useLayoutEffect, useRef, useState } from 'react'
import { useStage } from '../context/StageContext'

const INTERACTIVE = 'a, button, [data-cursor]'

/**
 * Desktop-only cursor: a precise dot plus a ring that lags half a beat behind.
 * Touch devices never mount it and keep their native behaviour.
 */
export default function CustomCursor() {
  const [enabled] = useState(
    () =>
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const { theme } = useStage()

  // GSAP resolved the ring colour when the pointer last crossed something, so
  // a theme switch has to re-apply it rather than wait for the next hover.
  useLayoutEffect(() => {
    if (!enabled) return
    gsap.set(ringRef.current, { borderColor: 'var(--color-ink)' })
    gsap.set(dotRef.current, { backgroundColor: 'var(--color-ink)' })
  }, [theme, enabled])

  useLayoutEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('has-custom-cursor')
    // Stay invisible until the pointer actually reports a position.
    gsap.set([dot, ring], { autoAlpha: 0 })
    let revealed = false

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      if (!revealed) {
        revealed = true
        gsap.set(dot, { x: event.clientX, y: event.clientY, autoAlpha: 1 })
        gsap.set(ring, { x: event.clientX, y: event.clientY, autoAlpha: 0.35 })
      }
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)
    }

    const onOver = (event: PointerEvent) => {
      const hit = (event.target as Element | null)?.closest?.(INTERACTIVE)
      gsap.to(ring, {
        scale: hit ? 1.9 : 1,
        borderColor: hit ? 'var(--color-accent)' : 'var(--color-ink)',
        opacity: hit ? 0.9 : 0.35,
        duration: 0.3,
        ease: 'power3.out',
      })
      gsap.to(dot, { scale: hit ? 0.35 : 1, duration: 0.3, ease: 'power3.out' })
    }

    const onLeave = () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 })
    const onEnter = () => {
      if (!revealed) return
      gsap.to(dot, { autoAlpha: 1, duration: 0.2 })
      gsap.to(ring, { autoAlpha: 0.35, duration: 0.2 })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('pointerenter', onEnter)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointerenter', onEnter)
      gsap.killTweensOf([dot, ring])
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ringRef}
        className="absolute -left-4 -top-4 size-8 rounded-full border border-ink opacity-35 will-change-transform"
      />
      <div
        ref={dotRef}
        className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-ink will-change-transform"
      />
    </div>
  )
}
