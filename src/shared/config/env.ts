import { z } from 'zod'

const optionalTrimmedString = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = val?.trim()
    return trimmed && trimmed.length > 0 ? trimmed : undefined
  })

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_SITE_URL: optionalTrimmedString.transform((val) => {
    const fallback = 'https://www.longbienco.com'
    if (!val) return fallback
    try {
      const parsed = new URL(val)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
        ? parsed.toString().replace(/\/+$/, '')
        : fallback
    } catch {
      return fallback
    }
  }),
  CONTACT_TO_EMAIL: optionalTrimmedString.default('longbienxd@gmail.com'),
  CONTACT_FROM_EMAIL: optionalTrimmedString,
  SMTP_HOST: optionalTrimmedString,
  SMTP_PORT: optionalTrimmedString.transform((val) => {
    const num = Number(val ?? '465')
    return Number.isFinite(num) && num > 0 && num <= 65535 ? num : 465
  }),
  SMTP_SECURE: optionalTrimmedString.transform((val) => {
    if (val === undefined) return true
    return val.toLowerCase() === 'true' || val === '1'
  }),
  SMTP_USER: optionalTrimmedString,
  SMTP_PASS: optionalTrimmedString,
  RESEND_API_KEY: optionalTrimmedString,
  ADMIN_PASSWORD: optionalTrimmedString,
  ADMIN_SESSION_SECRET: optionalTrimmedString,
  SUPABASE_URL: optionalTrimmedString.transform((val) => val?.replace(/\/+$/, '')),
  SUPABASE_ANON_KEY: optionalTrimmedString,
  SUPABASE_SERVICE_ROLE_KEY: optionalTrimmedString,
  SUPABASE_GALLERY_BUCKET: optionalTrimmedString.default('gallery'),
  GEMINI_API_KEY: optionalTrimmedString,
  GEMINI_MODEL: optionalTrimmedString.default('gemini-flash-lite-latest'),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

/**
 * Single validated entrypoint for reading environment variables.
 * Parsed on demand so tests can safely override env values cleanly.
 */
export function getServerEnv(source: NodeJS.ProcessEnv = process.env): ServerEnv {
  return serverEnvSchema.parse(source)
}

export function getPublicSiteUrl(source: NodeJS.ProcessEnv = process.env): string {
  return getServerEnv(source).NEXT_PUBLIC_SITE_URL
}
