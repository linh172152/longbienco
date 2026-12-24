'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/ui/Icon'

export interface RailLink {
  readonly label: string
  readonly href: string
}

interface SectionRailProps {
  heading: string
  links: readonly RailLink[]
  helpHeading: string
  phone: string
  tel: string
  email: string
}

export function SectionRail({
  heading,
  links,
  helpHeading,
  phone,
  tel,
  email,
}: SectionRailProps) {
  const pathname = usePathname()

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="border border-hairline bg-surface">
        <div className="border-b border-hairline bg-obsidian px-5 py-3.5">
          <p className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-on-dark uppercase">
            {heading}
          </p>
        </div>
        <nav aria-label={heading}>
          <ul className="divide-y divide-hairline">
            {links.map((link, idx) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-between gap-3 border-l-2 px-4 py-3 text-sm transition ${
                      active
                        ? 'border-vermilion bg-canvas font-semibold text-ink'
                        : 'border-transparent text-ink-secondary hover:bg-canvas hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-[11px] text-ink-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <Icon
                      name="chevronRight"
                      className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-vermilion' : 'text-ink-muted'}`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-5 border border-hairline-dark bg-obsidian p-5 text-on-dark">
        <p className="font-mono-tech text-[11px] tracking-[0.16em] text-on-dark-muted uppercase">
          {helpHeading}
        </p>
        <a
          href={`tel:${tel}`}
          className="mt-3 flex items-center gap-2 font-mono-tech text-lg font-semibold text-on-dark transition hover:text-vermilion"
        >
          <Icon name="phone" className="h-4 w-4 text-vermilion" />
          <span>{phone}</span>
        </a>
        <a
          href={`mailto:${email}`}
          className="mt-2 flex items-center gap-2 text-xs text-on-dark-muted transition hover:text-on-dark"
        >
          <Icon name="mail" className="h-3.5 w-3.5" />
          <span>{email}</span>
        </a>
      </div>
    </aside>
  )
}
