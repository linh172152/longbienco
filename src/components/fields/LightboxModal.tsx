'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import type { MediaShowcaseItem } from '@/shared/types'

interface LightboxModalProps {
  items: readonly MediaShowcaseItem[]
  index: number
  onChange: (nextIndex: number) => void
  onClose: () => void
  labels: {
    readonly close: string
    readonly prev: string
    readonly next: string
    readonly hint: string
  }
}

export function LightboxModal({
  items,
  index,
  onChange,
  onClose,
  labels,
}: LightboxModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const active = items[index]

  useEffect(() => {
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [index, items.length, onChange, onClose])

  if (!active) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={onClose}
      className="fixed inset-0 z-60 flex flex-col bg-obsidian/95 p-4 text-on-dark sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 border-b border-hairline-dark pb-4"
      >
        <div>
          <p className="font-mono-tech text-xs text-vermilion">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
          <p className="font-display mt-0.5 text-base font-bold text-on-dark sm:text-lg">
            {active.title}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          aria-label={labels.close}
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center border border-hairline-dark text-on-dark transition hover:border-vermilion hover:bg-vermilion cursor-pointer"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center py-6"
      >
        {items.length > 1 && (
          <button
            type="button"
            aria-label={labels.prev}
            onClick={() => onChange((index - 1 + items.length) % items.length)}
            className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center border border-hairline-dark bg-obsidian/85 text-on-dark transition hover:border-vermilion hover:bg-vermilion cursor-pointer"
          >
            <Icon name="chevronLeft" className="h-5 w-5" />
          </button>
        )}

        <SafeImage
          src={active.src}
          fallback={active.fallback}
          alt={active.title}
          className="max-h-[70dvh] max-w-[85%] border border-hairline-dark bg-graphite object-contain"
        />

        {items.length > 1 && (
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => onChange((index + 1) % items.length)}
            className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center border border-hairline-dark bg-obsidian/85 text-on-dark transition hover:border-vermilion hover:bg-vermilion cursor-pointer"
          >
            <Icon name="chevronRight" className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 border-t border-hairline-dark pt-4 text-xs text-on-dark-muted"
      >
        <p>{active.note}</p>
        <p className="font-mono-tech">{labels.hint}</p>
      </div>
    </div>
  )
}
