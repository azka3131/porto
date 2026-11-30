import { useEffect, useRef, useState } from 'react'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

export function HeroAmbientLight() {
  const { reducedMotion, isTabHidden } = useMotionPreferences()
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const paused = reducedMotion || isTabHidden || !inView

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        data-paused={paused ? 'true' : 'false'}
        className="hero-ambient-light absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(110, 168, 254, 0.09) 0%, rgba(28, 43, 69, 0.25) 45%, rgba(14, 23, 38, 0) 72%)',
        }}
      />
    </div>
  )
}
