import { z } from 'zod'
import { LIMITS } from '@/shared/constants/limits'

export const chatMessageItemSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z
    .string()
    .trim()
    .min(1)
    .max(LIMITS.chatMaxMessageLength * 2),
})

export const chatPayloadSchema = z.object({
  locale: z.enum(['vi', 'en']).default('vi'),
  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .max(LIMITS.chatMaxMessageLength, 'Message is too long'),
  history: z
    .array(chatMessageItemSchema)
    .max(LIMITS.chatMaxHistoryMessages)
    .default([]),
})

export type ChatRequestInput = z.infer<typeof chatPayloadSchema>
