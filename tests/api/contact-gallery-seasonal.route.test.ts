import { NextRequest } from 'next/server'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { POST as postChat } from '@/app/api/chat/route'
import { POST as postContact } from '@/app/api/contact/route'
import { GET as getGallery, POST as postGallery } from '@/app/api/gallery/route'
import { GET as getSeasonal, PUT as putSeasonal } from '@/app/api/seasonal/route'
import { createAdminSessionToken } from '@/services/admin-auth.service'
import { resetContactRateLimiter } from '@/services/contact.service'
import { LIMITS } from '@/shared/constants/limits'

describe('API route boundary contracts', () => {
  const origPwd = process.env.ADMIN_PASSWORD
  const origSec = process.env.ADMIN_SESSION_SECRET

  beforeEach(() => {
    resetContactRateLimiter()
    process.env.ADMIN_PASSWORD = 'ApiTestPassword2026!'
    process.env.ADMIN_SESSION_SECRET = 'api-test-signing-secret-123456789'
  })

  afterEach(() => {
    process.env.ADMIN_PASSWORD = origPwd
    process.env.ADMIN_SESSION_SECRET = origSec
  })

  it('validates /api/contact JSON and required fields', async () => {
    const req = new NextRequest('http://localhost:3006/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locale: 'vi', name: '', phone: '', message: '' }),
    })
    const res = await postContact(req)
    expect(res.status).toBe(400)
    const body = (await res.json()) as { ok: boolean; code: string; fieldErrors: Record<string, string> }
    expect(body.ok).toBe(false)
    expect(body.code).toBe('VALIDATION_ERROR')
    expect(body.fieldErrors.name).toBeTruthy()
  })

  it('rejects invalid /api/gallery category and blocks unauthenticated POST', async () => {
    const badCat = await getGallery(new NextRequest('http://localhost:3006/api/gallery?category=invalid'))
    expect(badCat.status).toBe(400)

    const unauth = await postGallery(
      new NextRequest('http://localhost:3006/api/gallery', { method: 'POST' }),
    )
    expect(unauth.status).toBe(401)
  })

  it('enforces auth and mutual exclusion on PUT /api/seasonal', async () => {
    const getRes = await getSeasonal()
    expect(getRes.status).toBe(200)
    const getJson = (await getRes.json()) as { ok: boolean; activeEffect: string }
    expect(getJson.ok).toBe(true)

    const unauth = await putSeasonal(
      new NextRequest('http://localhost:3006/api/seasonal', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testMode: 'christmas', autoSchedule: false }),
      }),
    )
    expect(unauth.status).toBe(401)

    const token = createAdminSessionToken()
    const invalidCombo = await putSeasonal(
      new NextRequest('http://localhost:3006/api/seasonal', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          cookie: `${LIMITS.adminCookieName}=${token}`,
        },
        body: JSON.stringify({ testMode: 'christmas', autoSchedule: true }),
      }),
    )
    expect(invalidCombo.status).toBe(400)
  })

  it('validates /api/chat JSON payload and rejects empty messages', async () => {
    const emptyMsg = await postChat(
      new NextRequest('http://localhost:3006/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale: 'vi', message: '   ', history: [] }),
      }),
    )
    expect(emptyMsg.status).toBe(400)
    const body = (await emptyMsg.json()) as { ok: boolean; code: string }
    expect(body.ok).toBe(false)
    expect(body.code).toBe('VALIDATION_ERROR')
  })
})
