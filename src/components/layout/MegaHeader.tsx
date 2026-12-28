'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { CompanyInfo, Locale, NavItem } from '@/shared/types'

interface MegaHeaderProps {
  locale: Locale
  company: CompanyInfo
  navigation: readonly NavItem[]
  labels: {
    readonly mainMenuAria: string
    readonly mobileMenuAria: string
    readonly openMenu: string
    readonly closeMenu: string
    readonly requestConsultCta: string
    readonly viewAll: string
  }
}

export function MegaHeader({ locale, company, navigation, labels }: MegaHeaderProps) {
  const pathname = usePathname() || localePath(locale, ROUTES.home)
  const router = useRouter()
  const [openMegaHref, setOpenMegaHref] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null)
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastScrollYRef = useRef(0)
  const scrollAccumRef = useRef(0)
  const suppressHideUntilRef = useRef(0)
  const prefetchedRef = useRef<Set<string>>(new Set())
  const hoverOpenedAtRef = useRef<number>(0)

  const prefetchUrl = useCallback(
    (href: string) => {
      if (prefetchedRef.current.has(href)) return
      prefetchedRef.current.add(href)
      router.prefetch(href)
    },
    [router],
  )

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    setOpenMegaHref(null)
    setMobileOpen(false)
    scrollAccumRef.current = 0
    suppressHideUntilRef.current = Date.now() + 450
    lastScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0
    setHiddenOnScroll(false)
  }, [pathname])

  // Smart Headroom: scroll DOWN hides and stays hidden while reading (never pops over aligned headings);
  // a brief upward scroll or pointer reaching top edge immediately reveals the menu.
  useEffect(() => {
    lastScrollYRef.current = window.scrollY
    scrollAccumRef.current = 0

    const onScroll = () => {
      const currentY = window.scrollY
      const diff = currentY - lastScrollYRef.current
      lastScrollYRef.current = currentY

      if (Date.now() < suppressHideUntilRef.current) {
        return
      }

      if (currentY <= 60 || mobileOpen || openMegaHref !== null) {
        scrollAccumRef.current = 0
        setHiddenOnScroll(false)
        return
      }

      if (Math.abs(diff) < 1) return

      // Reset accumulator whenever scroll direction reverses
      if ((diff > 0 && scrollAccumRef.current < 0) || (diff < 0 && scrollAccumRef.current > 0)) {
        scrollAccumRef.current = 0
      }
      scrollAccumRef.current += diff

      if (scrollAccumRef.current >= 14 && currentY > 88) {
        setOpenMegaHref(null)
        setHiddenOnScroll(true)
        scrollAccumRef.current = 0
      } else if (scrollAccumRef.current <= -28) {
        setHiddenOnScroll(false)
        scrollAccumRef.current = 0
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [mobileOpen, openMegaHref])

  // If user intentionally reaches for the top edge while hidden, reveal promptly
  useEffect(() => {
    if (!hiddenOnScroll) return
    const onPointerMove = (event: MouseEvent) => {
      if (event.clientY <= 14) {
        scrollAccumRef.current = 0
        setHiddenOnScroll(false)
      }
    }
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    return () => window.removeEventListener('mousemove', onPointerMove)
  }, [hiddenOnScroll])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMegaHref(null)
        setMobileOpen(false)
      }
    }
    const onClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMegaHref(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const activeMegaItem = navigation.find((item) => item.href === openMegaHref && item.children?.length)

  const handleOpenMegaByHover = (item: NavItem) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    prefetchUrl(item.href)
    item.children?.forEach((child) => prefetchUrl(child.href))
    if (openMegaHref !== item.href) {
      hoverOpenedAtRef.current = Date.now()
      setOpenMegaHref(item.href)
    }
  }

  const handleToggleMegaByClick = (href: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    const isCurrentlyOpen = openMegaHref === href
    if (isCurrentlyOpen && Date.now() - hoverOpenedAtRef.current < 450) {
      return
    }
    setOpenMegaHref(isCurrentlyOpen ? null : href)
  }

  const handleScheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => setOpenMegaHref(null), 180)
  }

  const isActiveRoute = (href: string) => {
    const homeHref = localePath(locale, ROUTES.home)
    if (href === homeHref) return pathname === homeHref || pathname === `${homeHref}/`
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const contactHref = localePath(locale, ROUTES.contact)
  const primaryNavItems = navigation.filter((item) => item.href !== contactHref)
  const isContactActive = isActiveRoute(contactHref)

  return (
    <header
      ref={headerRef}
      data-header-hidden={hiddenOnScroll ? 'true' : 'false'}
      className={`header-scroll-transition sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md will-change-transform ${
        hiddenOnScroll
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
      onMouseLeave={handleScheduleClose}
    >
      <div className="mx-auto flex min-h-[76px] max-w-[1400px] items-center justify-between gap-4 px-5 py-2 sm:px-8 md:min-h-[84px] lg:px-10">
        <Link
          href={localePath(locale, ROUTES.home)}
          className="group flex min-w-0 shrink-0 items-center gap-3 sm:gap-3.5"
        >
          <img
            src={company.logo}
            alt={company.name}
            className="h-13 w-13 shrink-0 object-contain sm:h-15 sm:w-15 md:h-[68px] md:w-[68px]"
          />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="font-display truncate text-base font-extrabold tracking-tight text-ink sm:text-lg md:text-[20px]">
              {company.displayName}
            </span>
            <span className="mt-0.5 truncate text-[12.5px] font-extrabold tracking-[0.12em] text-ink uppercase">
              {company.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Primary Nav — 5 Core Sections (Contact is the dedicated CTA on the right) */}
        <nav
          aria-label={labels.mainMenuAria}
          className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
        >
          {primaryNavItems.map((item) => {
            const active = isActiveRoute(item.href)
            const hasChildren = Boolean(item.children?.length)
            const isOpen = openMegaHref === item.href

            if (!hasChildren) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => {
                    setOpenMegaHref(null)
                    prefetchUrl(item.href)
                  }}
                  onFocus={() => prefetchUrl(item.href)}
                  className={`relative whitespace-nowrap px-2.5 py-2.5 text-[14.5px] font-bold transition xl:px-3.5 xl:text-[16px] ${
                    active
                      ? 'bg-obsidian text-on-dark'
                      : 'text-ink hover:bg-recessed'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-vermilion" aria-hidden="true" />
                  )}
                </Link>
              )
            }

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => handleOpenMegaByHover(item)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mega-panel-${item.href}`}
                  onFocus={() => {
                    prefetchUrl(item.href)
                    item.children?.forEach((child) => prefetchUrl(child.href))
                  }}
                  onClick={() => handleToggleMegaByClick(item.href)}
                  className={`relative inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-2.5 text-[14.5px] font-bold transition cursor-pointer xl:gap-1.5 xl:px-3.5 xl:text-[16px] ${
                    active || isOpen
                      ? 'bg-obsidian text-on-dark'
                      : 'text-ink hover:bg-recessed'
                  }`}
                >
                  <span>{item.label}</span>
                  <Icon
                    name="chevronDown"
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 text-vermilion'
                        : active
                          ? 'text-on-dark'
                          : 'text-ink-muted'
                    }`}
                  />
                  {(active || isOpen) && (
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-vermilion" aria-hidden="true" />
                  )}
                </button>
              </div>
            )
          })}
        </nav>

        {/* Desktop Primary Contact CTA & Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={contactHref}
            aria-current={isContactActive ? 'page' : undefined}
            onMouseEnter={() => {
              setOpenMegaHref(null)
              prefetchUrl(contactHref)
            }}
            onFocus={() => prefetchUrl(contactHref)}
            className={`relative hidden min-h-11 items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-sm font-bold transition lg:inline-flex xl:px-4 ${
              isContactActive
                ? 'bg-obsidian text-on-dark'
                : 'bg-vermilion text-surface hover:bg-vermilion-hover'
            }`}
          >
            <span>{labels.requestConsultCta}</span>
            <Icon
              name="arrowUpRight"
              className={`h-4 w-4 ${isContactActive ? 'text-vermilion' : ''}`}
            />
            {isContactActive && (
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-vermilion" aria-hidden="true" />
            )}
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-12 w-12 items-center justify-center border border-hairline bg-surface text-ink transition hover:border-ink lg:hidden cursor-pointer"
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Full-width Architectural Overlay Mega-Menu (Zero Layout Shift) */}
      {activeMegaItem && (
        <div
          id={`mega-panel-${activeMegaItem.href}`}
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
          }}
          onMouseLeave={handleScheduleClose}
          className="absolute inset-x-0 top-full z-50 hidden border-b border-hairline bg-surface shadow-[0_28px_56px_-20px_rgba(14,17,22,0.28)] lg:block"
        >
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 px-8 py-5 lg:px-10">
            <div className="col-span-3 border-r border-hairline pr-6">
              <p className="font-mono-tech text-xs font-bold tracking-[0.14em] text-vermilion uppercase">
                {company.abbreviation}
              </p>
              <h2 className="font-display mt-1.5 text-lg font-bold text-ink">
                {activeMegaItem.label}
              </h2>
              {activeMegaItem.description && (
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {activeMegaItem.description}
                </p>
              )}
              <Link
                href={activeMegaItem.href}
                onClick={() => setOpenMegaHref(null)}
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition hover:text-vermilion"
              >
                <span>{labels.viewAll}</span>
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="col-span-9 pl-6">
              <div className="grid grid-cols-3 gap-2.5">
                {activeMegaItem.children?.map((child, idx) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setOpenMegaHref(null)}
                    className="group flex flex-col justify-between border border-hairline bg-surface px-3.5 py-2.5 transition hover:border-ink hover:bg-canvas"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-tech text-xs font-bold text-vermilion">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm font-bold leading-snug text-ink transition group-hover:text-vermilion">
                          {child.label}
                        </p>
                      </div>
                      <Icon
                        name="arrowUpRight"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                      />
                    </div>
                    {child.description && (
                      <p className="mt-1 line-clamp-1 text-xs text-ink-muted">
                        {child.description}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={labels.mobileMenuAria}
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-120px)] overflow-y-auto border-b border-hairline bg-surface shadow-[0_24px_48px_-16px_rgba(14,17,22,0.3)] lg:hidden"
        >
          <ul className="divide-y divide-hairline px-5 py-3">
            {primaryNavItems.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const expanded = expandedMobileGroup === item.href
              const active = isActiveRoute(item.href)

              if (!hasChildren) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-12 items-center justify-between px-3 py-3 text-base font-bold transition ${
                        active ? 'bg-obsidian text-on-dark' : 'text-ink hover:bg-recessed'
                      }`}
                    >
                      <span>{item.label}</span>
                      <Icon
                        name="arrowRight"
                        className={`h-4 w-4 ${active ? 'text-vermilion' : 'text-ink-muted'}`}
                      />
                    </Link>
                  </li>
                )
              }

              return (
                <li key={item.href} className="py-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-12 flex-1 items-center px-3 text-base font-bold transition ${
                        active ? 'bg-obsidian text-on-dark' : 'text-ink hover:bg-recessed'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-label={item.label}
                      onClick={() => setExpandedMobileGroup(expanded ? null : item.href)}
                      className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-ink cursor-pointer"
                    >
                      <Icon
                        name="chevronDown"
                        className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180 text-vermilion' : ''}`}
                      />
                    </button>
                  </div>
                  {expanded && (
                    <ul className="mb-3 mt-1 space-y-1 border-l-2 border-vermilion pl-4">
                      {item.children?.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-[15px] text-ink-secondary hover:text-ink"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="border-t border-hairline bg-canvas p-5">
            <Link
              href={localePath(locale, ROUTES.contact)}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-vermilion px-5 py-3 text-base font-semibold text-surface"
            >
              <span>{labels.requestConsultCta}</span>
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
