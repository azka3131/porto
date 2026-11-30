import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isPlaceholderValue(value: string | undefined | null): boolean {
  if (!value) return true
  const trimmed = value.trim()
  return trimmed.length === 0 || (trimmed.startsWith('[') && trimmed.endsWith(']'))
}

export function formatListCount(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : (plural ?? singular)}`
}
