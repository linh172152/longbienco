import { createSeasonalRepository, type SeasonalRepository } from '@/data/seasonal.repository'
import { SEASONAL_SCHEDULE, TET_LUNAR_NEW_YEAR_DATES } from '@/shared/constants/seasonal-dates'
import type {
  ActiveSeasonalEffect,
  SeasonalScheduleSummary,
  SeasonalSettings,
  SeasonalStatusPayload,
  SeasonalTestMode,
} from '@/shared/types'

export const DEFAULT_SEASONAL_SETTINGS: SeasonalSettings = {
  testMode: 'off',
  autoSchedule: false,
  updatedAt: '2026-01-01T00:00:00.000Z',
}

export function normalizeSeasonalSettings(
  input: Partial<SeasonalSettings> | null | undefined,
  now: Date = new Date(),
): SeasonalSettings {
  if (!input) return DEFAULT_SEASONAL_SETTINGS
  const testMode: SeasonalTestMode =
    input.testMode === 'christmas' || input.testMode === 'tet' ? input.testMode : 'off'
  // Strict invariant: autoSchedule can only be enabled when testMode is 'off'
  const autoSchedule = testMode === 'off' ? Boolean(input.autoSchedule) : false
  return {
    testMode,
    autoSchedule,
    updatedAt: typeof input.updatedAt === 'string' ? input.updatedAt : now.toISOString(),
  }
}

export function getScheduledSeason(now: Date = new Date()): ActiveSeasonalEffect {
  const vnTime = new Date(now.getTime() + SEASONAL_SCHEDULE.vietnamUtcOffsetMs)
  const year = vnTime.getUTCFullYear()
  const month = vnTime.getUTCMonth() + 1
  const day = vnTime.getUTCDate()

  if (
    month === SEASONAL_SCHEDULE.christmasMonth &&
    day >= SEASONAL_SCHEDULE.christmasStartDay &&
    day <= SEASONAL_SCHEDULE.christmasEndDay
  ) {
    return 'christmas'
  }

  const todayUtcMs = Date.UTC(year, month - 1, day)
  for (const checkYear of [year, year + 1]) {
    const tetDate = TET_LUNAR_NEW_YEAR_DATES[checkYear]
    if (!tetDate) continue
    const tetMs = Date.UTC(checkYear, tetDate[0] - 1, tetDate[1])
    const dayDiff = Math.round((todayUtcMs - tetMs) / 86_400_000)
    if (dayDiff >= -SEASONAL_SCHEDULE.tetDaysBefore && dayDiff <= SEASONAL_SCHEDULE.tetDaysAfter) {
      return 'tet'
    }
  }

  return 'none'
}

export function resolveActiveSeasonalEffect(
  settings: SeasonalSettings,
  now: Date = new Date(),
): ActiveSeasonalEffect {
  if (settings.testMode === 'christmas') return 'christmas'
  if (settings.testMode === 'tet') return 'tet'
  if (settings.autoSchedule) return getScheduledSeason(now)
  return 'none'
}

export function getSeasonalScheduleSummary(now: Date = new Date()): SeasonalScheduleSummary {
  const vnTime = new Date(now.getTime() + SEASONAL_SCHEDULE.vietnamUtcOffsetMs)
  const vnYear = vnTime.getUTCFullYear()
  const vnTodayMs = Date.UTC(vnYear, vnTime.getUTCMonth(), vnTime.getUTCDate())

  const formatDate = (d: Date) =>
    `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`

  const formatTetWindow = (yr: number, md: readonly [number, number]) => {
    const tetMs = Date.UTC(yr, md[0] - 1, md[1])
    const start = new Date(tetMs - SEASONAL_SCHEDULE.tetDaysBefore * 86_400_000)
    const end = new Date(tetMs + SEASONAL_SCHEDULE.tetDaysAfter * 86_400_000)
    return `${formatDate(start)} – ${formatDate(end)}`
  }

  const currentTet = TET_LUNAR_NEW_YEAR_DATES[vnYear]
  const nextTet = TET_LUNAR_NEW_YEAR_DATES[vnYear + 1]
  let tetRange = '15 ngày trước Tết – Mùng 10 Tết'

  if (currentTet) {
    const currentTetEndMs =
      Date.UTC(vnYear, currentTet[0] - 1, currentTet[1]) + SEASONAL_SCHEDULE.tetDaysAfter * 86_400_000
    if (vnTodayMs <= currentTetEndMs) {
      tetRange = formatTetWindow(vnYear, currentTet)
    } else if (nextTet) {
      tetRange = formatTetWindow(vnYear + 1, nextTet)
    }
  } else if (nextTet) {
    tetRange = formatTetWindow(vnYear + 1, nextTet)
  }

  return {
    christmasRange: `${SEASONAL_SCHEDULE.christmasStartDay}/${SEASONAL_SCHEDULE.christmasMonth} – ${SEASONAL_SCHEDULE.christmasEndDay}/${SEASONAL_SCHEDULE.christmasMonth}`,
    tetRange,
  }
}

export async function getSeasonalStatus(
  repo: SeasonalRepository = createSeasonalRepository(),
  now: Date = new Date(),
): Promise<SeasonalStatusPayload> {
  const raw = await repo.read().catch(() => null)
  const settings = normalizeSeasonalSettings(raw, now)
  return {
    ok: true,
    settings,
    activeEffect: resolveActiveSeasonalEffect(settings, now),
    scheduledNow: getScheduledSeason(now),
    schedule: getSeasonalScheduleSummary(now),
  }
}

export async function updateSeasonalSettings(
  input: { testMode: SeasonalTestMode; autoSchedule: boolean },
  repo: SeasonalRepository = createSeasonalRepository(),
  now: Date = new Date(),
): Promise<SeasonalStatusPayload> {
  const normalized = normalizeSeasonalSettings(
    {
      testMode: input.testMode,
      autoSchedule: input.autoSchedule,
      updatedAt: now.toISOString(),
    },
    now,
  )
  const saved = await repo.write(normalized)
  return {
    ok: true,
    settings: saved,
    activeEffect: resolveActiveSeasonalEffect(saved, now),
    scheduledNow: getScheduledSeason(now),
    schedule: getSeasonalScheduleSummary(now),
  }
}
