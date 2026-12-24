'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { Locale, Slide } from '@/shared/types'

interface EditorialHeroProps {
  locale: Locale
  slides: readonly Slide[]
  labels: {
    readonly primaryCta: string
    readonly secondaryCta: string
    readonly prevSlide: string
    readonly nextSlide: string
    readonly slideLabel: string
    readonly metrics: {
      readonly foundedValue: string
      readonly foundedLabel: string
      readonly capitalValue: string
      readonly capitalLabel: string
      readonly fieldsValue: string
      readonly fieldsLabel: string
      readonly ecosystemValue: string
      readonly ecosystemLabel: string
    }
  }
}

export function EditorialHero({
  locale,
  slides,
  labels,
}: EditorialHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Always auto-advance by default as requested by client (resets cleanly after manual navigation)
  useEffect(() => {
    if (slides.length <= 1) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [activeIndex, slides.length])

  const currentSlide = slides[activeIndex] ?? slides[0]
  const metrics = [
    { value: labels.metrics.foundedValue, label: labels.metrics.foundedLabel },
    { value: labels.metrics.capitalValue, label: labels.metrics.capitalLabel },
    { value: labels.metrics.fieldsValue, label: labels.metrics.fieldsLabel },
    { value: labels.metrics.ecosystemValue, label: labels.metrics.ecosystemLabel },
  ]

  return (
    <section
      aria-roledescription="carousel"
      aria-label={currentSlide.title}
      className="relative flex min-h-[64dvh] flex-col justify-between overflow-hidden bg-obsidian text-on-dark lg:min-h-[70dvh]"
    >
      {/* Full-bleed cross-fading imagery */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <div
            key={slide.src}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <SafeImage
              src={slide.src}
              alt={slide.title}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
        <div className="hero-scrim-vertical absolute inset-0" aria-hidden="true" />
        <div className="hero-scrim-horizontal absolute inset-0" aria-hidden="true" />
        <div className="blueprint-grid-dark absolute inset-0 opacity-65" aria-hidden="true" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-12 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono-tech text-sm font-medium tracking-[0.12em] text-on-dark-muted uppercase">
              {currentSlide.sub}
            </p>
            <h1 className="font-display mt-3 max-w-3xl text-3xl font-extrabold leading-[1.12] text-on-dark sm:text-5xl lg:text-[3.5rem]">
              {currentSlide.title}
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={localePath(locale, ROUTES.fields)}
                className="inline-flex min-h-12 items-center gap-2.5 bg-vermilion px-6 py-3 text-[15px] font-semibold text-surface transition hover:bg-vermilion-hover"
              >
                <span>{labels.primaryCta}</span>
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link
                href={localePath(locale, ROUTES.contact)}
                className="inline-flex min-h-12 items-center gap-2 border border-on-dark/40 bg-obsidian/60 px-6 py-3 text-[15px] font-semibold text-on-dark backdrop-blur-sm transition hover:border-on-dark hover:bg-obsidian"
              >
                <span>{labels.secondaryCta}</span>
              </Link>
            </div>
          </div>

          {/* Slide Navigation Controls (Auto-play ON by default, no pause button) */}
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <div className="flex items-center gap-1.5" role="group" aria-label={labels.slideLabel}>
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`${labels.slideLabel} ${idx + 1} / ${slides.length}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-10 bg-vermilion'
                      : 'w-5 bg-on-dark/35 hover:bg-on-dark/70'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={labels.prevSlide}
                onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                className="inline-flex h-11 w-11 items-center justify-center border border-hairline-dark bg-obsidian/80 text-on-dark transition hover:border-on-dark hover:bg-obsidian cursor-pointer"
              >
                <Icon name="chevronLeft" className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={labels.nextSlide}
                onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                className="inline-flex h-11 w-11 items-center justify-center border border-hairline-dark bg-obsidian/80 text-on-dark transition hover:border-on-dark hover:bg-obsidian cursor-pointer"
              >
                <Icon name="chevronRight" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Docked Capability Monolith Ribbon */}
      <div className="relative z-10 border-t border-hairline-dark bg-obsidian/92 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-y divide-hairline-dark lg:grid-cols-4 lg:divide-y-0">
          {metrics.map((item) => (
            <div key={item.label} className="px-5 py-3.5 sm:px-7 lg:px-8 lg:py-4">
              <p className="font-display text-xl font-extrabold text-on-dark sm:text-2xl">
                {item.value}
              </p>
              <p className="font-mono-tech mt-0.5 text-[11px] font-medium tracking-[0.08em] text-on-dark-muted uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
