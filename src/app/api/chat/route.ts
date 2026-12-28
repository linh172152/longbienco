import { NextResponse, type NextRequest } from 'next/server'
import { askConstructionAssistant } from '@/services/chat.service'
import { chatPayloadSchema } from '@/shared/schemas/chat.schema'

export const maxDuration = 30

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

export async function POST(request: NextRequest) {
  const raw = await request.json().catch(() => null)
  if (!raw || typeof raw !== 'object') {
    return NextResponse.json(
      { ok: false, code: 'INVALID_JSON', message: 'Dữ liệu gửi lên không đúng định dạng JSON.' },
      { status: 400 },
    )
  }

  const parsed = chatPayloadSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Vui lòng nhập câu hỏi hợp lệ (tối đa 1000 ký tự).',
      },
      { status: 400 },
    )
  }

  const result = await askConstructionAssistant(parsed.data, {
    clientIp: extractClientIp(request),
  })
  return NextResponse.json(result.body, { status: result.status })
}
