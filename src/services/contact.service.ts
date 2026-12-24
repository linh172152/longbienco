import {
  createMailGateway,
  EMAIL_STYLE_TOKENS,
  type ContactEmailMessage,
  type MailGateway,
} from '@/data/mail.gateway'
import { LIMITS } from '@/shared/constants/limits'
import { validateContactFields, type ContactRawInput } from '@/shared/schemas/contact.schema'
import type { ApiErrorCode } from '@/shared/types'

const contactRateStore = new Map<string, number[]>()

export function resetContactRateLimiter() {
  contactRateStore.clear()
}

export function isContactRateLimited(clientIp: string, nowMs = Date.now()): boolean {
  if (contactRateStore.size > LIMITS.rateStoreMaxEntries) {
    for (const [key, timestamps] of contactRateStore.entries()) {
      if (timestamps.every((ts) => nowMs - ts >= LIMITS.contactRateWindowMs)) {
        contactRateStore.delete(key)
      }
    }
  }
  const recent = (contactRateStore.get(clientIp) ?? []).filter(
    (ts) => nowMs - ts < LIMITS.contactRateWindowMs,
  )
  if (recent.length >= LIMITS.contactMaxRequests) {
    contactRateStore.set(clientIp, recent)
    return true
  }
  recent.push(nowMs)
  contactRateStore.set(clientIp, recent)
  return false
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function buildContactEmailMessage(
  input: ContactRawInput,
  submittedAt: string,
): ContactEmailMessage {
  const subjectTopic = input.subject || (input.locale === 'vi' ? 'Yêu cầu tư vấn chung' : 'General Inquiry')
  const safeSubject = stripHeaderNewlines(`Liên hệ từ ${input.name} – ${subjectTopic}`)
  const telHref = input.phone.replace(/[^\d+]/g, '')
  const safeEmail = input.email ? stripHeaderNewlines(input.email) : ''
  // Keep literal '@' per RFC 6068 so Gmail / mail clients pre-fill To + Subject
  const replyMailto = safeEmail
    ? `mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${subjectTopic}`)}`
    : null
  const localeLabel = input.locale === 'en' ? 'Tiếng Anh (EN)' : 'Tiếng Việt (VI)'

  const text = [
    'Long Biên Corporation – Yêu cầu tư vấn mới',
    '',
    '1. Thông tin khách hàng:',
    `- Họ và tên: ${input.name}`,
    ...(input.company ? [`- Đơn vị / Công ty: ${input.company}`] : []),
    `- Số điện thoại: ${input.phone}`,
    `- Email: ${safeEmail || 'Chưa cung cấp'}`,
    `- Lĩnh vực quan tâm: ${subjectTopic}`,
    '',
    '2. Nội dung yêu cầu:',
    input.message,
    '',
    `Tiếp nhận lúc: ${submittedAt} (GMT+7) · Ngôn ngữ: ${localeLabel}`,
  ].join('\n')

  const rows: { label: string; valueHtml: string }[] = [
    {
      label: 'Họ và tên',
      valueHtml: `<strong style="color:${EMAIL_STYLE_TOKENS.ink};font-size:15px;">${escapeHtml(input.name)}</strong>`,
    },
    ...(input.company ? [{ label: 'Đơn vị / Công ty', valueHtml: escapeHtml(input.company) }] : []),
    {
      label: 'Số điện thoại',
      valueHtml: telHref
        ? `<a href="tel:${escapeHtml(telHref)}" style="color:${EMAIL_STYLE_TOKENS.vermilion};font-weight:700;text-decoration:none;">${escapeHtml(input.phone)}</a>`
        : `<strong style="color:${EMAIL_STYLE_TOKENS.vermilion};">${escapeHtml(input.phone)}</strong>`,
    },
    {
      label: 'Email',
      valueHtml: safeEmail && replyMailto
        ? `<a href="${escapeHtml(replyMailto)}" style="color:${EMAIL_STYLE_TOKENS.ink};font-weight:600;text-decoration:none;">${escapeHtml(safeEmail)}</a>`
        : `<span style="color:${EMAIL_STYLE_TOKENS.inkMuted};">Chưa cung cấp</span>`,
    },
    {
      label: 'Lĩnh vực quan tâm',
      valueHtml: `<span style="color:${EMAIL_STYLE_TOKENS.ink};font-weight:600;">${escapeHtml(subjectTopic)}</span>`,
    },
  ]

  const html = `<!DOCTYPE html>
<html lang="vi">
<body style="margin:0;padding:24px 12px;background:${EMAIL_STYLE_TOKENS.canvas};font-family:Arial,Helvetica,sans-serif;color:${EMAIL_STYLE_TOKENS.ink};">
  <div style="max-width:600px;margin:0 auto;background:${EMAIL_STYLE_TOKENS.surface};border:1px solid ${EMAIL_STYLE_TOKENS.hairline};">
    <div style="height:4px;background:${EMAIL_STYLE_TOKENS.vermilion};"></div>
    <div style="padding:24px 28px;background:${EMAIL_STYLE_TOKENS.obsidian};color:${EMAIL_STYLE_TOKENS.surface};">
      <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${EMAIL_STYLE_TOKENS.inkMuted};">LONG BIÊN CORPORATION</p>
      <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;line-height:1.3;color:${EMAIL_STYLE_TOKENS.surface};">Yêu cầu tư vấn mới từ Website</h1>
    </div>
    <div style="padding:24px 28px;">
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.55;">
        ${rows
          .map(
            (row) => `<tr>
          <td style="padding:9px 12px 9px 0;border-bottom:1px solid ${EMAIL_STYLE_TOKENS.hairline};color:${EMAIL_STYLE_TOKENS.inkMuted};font-weight:600;width:155px;vertical-align:top;">${row.label}</td>
          <td style="padding:9px 0;border-bottom:1px solid ${EMAIL_STYLE_TOKENS.hairline};color:${EMAIL_STYLE_TOKENS.ink};vertical-align:top;">${row.valueHtml}</td>
        </tr>`,
          )
          .join('')}
      </table>
      <div style="margin-top:20px;padding:16px 18px;background:${EMAIL_STYLE_TOKENS.canvas};border-left:3px solid ${EMAIL_STYLE_TOKENS.vermilion};">
        <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${EMAIL_STYLE_TOKENS.inkMuted};">Nội dung chi tiết</p>
        <p style="margin:0;font-size:14px;line-height:1.65;color:${EMAIL_STYLE_TOKENS.ink};white-space:pre-line;">${escapeHtml(input.message)}</p>
      </div>
      ${
        replyMailto
          ? `<div style="margin-top:22px;"><a href="${escapeHtml(replyMailto)}" style="display:inline-block;padding:10px 18px;background:${EMAIL_STYLE_TOKENS.obsidian};color:${EMAIL_STYLE_TOKENS.surface};font-size:13px;font-weight:700;text-decoration:none;">Trả lời qua Email</a></div>`
          : ''
      }
      <p style="margin:22px 0 0;padding-top:14px;border-top:1px solid ${EMAIL_STYLE_TOKENS.hairline};font-size:12px;color:${EMAIL_STYLE_TOKENS.inkMuted};">
        Tiếp nhận lúc: ${escapeHtml(submittedAt)} (GMT+7) · Ngôn ngữ: ${escapeHtml(localeLabel)}
      </p>
    </div>
  </div>
</body>
</html>`

  return {
    subject: safeSubject,
    text,
    html,
    ...(safeEmail ? { replyTo: safeEmail } : {}),
  }
}

export async function submitContactInquiry(
  input: ContactRawInput,
  context: { clientIp: string; nowMs?: number },
  gateway: MailGateway = createMailGateway(),
): Promise<{
  readonly status: number
  readonly body:
    | { readonly ok: true; readonly provider: 'resend' | 'smtp' | 'honeypot' }
    | {
        readonly ok: false
        readonly code: ApiErrorCode
        readonly message: string
        readonly fieldErrors?: Record<string, string>
      }
}> {
  const isVi = input.locale === 'vi'

  // Honeypot silent acceptance for bots
  if (input.website.trim().length > 0) {
    return { status: 200, body: { ok: true, provider: 'honeypot' } }
  }

  const fieldErrors = validateContactFields(input)
  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: isVi
          ? 'Vui lòng kiểm tra lại các thông tin bắt buộc.'
          : 'Please review the highlighted required fields.',
        fieldErrors,
      },
    }
  }

  if (isContactRateLimited(context.clientIp, context.nowMs)) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        message: isVi
          ? 'Bạn đã gửi quá nhiều yêu cầu liên tiếp. Vui lòng thử lại sau 10 phút hoặc gọi hotline.'
          : 'Too many requests in a short time. Please try again in 10 minutes or call us directly.',
      },
    }
  }

  const submittedAt = new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'short',
    timeStyle: 'medium',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(context.nowMs ?? Date.now()))

  const message = buildContactEmailMessage(input, submittedAt)
  const sent = await gateway.send(message)

  if (!sent.ok) {
    console.error('[contact-api]', sent.code, sent.detail)
    return {
      status: sent.code === 'MAIL_NOT_CONFIGURED' ? 503 : 502,
      body: {
        ok: false,
        code: sent.code,
        message:
          sent.code === 'MAIL_NOT_CONFIGURED'
            ? isVi
              ? 'Hệ thống gửi email chưa được cấu hình (SMTP / Resend) trong .env.local. Vui lòng gọi trực tiếp hotline của công ty.'
              : 'Email delivery is not configured (SMTP / Resend) in .env.local. Please call our office hotline directly.'
            : isVi
              ? 'Hệ thống gửi email tạm thời chưa sẵn sàng. Vui lòng gọi trực tiếp hotline của công ty.'
              : 'Email delivery is temporarily unavailable. Please call our office hotline directly.',
      },
    }
  }

  return { status: 200, body: { ok: true, provider: sent.provider } }
}
