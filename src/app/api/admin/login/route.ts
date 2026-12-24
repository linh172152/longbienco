import { NextResponse, type NextRequest } from 'next/server'
import {
  authenticateAdminLogin,
  getAdminCookieOptions,
  isAdminConfigured,
  verifyAdminSessionToken,
} from '@/services/admin-auth.service'
import { LIMITS } from '@/shared/constants/limits'
import { adminLoginSchema } from '@/shared/schemas/auth.schema'

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(LIMITS.adminCookieName)?.value
  return NextResponse.json(
    {
      ok: true,
      authenticated: verifyAdminSessionToken(token),
      configured: isAdminConfigured(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

export async function POST(request: NextRequest) {
  const raw = await request.json().catch(() => null)
  const parsed = adminLoginSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR', message: 'Vui lòng nhập mật khẩu quản trị.' },
      { status: 400 },
    )
  }

  const auth = authenticateAdminLogin(parsed.data.password, extractClientIp(request))
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, code: auth.code, message: auth.message },
      { status: auth.status },
    )
  }

  const response = NextResponse.json({ ok: true, authenticated: true })
  response.cookies.set(LIMITS.adminCookieName, auth.token, getAdminCookieOptions())
  return response
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true, authenticated: false })
  response.cookies.set(LIMITS.adminCookieName, '', {
    ...getAdminCookieOptions(),
    maxAge: 0,
  })
  return response
}
