import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import Scene, { COMPACT_BAND } from '../components/Scene'
import { useStage } from '../context/StageContext'
import { clientWork, projects } from '../data/projects'

export default function ProjectsScene() {
  const { activeProject, goToProject, setFocus } = useStage()
  const project = projects[activeProject]
  const visualRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)

  // Each project arrives as its own small case study, in either scroll direction.
  useLayoutEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(
      visualRef.current,
      { autoAlpha: 0, scale: 1.07, yPercent: 3 },
      { autoAlpha: 1, scale: 1, yPercent: 0, duration: 0.75, ease: 'power3.out' },
      0,
    )
    if (metaRef.current) {
      tl.fromTo(
        metaRef.current.querySelectorAll('[data-p]'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.055, ease: 'power3.out' },
        0.08,
      )
    }
    return () => {
      tl.kill()
    }
  }, [activeProject])

  return (
    <Scene id="projects" label="Projects">
      <div className={`flex h-full gap-6 ${COMPACT_BAND} lg:gap-10`}>
        {/* The visible label exists twice (wide / compact), so the heading that
            assistive tech and crawlers read is declared once, here. */}
        <h2 className="sr-only">Projects</h2>

        {/* Index of the case studies */}
        <div className="hidden w-[20%] shrink-0 flex-col lg:flex">
          <p aria-hidden data-a="down" className="label mb-7 text-accent">
            <span className="text-ink-soft/50">06 — </span>Projects
          </p>

          <ol className="flex flex-col gap-2.5">
            {projects.map((entry, index) => {
              const active = index === activeProject
              return (
                <li key={entry.id} data-a="left">
                  <button
                    type="button"
                    onClick={() => goToProject(index)}
                    onMouseEnter={() =>
                      setFocus({ id: entry.id, thought: entry.thought, mood: entry.mood })
                    }
                    onMouseLeave={() => setFocus(null)}
                    className="group flex items-baseline gap-2 text-left"
                  >
                    <span
                      className={`label transition-colors duration-500 ${
                        active ? 'text-accent' : 'text-ink-soft/35'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-slab text-[0.95rem] font-light leading-tight transition-colors duration-500 ${
                        active ? 'text-ink' : 'text-ink-soft/50 group-hover:text-ink-soft'
                      }`}
                    >
                      {entry.name}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          {/* Sits directly under the index so the character keeps the bottom-left corner. */}
          <div data-a="fade" className="mt-9">
            <p className="label mb-2.5 text-ink-soft/45">Client work</p>
            <ul className="flex flex-col gap-1.5">
              {clientWork.map((item) => (
                <li key={item.name}>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-1.5 text-[0.82rem] text-ink-soft/65 transition-colors duration-300 hover:text-accent"
                    >
                      {item.name}
                      <ArrowUpRight
                        aria-hidden
                        className="size-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        strokeWidth={1.5}
                      />
                    </a>
                  ) : (
                    <span className="text-[0.82rem] text-ink-soft/45">{item.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Active case study */}
        <div className="flex min-w-0 flex-1 flex-col justify-start lg:justify-center">
          <p aria-hidden data-a="down" className="label mb-4 text-accent lg:hidden">
            <span className="text-ink-soft/50">06 — </span>Projects
          </p>

          {/* max-h keeps the frame inside the viewport on short screens. */}
          <figure
            data-a="scale"
            className="relative aspect-[16/10] max-h-[44svh] w-full max-w-[46rem] overflow-hidden rounded-2xl border border-line bg-paper-pure shadow-lift"
          >
            <div ref={visualRef} key={project.id} className="size-full">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.name} interface`}
                  loading="lazy"
                  className="size-full object-cover object-top"
                  // Bright product UIs would glare against dark paper.
                  style={{ filter: 'var(--shot-treatment)' }}
                />
              ) : (
                <span className="display flex size-full items-center justify-center text-[clamp(1.5rem,4vw,3rem)] text-ink-soft/25">
                  {project.name}
                </span>
              )}
            </div>
          </figure>

          <div ref={metaRef} data-a="up" className="mt-5 max-w-[38rem] lg:mt-6">
            <div data-p className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="label text-accent">{project.sector}</span>
              <span className="hairline h-px w-8" />
              <span className="label text-ink-soft/50">
                {String(activeProject + 1).padStart(2, '0')} /{' '}
                {String(projects.length).padStart(2, '0')}
              </span>
            </div>

            <h3
              data-p
              className="display text-[clamp(1.5rem,1.1rem+2vw,2.6rem)] text-ink"
            >
              {project.name}
            </h3>

            <p data-p className="mt-1.5 font-slab text-[0.98rem] font-light text-ink-soft">
              {project.challenge}
            </p>

            <p
              data-p
              className="mt-2.5 hidden text-[0.88rem] leading-relaxed text-ink-soft/85 sm:block"
            >
              {project.description}
            </p>

            <div data-p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="label rounded-full border border-line px-2.5 py-1 text-ink-soft/60"
                >
                  {tech}
                </span>
              ))}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="label ml-1 flex items-center gap-1.5 text-accent underline-offset-4 hover:underline"
                >
                  Visit
                  <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Scene>
  )
}
