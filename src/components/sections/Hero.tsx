import { ArrowDown, Github, Linkedin } from 'lucide-react'
import { profile } from '../../data/profile'
import TextLink from '../ui/TextLink'

// One orchestrated entrance on load (name, then details). Disabled under reduced motion.
const enter = (ms: number) => ({ animationDelay: `${ms}ms` })

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex min-h-svh flex-col justify-end pb-12 pt-28 md:pb-20"
    >
      <div className="page-width">
        <div className="grid gap-y-5 md:grid-cols-12 md:gap-x-8">
          {/* Rail: sits beside the name on desktop, becomes a short ruled line above it on mobile */}
          <p
            className="label motion-safe:animate-rise border-t border-wine pt-3 md:col-span-2 md:mt-[0.9em] md:max-w-[10rem]"
            style={enter(0)}
          >
            {profile.role}
          </p>

          <div className="md:col-span-10">
            <h1
              id="hero-title"
              className="motion-safe:animate-rise font-serif font-light leading-[0.88] tracking-[-0.02em] text-ink text-[clamp(3.5rem,18vw,10rem)]"
              style={enter(120)}
            >
              {profile.name}
            </h1>

            <div className="mt-10 grid gap-8 border-t border-rule pt-8 md:mt-16 md:grid-cols-10 md:gap-x-8">
              <p
                className="motion-safe:animate-rise font-serif text-[1.625rem] leading-[1.25] text-ink md:col-span-5 md:text-[2rem]"
                style={enter(450)}
              >
                {profile.headline}
              </p>

              <div className="motion-safe:animate-rise md:col-span-4 md:col-start-7" style={enter(600)}>
                <p className="max-w-[34rem] text-[1rem] text-ink/85">{profile.intro}</p>

                <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.9375rem]">
                  <li>
                    <TextLink href="#projects">
                      View projects <ArrowDown size={16} strokeWidth={1.5} aria-hidden />
                    </TextLink>
                  </li>
                  <li>
                    <TextLink href="#contact">Contact</TextLink>
                  </li>
                  <li className="flex items-center gap-1 sm:ml-auto">
                    <a
                      href={profile.links.github}
                      aria-label="GitHub"
                      className="flex h-11 w-11 items-center justify-center text-taupe transition-colors hover:text-wine"
                    >
                      <Github size={20} strokeWidth={1.5} />
                    </a>
                    <a
                      href={profile.links.linkedin}
                      aria-label="LinkedIn"
                      className="flex h-11 w-11 items-center justify-center text-taupe transition-colors hover:text-wine"
                    >
                      <Linkedin size={20} strokeWidth={1.5} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
