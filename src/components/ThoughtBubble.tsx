import gsap from 'gsap'
import { Crosshair, Eye, Laugh, ShieldCheck, Smile, Sparkle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { useStage } from '../context/StageContext'
import type { Mood } from '../data/profile'

const moodIcon: Record<Mood, LucideIcon> = {
  calm: Sparkle,
  smile: Smile,
  focus: Crosshair,
  surprise: Eye,
  amused: Laugh,
  serious: ShieldCheck,
}

export default function ThoughtBubble() {
  const { thought, activeScene, compact } = useStage()
  const bubbleRef = useRef<HTMLDivElement>(null)
  const Icon = moodIcon[thought.mood]

  // A quick pop on every new thought — fast enough to read as a reaction.
  useLayoutEffect(() => {
    gsap.fromTo(
      bubbleRef.current,
      { opacity: 0, scale: 0.9, y: 8 },
      { opacity: 1, scale: 1, y: 0, duration: 0.34, ease: 'back.out(1.8)', overwrite: 'auto' },
    )
  }, [thought.key])

  const anchor = compact ? activeScene.bubbleCompact : activeScene.bubble
  const portrait = compact ? activeScene.portraitCompact : activeScene.portrait
  // The trail of dots leans toward the character, wherever he is standing.
  const dotsOnLeft = portrait.xPercent <= anchor.x

  return (
    <div
      ref={bubbleRef}
      className="pointer-events-none relative w-[min(78vw,19rem)] will-change-transform lg:w-[min(22vw,19rem)]"
    >
      <div className="rounded-[1.35rem] border border-line/70 bg-paper-pure px-4 py-3 shadow-float">
        <div className="flex items-start gap-2.5">
          <Icon
            aria-hidden
            className="mt-[0.15rem] size-3.5 shrink-0 text-accent"
            strokeWidth={1.6}
          />
          <p lang="fr" className="text-[0.9rem] leading-snug text-ink-soft">
            {thought.text}
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className={`absolute top-full flex flex-col items-center gap-1 pt-1.5 ${
          dotsOnLeft ? 'left-6' : 'right-6'
        }`}
      >
        <span className="block size-2 rounded-full border border-line/70 bg-paper-pure shadow-float" />
        <span className="block size-1.5 rounded-full border border-line/70 bg-paper-pure" />
      </div>
    </div>
  )
}
