import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useTransform } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'

interface PhotoProximityFrameProps {
  children: ReactNode
  className?: string
}

export function PhotoProximityFrame({ children, className }: PhotoProximityFrameProps) {
  const cfg = MOTION_CONFIG.photoProximity
  const { reducedMotion, isTouchDevice, isTabHidden } = useMotionPreferences()

  const rootRef = useRef<HTMLDivElement | null>(null)
  const borderHighlightRef = useRef<HTMLDivElement | null>(null)
  const gridPatternId = useId().replace(/:/g, '')

  // Only toggles on direct enter/leave (never per mousemove) to trigger one-shot scan line & color reveal
  const [isDirectlyOver, setIsDirectlyOver] = useState(false)
  const [scanRunKey, setScanRunKey] = useState(0)

  const mvRotateX = useMotionValue(0)
  const mvRotateY = useMotionValue(0)
  const mvScale = useMotionValue(1)
  const mvParallaxX = useMotionValue(0)
  const mvParallaxY = useMotionValue(0)
  const mvBracketOffset = useMotionValue<number>(cfg.bracketTravelPx)
  const mvBracketOpacity = useMotionValue(0.45)

  const bracketTopLeftX = useTransform(mvBracketOffset, (v) => -v)
  const bracketTopLeftY = useTransform(mvBracketOffset, (v) => -v)
  const bracketTopRightX = useTransform(mvBracketOffset, (v) => v)
  const bracketTopRightY = useTransform(mvBracketOffset, (v) => -v)
  const bracketBottomLeftX = useTransform(mvBracketOffset, (v) => -v)
  const bracketBottomLeftY = useTransform(mvBracketOffset, (v) => v)
  const bracketBottomRightX = useTransform(mvBracketOffset, (v) => v)
  const bracketBottomRightY = useTransform(mvBracketOffset, (v) => v)

  const isEnabled = MOTION_CONFIG.enabled && cfg.enabled && !reducedMotion

  // Touch devices: play corner brackets once when photo enters viewport, disable cursor effects
  useEffect(() => {
    if (!isEnabled || !isTouchDevice) {
      if (!isEnabled) {
        mvBracketOffset.set(0)
        mvBracketOpacity.set(0.6)
      }
      return
    }

    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      mvBracketOffset.set(0)
      mvBracketOpacity.set(0.85)
      return
    }

    let rafId: number | null = null
    let started = false

    const playLockAnimation = () => {
      if (started) return
      started = true
      const startTime = performance.now()
      const duration = 550

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        mvBracketOffset.set(cfg.bracketTravelPx * (1 - eased))
        mvBracketOpacity.set(0.4 + 0.45 * eased)
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick)
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playLockAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [isEnabled, isTouchDevice, cfg.bracketTravelPx, mvBracketOffset, mvBracketOpacity])

  // Desktop proximity tracking via requestAnimationFrame & MotionValues (zero state updates on mousemove)
  useEffect(() => {
    if (!isEnabled || isTouchDevice) return

    const el = rootRef.current
    if (!el) return

    let rafId: number | null = null
    let isInView = true
    let wasOver = false

    const target = {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      parallaxX: 0,
      parallaxY: 0,
      bracketOffset: Number(cfg.bracketTravelPx),
      bracketOpacity: 0.4,
      borderOpacity: 0,
      px: 50,
      py: 50,
    }

    const current = { ...target }

    const startLoop = () => {
      if (rafId !== null) return
      const step = () => {
        if (!isInView || isTabHidden) {
          rafId = null
          return
        }

        const ease = 0.14
        current.rotateX += (target.rotateX - current.rotateX) * ease
        current.rotateY += (target.rotateY - current.rotateY) * ease
        current.scale += (target.scale - current.scale) * ease
        current.parallaxX += (target.parallaxX - current.parallaxX) * ease
        current.parallaxY += (target.parallaxY - current.parallaxY) * ease
        current.bracketOffset += (target.bracketOffset - current.bracketOffset) * ease
        current.bracketOpacity += (target.bracketOpacity - current.bracketOpacity) * ease
        current.borderOpacity += (target.borderOpacity - current.borderOpacity) * ease
        current.px += (target.px - current.px) * 0.2
        current.py += (target.py - current.py) * 0.2

        mvRotateX.set(current.rotateX)
        mvRotateY.set(current.rotateY)
        mvScale.set(current.scale)
        mvParallaxX.set(current.parallaxX)
        mvParallaxY.set(current.parallaxY)
        mvBracketOffset.set(current.bracketOffset)
        mvBracketOpacity.set(current.bracketOpacity)

        if (borderHighlightRef.current) {
          borderHighlightRef.current.style.setProperty('--prox-x', `${current.px.toFixed(1)}%`)
          borderHighlightRef.current.style.setProperty('--prox-y', `${current.py.toFixed(1)}%`)
          borderHighlightRef.current.style.setProperty(
            '--prox-opacity',
            current.borderOpacity.toFixed(3),
          )
        }

        const settled =
          Math.abs(target.rotateX - current.rotateX) < 0.01 &&
          Math.abs(target.rotateY - current.rotateY) < 0.01 &&
          Math.abs(target.scale - current.scale) < 0.0005 &&
          Math.abs(target.bracketOffset - current.bracketOffset) < 0.05 &&
          Math.abs(target.borderOpacity - current.borderOpacity) < 0.005

        if (!settled) {
          rafId = window.requestAnimationFrame(step)
        } else {
          rafId = null
        }
      }
      rafId = window.requestAnimationFrame(step)
    }

    const resetTargets = () => {
      target.rotateX = 0
      target.rotateY = 0
      target.scale = 1
      target.parallaxX = 0
      target.parallaxY = 0
      target.bracketOffset = cfg.bracketTravelPx
      target.bracketOpacity = 0.4
      target.borderOpacity = 0
      if (wasOver) {
        wasOver = false
        setIsDirectlyOver(false)
      }
      startLoop()
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!isInView || isTabHidden) return
      const rect = el.getBoundingClientRect()
      const cx = event.clientX
      const cy = event.clientY

      const clampedX = Math.max(rect.left, Math.min(cx, rect.right))
      const clampedY = Math.max(rect.top, Math.min(cy, rect.bottom))
      const distToBox = Math.hypot(cx - clampedX, cy - clampedY)

      const isOverNow =
        cx >= rect.left && cx <= rect.right && cy >= rect.top && cy <= rect.bottom

      if (isOverNow !== wasOver) {
        wasOver = isOverNow
        setIsDirectlyOver(isOverNow)
        if (isOverNow) {
          setScanRunKey((k) => k + 1)
        }
      }

      if (distToBox >= cfg.proximityDistancePx) {
        resetTargets()
        return
      }

      const strength = 1 - distToBox / cfg.proximityDistancePx
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const normX = Math.max(-1, Math.min(1, (cx - centerX) / (rect.width / 2 + cfg.proximityDistancePx)))
      const normY = Math.max(-1, Math.min(1, (cy - centerY) / (rect.height / 2 + cfg.proximityDistancePx)))

      target.rotateY = normX * cfg.maxTiltDeg * strength
      target.rotateX = -normY * cfg.maxTiltDeg * strength
      target.scale = 1 + (cfg.maxScale - 1) * strength
      target.parallaxX = -normX * cfg.maxParallaxPx * strength
      target.parallaxY = -normY * cfg.maxParallaxPx * strength
      target.bracketOffset = cfg.bracketTravelPx * (1 - strength)
      target.bracketOpacity = 0.4 + 0.55 * strength
      target.borderOpacity = 0.85 * strength
      target.px = ((cx - rect.left) / rect.width) * 100
      target.py = ((cy - rect.top) / rect.height) * 100

      startLoop()
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting
              if (!isInView) resetTargets()
            },
            { threshold: 0.05 },
          )
        : null
    observer?.observe(el)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', resetTargets)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      observer?.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', resetTargets)
    }
  }, [
    isEnabled,
    isTouchDevice,
    isTabHidden,
    cfg,
    mvRotateX,
    mvRotateY,
    mvScale,
    mvParallaxX,
    mvParallaxY,
    mvBracketOffset,
    mvBracketOpacity,
  ])

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative w-full max-w-[260px] sm:max-w-[285px] lg:max-w-[295px] 2xl:max-w-[340px]',
        className,
      )}
    >
      {/* Offset lines & subtle grid behind photo moving with light parallax */}
      <motion.div
        aria-hidden="true"
        style={
          isEnabled
            ? { x: mvParallaxX, y: mvParallaxY }
            : undefined
        }
        className="pointer-events-none absolute -inset-3 z-0 rounded-[14px]"
      >
        <svg className="h-full w-full" fill="none">
          <defs>
            <pattern
              id={gridPatternId}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                stroke="rgba(110, 168, 254, 0.08)"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect
            x="4"
            y="4"
            width="calc(100% - 8px)"
            height="calc(100% - 8px)"
            rx="12"
            fill={`url(#${gridPatternId})`}
          />
          <rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="14"
            stroke="var(--border-default)"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      {/* Main photo frame with cursor-facing 3D tilt, directional border brightness, scan line & grayscale->color */}
      <motion.div
        style={
          isEnabled
            ? {
                transformPerspective: 1000,
                rotateX: mvRotateX,
                rotateY: mvRotateY,
                scale: mvScale,
              }
            : undefined
        }
        className="relative z-10 overflow-hidden rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)]"
      >
        {/* Photo slot (grayscale -> color when cursor is directly over photo, if original has color) */}
        <div
          className={cn(
            'transition-[filter] duration-300 ease-out',
            isEnabled && !isTouchDevice
              ? isDirectlyOver
                ? 'grayscale-0'
                : 'grayscale'
              : 'grayscale-0',
          )}
        >
          {children}
        </div>

        {/* Single thin scan line when cursor moves directly onto the photo */}
        {isEnabled && !isTouchDevice && scanRunKey > 0 && isDirectlyOver && (
          <motion.div
            key={scanRunKey}
            aria-hidden="true"
            initial={{ y: '-8%', opacity: 0 }}
            animate={{ y: '112%', opacity: [0, 0.55, 0] }}
            transition={{
              duration: 0.65,
              ease: MOTION_CONFIG.easing.gentle,
            }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-[var(--accent)]"
          />
        )}

        {/* Directional 1px frame border highlight nearest the cursor (no outer glow) */}
        <div
          ref={borderHighlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[12px]"
          style={{
            padding: '1px',
            opacity: 'var(--prox-opacity, 0)',
            background:
              'radial-gradient(220px circle at var(--prox-x, 50%) var(--prox-y, 50%), rgba(147, 191, 255, 0.95), transparent 72%)',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </motion.div>

      {/* Four thin camera-focus corner brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
        <motion.span
          style={
            isEnabled
              ? { x: bracketTopLeftX, y: bracketTopLeftY, opacity: mvBracketOpacity }
              : { opacity: 0.6 }
          }
          className="absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-[1.5px] border-t-[1.5px] border-[var(--accent)]"
        />
        <motion.span
          style={
            isEnabled
              ? { x: bracketTopRightX, y: bracketTopRightY, opacity: mvBracketOpacity }
              : { opacity: 0.6 }
          }
          className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-[1.5px] border-t-[1.5px] border-[var(--accent)]"
        />
        <motion.span
          style={
            isEnabled
              ? { x: bracketBottomLeftX, y: bracketBottomLeftY, opacity: mvBracketOpacity }
              : { opacity: 0.6 }
          }
          className="absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px] border-[var(--accent)]"
        />
        <motion.span
          style={
            isEnabled
              ? { x: bracketBottomRightX, y: bracketBottomRightY, opacity: mvBracketOpacity }
              : { opacity: 0.6 }
          }
          className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px] border-[var(--accent)]"
        />
      </div>
    </div>
  )
}
