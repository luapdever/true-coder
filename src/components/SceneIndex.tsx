import { useStage } from '../context/StageContext'
import { scenes } from '../data/scenes'

/**
 * Persistent index of the experience. On desktop it lives on the right edge as
 * a set of rules; on small screens it collapses to a single progress line.
 */
export default function SceneIndex() {
  const { activeIndex, setFocus, goToScene } = useStage()

  return (
    <>
      <nav
        aria-label="Sections"
        className="pointer-events-auto absolute right-[max(1.75rem,3vw)] top-1/2 z-30 hidden -translate-y-1/2 lg:block"
      >
        <ul className="flex flex-col items-end gap-3.5">
          {scenes.map((scene, index) => {
            const active = index === activeIndex
            return (
              <li key={scene.id}>
                <button
                  type="button"
                  onClick={() => goToScene(scene.id)}
                  onMouseEnter={() =>
                    setFocus({ id: `index-${scene.id}`, thought: scene.thought, mood: scene.mood })
                  }
                  onMouseLeave={() => setFocus(null)}
                  className="group flex items-center gap-2.5"
                  aria-current={active ? 'true' : undefined}
                >
                  {/* Numbers, not names: the gutter stays narrow and the scene
                      title is already carried by the thought bubble on hover. */}
                  <span
                    className={`label transition-colors duration-500 ${
                      active
                        ? 'text-accent'
                        : 'text-ink-soft/35 group-hover:text-ink-soft dark:text-ink-soft/50'
                    }`}
                  >
                    {scene.num}
                  </span>
                  <span className="sr-only">{scene.label}</span>
                  <span
                    className={`block h-px transition-all duration-500 ease-out ${
                      active
                        ? 'w-8 bg-accent'
                        : 'w-3.5 bg-ink/25 group-hover:w-6 group-hover:bg-ink/50'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Compact: one hairline of progress. The scene already names itself. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center px-[max(1.25rem,5vw)] pt-[max(1rem,2.5svh)] lg:hidden">
        {/* Stops short of the theme toggle sharing this row. */}
        <span className="hairline mt-[1.05rem] block h-px w-[calc(100%-3.25rem)] overflow-hidden">
          <span
            className="block h-px bg-accent transition-transform duration-700 ease-out"
            style={{
              transform: `scaleX(${(activeIndex + 1) / scenes.length})`,
              transformOrigin: 'left',
            }}
          />
        </span>
      </div>
    </>
  )
}
