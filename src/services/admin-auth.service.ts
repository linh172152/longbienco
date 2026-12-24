import { createHmac, timingSafeEqual } from 'node:crypto'
import { getServerEnv, type ServerEnv } from '@/shared/config/env'
import { LIMITS } from '@/shared/constants/limits'

// In-memory brute-force limiter per IP (resettable in tests)
const loginAttemptsStore = new Map<string, number[]>()

export function resetAdminLoginRateLimiter() {
  loginAttemptsStore.clear()
}

export function isAdminLoginRateLimited(clientIp: string, nowMs = Date.now()): boolean {
  if (loginAttemptsStore.size > LIMITS.rateStoreMaxEntries) {
    for (const [key, timestamps] of loginAttemptsStore.entries()) {
      if (timestamps.every((ts) => nowMs - ts >= LIMITS.adminLoginRateWindowMs)) {
        loginAttemptsStore.delete(key)
      }
    }
  }
  const recent = (loginAttemptsStore.get(clientIp) ?? []).filter(
    (ts) => nowMs - ts < LIMITS.adminLoginRateWindowMs,
  )
  loginAttemptsStore.set(clientIp, recent)
  return recent.length >= LIMITS.adminLoginMaxAttempts
}

export function recordFailedAdminLogin(clientIp: string, nowMs = Date.now()): void {
  const recent = (loginAttemptsStore.get(clientIp) ?? []).filter(
    (ts) => nowMs - ts < LIMITS.adminLoginRateWindowMs,
  )
  recent.push(nowMs)
  loginAttemptsStore.set(clientIp, recent)
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

function resolveSigningSecret(env: ServerEnv): string {
  if (env.ADMIN_SESSION_SECRET && env.ADMIN_SESSION_SECRET.length >= LIMITS.adminMinSecretLength) {
    return env.ADMIN_SESSION_SECRET
  }
  if (env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.length >= LIMITS.adminMinPasswordLength) {
    return `lbc2-session-key::${env.ADMIN_PASSWORD}`
  }
  return ''
}

export function isAdminConfigured(env: ServerEnv = getServerEnv()): boolean {
  return Boolean(env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.length >= LIMITS.adminMinPasswordLength)
}

export function verifyAdminPassword(input: string, env: ServerEnv = getServerEnv()): boolean {
  if (!isAdminConfigured(env) || !env.ADMIN_PASSWORD) return false
  return safeEqual(input, env.ADMIN_PASSWORD)
}

export function createAdminSessionToken(
  env: ServerEnv = getServerEnv(),
  nowSeconds = Math.floor(Date.now() / 1000),
): string {
  const secret = resolveSigningSecret(env)
  if (!secret) {
    throw new Error('Admin signing secret is not configured.')
  }
  const exp = nowSeconds + LIMITS.adminSessionTtlSeconds
  const payload = `admin.${exp}`
  const sig = createHmac('sha256', secret).update(payload).digest('hex')
  return `${payload}.${sig}`
}

export function verifyAdminSessionToken(
  token: string | undefined,
  env: ServerEnv = getServerEnv(),
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  if (!token) return false
  const secret = resolveSigningSecret(env)
  if (!secret) return false

  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'admin') return false
  const exp = Number(parts[1])
  if (!Number.isFinite(exp) || exp < nowSeconds) return false

  const expectedSig = createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest('hex')
  return safeEqual(parts[2], expectedSig)
}

export function getAdminCookieOptions(env: ServerEnv = getServerEnv()) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: env.NODE_ENV === 'production',
    path: '/',
    maxAge: LIMITS.adminSessionTtlSeconds,
  }
}

export function authenticateAdminLogin(
  password: string,
  clientIp: string,
  env: ServerEnv = getServerEnv(),
):
  | { readonly ok: true; readonly token: string }
  | { readonly ok: false; readonly status: 401 | 429 | 503; readonly code: 'UNAUTHORIZED' | 'RATE_LIMITED' | 'NOT_CONFIGURED'; readonly message: string } {
  if (!isAdminConfigured(env)) {
    return {
      ok: false,
      status: 503,
      code: 'NOT_CONFIGURED',
      message: 'Hệ thống chưa cấu hình biến môi trường ADMIN_PASSWORD.',
    }
  }
  if (isAdminLoginRateLimited(clientIp)) {
    return {
      ok: false,
      status: 429,
      code: 'RATE_LIMITED',
      message: 'Quá nhiều lần đăng nhập thất bại. Vui lòng thử lại sau 15 phút.',
    }
  }
  if (!verifyAdminPassword(password, env)) {
    recordFailedAdminLogin(clientIp)
    return {
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Mật khẩu quản trị không chính xác.',
    }
  }
  return { ok: true, token: createAdminSessionToken(env) }
}
