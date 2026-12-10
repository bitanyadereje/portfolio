import { useState, type PointerEvent } from 'react'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { categories, profile, projects, type Category, type Project } from '../../data/profile'
import ExternalLink from '../ui/ExternalLink'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

/** Moves the card's inner glow to wherever the pointer is. */
function trackGlow(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`)
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const panelId = `${p.slug}-highlights`

  return (
    <article
      onPointerMove={trackGlow}
      className="card-interactive group relative flex flex-col overflow-hidden p-6 md:p-9"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(380px_circle_at_var(--gx)_var(--gy),rgb(var(--blush)/0.45),transparent_70%)]"
      />

      <div className="relative flex items-baseline justify-between gap-4">
        <p className="eyebrow">
          <span className="text-accent">0{index + 1}</span> · {p.role}
        </p>
        <p className="eyebrow shrink-0 tabular-nums">{p.date}</p>
      </div>

      <h3 className="relative mt-5 font-serif text-[clamp(2.25rem,3.5vw,3rem)] leading-none">{p.title}</h3>
      <p className="relative mt-2 font-serif text-xl italic text-accent">{p.tagline}</p>
      <p className="relative mt-5 text-muted">{p.summary}</p>

      {/* The system as a pipeline: steps light up one after another on hover */}
      <div className="relative mt-7 rounded-control border border-line bg-paper p-4">
        <p className="eyebrow">How it flows</p>
        <ol className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2">
          {p.flow.map((step, i) => (
            <li key={step} className="flex items-center gap-1.5">
              <span
                style={{ transitionDelay: `${i * 140}ms` }}
                className="rounded-chip border border-line bg-paper-card px-2.5 py-1 text-[0.78rem] font-medium text-ink/80 transition-colors duration-300 ease-smooth group-hover:border-accent group-hover:bg-accent group-hover:text-white"
              >
                {step}
              </span>
              {i < p.flow.length - 1 && <ArrowRight size={12} className="text-muted" aria-hidden />}
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-6 flex-1">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="-mx-2 -my-1.5 flex items-center gap-2 rounded-chip px-2 py-1.5 text-sm font-medium transition-colors hover:bg-paper-deep hover:text-accent"
        >
          <Plus size={16} aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-45 text-accent' : ''}`} />
          {open ? 'Hide highlights' : 'Show highlights'}
        </button>
        <div
          id={panelId}
          aria-hidden={!open}
          className={`grid transition-[grid-template-rows] duration-500 ease-smooth ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="overflow-hidden">
            <ul className="space-y-3 pt-5">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[0.95rem]">
                  <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <ul className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
        {(p.code || p.live) && (
          <div className="flex gap-2">
            {p.code && (
              <ExternalLink href={p.code} aria-label={`${p.title} source code on GitHub`} className="link-chip">
                Code <ArrowUpRight size={14} aria-hidden />
              </ExternalLink>
            )}
            {p.live && (
              <ExternalLink href={p.live} aria-label={`${p.title} live site`} className="link-chip link-chip-accent">
                Live <ArrowUpRight size={14} aria-hidden />
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Work() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const shown = projects.filter((p) => filter === 'all' || p.categories.includes(filter))
  const count = (id: Category | 'all') =>
    id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(id)).length
  const github = profile.links.find((l) => l.label === 'GitHub')

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 md:py-32">
      <div className="page-width">
        <SectionHeading id="work-title" index="03" label="Work" lead="Systems I've" accent="built" />

        <Reveal className="mt-16 md:mt-24">
          <div role="group" aria-label="Filter projects" className="segmented">
            {categories.map((c) => {
              const selected = filter === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(c.id)}
                  className="segmented-item"
                >
                  {c.label}
                  <sup className="ml-1 font-medium tabular-nums text-[0.65rem]">{count(c.id)}</sup>
                </button>
              )
            })}
          </div>
        </Reveal>

        {shown.length === 0 && (
          <p className="mt-10 rounded-card border border-dashed border-line bg-paper-card px-6 py-12 text-center text-muted">
            No projects in this category yet.
          </p>
        )}
        <ul className="mt-10 grid items-start gap-5 lg:grid-cols-2">
          {shown.map((p, i) => (
            <li key={`${filter}-${p.slug}`} className="motion-safe:animate-rise" style={{ animationDelay: `${i * 90}ms` }}>
              <ProjectCard p={p} index={projects.indexOf(p)} />
            </li>
          ))}
        </ul>

        {github && (
          <Reveal className="mt-12 flex justify-center">
            <ExternalLink href={github.href} className="btn-secondary group">
              More on GitHub
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </ExternalLink>
          </Reveal>
        )}
      </div>
    </section>
  )
}
