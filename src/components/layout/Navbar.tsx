import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import ExternalLink from '../ui/ExternalLink'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(['top', ...navItems.map((n) => n.id)])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll while the menu is open; close it with Escape or when the window grows to desktop size.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  const barStyle = scrolled || open ? 'border-line bg-paper' : 'border-transparent'

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${barStyle}`}>
        <div className="page-width flex h-[4.5rem] items-center justify-between gap-6">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={`${profile.name}, back to top`}
            className="group flex items-center gap-3"
          >
            <span className="grid h-10 w-10 place-items-center rounded-control border border-line bg-paper-card font-serif text-base italic text-accent shadow-soft transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              {profile.initials}
            </span>
            <span className="font-serif text-xl text-ink">
              {profile.firstName} <em className="text-accent">{profile.lastName}</em>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex gap-9">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    className={`eyebrow relative block py-2 transition-colors hover:text-ink ${
                      active === id ? '!text-ink' : ''
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-500 ease-smooth ${
                        active === id ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center">
            <a href="#contact" className="btn-primary group hidden !min-h-[2.5rem] !px-4 !text-sm lg:inline-flex">
              Let's talk
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <button
              type="button"
              className="-mr-2 flex h-11 items-center gap-2 rounded-control px-2 text-sm font-medium text-ink transition-colors hover:bg-paper-deep lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} strokeWidth={1.75} aria-hidden /> : <Menu size={20} strokeWidth={1.75} aria-hidden />}
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="fixed inset-0 z-30 overflow-y-auto bg-paper pt-[4.5rem] lg:hidden">
          <div className="page-width flex min-h-full flex-col py-10">
            <ul className="my-auto">
              {navItems.map(({ id, label }, i) => (
                <li
                  key={id}
                  className="border-b border-line first:border-t motion-safe:animate-rise"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? 'location' : undefined}
                    className={`flex items-baseline gap-5 py-5 font-serif text-[2.5rem] leading-none transition-colors ${
                      active === id ? 'italic text-accent' : 'text-ink'
                    }`}
                  >
                    <span className="font-sans text-xs font-medium not-italic tabular-nums text-muted">0{i + 2}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact shortcuts at the bottom of the menu */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 motion-safe:animate-rise" style={{ animationDelay: '320ms' }}>
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary">
                Let's talk
              </a>
              <ul className="flex gap-5 text-sm font-medium">
                {profile.links.map((l) => (
                  <li key={l.label}>
                    <ExternalLink href={l.href} className="text-muted transition-colors hover:text-accent">
                      {l.label}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      )}
    </>
  )
}
