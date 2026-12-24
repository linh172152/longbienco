'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { LanguageSwitcher } from './LanguageSwitcher'
import type { CompanyInfo, Locale } from '@/shared/types'

interface TopStripProps {
  locale: Locale
  company: CompanyInfo
  langSwitchAria: string
  viLabel: string
  enLabel: string
}

function formatCurrentDate(locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-GB', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date())
}

export function TopStrip({
  locale,
  company,
  langSwitchAria,
  viLabel,
  enLabel,
}: TopStripProps) {
  const [dateLabel, setDateLabel] = useState('')

  useEffect(() => {
    setDateLabel(formatCurrentDate(locale))
  }, [locale])

  return (
    <div className="relative z-50 border-b border-hairline-dark bg-obsidian text-on-dark">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-5 py-1.5 sm:px-8 lg:px-10">
        <div className="hidden min-w-0 items-center gap-3 text-xs text-on-dark-muted sm:flex">
          <span className="whitespace-nowrap font-mono-tech text-xs tracking-[0.12em] uppercase">
            {dateLabel || company.abbreviation}
          </span>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-6">
          <a
            href={`tel:${company.tel}`}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono-tech text-sm font-medium text-on-dark transition hover:text-vermilion"
          >
            <Icon name="phone" className="h-3.5 w-3.5 shrink-0 text-vermilion" />
            <span>{company.phone}</span>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="hidden items-center gap-1.5 text-sm text-on-dark-muted transition hover:text-on-dark md:inline-flex"
          >
            <Icon name="mail" className="h-3.5 w-3.5 text-on-dark-muted" />
            <span>{company.email}</span>
          </a>
          <LanguageSwitcher
            locale={locale}
            ariaLabel={langSwitchAria}
            viLabel={viLabel}
            enLabel={enLabel}
          />
        </div>
      </div>
    </div>
  )
}
