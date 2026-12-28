import { getServerEnv } from '@/shared/config/env'
import { EXTERNAL_SERVICES } from '@/shared/constants/branding'
import { LIMITS } from '@/shared/constants/limits'
import type { ChatMessageItem } from '@/shared/types'

export interface GeminiGenerateInput {
  readonly systemPrompt: string
  readonly history: readonly ChatMessageItem[]
  readonly userMessage: string
}

export type GeminiGenerateResult =
  | { readonly ok: true; readonly reply: string; readonly model: string }
  | {
      readonly ok: false
      readonly code: 'AI_NOT_CONFIGURED' | 'AI_PROVIDER_ERROR'
      readonly detail: string
    }

export interface GeminiGateway {
  generateReply(input: GeminiGenerateInput): Promise<GeminiGenerateResult>
}

interface GeminiApiResponse {
  readonly candidates?: readonly {
    readonly content?: {
      readonly parts?: readonly { readonly text?: string }[]
    }
    readonly finishReason?: string
  }[]
  readonly error?: { readonly message?: string; readonly code?: number }
}

interface GeminiModelsListResponse {
  readonly models?: readonly {
    readonly name?: string
    readonly supportedGenerationMethods?: readonly string[]
  }[]
}

// Empirically verified fast (~1.3-2s) & resilient Gemini Flash Lite/Flash cascade
const FALLBACK_MODELS = [
  'gemini-flash-lite-latest',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
] as const

const RETRYABLE_HTTP_STATUSES = new Set([404, 429, 500, 502, 503, 504])

let discoveredFlashModelCache: { readonly model: string; readonly fetchedAt: number } | null = null
const DISCOVERY_CACHE_TTL_MS = 6 * 60 * 60 * 1000 // 6 hours

async function discoverAvailableFlashModel(apiKey: string): Promise<string | null> {
  if (
    discoveredFlashModelCache &&
    Date.now() - discoveredFlashModelCache.fetchedAt < DISCOVERY_CACHE_TTL_MS
  ) {
    return discoveredFlashModelCache.model
  }

  try {
    const res = await fetch(EXTERNAL_SERVICES.geminiApiBaseUrl, {
      method: 'GET',
      headers: { 'x-goog-api-key': apiKey },
      signal: AbortSignal.timeout(6000),
      cache: 'no-store',
    })
    if (!res.ok) return null

    const data = (await res.json().catch(() => null)) as GeminiModelsListResponse | null
    const candidates = (data?.models ?? [])
      .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
      .map((m) => (m.name ?? '').replace(/^models\//, ''))
      .filter(
        (name) =>
          name.startsWith('gemini-') &&
          !name.includes('embedding') &&
          !name.includes('tts') &&
          !name.includes('image'),
      )

    const flashLite = candidates
      .filter((name) => name.includes('flash-lite') && !name.includes('preview'))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
    const anyFlash = candidates
      .filter((name) => name.includes('flash') && !name.includes('preview'))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))

    const chosen = flashLite[0] ?? anyFlash[0] ?? candidates[0] ?? null
    if (chosen) {
      discoveredFlashModelCache = { model: chosen, fetchedAt: Date.now() }
    }
    return chosen
  } catch {
    return null
  }
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  input: GeminiGenerateInput,
): Promise<{
  readonly status: number
  readonly payload: GeminiApiResponse | null
  readonly errorText: string
}> {
  const endpoint = `${EXTERNAL_SERVICES.geminiApiBaseUrl}/${encodeURIComponent(model)}:generateContent`
  const contents = [
    ...input.history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }],
    })),
    {
      role: 'user',
      parts: [{ text: input.userMessage }],
    },
  ]

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: input.systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 750,
      },
    }),
    signal: AbortSignal.timeout(LIMITS.chatTimeoutMs),
    cache: 'no-store',
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => `HTTP ${response.status}`)
    return { status: response.status, payload: null, errorText: errorText.slice(0, 300) }
  }

  const payload = (await response.json().catch(() => null)) as GeminiApiResponse | null
  return { status: response.status, payload, errorText: '' }
}

function extractReply(payload: GeminiApiResponse | null): string {
  const parts = payload?.candidates?.[0]?.content?.parts ?? []
  return parts
    .map((part) => part.text ?? '')
    .join('')
    .trim()
}

export function createGeminiGateway(): GeminiGateway {
  return {
    async generateReply(input: GeminiGenerateInput): Promise<GeminiGenerateResult> {
      const env = getServerEnv()
      if (!env.GEMINI_API_KEY) {
        return {
          ok: false,
          code: 'AI_NOT_CONFIGURED',
          detail: 'GEMINI_API_KEY is not configured.',
        }
      }

      const apiKey = env.GEMINI_API_KEY
      const tried = new Set<string>()
      const queue = [env.GEMINI_MODEL, ...FALLBACK_MODELS]

      let lastDetail = 'Gemini request failed.'
      for (const model of queue) {
        if (tried.has(model)) continue
        tried.add(model)

        try {
          const result = await callGeminiModel(model, apiKey, input)
          if (RETRYABLE_HTTP_STATUSES.has(result.status)) {
            lastDetail = `Gemini HTTP ${result.status} (${model}): ${result.errorText}`
            continue
          }
          if (!result.payload) {
            return {
              ok: false,
              code: 'AI_PROVIDER_ERROR',
              detail: `Gemini HTTP ${result.status} (${model}): ${result.errorText}`,
            }
          }
          const reply = extractReply(result.payload)
          if (!reply) {
            lastDetail = `Gemini returned an empty reply (${model}).`
            continue
          }
          return { ok: true, reply, model }
        } catch (err) {
          lastDetail = `${model}: ${err instanceof Error ? err.message : 'Network error'}`
          // Continue to fast fallback model on timeout / transient network errors
          continue
        }
      }

      // Dynamic model discovery fallback if all static models failed
      const discovered = await discoverAvailableFlashModel(apiKey)
      if (discovered && !tried.has(discovered)) {
        try {
          const result = await callGeminiModel(discovered, apiKey, input)
          const reply = extractReply(result.payload)
          if (result.payload && reply) {
            return { ok: true, reply, model: discovered }
          }
          lastDetail = `Gemini HTTP ${result.status} (${discovered}): ${result.errorText}`
        } catch (err) {
          lastDetail = `${discovered}: ${err instanceof Error ? err.message : 'Network error'}`
        }
      }

      return {
        ok: false,
        code: 'AI_PROVIDER_ERROR',
        detail: lastDetail,
      }
    },
  }
}
