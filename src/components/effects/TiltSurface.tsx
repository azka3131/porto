import { useState, type MouseEvent, type ReactNode } from 'react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'

interface TiltSurfaceProps {
  children: ReactNode
  className?: string
  maxTiltDeg?: number
}

export function TiltSurface({
  children,
  className,
  maxTiltDeg = 3,
}: TiltSurfaceProps) {
  const { reducedMotion, isTouchDevice, isMobileViewport } = useMotionPreferences()
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)')

  const disabled =
    reducedMotion || isTouchDevice || isMobileViewport || !MOTION_CONFIG.tiltEnabled

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5
    const rotateY = Number((xRatio * maxTiltDeg * 2).toFixed(2))
    const rotateX = Number((-yRatio * maxTiltDeg * 2).toFixed(2))
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`)
  }

  const handleMouseLeave = () => {
    if (disabled) return
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)')
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        disabled
          ? undefined
          : {
              transform,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={cn(className)}
    >
      {children}
    </div>
  )
}
