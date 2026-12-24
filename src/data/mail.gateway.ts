import nodemailer from 'nodemailer'
import { getServerEnv, type ServerEnv } from '@/shared/config/env'
import { BRAND_COLORS, EXTERNAL_SERVICES } from '@/shared/constants/branding'

export interface ContactEmailMessage {
  readonly subject: string
  readonly text: string
  readonly html: string
  readonly replyTo?: string
}

export type MailSendResult =
  | { readonly ok: true; readonly provider: 'resend' | 'smtp'; readonly messageId?: string }
  | { readonly ok: false; readonly code: 'MAIL_NOT_CONFIGURED' | 'MAIL_DELIVERY_FAILED'; readonly detail: string }

export interface MailGateway {
  send(message: ContactEmailMessage): Promise<MailSendResult>
}

export function createMailGateway(env: ServerEnv = getServerEnv()): MailGateway {
  return {
    async send(message: ContactEmailMessage): Promise<MailSendResult> {
      const toEmail = env.CONTACT_TO_EMAIL

      if (env.RESEND_API_KEY) {
        try {
          const from = env.CONTACT_FROM_EMAIL || 'Long Bien Corporation <onboarding@resend.dev>'
          const response = await fetch(EXTERNAL_SERVICES.resendApiUrl, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${env.RESEND_API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from,
              to: [toEmail],
              subject: message.subject,
              text: message.text,
              html: message.html,
              ...(message.replyTo ? { reply_to: message.replyTo } : {}),
            }),
          })
          if (!response.ok) {
            return { ok: false, code: 'MAIL_DELIVERY_FAILED', detail: `Resend HTTP ${response.status}` }
          }
          const data = (await response.json().catch(() => ({}))) as { id?: string }
          return { ok: true, provider: 'resend', messageId: data.id }
        } catch (error) {
          return {
            ok: false,
            code: 'MAIL_DELIVERY_FAILED',
            detail: error instanceof Error ? error.message : 'Resend request error',
          }
        }
      }

      if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: env.SMTP_HOST,
            port: env.SMTP_PORT,
            secure: env.SMTP_SECURE,
            auth: {
              user: env.SMTP_USER,
              pass: env.SMTP_PASS,
            },
          })
          // Gmail SMTP requires the From address to match SMTP_USER for SPF/DKIM alignment
          const isGmailSmtp = env.SMTP_HOST.toLowerCase().includes('gmail.com')
          const from = isGmailSmtp
            ? `Long Bien Corporation <${env.SMTP_USER}>`
            : env.CONTACT_FROM_EMAIL || `Long Bien Corporation <${env.SMTP_USER}>`
          const info = await transporter.sendMail({
            from,
            to: toEmail,
            subject: message.subject,
            text: message.text,
            html: message.html,
            ...(message.replyTo ? { replyTo: message.replyTo } : {}),
            headers: { 'X-Auto-Response-Suppress': 'OOF, AutoReply' },
          })
          return { ok: true, provider: 'smtp', messageId: info.messageId }
        } catch (error) {
          return {
            ok: false,
            code: 'MAIL_DELIVERY_FAILED',
            detail: error instanceof Error ? error.message : 'SMTP send error',
          }
        }
      }

      return {
        ok: false,
        code: 'MAIL_NOT_CONFIGURED',
        detail: 'Neither RESEND_API_KEY nor SMTP_* credentials are configured.',
      }
    },
  }
}

export const EMAIL_STYLE_TOKENS = {
  obsidian: BRAND_COLORS.obsidian,
  vermilion: BRAND_COLORS.vermilion,
  canvas: BRAND_COLORS.canvas,
  surface: BRAND_COLORS.surface,
  ink: BRAND_COLORS.ink,
  inkSecondary: BRAND_COLORS.inkSecondary,
  inkMuted: BRAND_COLORS.inkMuted,
  hairline: BRAND_COLORS.hairline,
} as const
