'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ConstructionAiChatPanel,
  type AiChatLabels,
} from '@/components/chat/ConstructionAiChatPanel'
import { Icon } from '@/components/ui/Icon'
import type { Locale, SupportContact } from '@/shared/types'

interface FloatingSupportDrawerProps {
  locale: Locale
  contacts: readonly SupportContact[]
  labels: {
    readonly title: string
    readonly subtitle: string
    readonly call: string
    readonly close: string
    readonly openAria: string
    readonly closeAria: string
  }
  aiLabels: AiChatLabels
}

type ActiveDockPanel = 'none' | 'support' | 'ai'

export function FloatingSupportDrawer({
  locale,
  contacts,
  labels,
  aiLabels,
}: FloatingSupportDrawerProps) {
  const [activePanel, setActivePanel] = useState<ActiveDockPanel>('none')
  const supportTriggerRef = useRef<HTMLButtonElement>(null)
  const aiTriggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (activePanel === 'none') return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const previous = activePanel
        setActivePanel('none')
        if (previous === 'ai') aiTriggerRef.current?.focus()
        else supportTriggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [activePanel])

  const isSupportOpen = activePanel === 'support'
  const isAiOpen = activePanel === 'ai'

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isAiOpen && (
        <ConstructionAiChatPanel
          locale={locale}
          labels={aiLabels}
          onClose={() => {
            setActivePanel('none')
            aiTriggerRef.current?.focus()
          }}
        />
      )}

      {isSupportOpen && (
        <div
          role="dialog"
          aria-label={labels.title}
          className="w-[330px] max-w-[calc(100vw-2rem)] border border-hairline-dark bg-surface shadow-[0_24px_48px_-16px_rgba(24,34,50,0.4)]"
        >
          <div className="flex items-start justify-between gap-3 border-b-2 border-vermilion bg-obsidian px-5 py-4 text-on-dark">
            <div>
              <p className="font-display text-sm font-bold text-on-dark">{labels.title}</p>
              <p className="mt-0.5 font-mono-tech text-[10px] font-bold tracking-[0.14em] text-on-dark-muted uppercase">
                {labels.subtitle}
              </p>
            </div>
            <button
              type="button"
              aria-label={labels.closeAria}
              onClick={() => {
                setActivePanel('none')
                supportTriggerRef.current?.focus()
              }}
              className="inline-flex h-8 w-8 items-center justify-center border border-hairline-dark text-on-dark-muted transition hover:border-on-dark hover:text-on-dark cursor-pointer"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>

          <ul className="divide-y divide-hairline">
            {contacts.map((person, idx) => (
              <li key={person.tel} className="p-4">
                <p className="font-display text-sm font-bold text-ink">{person.name}</p>
                {person.role && <p className="mt-0.5 text-xs font-medium text-ink-muted">{person.role}</p>}
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={`tel:${person.tel}`}
                    className="inline-flex min-h-10 items-center justify-between bg-vermilion px-4 py-2 text-xs font-bold text-surface transition hover:bg-vermilion-hover"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon name="phone" className="h-3.5 w-3.5" />
                      <span className="font-mono-tech">{person.phone}</span>
                    </span>
                    <span className="uppercase tracking-wider">{labels.call}</span>
                  </a>
                  {idx === 0 && (
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex min-h-9 items-center gap-2 border border-hairline bg-canvas px-4 py-1.5 text-xs font-semibold text-ink transition hover:border-ink"
                    >
                      <Icon name="mail" className="h-3.5 w-3.5 text-ink-muted" />
                      <span className="truncate">{person.email}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Horizontal Floating Action Dock: AI Assistant left, Direct Support right (aligned under seasonal tree) */}
      <div className="flex max-w-[calc(100vw-1.5rem)] items-center gap-2 sm:gap-2.5">
        <button
          ref={aiTriggerRef}
          type="button"
          aria-expanded={isAiOpen}
          aria-label={isAiOpen ? aiLabels.closeAria : aiLabels.openAria}
          onClick={() => setActivePanel((prev) => (prev === 'ai' ? 'none' : 'ai'))}
          className={`group inline-flex min-h-11 items-center gap-1.5 border px-3 py-2.5 text-[11px] font-bold tracking-[0.03em] uppercase shadow-[0_14px_30px_-10px_rgba(24,34,50,0.45)] transition sm:min-h-12 sm:gap-2 sm:px-4 sm:py-3 sm:text-xs sm:tracking-[0.04em] cursor-pointer ${
            isAiOpen
              ? 'border-obsidian bg-obsidian text-on-dark'
              : 'border-vermilion bg-vermilion text-surface hover:bg-vermilion-hover hover:border-vermilion-hover'
          }`}
        >
          <Icon name={isAiOpen ? 'close' : 'sparkles'} className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{aiLabels.buttonLabel}</span>
        </button>

        <button
          ref={supportTriggerRef}
          type="button"
          aria-expanded={isSupportOpen}
          aria-label={isSupportOpen ? labels.closeAria : labels.openAria}
          onClick={() => setActivePanel((prev) => (prev === 'support' ? 'none' : 'support'))}
          className="group inline-flex min-h-11 items-center gap-1.5 border border-hairline-dark bg-obsidian px-3 py-2.5 text-[11px] font-bold tracking-[0.03em] text-on-dark uppercase shadow-[0_14px_30px_-10px_rgba(24,34,50,0.5)] transition hover:border-vermilion hover:bg-vermilion sm:min-h-12 sm:gap-2 sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.04em] cursor-pointer"
        >
          <Icon
            name={isSupportOpen ? 'close' : 'phone'}
            className="h-4 w-4 shrink-0 text-vermilion group-hover:text-surface"
          />
          <span className="whitespace-nowrap">{labels.title}</span>
        </button>
      </div>
    </div>
  )
}
