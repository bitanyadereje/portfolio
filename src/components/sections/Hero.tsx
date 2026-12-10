import type { PointerEvent } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { profile } from '../../data/profile'
import Marquee from '../ui/Marquee'

// One orchestrated entrance on load. Disabled under reduced motion.
const enter = (ms: number) => ({ animationDelay: `${ms}ms` })

/** Soft highlight that follows the mouse across the hero gradient. */
function followLight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** One word of the name, rising letter by letter from behind a mask. */
function Word({ text, start, className = '' }: { text: string; start: number; className?: string }) {
  return (
    <span aria-hidden className={`-mb-[0.14em] flex overflow-hidden pb-[0.14em] pr-[0.1em] ${className}`}>
      {[...text].map((ch, i) => (
        <span key={i} className="inline-block motion-safe:animate-letter" style={enter(start + i * 55)}>
          {ch}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-title"
        onPointerMove={followLight}
        className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-12 pt-32 [--mx:75%] [--my:25%]"
      >
        {/* Background: the primary gradient, with a soft highlight that follows the pointer */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-primary" />
          <div className="absolute inset-0 bg-[radial-gradient(480px_circle_at_var(--mx)_var(--my),rgb(var(--surface)/0.5),transparent_65%)]" />
        </div>

        <div className="page-width relative">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 motion-safe:animate-rise" style={enter(0)}>
            {profile.availability && (
              <p className="badge-success">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-sage motion-safe:animate-ping" />
                  <span className="relative h-2 w-2 rounded-full bg-sage" />
                </span>
                {profile.availability}
              </p>
            )}
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{profile.role}</span>
              <span aria-hidden className="hidden text-rose sm:inline">·</span>
              <span>{profile.location}</span>
            </p>
          </div>

          <h1
            id="hero-title"
            aria-label={profile.name}
            className="mt-6 font-serif leading-[0.95] tracking-[-0.025em] text-[clamp(3.5rem,11vw,9.5rem)]"
          >
            <Word text={profile.firstName} start={150} />
            <Word text={profile.lastName} start={550} className="italic text-accent md:pl-[12vw]" />
          </h1>

          <div className="mt-10 grid gap-10 border-t border-line pt-8 md:mt-14 lg:grid-cols-12 lg:gap-8">
            <p
              className="font-serif text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.15] motion-safe:animate-rise lg:col-span-6"
              style={enter(900)}
            >
              I build <em className="text-accent">backend systems</em>, <em className="text-accent">data pipelines</em>{' '}
              and <em className="text-accent">practical AI</em>, from first principles.
            </p>

            <div className="motion-safe:animate-rise lg:col-span-5 lg:col-start-8" style={enter(1050)}>
              <p className="max-w-[38rem] text-muted">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#work" className="btn-primary group">
                  Selected work
                  <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
                </a>
                <a href="#contact" className="btn-secondary">
                  Get in touch
                </a>
              </div>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About"
            className="eyebrow mt-14 hidden items-center gap-4 transition-colors hover:text-ink md:flex"
          >
            <span aria-hidden className="relative h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-0 bg-accent motion-safe:animate-scrollcue" />
            </span>
            Scroll
          </a>
        </div>
      </section>

      <div className="border-y border-line bg-paper-card py-5 md:py-8">
        <Marquee items={profile.ticker} />
      </div>
    </>
  )
}
