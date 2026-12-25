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

const FALLBACK_GEMINI_MODEL = 'gemini-2.0-flash'

async function callGeminiModel(
  model: string,
  apiKey: string,
  input: GeminiGenerateInput,
): Promise<{ readonly status: number; readonly payload: GeminiApiResponse | null; readonly errorText: string }> {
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
        maxOutputTokens: 900,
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

      const primaryModel = env.GEMINI_MODEL
      const modelsToTry =
        primaryModel === FALLBACK_GEMINI_MODEL
          ? [primaryModel]
          : [primaryModel, FALLBACK_GEMINI_MODEL]

      let lastDetail = 'Gemini request failed.'
      for (const model of modelsToTry) {
        try {
          const result = await callGeminiModel(model, env.GEMINI_API_KEY, input)
          if (result.status === 404 && model !== FALLBACK_GEMINI_MODEL) {
            lastDetail = `Model ${model} unavailable (404).`
            continue
          }
          if (!result.payload) {
            return {
              ok: false,
              code: 'AI_PROVIDER_ERROR',
              detail: `Gemini HTTP ${result.status}: ${result.errorText}`,
            }
          }
          const parts = result.payload.candidates?.[0]?.content?.parts ?? []
          const reply = parts
            .map((part) => part.text ?? '')
            .join('')
            .trim()
          if (!reply) {
            return {
              ok: false,
              code: 'AI_PROVIDER_ERROR',
              detail: 'Gemini returned an empty reply.',
            }
          }
          return { ok: true, reply, model }
        } catch (err) {
          lastDetail = err instanceof Error ? err.message : 'Network error calling Gemini API.'
          return {
            ok: false,
            code: 'AI_PROVIDER_ERROR',
            detail: lastDetail,
          }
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
