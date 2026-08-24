import { BookOpen, GraduationCap } from 'lucide-react'
import Scene, { COMPACT_BAND } from '../components/Scene'
import { useStage } from '../context/StageContext'
import { education } from '../data/education'

const icons = [GraduationCap, BookOpen]

export default function EducationScene() {
  const { setFocus } = useStage()

  return (
    <Scene id="education" label="Education">
      <div className={`ml-auto flex h-full flex-col justify-center ${COMPACT_BAND} lg:w-[56%]`}>
        <h2 data-a="left" className="label mb-6 text-accent lg:mb-9">
          <span className="text-ink-soft/50">03 — </span>Education
        </h2>

        <div className="flex flex-col gap-7 lg:gap-11">
          {education.map((step, index) => {
            const Icon = icons[index]
            return (
              <article
                key={step.id}
                data-a="left"
                data-cursor
                onMouseEnter={() =>
                  setFocus({ id: step.id, thought: step.thought, mood: step.mood })
                }
                onMouseLeave={() => setFocus(null)}
                className="group relative max-w-[36rem]"
              >
                <div className="mb-2 flex items-center gap-3">
                  <Icon aria-hidden className="size-3.5 text-ink-soft/60" strokeWidth={1.5} />
                  <span className="label text-ink-soft/60">{step.field}</span>
                  <span className="hairline h-px flex-1" />
                  <span
                    className={`label flex items-center gap-1.5 ${
                      step.ongoing ? 'text-accent' : 'text-ink-soft/60'
                    }`}
                  >
                    {step.ongoing && (
                      <span className="block size-1.5 rounded-full bg-live" aria-hidden />
                    )}
                    {step.status}
                  </span>
                </div>

                <h3 className="display text-[clamp(1.4rem,1rem+2.2vw,2.8rem)] text-ink transition-colors duration-500 group-hover:text-accent">
                  {step.degree}
                </h3>

                {step.school && (
                  <p className="mt-1 text-sm text-ink-soft/70">{step.school}</p>
                )}

                <p className="mt-2.5 max-w-[30rem] text-[0.9rem] leading-relaxed text-ink-soft lg:text-[0.95rem]">
                  {step.description}
                </p>

                <p className="label mt-3 flex items-center gap-2 text-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="block h-px w-6 bg-accent" aria-hidden />
                  {step.annotation}
                </p>
              </article>
            )
          })}
        </div>

        <p data-a="fade" className="mt-7 hidden max-w-[32rem] text-sm text-ink-soft/70 sm:block lg:mt-10">
          An engineering base, a software specialisation, and professional frontend work running
          alongside both since 2022.
        </p>
      </div>
    </Scene>
  )
}
