import Link from 'next/link'
import { Icon } from './Icon'

export interface BreadcrumbItem {
  readonly label: string
  readonly href?: string
}

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[]
  tone?: 'dark' | 'light'
}

export function Breadcrumb({ items, tone = 'dark' }: BreadcrumbProps) {
  const isDark = tone === 'dark'
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <Icon
                name="chevronRight"
                className={`h-3 w-3 ${isDark ? 'text-on-dark-muted' : 'text-ink-muted'}`}
              />
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className={`font-medium transition ${
                  isDark
                    ? 'text-on-dark-muted hover:text-on-dark'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={isDark ? 'font-bold text-on-dark' : 'font-bold text-ink'}>
                {item.label}
              </span>
            )}
          </span>
        )
      })}
    </nav>
  )
}
