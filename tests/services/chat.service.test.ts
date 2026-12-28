import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GeminiGateway } from '@/data/gemini.gateway'
import {
  askConstructionAssistant,
  buildConstructionSystemPrompt,
  cleanAssistantReply,
  resetChatRateLimiter,
} from '@/services/chat.service'
import { LIMITS } from '@/shared/constants/limits'

describe('chat.service — construction-only Gemini assistant', () => {
  beforeEach(() => {
    resetChatRateLimiter()
  })

  it('builds a strict construction-only system prompt containing updated Long Bien details', () => {
    const prompt = buildConstructionSystemPrompt('vi')
    expect(prompt).toContain('Công ty TNHH Kiến trúc và Xây dựng Long Biên')
    expect(prompt).toContain('10 tỷ')
    expect(prompt).toContain('0903 601 957')
    expect(prompt).toContain('0774 946 497')
    expect(prompt).toContain('STRICT TOPIC BOUNDARY')
    expect(prompt).toContain('OUTPUT PLAIN TEXT ONLY')
    expect(prompt).toContain('Answer ONLY what the user asked')
    expect(prompt).toContain('Green Plaza')
  })

  it('strips raw Markdown symbols so AI replies look natural and clean', () => {
    const raw =
      '### Thông tin vốn điều lệ\nVốn điều lệ của **Công ty TNHH Kiến trúc và Xây dựng Long Biên** là **10 tỷ VNĐ**.\n* Hạng mục `PCCC` và *cơ điện*.'
    const cleaned = cleanAssistantReply(raw)
    expect(cleaned).not.toContain('**')
    expect(cleaned).not.toContain('###')
    expect(cleaned).not.toContain('`')
    expect(cleaned).toContain('10 tỷ VNĐ')
    expect(cleaned).toContain('- Hạng mục PCCC và cơ điện.')
  })

  it('returns 200 with model reply when Gemini gateway succeeds', async () => {
    const gateway: GeminiGateway = {
      generateReply: vi.fn().mockResolvedValue({
        ok: true,
        reply: 'Móng băng phù hợp cho nhà phố 3-4 tầng trên nền đất ổn định.',
        model: 'gemini-3.8-flash',
      }),
    }

    const res = await askConstructionAssistant(
      { locale: 'vi', message: 'Nhà phố 3 tầng nên chọn loại móng nào?', history: [] },
      { clientIp: '198.51.100.10' },
      gateway,
    )

    expect(res.status).toBe(200)
    expect(res.body.ok).toBe(true)
    if (res.body.ok) {
      expect(res.body.reply).toContain('Móng băng')
      expect(res.body.model).toBe('gemini-3.8-flash')
    }
  })

  it('returns 503 AI_NOT_CONFIGURED when GEMINI_API_KEY is missing', async () => {
    const gateway: GeminiGateway = {
      generateReply: vi.fn().mockResolvedValue({
        ok: false,
        code: 'AI_NOT_CONFIGURED',
        detail: 'GEMINI_API_KEY is not configured.',
      }),
    }

    const res = await askConstructionAssistant(
      { locale: 'vi', message: 'Chi phí xây nhà cấp 4?', history: [] },
      { clientIp: '198.51.100.11' },
      gateway,
    )

    expect(res.status).toBe(503)
    expect(res.body.ok).toBe(false)
    if (!res.body.ok) {
      expect(res.body.code).toBe('AI_NOT_CONFIGURED')
    }
  })

  it('enforces per-IP rate limiting after exceeding chatMaxRequests', async () => {
    const gateway: GeminiGateway = {
      generateReply: vi.fn().mockResolvedValue({
        ok: true,
        reply: 'OK',
        model: 'gemini-2.5-flash',
      }),
    }

    for (let i = 0; i < LIMITS.chatMaxRequests; i++) {
      const okRes = await askConstructionAssistant(
        { locale: 'en', message: 'What is concrete curing time?', history: [] },
        { clientIp: '198.51.100.55', nowMs: 1_000_000 + i * 1000 },
        gateway,
      )
      expect(okRes.status).toBe(200)
    }

    const blocked = await askConstructionAssistant(
      { locale: 'en', message: 'One more question', history: [] },
      { clientIp: '198.51.100.55', nowMs: 1_050_000 },
      gateway,
    )
    expect(blocked.status).toBe(429)
    expect(blocked.body.ok).toBe(false)
    if (!blocked.body.ok) {
      expect(blocked.body.code).toBe('RATE_LIMITED')
    }
  })
})
