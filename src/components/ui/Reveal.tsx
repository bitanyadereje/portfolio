import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

const EASE = 'ease-[cubic-bezier(0.2,0.8,0.2,1)]'

/** Fades and lifts its content in when scrolled into view. */
export default function Reveal({
  delay = 0,
  className = '',
  children,
}: {
  delay?: number
  className?: string
  children: ReactNode
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/** One line of a heading that slides up from behind a mask. */
export function MaskLine({ show, delay = 0, children }: { show: boolean; delay?: number; children: ReactNode }) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em] pr-[0.12em]">
      <span
        style={{ transitionDelay: `${delay}ms` }}
        className={`block transition-transform duration-[1100ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
          show ? 'translate-y-0' : 'translate-y-[110%]'
        }`}
      >
        {children}
      </span>
    </span>
  )
}
