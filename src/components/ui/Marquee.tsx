/** Endless horizontal ticker. Pauses on hover; still under reduced motion. */
export default function Marquee({
  items,
  reverse = false,
  className = '',
}: {
  items: string[]
  reverse?: boolean
  className?: string
}) {
  return (
    <div
      className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}
    >
      <div
        className="flex w-max motion-safe:animate-marquee hover:[animation-play-state:paused]"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-8 pr-8 font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] italic text-ink/75 md:gap-12 md:pr-12"
              >
                {item}
                <span aria-hidden className="not-italic text-accent text-[0.5em]">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
