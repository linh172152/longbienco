import { NextRequest } from 'next/server'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DELETE, GET, POST } from '@/app/api/admin/login/route'
import { resetAdminLoginRateLimiter } from '@/services/admin-auth.service'
import { LIMITS } from '@/shared/constants/limits'

describe('/api/admin/login route handler', () => {
  const originalPassword = process.env.ADMIN_PASSWORD
  const originalSecret = process.env.ADMIN_SESSION_SECRET

  beforeEach(() => {
    resetAdminLoginRateLimiter()
    process.env.ADMIN_PASSWORD = 'RoutePassword2026!'
    process.env.ADMIN_SESSION_SECRET = 'route-test-signing-secret-123456'
  })

  afterEach(() => {
    process.env.ADMIN_PASSWORD = originalPassword
    process.env.ADMIN_SESSION_SECRET = originalSecret
  })

  it('rejects wrong password with 401 and sets httpOnly cookie on valid login', async () => {
    const badReq = new NextRequest('http://localhost:3006/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.1' },
      body: JSON.stringify({ password: 'incorrect' }),
    })
    const badRes = await POST(badReq)
    expect(badRes.status).toBe(401)

    const okReq = new NextRequest('http://localhost:3006/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.0.0.1' },
      body: JSON.stringify({ password: 'RoutePassword2026!' }),
    })
    const okRes = await POST(okReq)
    expect(okRes.status).toBe(200)
    const setCookie = okRes.headers.get('set-cookie') ?? ''
    expect(setCookie).toContain(`${LIMITS.adminCookieName}=`)
    expect(setCookie.toLowerCase()).toContain('httponly')

    const tokenValue = setCookie.split(';')[0].split('=')[1]
    const checkReq = new NextRequest('http://localhost:3006/api/admin/login', {
      headers: { cookie: `${LIMITS.adminCookieName}=${tokenValue}` },
    })
    const checkRes = await GET(checkReq)
    const checkJson = (await checkRes.json()) as { ok: boolean; authenticated: boolean }
    expect(checkJson.authenticated).toBe(true)

    const delRes = await DELETE()
    expect(delRes.status).toBe(200)
    expect(delRes.headers.get('set-cookie')).toContain('Max-Age=0')
  })
})
