import { useEffect, useRef } from 'react'
import { path } from '../../data/profile'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

/** Fills the timeline's rose-gold line as the list scrolls past the middle of the screen. */
function useScrollFill() {
  const list = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (!list.current || !fill.current) return
      const r = list.current.getBoundingClientRect()
      const mid = window.innerHeight * 0.6
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height))
      fill.current.style.transform = `scaleY(${p})`
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return [list, fill] as const
}

export default function Path() {
  const [list, fill] = useScrollFill()

  return (
    <section id="path" aria-labelledby="path-title" className="border-t border-line py-24 md:py-32">
      <div className="page-width">
        <SectionHeading id="path-title" index="04" label="Path" lead="Where I've" accent="grown" />

        <ol ref={list} className="relative mt-16 md:mt-24">
          {/* Timeline rail with a fill that follows the scroll */}
          <span aria-hidden className="absolute bottom-0 left-[5px] top-0 w-px bg-line md:left-[calc(25%+5px)]" />
          <span
            ref={fill}
            aria-hidden
            style={{ transform: 'scaleY(0)' }}
            className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-accent md:left-[calc(25%+5px)]"
          />

          {path.map((step, i) => (
            <li key={`${step.title}-${i}`} className="relative">
              <Reveal className="group grid gap-3 pb-14 pl-9 md:grid-cols-4 md:gap-0 md:pl-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-[0.55rem] h-[11px] w-[11px] rounded-full border border-accent bg-paper transition-colors duration-300 group-hover:bg-accent md:left-[25%]"
                />
                <div className="md:pr-10 md:text-right">
                  <p className="eyebrow tabular-nums">{step.period}</p>
                  <p className="mt-2 font-serif text-lg italic text-accent">{step.type}</p>
                </div>
                <div className="md:col-span-3 md:pl-14">
                  <h3 className="font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.05] transition-transform duration-500 group-hover:translate-x-2">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-medium text-ink/80">{step.org}</p>
                  <ul className="mt-4 max-w-[42rem] space-y-2 text-muted">
                    {step.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden className="mt-[0.85em] h-px w-4 shrink-0 bg-accent/60" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {step.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
