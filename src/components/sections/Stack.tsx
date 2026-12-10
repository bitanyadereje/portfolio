import { useState } from 'react'
import { stack } from '../../data/profile'
import Marquee from '../ui/Marquee'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const pad = (n: number) => String(n).padStart(2, '0')

function ToolChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-chip border border-line bg-paper-card px-3.5 py-2 text-[0.9rem] font-medium text-ink shadow-soft transition-colors duration-300 ease-smooth hover:border-accent hover:bg-accent hover:text-white"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Stack() {
  const [active, setActive] = useState(0)
  const group = stack[active]

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-line pt-24 md:pt-32">
      <div className="page-width">
        <SectionHeading id="stack-title" index="05" label="Stack" lead="What I" accent="build with" />

        <Reveal className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Hover or click a group to show its tools: beside the list from 1024px, right under the group below that */}
          <ul className="lg:col-span-5" aria-label="Tool groups">
            {stack.map((g, i) => {
              const selected = i === active
              return (
                <li key={g.group} className="border-b border-line first:border-t">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex w-full items-baseline gap-5 py-5 text-left"
                  >
                    <span className={`font-medium tabular-nums text-xs ${selected ? 'text-accent' : 'text-muted'}`}>{pad(i + 1)}</span>
                    <span
                      className={`flex-1 font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-none transition-all duration-300 ${
                        selected ? 'translate-x-2 italic text-accent' : 'text-ink/70 group-hover:text-ink'
                      }`}
                    >
                      {g.group}
                    </span>
                    <span className="font-medium tabular-nums text-xs text-muted">{pad(g.items.length)}</span>
                  </button>
                  <div
                    aria-hidden={!selected}
                    className={`grid transition-[grid-template-rows] duration-500 ease-smooth lg:hidden ${
                      selected ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pl-9">
                        <p className="mb-4 text-[0.95rem] text-muted">{g.note}</p>
                        <ToolChips items={g.items} />
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="card relative hidden min-h-[20rem] overflow-hidden bg-gradient-secondary p-10 lg:col-span-6 lg:col-start-7 lg:block">
            <div key={active} className="relative motion-safe:animate-rise" aria-live="polite">
              <p className="eyebrow !text-ink/80">
                {group.group} · {pad(group.items.length)} tools
              </p>
              <p className="mt-3 text-ink/80">{group.note}</p>
              <div className="mt-8">
                <ToolChips items={group.items} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-24 border-y border-line bg-paper-card py-5 md:mt-32 md:py-8">
        <Marquee items={stack.flatMap((g) => g.items)} reverse />
      </div>
    </section>
  )
}
