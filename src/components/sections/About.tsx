import { useState } from 'react'
import { Plus } from 'lucide-react'
import { focusAreas, profile } from '../../data/profile'
import { useCountUp } from '../../hooks/useCountUp'
import { useInView } from '../../hooks/useInView'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function Stat({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const n = useCountUp(value, start)
  return (
    <div className="border-t border-line pt-5">
      <p className="font-serif text-[clamp(3rem,6vw,4.75rem)] leading-none tabular-nums">
        {n.toLocaleString('en-US')}
        <span className="italic text-accent">{suffix}</span>
      </p>
      <p className="mt-3 max-w-[16rem] text-[0.95rem] text-muted">{label}</p>
    </div>
  )
}

export default function About() {
  const [open, setOpen] = useState(0)
  const [statsRef, statsInView] = useInView<HTMLDivElement>()

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="page-width">
        <SectionHeading id="about-title" index="02" label="About" lead="How I" accent="think" />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <Reveal className="sm:grid sm:grid-cols-2 sm:items-end sm:gap-10 lg:col-span-4 lg:block">
            {profile.portrait && (
              <figure className="group relative mx-auto w-full max-w-[20rem] sm:mx-0">
                {/* Offset arch outline sits behind the photo and shifts on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border border-accent/40 transition-transform duration-700 group-hover:translate-x-5 group-hover:translate-y-5"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-line bg-paper-card">
                  <img
                    src={profile.portrait}
                    alt={`Portrait of ${profile.name}`}
                    width={720}
                    height={720}
                    loading="lazy"
                    className="h-full w-full origin-top scale-[1.15] object-cover grayscale transition-all duration-700 group-hover:scale-[1.2] group-hover:grayscale-0"
                  />
                </div>
              </figure>
            )}

            <dl className="mt-12 border-t border-line sm:mt-0 lg:mt-12">
              {profile.facts.map((f) => (
                <div key={f.label} className="grid gap-1 border-b border-line py-4">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="text-[clamp(1.2rem,1.8vw,1.45rem)] leading-[1.6] text-ink">{profile.about[0]}</p>
              <p className="mt-6 max-w-[38rem] text-muted">{profile.about[1]}</p>
            </Reveal>

            <Reveal delay={100} className="mt-16">
              <h3 className="eyebrow">What I work on</h3>
              <ul className="mt-6 border-t border-line">
                {focusAreas.map((area, i) => {
                  const isOpen = open === i
                  return (
                    <li key={area.title} className="border-b border-line">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`focus-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="group flex w-full items-baseline gap-5 py-6 text-left md:gap-8"
                      >
                        <span className="font-medium tabular-nums text-xs text-accent">0{i + 1}</span>
                        <span
                          className={`flex-1 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-none transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-accent ${
                            isOpen ? 'italic text-accent' : ''
                          }`}
                        >
                          {area.title}
                        </span>
                        <Plus
                          size={20}
                          strokeWidth={1.5}
                          aria-hidden
                          className={`shrink-0 self-center transition-transform duration-500 ${isOpen ? 'rotate-45 text-accent' : 'text-muted'}`}
                        />
                      </button>
                      <div
                        id={`focus-${i}`}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows] duration-500 ease-smooth ${
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-8 pl-9 md:pl-12">
                            <p className="max-w-[36rem] text-muted">{area.text}</p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {area.tags.map((t) => (
                                <li key={t} className="tag">
                                  {t}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Numbers from the projects, counting up when they come into view */}
        <div ref={statsRef} className="mt-20 grid gap-10 sm:grid-cols-3 md:mt-28 md:gap-8">
          {profile.stats.map((s) => (
            <Stat key={s.label} {...s} start={statsInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
