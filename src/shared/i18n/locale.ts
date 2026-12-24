import type { Locale } from '@/shared/types'

export const LOCALES: readonly Locale[] = ['vi', 'en'] as const
export const DEFAULT_LOCALE: Locale = 'vi'

export function isLocale(value: string): value is Locale {
  return value === 'vi' || value === 'en'
}

export function resolveLocale(value: string | undefined): Locale {
  return value && isLocale(value) ? value : DEFAULT_LOCALE
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (clean === '/') return `/${locale}`
  return `/${locale}${clean}`
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = targetLocale
    return `/${segments.join('/')}`
  }
  return `/${targetLocale}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
}
