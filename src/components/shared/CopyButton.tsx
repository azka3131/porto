import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'

interface CopyButtonProps {
  value: string
  label?: string
  copiedLabel?: string
  className?: string
}

export function CopyButton({ value, label, copiedLabel, className }: CopyButtonProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const [copied, setCopied] = useState(false)

  const idleText = label ?? copy.contact.copyLabel
  const doneText = copiedLabel ?? copy.contact.copiedLabel

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopy = async () => {
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
      } finally {
        document.body.removeChild(textarea)
      }
    }
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      onClick={handleCopy}
      aria-label={copied ? `${value} ${doneText}` : `${idleText} ${value}`}
      className={cn(
        copied && 'border-[var(--feedback-success)] text-[var(--feedback-success)]',
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{doneText}</span>
        </>
      ) : (
        <>
          <Copy
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          />
          <span>{idleText}</span>
        </>
      )}
    </Button>
  )
}
