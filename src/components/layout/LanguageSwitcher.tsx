'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { FLAG_COLORS } from '@/shared/constants/branding'
import { switchLocalePath } from '@/shared/i18n/locale'
import type { Locale } from '@/shared/types'

interface LanguageSwitcherProps {
  locale: Locale
  ariaLabel: string
  viLabel: string
  enLabel: string
}

function FlagIcon({ locale }: { locale: Locale }) {
  const clipId = useId()
  if (locale === 'vi') {
    return (
      <svg viewBox="0 0 30 20" className="h-3.5 w-5 shrink-0" aria-hidden="true">
        <rect width="30" height="20" fill={FLAG_COLORS.vietnamRed} />
        <polygon
          points="15,4 16.47,8.53 21.24,8.53 17.38,11.33 18.85,15.86 15,13.06 11.15,15.86 12.62,11.33 8.76,8.53 13.53,8.53"
          fill={FLAG_COLORS.vietnamYellow}
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 30 20" className="h-3.5 w-5 shrink-0" aria-hidden="true">
      <clipPath id={clipId}>
        <rect width="30" height="20" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="30" height="20" fill={FLAG_COLORS.ukBlue} />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke={FLAG_COLORS.white} strokeWidth="4" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke={FLAG_COLORS.ukRed} strokeWidth="2" />
        <path d="M15,0 V20 M0,10 H30" stroke={FLAG_COLORS.white} strokeWidth="6" />
        <path d="M15,0 V20 M0,10 H30" stroke={FLAG_COLORS.ukRed} strokeWidth="3.2" />
      </g>
    </svg>
  )
}

export function LanguageSwitcher({
  locale,
  ariaLabel,
  viLabel,
  enLabel,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  const prefetchAlternateLocale = () => {
    const alt: Locale = locale === 'vi' ? 'en' : 'vi'
    router.prefetch(switchLocalePath(pathname, alt))
  }

  const options: readonly { code: Locale; label: string }[] = [
    { code: 'vi', label: viLabel },
    { code: 'en', label: enLabel },
  ]
  const current = options.find((opt) => opt.code === locale) ?? options[0]

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}
        onMouseEnter={prefetchAlternateLocale}
        onFocus={prefetchAlternateLocale}
        onClick={() => {
          prefetchAlternateLocale()
          setOpen((prev) => !prev)
        }}
        className="inline-flex min-h-8 items-center gap-2 border border-hairline-dark bg-graphite px-2.5 py-1 text-xs font-semibold text-on-dark transition hover:border-on-dark-muted hover:bg-graphite-hover cursor-pointer"
      >
        <FlagIcon locale={current.code} />
        <span className="whitespace-nowrap">{current.label}</span>
        <Icon
          name="chevronDown"
          className={`h-3.5 w-3.5 text-on-dark-muted transition-transform ${open ? 'rotate-180 text-vermilion' : ''}`}
        />
      </button>

      {open && (
        <ul
          id={menuId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 top-full z-50 mt-1.5 min-w-[154px] border border-hairline-strong bg-surface py-1 shadow-[0_14px_30px_-10px_rgba(14,17,22,0.35)]"
        >
          {options.map((opt) => {
            const active = opt.code === locale
            return (
              <li key={opt.code} role="option" aria-selected={active}>
                <Link
                  href={switchLocalePath(pathname, opt.code)}
                  hrefLang={opt.code}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between gap-2.5 px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-canvas text-ink'
                      : 'text-ink-secondary hover:bg-canvas hover:text-ink'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FlagIcon locale={opt.code} />
                    <span className="whitespace-nowrap">{opt.label}</span>
                  </span>
                  {active && <Icon name="check" className="h-3.5 w-3.5 text-vermilion" />}
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
