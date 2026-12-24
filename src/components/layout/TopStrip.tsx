'use client'

import { useEffect, useState } from 'react'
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
        <div className="flex min-w-0 items-center gap-3 text-on-dark-muted">
          <span className="truncate font-mono-tech text-[11px] tracking-[0.12em] uppercase sm:text-xs">
            {dateLabel || company.abbreviation}
          </span>
        </div>

        <div className="flex shrink-0 items-center justify-end">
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
