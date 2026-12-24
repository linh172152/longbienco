import type { Locale } from '@/shared/types'
import { enDictionary } from './en'
import { viDictionary, type UiDictionary } from './vi'

export type AppDictionary = typeof enDictionary

export function getDictionary(locale: Locale): AppDictionary {
  return locale === 'vi' ? (viDictionary as unknown as AppDictionary) : enDictionary
}

export type { UiDictionary }
