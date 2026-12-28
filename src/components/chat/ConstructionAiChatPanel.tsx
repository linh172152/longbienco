'use client'

import { useEffect, useRef, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { Icon } from '@/components/ui/Icon'
import { LIMITS } from '@/shared/constants/limits'
import type { ChatMessageItem, Locale } from '@/shared/types'

export interface AiChatLabels {
  readonly buttonLabel: string
  readonly title: string
  readonly subtitle: string
  readonly scopeBadge: string
  readonly openAria: string
  readonly closeAria: string
  readonly resetAria: string
  readonly resetLabel: string
  readonly welcome: string
  readonly startersHeading: string
  readonly starters: readonly string[]
  readonly inputLabel: string
  readonly inputPlaceholder: string
  readonly sendAria: string
  readonly sending: string
  readonly disclaimer: string
}

interface ConstructionAiChatPanelProps {
  locale: Locale
  labels: AiChatLabels
  onClose: () => void
}

export function ConstructionAiChatPanel({
  locale,
  labels,
  onClose,
}: ConstructionAiChatPanelProps) {
  const [messages, setMessages] = useState<readonly ChatMessageItem[]>([])
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const el = listRef.current
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }, [messages, sending, errorText])

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed || sending) return

    const priorHistory = messages.slice(-LIMITS.chatMaxHistoryMessages)
    const nextUserMessage: ChatMessageItem = { role: 'user', content: trimmed }
    setMessages((prev) => [...prev, nextUserMessage])
    setDraft('')
    setErrorText(null)
    setSending(true)

    const res = await apiClient.sendConstructionChat({
      locale,
      message: trimmed,
      history: priorHistory,
    })

    setSending(false)

    if (!res.ok) {
      setErrorText(res.message)
      return
    }

    setMessages((prev) => [...prev, { role: 'assistant', content: res.reply }])
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    void sendMessage(draft)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage(draft)
    }
  }

  const handleReset = () => {
    if (sending) return
    setMessages([])
    setErrorText(null)
    setDraft('')
    inputRef.current?.focus()
  }

  return (
    <div
      role="dialog"
      aria-label={labels.title}
      className="flex h-[520px] max-h-[75dvh] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-hairline-dark bg-surface shadow-[0_24px_48px_-16px_rgba(24,34,50,0.42)]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b-2 border-vermilion bg-obsidian px-4 py-3.5 text-on-dark">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Icon name="bot" className="h-4 w-4 shrink-0 text-vermilion" />
            <p className="font-display truncate text-sm font-bold text-on-dark">{labels.title}</p>
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-on-dark-muted">{labels.subtitle}</p>
          {labels.scopeBadge && (
            <span className="mt-1.5 inline-block rounded-md border border-on-dark/25 bg-graphite px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-wider text-on-dark uppercase">
              {labels.scopeBadge}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {messages.length > 0 && (
            <button
              type="button"
              aria-label={labels.resetAria}
              onClick={handleReset}
              disabled={sending}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-hairline-dark px-2 text-[11px] font-bold text-on-dark-muted transition hover:border-on-dark hover:text-on-dark disabled:opacity-50 cursor-pointer"
            >
              <Icon name="refresh" className="h-3 w-3" />
              <span>{labels.resetLabel}</span>
            </button>
          )}
          <button
            type="button"
            aria-label={labels.closeAria}
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline-dark text-on-dark-muted transition hover:border-on-dark hover:text-on-dark cursor-pointer"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-canvas p-4">
        {/* Welcome Bubble */}
        <div className="rounded-lg border border-hairline bg-surface p-3.5 text-sm leading-relaxed text-ink">
          {labels.welcome}
        </div>

        {/* Starter Prompts (before first message) */}
        {messages.length === 0 && (
          <div className="space-y-2 pt-1">
            <p className="font-mono-tech text-xs font-bold text-ink-muted uppercase">
              {labels.startersHeading}
            </p>
            <div className="flex flex-col gap-1.5">
              {labels.starters.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={sending}
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-lg border border-hairline bg-surface px-3 py-2 text-left text-xs font-semibold text-ink transition hover:border-obsidian hover:bg-recessed cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation History */}
        {messages.map((msg, idx) => (
          <div
            key={`${msg.role}-${idx}`}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[88%] whitespace-pre-line rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-obsidian font-medium text-on-dark'
                  : 'border border-hairline bg-surface text-ink'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {sending && (
          <div role="status" aria-live="polite" className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-xs font-medium text-ink-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-vermilion" aria-hidden="true" />
              <span>{labels.sending}</span>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorText && (
          <div
            role="alert"
            className="rounded-md border-l-4 border-vermilion bg-vermilion-soft px-3.5 py-2.5 text-xs font-medium text-vermilion-hover"
          >
            {errorText}
          </div>
        )}
      </div>

      {/* Input Composer */}
      <form onSubmit={handleSubmit} className="border-t border-hairline bg-surface p-3">
        <div className="flex items-end gap-2">
          <label htmlFor="construction-ai-input" className="sr-only">
            {labels.inputLabel}
          </label>
          <textarea
            ref={inputRef}
            id="construction-ai-input"
            rows={2}
            maxLength={LIMITS.chatMaxMessageLength}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={sending}
            placeholder={labels.inputPlaceholder}
            className="field-input min-h-[44px] max-h-24 resize-none rounded-lg py-2 text-xs"
          />
          <button
            type="submit"
            disabled={sending || draft.trim().length === 0}
            aria-label={labels.sendAria}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-vermilion text-surface transition hover:bg-vermilion-hover disabled:opacity-45 cursor-pointer"
          >
            <Icon name="send" className="h-4 w-4" />
          </button>
        </div>
        {labels.disclaimer && (
          <p className="mt-1.5 text-[11px] leading-snug text-ink-muted">{labels.disclaimer}</p>
        )}
      </form>
    </div>
  )
}
