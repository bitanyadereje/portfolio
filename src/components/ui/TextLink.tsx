import type { AnchorHTMLAttributes } from 'react'

/** Underlined text link; the underline darkens to wine on hover. */
export default function TextLink({ className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`inline-flex items-center gap-2 underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:text-wine hover:decoration-wine ${className}`}
      {...props}
    />
  )
}
