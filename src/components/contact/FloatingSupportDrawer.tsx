'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import type { SupportContact } from '@/shared/types'

interface FloatingSupportDrawerProps {
  contacts: readonly SupportContact[]
  labels: {
    readonly title: string
    readonly subtitle: string
    readonly call: string
    readonly close: string
    readonly openAria: string
    readonly closeAria: string
  }
}

export function FloatingSupportDrawer({ contacts, labels }: FloatingSupportDrawerProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label={labels.title}
          className="w-[310px] max-w-[calc(100vw-2.5rem)] border border-hairline-dark bg-surface shadow-[0_24px_48px_-16px_rgba(14,17,22,0.35)]"
        >
          <div className="flex items-start justify-between gap-3 border-b-2 border-vermilion bg-obsidian px-5 py-4 text-on-dark">
            <div>
              <p className="font-display text-sm font-bold text-on-dark">{labels.title}</p>
              <p className="mt-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-on-dark-muted uppercase">
                {labels.subtitle}
              </p>
            </div>
            <button
              type="button"
              aria-label={labels.closeAria}
              onClick={() => {
                setOpen(false)
                triggerRef.current?.focus()
              }}
              className="inline-flex h-8 w-8 items-center justify-center border border-hairline-dark text-on-dark-muted transition hover:border-on-dark hover:text-on-dark cursor-pointer"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>

          <ul className="divide-y divide-hairline">
            {contacts.map((person) => (
              <li key={person.tel} className="p-5">
                <p className="font-display text-sm font-bold text-ink">{person.name}</p>
                {person.role && <p className="mt-0.5 text-xs text-ink-muted">{person.role}</p>}
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={`tel:${person.tel}`}
                    className="inline-flex min-h-11 items-center justify-between bg-vermilion px-4 py-2.5 text-xs font-semibold text-surface transition hover:bg-vermilion-hover"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon name="phone" className="h-3.5 w-3.5" />
                      <span className="font-mono-tech">{person.phone}</span>
                    </span>
                    <span className="uppercase tracking-wider">{labels.call}</span>
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex min-h-10 items-center gap-2 border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-ink transition hover:border-ink"
                  >
                    <Icon name="mail" className="h-3.5 w-3.5 text-ink-muted" />
                    <span className="truncate">{person.email}</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-label={open ? labels.closeAria : labels.openAria}
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex min-h-12 items-center gap-2.5 border border-hairline-dark bg-obsidian px-5 py-3 text-xs font-semibold tracking-[0.06em] text-on-dark uppercase shadow-[0_14px_30px_-10px_rgba(14,17,22,0.55)] transition hover:bg-vermilion hover:border-vermilion cursor-pointer"
      >
        <Icon name={open ? 'close' : 'phone'} className="h-4 w-4 text-vermilion group-hover:text-surface" />
        <span>{labels.title}</span>
      </button>
    </div>
  )
}
