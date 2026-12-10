import type { AnchorHTMLAttributes } from 'react'

/** A link to another site: opens in a new tab and says so to screen readers. */
export default function ExternalLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
