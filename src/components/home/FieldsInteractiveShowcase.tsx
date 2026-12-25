'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { SectionIndex } from '@/components/ui/SectionIndex'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { Field, Locale } from '@/shared/types'

interface FieldsInteractiveShowcaseProps {
  locale: Locale
  indexCode: string
  heading: string
  sub: string
  keyScopeLabel: string
  viewDetailLabel: string
  viewAllLabel: string
  fields: readonly Field[]
}

export function FieldsInteractiveShowcase({
  locale,
  indexCode,
  heading,
  sub,
  keyScopeLabel,
  viewDetailLabel,
  viewAllLabel,
  fields,
}: FieldsInteractiveShowcaseProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeField = fields[selectedIndex] ?? fields[0]

  return (
    <section
      id="fields"
      className="border-b border-hairline-dark bg-obsidian text-on-dark blueprint-grid-dark"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 border-b border-hairline-dark pb-7 lg:flex-row lg:items-end">
          <div>
            <SectionIndex code={indexCode} tone="dark" />
            <h2 className="font-display mt-4 text-3xl font-extrabold text-on-dark sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-on-dark-muted sm:text-base">
              {sub}
            </p>
          </div>
          <Link
            href={localePath(locale, ROUTES.fields)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-on-dark/30 bg-graphite px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-on-dark uppercase transition hover:border-vermilion hover:bg-vermilion"
          >
            <span>{viewAllLabel}</span>
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Desktop Interactive 12-Col Architectural Showcase */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:gap-10">
          {/* Left 5 cols: Bold Discipline Index with Background Shift for Active Item */}
          <div className="lg:col-span-5">
            <ul className="divide-y divide-hairline-dark border-y border-hairline-dark">
              {fields.map((field, idx) => {
                const isSelected = idx === selectedIndex
                return (
                  <li key={field.slug}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onFocus={() => setSelectedIndex(idx)}
                      onClick={() => setSelectedIndex(idx)}
                      className={`group flex w-full items-start justify-between gap-3 border-l-4 px-4 py-3.5 text-left transition cursor-pointer ${
                        isSelected
                          ? 'border-vermilion bg-surface text-ink'
                          : 'border-transparent bg-transparent text-on-dark hover:bg-graphite'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`font-mono-tech mt-0.5 text-xs font-bold ${
                            isSelected ? 'text-vermilion' : 'text-on-dark-muted'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="font-display text-base font-bold leading-snug">
                            {field.name}
                          </p>
                          <p
                            className={`mt-1 line-clamp-1 text-xs leading-relaxed ${
                              isSelected ? 'text-ink-secondary' : 'text-on-dark-muted'
                            }`}
                          >
                            {field.desc}
                          </p>
                        </div>
                      </div>
                      <Icon
                        name="arrowRight"
                        className={`mt-1 h-4 w-4 shrink-0 transition ${
                          isSelected
                            ? 'translate-x-0.5 text-vermilion'
                            : 'text-on-dark-muted group-hover:text-on-dark'
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right 7 cols: Active Architectural Preview Stage */}
          <div className="flex flex-col border border-hairline-dark bg-graphite lg:col-span-7">
            <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-obsidian">
              <SafeImage
                src={activeField.image}
                alt={activeField.name}
                className="h-full w-full object-cover transition duration-500"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-xl font-extrabold text-on-dark">
                  {activeField.name}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-on-dark-muted">
                  {activeField.desc}
                </p>

                <p className="font-mono-tech mt-4 text-xs font-bold tracking-[0.14em] text-on-dark uppercase">
                  {keyScopeLabel}
                </p>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {activeField.points.slice(0, 6).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-medium leading-relaxed text-on-dark"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-vermilion" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-hairline-dark pt-4">
                <Link
                  href={localePath(locale, `${ROUTES.fields}/${activeField.slug}`)}
                  className="inline-flex min-h-10 items-center gap-2 bg-vermilion px-5 py-2 text-xs font-bold tracking-[0.06em] text-surface uppercase transition hover:bg-vermilion-hover"
                >
                  <span>{viewDetailLabel}</span>
                  <Icon name="arrowUpRight" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Scannable Grid (all 6 fields immediately accessible) */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:hidden">
          {fields.map((field, idx) => (
            <Link
              key={field.slug}
              href={localePath(locale, `${ROUTES.fields}/${field.slug}`)}
              className="group flex flex-col border border-hairline-dark bg-graphite transition hover:border-vermilion"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                <SafeImage
                  src={field.image}
                  alt={field.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-obsidian/90 px-2.5 py-1 font-mono-tech text-xs font-bold text-on-dark">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-on-dark">{field.name}</h3>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-on-dark-muted">
                    {field.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-on-dark group-hover:text-vermilion">
                  <span>{viewDetailLabel}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5 text-vermilion" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
