import { z } from 'zod'

export const adminLoginSchema = z.object({
  password: z.string().trim().min(1, 'PASSWORD_REQUIRED').max(200),
})

export type AdminLoginInput = z.infer<typeof adminLoginSchema>
