'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'

interface CopyLinkButtonProps {
  labels: {
    readonly copyLink: string
    readonly copiedLink: string
    readonly copyFailed: string
  }
}

export function CopyLinkButton({ labels }: CopyLinkButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setStatus('copied')
      window.setTimeout(() => setStatus('idle'), 2800)
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={() => void handleCopy()}
        className="inline-flex min-h-10 items-center gap-2 border border-hairline bg-canvas px-4 py-2 text-xs font-semibold text-ink transition hover:border-ink cursor-pointer"
      >
        <Icon name={status === 'copied' ? 'check' : 'copy'} className="h-3.5 w-3.5 text-vermilion" />
        <span>
          {status === 'copied'
            ? labels.copiedLink
            : status === 'failed'
              ? labels.copyFailed
              : labels.copyLink}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? labels.copiedLink : status === 'failed' ? labels.copyFailed : ''}
      </span>
    </div>
  )
}
