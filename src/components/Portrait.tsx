import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import { useStage } from '../context/StageContext'
import type { Mood } from '../data/profile'
import { profile } from '../data/profile'

/**
 * Only one portrait asset exists, so "expressions" are played as micro-postures:
 * a tilt, a lift, a breath of contrast. Enough for the character to feel like
 * it answered you, never enough to look like a gimmick.
 */
const postures: Record<
  Mood,
  { rotate: number; scale: number; filter: string; halo: number }
> = {
  calm: { rotate: 0, scale: 1, filter: 'contrast(1) saturate(1) brightness(1)', halo: 1 },
  smile: {
    rotate: -1.8,
    scale: 1.028,
    filter: 'contrast(1.04) saturate(1.07) brightness(1.03)',
    halo: 1.1,
  },
  focus: {
    rotate: 0.9,
    scale: 1.012,
    filter: 'contrast(1.08) saturate(0.93) brightness(0.99)',
    halo: 0.86,
  },
  surprise: {
    rotate: -3,
    scale: 1.05,
    filter: 'contrast(1.05) saturate(1.04) brightness(1.05)',
    halo: 1.2,
  },
  amused: {
    rotate: 2.2,
    scale: 1.022,
    filter: 'contrast(1.02) saturate(1.09) brightness(1.02)',
    halo: 1.06,
  },
  serious: {
    rotate: -0.6,
    scale: 0.994,
    filter: 'contrast(1.1) saturate(0.86) brightness(0.98)',
    halo: 0.78,
  },
}

const FADE = 'linear-gradient(to bottom, #000 0%, #000 76%, rgba(0,0,0,0.35) 92%, transparent 100%)'

export default function Portrait() {
  const { thought } = useStage()
  const postureRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)

  // Idle breathing — independent of the scroll timeline.
  useLayoutEffect(() => {
    const el = postureRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.to(el, { y: '+=7', duration: 3.6, ease: 'sine.inOut', repeat: -1, yoyo: true })
    }, el)
    return () => ctx.revert()
  }, [])

  // React to whatever the visitor is pointing at. No context/revert here: these
  // tweens are meant to persist until the next mood replaces them.
  useLayoutEffect(() => {
    const posture = postures[thought.mood]
    gsap.to(postureRef.current, {
      rotate: posture.rotate,
      scale: posture.scale,
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    })
    gsap.to(imgRef.current, {
      filter: posture.filter,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto',
    })
    gsap.to(haloRef.current, {
      scale: posture.halo,
      opacity: 0.55 + posture.halo * 0.35,
      duration: 0.8,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }, [thought.mood])

  return (
    <div
      data-portrait-scale
      className="relative flex h-[min(56svh,25rem)] w-[min(42vw,19rem)] items-end justify-center"
    >
      {/* Plinth: a warm disc so the cut-out is standing somewhere, not floating.
          Its spread doubles as the quietest possible mood indicator. */}
      <div
        ref={haloRef}
        aria-hidden
        className="pointer-events-none absolute bottom-[4%] left-1/2 h-[66%] w-[124%] -translate-x-1/2 rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(closest-side, rgba(220,215,201,0.9), rgba(220,215,201,0.22) 60%, transparent 100%)',
        }}
      />

      <div ref={postureRef} className="relative h-full w-full will-change-transform">
        <img
          ref={imgRef}
          src={profile.portrait}
          alt={`${profile.firstName} ${profile.lastName}`}
          width={433}
          height={577}
          draggable={false}
          className="absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2 select-none object-contain"
          style={{
            // Softens the photo's flat bottom crop into the paper.
            maskImage: FADE,
            WebkitMaskImage: FADE,
            filter: 'drop-shadow(0 26px 40px rgb(18 18 18 / 0.14))',
          }}
        />
      </div>
    </div>
  )
}
