'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { LightboxModal } from './LightboxModal'
import type { MediaShowcaseItem } from '@/shared/types'

interface PcccEquipmentCatalogProps {
  heading: string
  sub: string
  items: readonly MediaShowcaseItem[]
  lightboxLabels: {
    readonly clickToZoom: string
    readonly close: string
    readonly prev: string
    readonly next: string
    readonly hint: string
  }
}

export function PcccEquipmentCatalog({
  heading,
  sub,
  items,
  lightboxLabels,
}: PcccEquipmentCatalogProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <section className="border border-hairline bg-surface p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{heading}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{sub}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {items.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group flex flex-col overflow-hidden border border-hairline bg-canvas text-left transition hover:border-ink cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
              <SafeImage
                src={item.src}
                fallback={item.fallback}
                alt={item.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 bg-obsidian/90 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-on-dark opacity-0 transition group-hover:opacity-100">
                <Icon name="zoom" className="h-3.5 w-3.5 text-vermilion" />
                <span>{lightboxLabels.clickToZoom}</span>
              </span>
            </div>
            <div className="border-t border-hairline p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-ink group-hover:text-vermilion">
                  {item.title}
                </h3>
                <span className="font-mono-tech text-xs font-semibold text-ink-muted">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.note}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          items={items}
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
          labels={lightboxLabels}
        />
      )}
    </section>
  )
}
