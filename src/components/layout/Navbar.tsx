import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'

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

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const barStyle =
    scrolled || open ? 'border-rule bg-ivory/90 backdrop-blur' : 'border-transparent bg-transparent'

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${barStyle}`}>
      <div className="page-width flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label={`${profile.name}, back to top`}
          className="font-serif text-3xl leading-none text-wine"
        >
          {profile.initials}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-10">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`label relative py-2 transition-colors hover:text-wine ${
                    active === id ? '!text-wine' : ''
                  }`}
                >
                  {label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-wine transition-transform duration-300 ${
                      active === id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

    </header>
      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="fixed inset-0 z-30 bg-ivory pt-16 md:hidden">
          <ul className="page-width flex h-full flex-col justify-center pb-24">
            {navItems.map(({ id, label }) => (
              <li key={id} className="border-b border-rule first:border-t">
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 font-serif text-4xl font-light text-ink"
                >
                  {label}
                  {active === id && <span className="label !text-wine">Reading</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
