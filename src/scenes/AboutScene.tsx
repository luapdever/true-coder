import Scene, { COMPACT_BAND } from '../components/Scene'
import { about, profile } from '../data/profile'

export default function AboutScene() {
  return (
    <Scene id="about" label="About">
      <div className={`flex h-full flex-col justify-center ${COMPACT_BAND} lg:w-[54%]`}>
        <p data-a="right" className="label mb-6 text-accent lg:mb-8">
          <span className="text-ink-soft/50">02 — </span>
          {about.label}
        </p>

        <h2 className="mb-6 lg:mb-8">
          {about.lines.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span
                data-a="reveal"
                className="display block text-[clamp(1.5rem,1rem+3.1vw,3.4rem)] text-ink"
              >
                {line}
              </span>
            </span>
          ))}
        </h2>

        <p
          data-a="up"
          className="max-w-[34rem] text-[0.95rem] leading-relaxed text-ink-soft lg:text-base"
        >
          {about.paragraph}
        </p>

        <div data-a="mask" className="hairline my-6 hidden h-px w-full max-w-[34rem] sm:block lg:my-8" />

        <dl className="hidden max-w-[34rem] gap-3 sm:grid sm:grid-cols-3">
          {about.facts.map((fact) => (
            <div key={fact.key} data-a="up">
              <dt className="label mb-1.5 text-ink-soft/55">{fact.key}</dt>
              <dd className="text-[0.9rem] leading-snug text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p data-a="fade" className="mt-6 hidden text-sm text-ink-soft/70 sm:block lg:mt-8">
          Working since {profile.since}.
        </p>
      </div>
    </Scene>
  )
}
