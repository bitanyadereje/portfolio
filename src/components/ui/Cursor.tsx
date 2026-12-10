import { useEffect, useRef } from 'react'
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery'

/**
 * A small rose-gold dot with a trailing ring that swells over links and buttons.
 * Mouse only and off under reduced motion; the normal cursor stays visible.
 */
export default function Cursor() {
  const finePointer = useMediaQuery('(pointer: fine)')
  const reduce = useReducedMotion()
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const enabled = finePointer && !reduce

  useEffect(() => {
    if (!enabled) return
    let x = -100
    let y = -100
    let rx = x
    let ry = y
    let hover = false
    let visible = false
    let frame = 0

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      hover = !!(e.target as Element | null)?.closest?.('a, button')
      visible = true
    }
    const onLeave = () => (visible = false)

    const tick = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      if (dot.current && ring.current) {
        dot.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${hover ? 0 : 1})`
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${hover ? 1.9 : 1})`
        ring.current.style.backgroundColor = hover ? 'rgb(var(--accent) / 0.08)' : 'transparent'
        dot.current.style.opacity = ring.current.style.opacity = visible ? '1' : '0'
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent opacity-0 transition-[opacity] duration-200" />
      <div
        ref={ring}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-accent/50 opacity-0 transition-[background-color,opacity] duration-300"
      />
    </div>
  )
}
