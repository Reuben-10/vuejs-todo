import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Vue-specific utility for handling component props
export function withDefaults<T extends Record<string, any>>(
  props: T,
  defaults: Partial<T>
): T {
  return { ...defaults, ...props } as T
}

// Format date utility
export function formatDate(dateString: string) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Truncate text utility
export function truncateText(text: string, maxLength: number = 41) {
  if (typeof text !== 'string') return ''
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
}