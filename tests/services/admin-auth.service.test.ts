import { beforeEach, describe, expect, it } from 'vitest'
import {
  authenticateAdminLogin,
  createAdminSessionToken,
  getAdminCookieOptions,
  isAdminConfigured,
  resetAdminLoginRateLimiter,
  verifyAdminPassword,
  verifyAdminSessionToken,
} from '@/services/admin-auth.service'
import { getServerEnv } from '@/shared/config/env'

const testEnv = getServerEnv({
  NODE_ENV: 'production',
  ADMIN_PASSWORD: 'TestPassword2026!',
  ADMIN_SESSION_SECRET: 'super-secret-signing-key-32-chars',
})

describe('admin-auth.service', () => {
  beforeEach(() => {
    resetAdminLoginRateLimiter()
  })

  it('detects configured vs unconfigured admin password', () => {
    expect(isAdminConfigured(testEnv)).toBe(true)
    expect(isAdminConfigured(getServerEnv({ NODE_ENV: 'test', ADMIN_PASSWORD: '123' }))).toBe(false)
    expect(isAdminConfigured(getServerEnv({ NODE_ENV: 'test' }))).toBe(false)
  })

  it('verifies passwords safely and rejects mismatches', () => {
    expect(verifyAdminPassword('TestPassword2026!', testEnv)).toBe(true)
    expect(verifyAdminPassword('wrong-pass', testEnv)).toBe(false)
  })

  it('creates and verifies HMAC-SHA256 tokens and rejects tampered or expired tokens', () => {
    const now = 1_750_000_000
    const token = createAdminSessionToken(testEnv, now)
    expect(verifyAdminSessionToken(token, testEnv, now + 60)).toBe(true)
    expect(verifyAdminSessionToken(token, testEnv, now + 60 * 60 * 13)).toBe(false)
    expect(verifyAdminSessionToken(`${token.slice(0, -2)}aa`, testEnv, now + 60)).toBe(false)
    expect(verifyAdminSessionToken('malformed.token', testEnv, now)).toBe(false)
  })

  it('enforces brute-force IP rate limit after 10 failed attempts', () => {
    for (let i = 0; i < 10; i++) {
      const fail = authenticateAdminLogin('bad-password', '203.0.113.5', testEnv)
      expect(fail.ok).toBe(false)
      if (!fail.ok) expect(fail.status).toBe(401)
    }

    const blocked = authenticateAdminLogin('TestPassword2026!', '203.0.113.5', testEnv)
    expect(blocked.ok).toBe(false)
    if (!blocked.ok) {
      expect(blocked.status).toBe(429)
      expect(blocked.code).toBe('RATE_LIMITED')
    }
  })

  it('sets hardened cookie attributes for production', () => {
    const opts = getAdminCookieOptions(testEnv)
    expect(opts.httpOnly).toBe(true)
    expect(opts.sameSite).toBe('lax')
    expect(opts.secure).toBe(true)
    expect(opts.maxAge).toBe(43200)
  })
})
