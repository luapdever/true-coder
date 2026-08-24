import { FileDown, Mail, MapPin, PhoneCall } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'
import type { IconType } from 'react-icons'
import Scene, { COMPACT_BAND } from '../components/Scene'
import { useStage } from '../context/StageContext'
import { contact, profile } from '../data/profile'

type Channel = {
  id: string
  label: string
  value: string
  href: string
  icon: LucideIcon | IconType
  external?: boolean
  thought: string
}

const channels: Channel[] = [
  {
    id: 'email',
    label: 'Email',
    value: profile.links.email,
    href: `mailto:${profile.links.email}`,
    icon: Mail,
    thought: 'Écris-moi, je réponds vraiment.',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'Truecoder513',
    href: profile.links.github,
    icon: SiGithub,
    external: true,
    thought: 'Le code, il est par là.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Fresnel AGLOSSI',
    href: profile.links.linkedin,
    icon: FaLinkedinIn,
    external: true,
    thought: 'Pour la version cravate.',
  },
]

export default function ContactScene() {
  const { setFocus } = useStage()

  return (
    <Scene id="contact" label="Contact">
      <div className={`flex h-full flex-col ${COMPACT_BAND}`}>
        <p data-a="down" className="label text-accent">
          <span className="text-ink-soft/50">07 — </span>Contact
        </p>

        <div className="mt-[3svh] text-center lg:mt-[6svh]">
          <h2 className="overflow-hidden">
            <span
              data-a="reveal"
              className="display block text-[clamp(1.75rem,1rem+4.4vw,4.75rem)] text-ink"
            >
              {contact.headline}
            </span>
          </h2>
          <p
            data-a="up"
            className="mx-auto mt-3 hidden max-w-[34rem] text-[0.92rem] leading-relaxed text-ink-soft/80 sm:block"
          >
            {contact.sentence}
          </p>
        </div>

        <div className="mt-8 lg:mt-auto">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:gap-x-14">
            {channels.map((channel) => {
              const Icon = channel.icon
              return (
                <li key={channel.id} data-a="up">
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer' : undefined}
                    onMouseEnter={() =>
                      setFocus({ id: channel.id, thought: channel.thought, mood: 'smile' })
                    }
                    onMouseLeave={() => setFocus(null)}
                    onFocus={() =>
                      setFocus({ id: channel.id, thought: channel.thought, mood: 'smile' })
                    }
                    onBlur={() => setFocus(null)}
                    className="group flex flex-col items-center gap-1.5 text-center"
                  >
                    <span className="label flex items-center gap-1.5 text-ink-soft/50 transition-colors duration-500 group-hover:text-accent">
                      <Icon aria-hidden className="size-3" />
                      {channel.label}
                    </span>
                    <span className="relative font-slab text-[clamp(0.95rem,0.85rem+0.35vw,1.15rem)] font-light text-ink transition-colors duration-500 group-hover:text-accent">
                      {channel.value}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div
            data-a="fade"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-line pt-5 lg:mt-8"
          >
            <a
              href={profile.cv}
              download
              onMouseEnter={() =>
                setFocus({ id: 'cv', thought: 'Tout est là, en une page.', mood: 'calm' })
              }
              onMouseLeave={() => setFocus(null)}
              className="label flex items-center gap-2 text-ink-soft/70 transition-colors duration-300 hover:text-accent"
            >
              <FileDown aria-hidden className="size-3.5" strokeWidth={1.5} />
              Download CV
            </a>
            <a
              href={`tel:${profile.links.phone.replace(/\s/g, '')}`}
              className="label flex items-center gap-2 text-ink-soft/70 transition-colors duration-300 hover:text-accent"
            >
              <PhoneCall aria-hidden className="size-3.5" strokeWidth={1.5} />
              {profile.links.phone}
            </a>
            <p className="label ml-auto hidden items-center gap-2 text-ink-soft/40 sm:flex">
              <MapPin aria-hidden className="size-3.5" strokeWidth={1.5} />
              {profile.location}
            </p>
          </div>
        </div>
      </div>
    </Scene>
  )
}
