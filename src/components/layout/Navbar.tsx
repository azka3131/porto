import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { AnimatedLabel } from '@/components/effects/AnimatedLabel'
import { BrandLogoLink } from '@/components/effects/BrandLogoLink'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'
import { LanguageSwitcher } from './LanguageSwitcher'

interface DesktopNavItemProps {
  label: string
  path: string
  active: boolean
  reducedMotion: boolean
  isTouchDevice: boolean
}

function DesktopNavItem({
  label,
  path,
  active,
  reducedMotion,
  isTouchDevice,
}: DesktopNavItemProps) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const interactiveActive = !isTouchDevice && (hovered || focused)

  return (
    <NavLink
      to={path}
      onMouseEnter={() => {
        if (!isTouchDevice) setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        if (!isTouchDevice) setFocused(true)
      }}
      onBlur={() => setFocused(false)}
      className={cn(
        'relative inline-flex min-h-[44px] items-center px-3.5 py-2 text-[0.95rem] font-medium rounded-[8px] transition-colors duration-200',
        active
          ? 'text-[var(--text-primary)]'
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:text-[var(--text-primary)]',
      )}
    >
      {/* Active link already shows route indicator below; play wave only without double underline */}
      <AnimatedLabel
        text={label}
        active={interactiveActive}
        showUnderline={!active}
        className="relative z-10"
      />
      {active && (
        <motion.span
          layoutId={reducedMotion ? undefined : 'navbar-active-indicator'}
          transition={{
            duration: reducedMotion ? 0 : MOTION_CONFIG.durations.interaction,
            ease: MOTION_CONFIG.easing.standard,
          }}
          aria-hidden="true"
          className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-[var(--accent)]"
        />
      )}
    </NavLink>
  )
}

export function Navbar() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const { brandName, items } = portfolioService.getNavigation(locale)
  const { initials } = portfolioService.getProfile(locale)
  const { pathname } = useLocation()
  const { reducedMotion, isTouchDevice } = useMotionPreferences()

  const [isScrolled, setIsScrolled] = useState(false)
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const mobileOpen = openForPath === pathname

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const isRouteActive = (targetPath: string) => {
    if (targetPath === '/') return pathname === '/'
    return pathname === targetPath || pathname.startsWith(`${targetPath}/`)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-[background-color,border-color,padding] duration-200 ease-out',
        isScrolled
          ? 'bg-[var(--bg-surface)]/95 border-b border-[var(--border-default)] py-2.5'
          : 'bg-transparent border-b border-transparent py-4',
      )}
    >
      <div className="container-portfolio flex items-center justify-between gap-4">
        <BrandLogoLink initials={initials} brandName={brandName} />

        {/* Desktop navigation + language switcher */}
        <div className="hidden md:flex items-center gap-3">
          <nav aria-label={copy.nav.mainAria} className="flex items-center gap-1">
            {items.map((item) => (
              <DesktopNavItem
                key={item.path}
                label={item.label}
                path={item.path}
                active={isRouteActive(item.path)}
                reducedMotion={reducedMotion}
                isTouchDevice={isTouchDevice}
              />
            ))}
          </nav>

          <LanguageSwitcher />
        </div>

        {/* Mobile controls: language switcher + menu button */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label={copy.nav.mobileAria}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_CONFIG.durations.interaction,
              ease: MOTION_CONFIG.easing.standard,
            }}
            className="md:hidden overflow-hidden border-t border-[var(--border-default)] bg-[var(--bg-surface)]"
          >
            <div className="container-portfolio py-4 flex flex-col gap-1">
              {items.map((item, idx) => {
                const active = isRouteActive(item.path)
                return (
                  <motion.div
                    key={item.path}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : MOTION_CONFIG.durations.fast,
                      delay: reducedMotion ? 0 : idx * 0.04,
                      ease: MOTION_CONFIG.easing.standard,
                    }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setOpenForPath(null)}
                      className={cn(
                        'flex min-h-[44px] items-center justify-between rounded-[8px] px-3.5 py-2.5 text-base font-medium transition-colors duration-200',
                        active
                          ? 'bg-[var(--bg-raised)] text-[var(--accent)] border border-[var(--border-default)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]',
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </NavLink>
                  </motion.div>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
