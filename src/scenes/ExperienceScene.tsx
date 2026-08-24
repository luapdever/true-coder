import { Landmark, Stethoscope } from 'lucide-react'
import Scene, { COMPACT_BAND } from '../components/Scene'
import { useStage } from '../context/StageContext'
import { experiences, formatPeriod } from '../data/experiences'

const sectorIcon = (sector: string) => (sector.includes('Fintech') ? Landmark : Stethoscope)

export default function ExperienceScene() {
  const { setFocus } = useStage()

  return (
    <Scene id="experience" label="Experience">
      <div className={`flex h-full flex-col justify-center ${COMPACT_BAND} lg:w-[58%]`}>
        <h2 data-a="right" className="label mb-6 text-accent lg:mb-9">
          <span className="text-ink-soft/50">05 — </span>Experience
        </h2>

        <ol className="flex flex-col">
          {experiences.map((experience, index) => {
            const Icon = sectorIcon(experience.sector)
            return (
              <li
                key={experience.id}
                data-a="right"
                data-cursor
                onMouseEnter={() =>
                  setFocus({
                    id: experience.id,
                    thought: experience.thought,
                    mood: experience.mood,
                  })
                }
                onMouseLeave={() => setFocus(null)}
                className={`group max-w-[38rem] ${index > 0 ? 'mt-6 border-t border-line pt-6 lg:mt-9 lg:pt-9' : ''}`}
              >
                <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="label text-ink transition-colors duration-500 group-hover:text-accent">
                    {formatPeriod(experience)}
                  </span>
                  <span className="label flex items-center gap-1.5 text-ink-soft/55">
                    <Icon aria-hidden className="size-3" strokeWidth={1.5} />
                    {experience.sector}
                  </span>
                  {experience.note && (
                    <span className="label text-ink-soft/40">{experience.note}</span>
                  )}
                </div>

                <h3 className="display text-[clamp(1.35rem,1rem+1.9vw,2.5rem)] text-ink">
                  {experience.company}
                </h3>
                <p className="mt-1 text-[0.9rem] text-ink-soft/80">{experience.role}</p>

                <p className="mt-2.5 max-w-[32rem] text-[0.9rem] leading-relaxed text-ink-soft">
                  {experience.description}
                </p>

                <ul className="mt-3 hidden flex-wrap gap-x-2.5 gap-y-1.5 sm:flex">
                  {experience.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="label rounded-full border border-line px-2.5 py-1 text-ink-soft/60 transition-colors duration-500 group-hover:border-sand group-hover:text-ink-soft"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </Scene>
  )
}
