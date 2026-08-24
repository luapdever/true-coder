import { createContext, useContext } from 'react'
import type { Mood } from '../data/profile'
import type { SceneDef, SceneId } from '../data/scenes'
import { scenes } from '../data/scenes'
import type { Theme } from '../hooks/useTheme'

/** What the character is currently reacting to. `null` falls back to the scene default. */
export type Focus = { id: string; thought: string; mood: Mood } | null

export type StageValue = {
  activeIndex: number
  activeScene: SceneDef
  activeProject: number
  focus: Focus
  setFocus: (focus: Focus) => void
  goToScene: (id: SceneId) => void
  goToProject: (index: number) => void
  compact: boolean
  theme: Theme
  setTheme: (theme: Theme) => void
  thought: { text: string; mood: Mood; key: string }
}

const fallback: StageValue = {
  activeIndex: 0,
  activeScene: scenes[0],
  activeProject: 0,
  focus: null,
  setFocus: () => {},
  goToScene: () => {},
  goToProject: () => {},
  compact: false,
  theme: 'light',
  setTheme: () => {},
  thought: { text: scenes[0].thought, mood: scenes[0].mood, key: 'intro' },
}

export const StageContext = createContext<StageValue>(fallback)

export function useStage() {
  return useContext(StageContext)
}

/**
 * Wires any element into the thought-bubble system: hovering it makes the
 * portrait react, leaving it hands the bubble back to the active scene.
 */
export function useFocusHandlers(id: string, thought: string, mood: Mood) {
  const { setFocus } = useStage()
  return {
    onMouseEnter: () => setFocus({ id, thought, mood }),
    onMouseLeave: () => setFocus(null),
    onFocus: () => setFocus({ id, thought, mood }),
    onBlur: () => setFocus(null),
  }
}
