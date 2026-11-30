import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'

export function useMotionPreferences() {
  const osReducedMotion = useReducedMotion()
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false,
  )

  useEffect(() => {
    const touchQuery = window.matchMedia('(hover: none), (pointer: coarse)')
    const mobileQuery = window.matchMedia('(max-width: 767px)')

    const syncMedia = () => {
      setIsTouchDevice(touchQuery.matches)
      setIsMobileViewport(mobileQuery.matches)
    }

    syncMedia()

    const handleVisibility = () => {
      setIsTabHidden(document.hidden)
    }

    touchQuery.addEventListener('change', syncMedia)
    mobileQuery.addEventListener('change', syncMedia)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      touchQuery.removeEventListener('change', syncMedia)
      mobileQuery.removeEventListener('change', syncMedia)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  const reducedMotion = Boolean(osReducedMotion) || !MOTION_CONFIG.enabled

  return {
    reducedMotion,
    isTouchDevice,
    isMobileViewport,
    isTabHidden,
  }
}
