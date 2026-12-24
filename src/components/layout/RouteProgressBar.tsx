'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight 2.5px architectural navigation progress bar.
 * Instant prefetched transitions (< 60ms) complete invisibly with zero flicker;
 * slower transitions immediately display a crisp vermilion progress indicator.
 */
export function RouteProgressBar() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const [scale, setScale] = useState(0)
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const trickleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const activeRef = useRef(false)
  const shownRef = useRef(false)

  const clearTimers = () => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current)
      delayTimerRef.current = null
    }
    if (trickleTimerRef.current) {
      clearInterval(trickleTimerRef.current)
      trickleTimerRef.current = null
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current)
      safetyTimerRef.current = null
    }
  }

  useEffect(() => {
    if (!activeRef.current) return
    activeRef.current = false
    clearTimers()
    if (!shownRef.current) return
    shownRef.current = false
    setScale(1)
    hideTimerRef.current = setTimeout(() => {
      setVisible(false)
      setScale(0)
    }, 180)
  }, [pathname])

  useEffect(() => {
    const startProgress = () => {
      clearTimers()
      activeRef.current = true
      shownRef.current = false

      delayTimerRef.current = setTimeout(() => {
        if (!activeRef.current) return
        shownRef.current = true
        setVisible(true)
        setScale(0.32)

        trickleTimerRef.current = setInterval(() => {
          setScale((prev) => (prev < 0.86 ? prev + (0.88 - prev) * 0.22 : prev))
        }, 160)
      }, 60)

      safetyTimerRef.current = setTimeout(() => {
        activeRef.current = false
        shownRef.current = false
        clearTimers()
        setVisible(false)
        setScale(0)
      }, 8000)
    }

    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return
      }

      try {
        const dest = new URL(anchor.href, window.location.origin)
        if (dest.origin !== window.location.origin) return
        const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
        const nextPath = dest.pathname.replace(/\/+$/, '') || '/'
        if (currentPath === nextPath && dest.search === window.location.search) return
        startProgress()
      } catch {
        // Ignore malformed URLs
      }
    }

    document.addEventListener('click', onDocumentClick, true)
    return () => {
      document.removeEventListener('click', onDocumentClick, true)
      clearTimers()
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-transparent"
    >
      <div
        className="route-progress-transition h-full w-full origin-left bg-vermilion"
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  )
}
