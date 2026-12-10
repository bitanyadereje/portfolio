import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../../data/profile'
import ExternalLink from '../ui/ExternalLink'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="page-width relative">
        <SectionHeading id="contact-title" index="06" label="Contact" lead="Let's build something" accent="meaningful" tone="dark" />

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5 lg:col-start-4">
            <p className="text-[1.125rem] text-paper/70">
              Open to backend, data and AI engineering roles, collaborations and good conversations about building
              systems that are grounded and safe.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-light group">
                Send a message
                <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-outline-light max-w-full"
              >
                {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                <span aria-live="polite" className="min-w-0 break-all">{copied ? 'Copied!' : profile.email}</span>
              </button>
            </div>
            <p className="eyebrow mt-8 !text-paper/50">{profile.location}</p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4">
            <p className="eyebrow !text-paper/50">Elsewhere</p>
            <ul className="mt-4 border-t border-paper/15">
              {profile.links.map((l) => (
                <li key={l.label} className="border-b border-paper/15">
                  <ExternalLink
                    href={l.href}
                    className="group flex items-center justify-between py-5 font-serif text-3xl transition-colors hover:text-rose"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2 group-hover:italic">{l.label}</span>
                    <ArrowUpRight size={22} strokeWidth={1.25} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
