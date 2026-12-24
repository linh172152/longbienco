import { NextResponse, type NextRequest } from 'next/server'
import { verifyAdminSessionToken } from '@/services/admin-auth.service'
import { getSeasonalStatus, updateSeasonalSettings } from '@/services/seasonal.service'
import { LIMITS } from '@/shared/constants/limits'
import { seasonalUpdateSchema } from '@/shared/schemas/seasonal.schema'

export async function GET() {
  const status = await getSeasonalStatus()
  return NextResponse.json(status, { headers: { 'Cache-Control': 'no-store' } })
}

export async function PUT(request: NextRequest) {
  const token = request.cookies.get(LIMITS.adminCookieName)?.value
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json(
      { ok: false, code: 'UNAUTHORIZED', message: 'Vui lòng đăng nhập quản trị.' },
      { status: 401 },
    )
  }

  const raw = await request.json().catch(() => null)
  const parsed = seasonalUpdateSchema.safeParse(raw)
  if (!parsed.success) {
    const isMutuallyExclusive = parsed.error.issues.some(
      (issue) => issue.message === 'MUTUALLY_EXCLUSIVE_MODES',
    )
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: isMutuallyExclusive
          ? 'Vui lòng tắt chế độ Test dịp lễ trước khi bật Tự động theo lịch.'
          : 'Dữ liệu cấu hình hiệu ứng không hợp lệ.',
      },
      { status: 400 },
    )
  }

  try {
    const updated = await updateSeasonalSettings(parsed.data)
    return NextResponse.json(updated, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('[api/seasonal] PUT failed', error)
    return NextResponse.json(
      { ok: false, code: 'INTERNAL_ERROR', message: 'Không thể lưu cấu hình hiệu ứng mùa lễ hội.' },
      { status: 500 },
    )
  }
}
