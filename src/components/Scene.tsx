import type { ReactNode } from 'react'
import type { SceneId } from '../data/scenes'

type Props = {
  id: SceneId
  label: string
  children: ReactNode
  className?: string
}

/** pl/pr are split rather than `px` so `lg:pr` can reserve the scene-index gutter. */
const SHELL =
  'absolute inset-0 z-20 pb-[max(1.25rem,4svh)] pl-[max(1.25rem,5vw)] pr-[max(1.25rem,5vw)] pt-[max(2.25rem,5svh)] lg:pr-[9rem] lg:pt-[max(1.5rem,5svh)]'

/**
 * Compact screens stack in three fixed bands — content, thought bubble,
 * character — so nothing ever lands on top of the portrait.
 */
export const COMPACT_BAND = 'pb-[38svh] lg:pb-0'

/**
 * Every scene occupies the same 100svh box. Only one is ever visible; the
 * master timeline swaps them by animating `autoAlpha` on this root.
 */
export default function Scene({ id, label, children, className = '' }: Props) {
  return (
    <section data-scene={id} aria-label={label} className={`${SHELL} ${className}`}>
      {children}
    </section>
  )
}
