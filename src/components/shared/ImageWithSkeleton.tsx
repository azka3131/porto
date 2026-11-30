import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'

interface ImageWithSkeletonProps {
  src?: string
  alt: string
  fallbackLabel?: string
  className?: string
  imgClassName?: string
  aspectClassName?: string
  priority?: boolean
}

export function ImageWithSkeleton({
  src,
  alt,
  fallbackLabel,
  className,
  imgClassName,
  aspectClassName = 'aspect-[16/10]',
  priority = false,
}: ImageWithSkeletonProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  const showFallback = !src || failed
  const resolvedFallback = fallbackLabel ?? copy.shared.imageUnavailableFallback

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-[var(--bg-raised)]',
        aspectClassName,
        className,
      )}
    >
      {!showFallback && !loaded && (
        <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />
      )}

      {showFallback ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-[var(--border-default)] p-4 text-center"
        >
          <ImageOff className="h-6 w-6 text-[var(--text-secondary)]" aria-hidden="true" />
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {resolvedFallback}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover object-top transition-[opacity,transform] duration-250 ease-out',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
    </div>
  )
}
