import { useEffect, useRef } from 'react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

interface GridPulse {
  axis: 'h' | 'v'
  linePos: number
  pos: number
  dir: 1 | -1
  length: number
  speed: number
  alpha: number
}

export function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { reducedMotion, isTouchDevice, isMobileViewport, isTabHidden } = useMotionPreferences()

  const cfg = MOTION_CONFIG.heroBackground
  const isEnabled = MOTION_CONFIG.enabled && MOTION_CONFIG.particlesEnabled && cfg.enabled && !reducedMotion

  useEffect(() => {
    if (!isEnabled) return

    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let animationId: number | null = null
    let isInView = true
    let lastTime = performance.now()
    const pointer = { x: -9999, y: -9999, active: false }

    const count =
      isMobileViewport || isTouchDevice ? cfg.mobileParticleCount : cfg.desktopParticleCount
    const particles: Particle[] = []
    const pulses: GridPulse[] = []

    const createPulse = (): GridPulse => {
      const grid = cfg.gridSizePx
      const cols = Math.max(2, Math.floor(width / grid))
      const rows = Math.max(2, Math.floor(height / grid))
      const axis: 'h' | 'v' = Math.random() > 0.45 ? 'h' : 'v'
      const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1

      if (axis === 'h') {
        const row = 1 + Math.floor(Math.random() * Math.max(1, rows - 1))
        const startX = dir === 1 ? width * 0.35 : width
        return {
          axis: 'h',
          linePos: row * grid,
          pos: startX,
          dir,
          length: 34,
          speed: cfg.pulseSpeedPxPerSec * (0.85 + Math.random() * 0.3),
          alpha: 0.34,
        }
      }

      const minCol = Math.max(1, Math.floor((width * 0.42) / grid))
      const colSpan = Math.max(1, cols - minCol)
      const col = minCol + Math.floor(Math.random() * colSpan)
      return {
        axis: 'v',
        linePos: col * grid,
        pos: dir === 1 ? -20 : height + 20,
        dir,
        length: 34,
        speed: cfg.pulseSpeedPxPerSec * (0.85 + Math.random() * 0.3),
        alpha: 0.34,
      }
    }

    const initScene = () => {
      particles.length = 0
      for (let i = 0; i < count; i += 1) {
        // Higher density on the right side, lighter on the left so text stays calm
        const isRightCluster = i < Math.ceil(count * 0.78)
        const minX = isRightCluster ? width * 0.46 : width * 0.18
        const spanX = isRightCluster ? width * 0.52 : width * 0.28
        particles.push({
          x: minX + Math.random() * spanX,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          radius: cfg.dotMinRadius + Math.random() * (cfg.dotMaxRadius - cfg.dotMinRadius),
        })
      }

      pulses.length = 0
      const pulseTotal = isMobileViewport ? 1 : cfg.maxGridPulses
      for (let i = 0; i < pulseTotal; i += 1) {
        const p = createPulse()
        // Stagger initial positions so pulses don't spawn simultaneously
        p.pos = p.axis === 'h' ? width * (0.42 + i * 0.18) : height * (0.2 + i * 0.25)
        pulses.push(p)
      }
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initScene()
    }

    resize()

    const handlePointerMove = (event: PointerEvent) => {
      if (isTouchDevice) return
      const rect = container.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active =
        pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting
            },
            { threshold: 0.05 },
          )
        : null
    observer?.observe(container)

    window.addEventListener('resize', resize)
    if (!isTouchDevice) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      document.addEventListener('pointerleave', handlePointerLeave)
    }

    const drawGrid = () => {
      const grid = cfg.gridSizePx
      // Subtle ambient grid lines on the right side
      ctx.strokeStyle = 'rgba(110, 168, 254, 0.032)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = Math.floor((width * 0.35) / grid) * grid; x <= width; x += grid) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, height)
      }
      for (let y = grid; y <= height; y += grid) {
        ctx.moveTo(width * 0.35, y + 0.5)
        ctx.lineTo(width, y + 0.5)
      }
      ctx.stroke()

      // Cursor spotlight grid highlight (desktop non-touch only)
      if (!isTouchDevice && pointer.active) {
        const radius = cfg.gridHighlightRadiusPx
        const gradient = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius,
        )
        gradient.addColorStop(0, `rgba(110, 168, 254, ${cfg.gridHighlightOpacity})`)
        gradient.addColorStop(0.6, `rgba(110, 168, 254, ${(cfg.gridHighlightOpacity * 0.35).toFixed(3)})`)
        gradient.addColorStop(1, 'rgba(110, 168, 254, 0)')

        const startX = Math.max(0, Math.floor((pointer.x - radius) / grid) * grid)
        const endX = Math.min(width, Math.ceil((pointer.x + radius) / grid) * grid)
        const startY = Math.max(0, Math.floor((pointer.y - radius) / grid) * grid)
        const endY = Math.min(height, Math.ceil((pointer.y + radius) / grid) * grid)

        ctx.strokeStyle = gradient
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let x = startX; x <= endX; x += grid) {
          ctx.moveTo(x + 0.5, startY)
          ctx.lineTo(x + 0.5, endY)
        }
        for (let y = startY; y <= endY; y += grid) {
          ctx.moveTo(startX, y + 0.5)
          ctx.lineTo(endX, y + 0.5)
        }
        ctx.stroke()
      }
    }

    const drawGridPulses = (dtSeconds: number) => {
      for (let i = 0; i < pulses.length; i += 1) {
        const p = pulses[i]
        p.pos += p.dir * p.speed * dtSeconds

        const outOfBounds =
          p.axis === 'h'
            ? p.pos < width * 0.25 - p.length || p.pos > width + p.length
            : p.pos < -p.length || p.pos > height + p.length

        if (outOfBounds) {
          pulses[i] = createPulse()
          continue
        }

        const tail = p.pos - p.dir * p.length
        const x1 = p.axis === 'h' ? tail : p.linePos + 0.5
        const y1 = p.axis === 'h' ? p.linePos + 0.5 : tail
        const x2 = p.axis === 'h' ? p.pos : p.linePos + 0.5
        const y2 = p.axis === 'h' ? p.linePos + 0.5 : p.pos

        const grad = ctx.createLinearGradient(x1, y1, x2, y2)
        grad.addColorStop(0, 'rgba(110, 168, 254, 0)')
        grad.addColorStop(1, `rgba(110, 168, 254, ${p.alpha})`)

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
    }

    const renderFrame = (now: number) => {
      const dtSeconds = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      if (isInView && !isTabHidden) {
        ctx.clearRect(0, 0, width, height)

        drawGrid()
        drawGridPulses(dtSeconds)

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i]
          p.x += p.vx
          p.y += p.vy

          if (p.x < width * 0.16) {
            p.x = width * 0.16
            p.vx *= -1
          } else if (p.x > width) {
            p.x = width
            p.vx *= -1
          }

          if (p.y < 0) {
            p.y = 0
            p.vy *= -1
          } else if (p.y > height) {
            p.y = height
            p.vy *= -1
          }

          // Cursor repulsion + connecting accent lines
          if (!isTouchDevice && pointer.active) {
            const dx = pointer.x - p.x
            const dy = pointer.y - p.y
            const dist = Math.hypot(dx, dy)

            if (dist < cfg.cursorPushRadiusPx && dist > 1) {
              const factor = (1 - dist / cfg.cursorPushRadiusPx) * cfg.cursorPushStrength
              p.x -= (dx / dist) * factor
              p.y -= (dy / dist) * factor
            }

            if (dist < cfg.cursorLinkDistancePx) {
              const linkAlpha = (1 - dist / cfg.cursorLinkDistancePx) * (cfg.lineOpacity * 1.1)
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(pointer.x, pointer.y)
              ctx.strokeStyle = `rgba(110, 168, 254, ${linkAlpha.toFixed(3)})`
              ctx.lineWidth = 0.9
              ctx.stroke()
            }
          }

          // Particle dot
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(110, 168, 254, ${cfg.dotOpacity})`
          ctx.fill()

          // Particle-to-particle lines
          for (let j = i + 1; j < particles.length; j += 1) {
            const q = particles[j]
            const dx = p.x - q.x
            const dy = p.y - q.y
            const dist = Math.hypot(dx, dy)
            if (dist < cfg.linkDistancePx) {
              const alpha = (1 - dist / cfg.linkDistancePx) * cfg.lineOpacity
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(q.x, q.y)
              ctx.strokeStyle = `rgba(110, 168, 254, ${alpha.toFixed(3)})`
              ctx.lineWidth = 0.85
              ctx.stroke()
            }
          }
        }
      }

      animationId = window.requestAnimationFrame(renderFrame)
    }

    animationId = window.requestAnimationFrame(renderFrame)

    return () => {
      if (animationId !== null) window.cancelAnimationFrame(animationId)
      observer?.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [isEnabled, isTouchDevice, isMobileViewport, isTabHidden, cfg])

  if (!isEnabled) {
    return null
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.38) 36%, rgba(0,0,0,1) 64%)',
        WebkitMaskImage:
          'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.38) 36%, rgba(0,0,0,1) 64%)',
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
