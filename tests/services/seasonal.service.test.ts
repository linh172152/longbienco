import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SEASONAL_SETTINGS,
  getScheduledSeason,
  normalizeSeasonalSettings,
  resolveActiveSeasonalEffect,
} from '@/services/seasonal.service'

describe('seasonal.service', () => {
  it('defaults to OFF so corporate presentation stays clean out of the box', () => {
    expect(DEFAULT_SEASONAL_SETTINGS.testMode).toBe('off')
    expect(DEFAULT_SEASONAL_SETTINGS.autoSchedule).toBe(false)
    expect(resolveActiveSeasonalEffect(DEFAULT_SEASONAL_SETTINGS)).toBe('none')
  })

  it('enforces mutual exclusion between testMode and autoSchedule', () => {
    const normalized = normalizeSeasonalSettings({ testMode: 'christmas', autoSchedule: true })
    expect(normalized.testMode).toBe('christmas')
    expect(normalized.autoSchedule).toBe(false)
  })

  it('detects Christmas and Tết windows accurately in Vietnam UTC+7', () => {
    // Dec 20, 2026 in UTC+7
    expect(getScheduledSeason(new Date('2026-12-20T05:00:00Z'))).toBe('christmas')
    // Mùng 1 Tết 2026 is Feb 17, 2026 -> Feb 10 is inside [-15, +10]
    expect(getScheduledSeason(new Date('2026-02-10T05:00:00Z'))).toBe('tet')
    // July 15 is outside both holidays
    expect(getScheduledSeason(new Date('2026-07-15T05:00:00Z'))).toBe('none')
  })

  it('resolves active effect from testMode override before autoSchedule', () => {
    const regularDay = new Date('2026-07-15T05:00:00Z')
    expect(
      resolveActiveSeasonalEffect(
        { testMode: 'tet', autoSchedule: false, updatedAt: '' },
        regularDay,
      ),
    ).toBe('tet')
    expect(
      resolveActiveSeasonalEffect(
        { testMode: 'off', autoSchedule: true, updatedAt: '' },
        new Date('2026-12-24T05:00:00Z'),
      ),
    ).toBe('christmas')
  })
})
