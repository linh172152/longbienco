import { z } from 'zod'

export const seasonalTestModeSchema = z.enum(['off', 'christmas', 'tet'])

export const seasonalUpdateSchema = z
  .object({
    testMode: seasonalTestModeSchema.default('off'),
    autoSchedule: z.boolean().default(false),
  })
  .refine((data) => !(data.testMode !== 'off' && data.autoSchedule), {
    message: 'MUTUALLY_EXCLUSIVE_MODES',
    path: ['autoSchedule'],
  })

export type SeasonalUpdateInput = z.infer<typeof seasonalUpdateSchema>
