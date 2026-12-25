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
}

export function SectionRail({ heading, links }: SectionRailProps) {
  const pathname = usePathname()

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="border border-hairline bg-surface">
        <div className="border-b border-hairline bg-obsidian px-5 py-3.5">
          <p className="font-mono-tech text-xs font-bold tracking-[0.14em] text-on-dark uppercase">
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
                    className={`flex min-h-11 items-center justify-between gap-3 border-l-4 px-4 py-3 text-sm font-bold transition ${
                      active
                        ? 'border-vermilion bg-obsidian text-on-dark'
                        : 'border-transparent bg-surface text-ink hover:bg-recessed'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          active ? 'text-vermilion' : 'text-ink-muted'
                        }`}
                      >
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
    </aside>
  )
}
