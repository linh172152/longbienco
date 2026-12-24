import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildContactEmailMessage,
  resetContactRateLimiter,
  submitContactInquiry,
} from '@/services/contact.service'

const VALID_INPUT = {
  locale: 'vi' as const,
  website: '',
  name: 'Nguyễn Văn An',
  phone: '0903 601 957',
  email: 'an.nguyen@example.com',
  company: 'Công ty ABC',
  subject: 'Tư vấn thiết kế Kiến trúc – Xây dựng',
  message: 'Chúng tôi cần tư vấn thiết kế và thi công nhà xưởng 5000m2 tại Bình Chánh.',
}

describe('contact.service', () => {
  beforeEach(() => {
    resetContactRateLimiter()
  })

  it('silently accepts honeypot spam without sending email', async () => {
    const send = vi.fn()
    const result = await submitContactInquiry(
      { ...VALID_INPUT, website: 'https://spam.example' },
      { clientIp: '198.51.100.1' },
      { send },
    )
    expect(result.status).toBe(200)
    expect(result.body).toEqual({ ok: true, provider: 'honeypot' })
    expect(send).not.toHaveBeenCalled()
  })

  it('returns bilingual fieldErrors for invalid input', async () => {
    const send = vi.fn()
    const result = await submitContactInquiry(
      { ...VALID_INPUT, name: 'A', phone: '123', email: 'bad-email', message: 'short' },
      { clientIp: '198.51.100.2' },
      { send },
    )
    expect(result.status).toBe(400)
    expect(result.body.ok).toBe(false)
    if (!result.body.ok) {
      expect(result.body.code).toBe('VALIDATION_ERROR')
      expect(Object.keys(result.body.fieldErrors ?? {})).toEqual(
        expect.arrayContaining(['name', 'phone', 'email', 'message']),
      )
    }
    expect(send).not.toHaveBeenCalled()
  })

  it('escapes HTML, strips header newlines, and preserves RFC 6068 mailto address', () => {
    const msg = buildContactEmailMessage(
      {
        ...VALID_INPUT,
        name: '<b>Tester</b>\r\nBcc:evil@x.com',
        message: '<script>alert(1)</script> cần báo giá gấp',
      },
      '23/12/2026 11:00:00',
    )
    expect(msg.subject).not.toMatch(/[\r\n]/)
    expect(msg.html).not.toContain('<script>')
    expect(msg.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
    expect(msg.html).toContain('mailto:an.nguyen@example.com?subject=')
    expect(msg.replyTo).toBe('an.nguyen@example.com')
  })

  it('rate limits after 5 valid requests from the same IP within 10 minutes', async () => {
    const send = vi.fn().mockResolvedValue({ ok: true, provider: 'smtp' as const })
    for (let i = 0; i < 5; i++) {
      const res = await submitContactInquiry(
        VALID_INPUT,
        { clientIp: '198.51.100.9', nowMs: 1_000_000 + i * 1000 },
        { send },
      )
      expect(res.status).toBe(200)
    }

    const blocked = await submitContactInquiry(
      VALID_INPUT,
      { clientIp: '198.51.100.9', nowMs: 1_010_000 },
      { send },
    )
    expect(blocked.status).toBe(429)
    expect(blocked.body.ok).toBe(false)
    if (!blocked.body.ok) expect(blocked.body.code).toBe('RATE_LIMITED')
    expect(send).toHaveBeenCalledTimes(5)
  })
})
