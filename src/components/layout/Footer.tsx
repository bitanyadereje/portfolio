import { ArrowUp } from 'lucide-react'
import { navItems, profile } from '../../data/profile'
import ExternalLink from '../ui/ExternalLink'

export default function Footer() {
  return (
    <footer className="border-t border-paper/15 bg-ink py-14 text-paper">
      <div className="page-width grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="font-serif text-4xl">
            {profile.firstName} <em className="text-rose">{profile.lastName}</em>
          </p>
          <p className="mt-3 max-w-[24rem] text-paper/60">{profile.bio}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="eyebrow !text-paper/50">Index</p>
          <ul className="mt-4 space-y-2">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-paper/80 transition-colors hover:text-rose">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="eyebrow !text-paper/50">Elsewhere</p>
          <ul className="mt-4 space-y-2">
            {profile.links.map((l) => (
              <li key={l.label}>
                <ExternalLink href={l.href} className="text-paper/80 transition-colors hover:text-rose">
                  {l.label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className="text-paper/80 transition-colors hover:text-rose">
                Email
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-8 md:col-span-12">
          <p className="eyebrow !text-paper/50">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <a href="#top" className="eyebrow group flex items-center gap-2 !text-paper/70 transition-colors hover:!text-rose">
            Back to top
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
