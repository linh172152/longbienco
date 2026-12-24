'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'

interface OrgChartViewerProps {
  src: string
  alt: string
  caption: string
  labels: {
    readonly zoomIn: string
    readonly zoomOut: string
    readonly reset: string
  }
}

export function OrgChartViewer({ src, alt, caption, labels }: OrgChartViewerProps) {
  const [scale, setScale] = useState(1)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false)
        setScale(1)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  const zoomIn = () => setScale((prev) => Math.min(2.5, Number((prev + 0.25).toFixed(2))))
  const zoomOut = () => setScale((prev) => Math.max(1, Number((prev - 0.25).toFixed(2))))
  const reset = () => setScale(1)

  return (
    <>
      <div className="border border-hairline bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-canvas px-5 py-3">
          <span className="font-mono-tech text-xs text-ink-secondary">{caption}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={labels.zoomOut}
              onClick={zoomOut}
              disabled={scale <= 1}
              className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink transition hover:border-ink disabled:opacity-40 cursor-pointer"
            >
              <Icon name="zoomOut" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center justify-center border border-hairline bg-surface px-3 font-mono-tech text-xs font-medium text-ink transition hover:border-ink cursor-pointer"
            >
              {Math.round(scale * 100)}%
            </button>
            <button
              type="button"
              aria-label={labels.zoomIn}
              onClick={zoomIn}
              disabled={scale >= 2.5}
              className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink transition hover:border-ink disabled:opacity-40 cursor-pointer"
            >
              <Icon name="zoomIn" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={labels.zoomIn}
              onClick={() => setExpanded(true)}
              className="inline-flex h-9 w-9 items-center justify-center border border-ink bg-obsidian text-on-dark transition hover:bg-vermilion hover:border-vermilion cursor-pointer"
            >
              <Icon name="zoom" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto bg-surface p-4 sm:p-6">
          <div
            style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
            className="transition-transform duration-200"
          >
            <SafeImage src={src} alt={alt} className="mx-auto h-auto max-w-full" />
          </div>
        </div>
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-60 flex flex-col bg-obsidian/95 p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-hairline-dark pb-4 text-on-dark">
            <p className="font-display text-sm font-bold sm:text-base">{caption}</p>
            <button
              type="button"
              aria-label={labels.reset}
              onClick={() => {
                setExpanded(false)
                setScale(1)
              }}
              className="inline-flex h-10 w-10 items-center justify-center border border-hairline-dark text-on-dark transition hover:border-vermilion hover:bg-vermilion cursor-pointer"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto py-6">
            <SafeImage
              src={src}
              alt={alt}
              className="max-h-full max-w-full bg-surface p-3 object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
