import { useInView } from '../../hooks/useInView'
import { MaskLine } from './Reveal'

/**
 * "(02) — About" eyebrow plus a two-line serif heading whose second line is the accent.
 * tone="dark" is for the dark Contact band.
 */
export default function SectionHeading({
  id,
  index,
  label,
  lead,
  accent,
  tone = 'light',
}: {
  id: string
  index: string
  label: string
  lead: string
  accent: string
  tone?: 'light' | 'dark'
}) {
  const [ref, inView] = useInView<HTMLHeadingElement>()
  const dark = tone === 'dark'
  return (
    <div className="grid gap-6 md:grid-cols-12 md:gap-8">
      <p className={`eyebrow md:col-span-3 md:pt-5 ${dark ? '!text-paper/60' : ''}`}>
        <span className={dark ? 'text-rose' : 'text-accent'}>({index})</span> — {label}
      </p>
      <h2
        id={id}
        ref={ref}
        className="font-serif leading-[1.02] tracking-[-0.015em] text-[clamp(2.5rem,6vw,4.75rem)] md:col-span-9"
      >
        <MaskLine show={inView}>{lead}</MaskLine>
        <MaskLine show={inView} delay={140}>
          <em className={dark ? 'text-rose' : 'text-accent'}>{accent}.</em>
        </MaskLine>
      </h2>
    </div>
  )
}
