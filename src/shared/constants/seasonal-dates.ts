/**
 * Exact Gregorian dates [month, day] of Lunar New Year (Mùng 1 Tết Nguyên Đán) for 2025–2035.
 */
export const TET_LUNAR_NEW_YEAR_DATES: Readonly<Record<number, readonly [number, number]>> = {
  2025: [1, 29],
  2026: [2, 17],
  2027: [2, 6],
  2028: [1, 26],
  2029: [2, 13],
  2030: [2, 3],
  2031: [1, 23],
  2032: [2, 11],
  2033: [1, 31],
  2034: [2, 19],
  2035: [2, 8],
}

export const SEASONAL_SCHEDULE = {
  vietnamUtcOffsetMs: 7 * 60 * 60 * 1000,
  christmasMonth: 12,
  christmasStartDay: 10,
  christmasEndDay: 26,
  tetDaysBefore: 15,
  tetDaysAfter: 10,
} as const
