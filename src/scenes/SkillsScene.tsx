import Scene, { COMPACT_BAND } from '../components/Scene'
import { useStage } from '../context/StageContext'
import { backendSkills, frontendSkills, practices, type Skill } from '../data/skills'

function SkillRow({ skill, size }: { skill: Skill; size: 'core' | 'support' }) {
  const { setFocus } = useStage()
  const Icon = skill.icon
  const core = size === 'core'

  return (
    <li
      data-a={core ? 'left' : 'right'}
      data-cursor
      tabIndex={0}
      onMouseEnter={() => setFocus({ id: skill.id, thought: skill.thought, mood: skill.mood })}
      onMouseLeave={() => setFocus(null)}
      onFocus={() => setFocus({ id: skill.id, thought: skill.thought, mood: skill.mood })}
      onBlur={() => setFocus(null)}
      className="group flex w-fit cursor-default items-center gap-2.5 transition-transform duration-500 ease-out hover:translate-x-1"
    >
      <Icon
        aria-hidden
        className={`shrink-0 transition-colors duration-500 ${
          core
            ? 'size-4 text-ink-soft/45 group-hover:text-accent'
            : 'size-3 text-ink-soft/35 group-hover:text-accent'
        }`}
      />
      <span
        className={`font-slab font-light leading-none transition-colors duration-500 group-hover:text-accent ${
          core
            ? 'text-[clamp(1.05rem,0.85rem+0.75vw,1.6rem)] text-ink'
            : 'text-[clamp(0.9rem,0.8rem+0.3vw,1.05rem)] text-ink-soft'
        }`}
      >
        {skill.name}
      </span>
    </li>
  )
}

export default function SkillsScene() {
  const { setFocus } = useStage()

  return (
    <Scene id="skills" label="Skills">
      <div className={`flex h-full flex-col ${COMPACT_BAND}`}>
        <h2 data-a="down" className="label text-accent">
          <span className="text-ink-soft/50">04 — </span>Skills
        </h2>

        <div className="flex flex-1 items-center justify-between gap-4 lg:pb-[8svh]">
          <div>
            <p data-a="fade" className="label mb-3 text-ink-soft/50 lg:mb-5">
              Frontend
            </p>
            <ul className="flex flex-col gap-2 lg:gap-3.5">
              {frontendSkills.map((skill) => (
                <SkillRow key={skill.id} skill={skill} size="core" />
              ))}
            </ul>
          </div>

          <div className="text-right">
            <p data-a="fade" className="label mb-3 text-ink-soft/50 lg:mb-5">
              Also working with
            </p>
            <ul className="flex flex-col items-end gap-2 lg:gap-3.5">
              {backendSkills.map((skill) => (
                <SkillRow key={skill.id} skill={skill} size="support" />
              ))}
            </ul>
          </div>
        </div>

        {/* Engineering practices: quiet annotations, never headline material. */}
        <ul className="mx-auto flex max-w-[52rem] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pb-[max(0.5rem,1svh)]">
          {practices.map((practice, index) => (
            <li key={practice.id} data-a="up" className="flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden className="block size-[3px] rounded-full bg-ink-soft/25" />
              )}
              <button
                type="button"
                onMouseEnter={() =>
                  setFocus({ id: practice.id, thought: practice.thought, mood: practice.mood })
                }
                onMouseLeave={() => setFocus(null)}
                onFocus={() =>
                  setFocus({ id: practice.id, thought: practice.thought, mood: practice.mood })
                }
                onBlur={() => setFocus(null)}
                className="label text-ink-soft/55 transition-colors duration-300 hover:text-accent focus-visible:text-accent"
              >
                {practice.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Scene>
  )
}
