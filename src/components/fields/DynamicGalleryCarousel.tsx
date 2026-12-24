'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { STATIC_MEDIA } from '@/shared/constants/branding'
import { LightboxModal } from './LightboxModal'
import type { GalleryCategory, GalleryItem, Locale, MediaShowcaseItem } from '@/shared/types'

interface DynamicGalleryCarouselProps {
  locale: Locale
  category: GalleryCategory
  heading: string
  emptyLabel: string
  initialItems: readonly GalleryItem[]
  lightboxLabels: {
    readonly clickToZoom: string
    readonly close: string
    readonly prev: string
    readonly next: string
    readonly hint: string
  }
}

/**
 * Scrollable vertical exhibition grid for Architecture & Interior/Exterior works.
 * Visitors scroll down naturally to inspect all works without clicking carousel arrows;
 * clicking any image opens the full-screen Lightbox for close inspection.
 */
const GALLERY_CLIENT_TTL_MS = 60 * 1000
const galleryClientCache = new Map<
  GalleryCategory,
  { readonly items: readonly GalleryItem[]; readonly fetchedAt: number }
>()

export function DynamicGalleryCarousel({
  locale,
  category,
  heading,
  emptyLabel,
  initialItems,
  lightboxLabels,
}: DynamicGalleryCarouselProps) {
  const cached = galleryClientCache.get(category)
  const [items, setItems] = useState<readonly GalleryItem[]>(
    cached && Date.now() - cached.fetchedAt < GALLERY_CLIENT_TTL_MS ? cached.items : initialItems,
  )
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    const existing = galleryClientCache.get(category)
    if (existing && Date.now() - existing.fetchedAt < GALLERY_CLIENT_TTL_MS) {
      setItems(existing.items)
      return
    }
    let active = true
    apiClient.fetchGallery(category).then((res) => {
      if (active && res.ok) {
        galleryClientCache.set(category, { items: res.items, fetchedAt: Date.now() })
        setItems(res.items)
      }
    })
    return () => {
      active = false
    }
  }, [category])

  const showcaseItems: MediaShowcaseItem[] = items.map((item) => ({
    title: locale === 'vi' ? item.titleVi : item.titleEn || item.titleVi,
    note: locale === 'vi' ? item.noteVi : item.noteEn || item.noteVi,
    src: item.imageUrl,
    fallback: STATIC_MEDIA.heroCommercial,
  }))

  return (
    <section className="border border-hairline bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
        <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{heading}</h2>
        {showcaseItems.length > 0 && (
          <span className="border border-hairline bg-canvas px-3 py-1 font-mono-tech text-xs font-semibold text-ink">
            {String(showcaseItems.length).padStart(2, '0')}
          </span>
        )}
      </div>

      {showcaseItems.length === 0 ? (
        <p className="mt-5 border border-hairline bg-canvas p-6 text-sm text-ink-muted">
          {emptyLabel}
        </p>
      ) : (
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {showcaseItems.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col overflow-hidden border border-hairline bg-canvas text-left transition hover:border-ink cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
                <SafeImage
                  src={item.src}
                  fallback={item.fallback}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute left-3 top-3 bg-obsidian/90 px-2.5 py-1 font-mono-tech text-xs font-semibold text-on-dark">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 bg-obsidian/90 px-2.5 py-1 font-mono-tech text-xs font-medium text-on-dark opacity-0 transition group-hover:opacity-100">
                  <Icon name="zoom" className="h-3.5 w-3.5 text-vermilion" />
                  <span>{lightboxLabels.clickToZoom}</span>
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between border-t border-hairline p-4">
                <div>
                  <h3 className="font-display text-base font-bold leading-snug text-ink group-hover:text-vermilion">
                    {item.title}
                  </h3>
                  {item.note && (
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.note}</p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <LightboxModal
          items={showcaseItems}
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
          labels={lightboxLabels}
        />
      )}
    </section>
  )
}
