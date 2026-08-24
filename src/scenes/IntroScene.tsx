import { Code2, MoveDown } from 'lucide-react'
import Scene from '../components/Scene'
import FloatingNavigation from '../components/FloatingNavigation'
import { profile } from '../data/profile'

export default function IntroScene() {
  return (
    <Scene id="intro" label="Introduction">
      {/* Masthead */}
      <div className="flex items-start justify-between gap-4">
        <p data-a="down" className="flex items-center gap-2">
          <Code2 aria-hidden className="size-3.5 text-accent" strokeWidth={1.5} />
          <span className="label text-ink">
            {profile.firstName} {profile.lastName}
          </span>
        </p>
        <p data-a="down" className="label hidden text-ink-soft/70 sm:block">
          {profile.location}
        </p>
      </div>

      {/* The name sits behind the portrait — he stands in his own headline. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-[74%] flex-col items-center"
      >
        <span className="overflow-hidden">
          <span
            data-a="reveal"
            className="display block text-[clamp(2.5rem,11vw,8.5rem)] text-ink-soft/35"
          >
            {profile.firstName}
          </span>
        </span>
        <span className="overflow-hidden">
          <span
            data-a="reveal"
            className="display block text-[clamp(3.75rem,17vw,13rem)] tracking-[-0.03em] text-ink"
          >
            {profile.lastName}
          </span>
        </span>
      </div>

      <FloatingNavigation />

      {/* Positioning + scroll cue */}
      <div className="absolute inset-x-[max(1.25rem,5vw)] bottom-[max(1.25rem,4svh)] z-20 hidden items-end justify-between gap-6 lg:flex">
        <div className="max-w-[22rem]">
          <p data-a="up" className="label mb-2 text-accent">
            {profile.role}
          </p>
          <p data-a="up" className="font-slab text-[clamp(1.05rem,0.85rem+0.6vw,1.5rem)] font-light leading-snug text-ink">
            {profile.tagline}
          </p>
          <p data-a="up" className="mt-1.5 text-sm text-ink-soft/80">
            {profile.positioning}
          </p>
        </div>

        <p data-a="fade" className="flex items-center gap-2 pb-1">
          <span className="label text-ink-soft/70">Scroll to explore</span>
          <MoveDown
            aria-hidden
            className="size-3.5 animate-bounce text-accent"
            strokeWidth={1.5}
          />
        </p>
      </div>

      {/* Compact variant: fewer elements, same message. */}
      <div className="absolute inset-x-[max(1.25rem,5vw)] bottom-[max(1.25rem,3svh)] z-20 lg:hidden">
        <p data-a="up" className="label mb-1.5 text-accent">
          {profile.role}
        </p>
        <p data-a="up" className="font-slab text-lg font-light leading-snug text-ink">
          {profile.tagline}
        </p>
      </div>
    </Scene>
  )
}
