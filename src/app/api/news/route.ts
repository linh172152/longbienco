import { NextResponse, type NextRequest } from 'next/server'
import { getLiveNews } from '@/services/news.service'
import { LIMITS } from '@/shared/constants/limits'
import { resolveLocale } from '@/shared/i18n/locale'

export async function GET(request: NextRequest) {
  const locale = resolveLocale(request.nextUrl.searchParams.get('locale') ?? undefined)
  const rawLimit = Number(request.nextUrl.searchParams.get('limit') ?? LIMITS.newsDefaultLimit)
  const limit = Number.isFinite(rawLimit) ? rawLimit : LIMITS.newsDefaultLimit
  const refresh = request.nextUrl.searchParams.get('refresh') === '1'

  try {
    const result = await getLiveNews({ locale, limit, refresh })
    return NextResponse.json(
      { ok: true, ...result },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (error) {
    console.error('[api/news] GET failed', error)
    return NextResponse.json(
      { ok: false, code: 'INTERNAL_ERROR', message: 'Không thể tải nguồn tin ngành lúc này.' },
      { status: 500 },
    )
  }
}
