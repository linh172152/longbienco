import { API_ROUTES } from '@/shared/constants/routes'
import type {
  ApiErrorResponse,
  ChatMessageItem,
  GalleryCategory,
  GalleryItem,
  LiveNewsItem,
  Locale,
  SeasonalStatusPayload,
  SeasonalTestMode,
  StorageMode,
} from '@/shared/types'

export type ApiCallResult<T> = (T & { readonly ok: true }) | ApiErrorResponse

async function requestJson<T>(input: string, init?: RequestInit): Promise<ApiCallResult<T>> {
  try {
    const response = await fetch(input, {
      cache: 'no-store',
      ...init,
    })
    const payload = (await response.json().catch(() => null)) as ApiCallResult<T> | null
    if (!payload || typeof payload !== 'object' || !('ok' in payload)) {
      return {
        ok: false,
        code: 'INTERNAL_ERROR',
        message: 'Unexpected response from server.',
      }
    }
    return payload
  } catch {
    return {
      ok: false,
      code: 'INTERNAL_ERROR',
      message: 'Network request failed.',
    }
  }
}

export interface ContactSubmitRequest {
  readonly locale: Locale
  readonly name: string
  readonly phone: string
  readonly email: string
  readonly company: string
  readonly subject: string
  readonly message: string
  readonly website: string
}

export const apiClient = {
  submitContact(payload: ContactSubmitRequest) {
    return requestJson<{ readonly provider: 'resend' | 'smtp' | 'honeypot' }>(API_ROUTES.contact, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  },

  sendConstructionChat(payload: {
    readonly locale: Locale
    readonly message: string
    readonly history: readonly ChatMessageItem[]
  }) {
    return requestJson<{ readonly reply: string; readonly model: string }>(API_ROUTES.chat, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? AbortSignal.timeout(25000) : undefined,
    })
  },

  fetchLiveNews(locale: Locale, limit: number, refresh = false) {
    const params = new URLSearchParams({
      locale,
      limit: String(limit),
      ...(refresh ? { refresh: '1' } : {}),
    })
    return requestJson<{
      readonly locale: Locale
      readonly updatedAt: string
      readonly cached: boolean
      readonly items: readonly LiveNewsItem[]
    }>(`${API_ROUTES.news}?${params.toString()}`)
  },

  fetchGallery(category?: GalleryCategory) {
    const query = category ? `?category=${encodeURIComponent(category)}` : ''
    return requestJson<{
      readonly storageMode: StorageMode
      readonly items: readonly GalleryItem[]
    }>(`${API_ROUTES.gallery}${query}`)
  },

  uploadGalleryItem(formData: FormData) {
    return requestJson<{ readonly item: GalleryItem }>(API_ROUTES.gallery, {
      method: 'POST',
      body: formData,
    })
  },

  deleteGalleryItem(id: string) {
    return requestJson<{ readonly deletedId: string }>(API_ROUTES.galleryItem(id), {
      method: 'DELETE',
    })
  },

  fetchSeasonalStatus() {
    return requestJson<Omit<SeasonalStatusPayload, 'ok'>>(API_ROUTES.seasonal)
  },

  updateSeasonalSettings(payload: { testMode: SeasonalTestMode; autoSchedule: boolean }) {
    return requestJson<Omit<SeasonalStatusPayload, 'ok'>>(API_ROUTES.seasonal, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  },

  checkAdminSession() {
    return requestJson<{ readonly authenticated: boolean; readonly configured: boolean }>(API_ROUTES.adminLogin)
  },

  loginAdmin(password: string) {
    return requestJson<{ readonly authenticated: true }>(API_ROUTES.adminLogin, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
  },

  logoutAdmin() {
    return requestJson<{ readonly authenticated: false }>(API_ROUTES.adminLogin, {
      method: 'DELETE',
    })
  },
}
