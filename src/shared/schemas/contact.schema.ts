import { z } from 'zod'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[0-9+\-().\s]{8,20}$/

export const contactPayloadSchema = z.object({
  locale: z.enum(['vi', 'en']).default('vi'),
  website: z.string().optional().default(''),
  name: z.string().trim().max(120).default(''),
  phone: z.string().trim().max(24).default(''),
  email: z.string().trim().max(160).optional().default(''),
  company: z.string().trim().max(160).optional().default(''),
  subject: z.string().trim().max(160).optional().default(''),
  message: z.string().trim().max(3000).default(''),
})

export type ContactRawInput = z.infer<typeof contactPayloadSchema>

export function validateContactFields(input: ContactRawInput): Record<string, string> {
  const isVi = input.locale === 'vi'
  const fieldErrors: Record<string, string> = {}

  if (input.name.length < 2) {
    fieldErrors.name = isVi
      ? 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).'
      : 'Please enter your full name (at least 2 characters).'
  }
  if (!PHONE_RE.test(input.phone)) {
    fieldErrors.phone = isVi
      ? 'Vui lòng nhập số điện thoại hợp lệ (8–20 ký tự số).'
      : 'Please enter a valid phone number (8–20 digits).'
  }
  if (input.email && !EMAIL_RE.test(input.email)) {
    fieldErrors.email = isVi
      ? 'Địa chỉ email không đúng định dạng.'
      : 'Please enter a valid email address.'
  }
  if (input.message.length < 10) {
    fieldErrors.message = isVi
      ? 'Vui lòng nhập nội dung cần tư vấn (tối thiểu 10 ký tự).'
      : 'Please provide details about your inquiry (at least 10 characters).'
  }

  return fieldErrors
}
