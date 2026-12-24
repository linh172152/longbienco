'use client'

import { useEffect, useState } from 'react'
import { STATIC_MEDIA } from '@/shared/constants/branding'

interface SafeImageProps {
  src: string
  fallback?: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
}

export function SafeImage({
  src,
  fallback = STATIC_MEDIA.heroCommercial,
  alt,
  className,
  loading = 'lazy',
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src)

  useEffect(() => {
    setCurrentSrc(src)
  }, [src])

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback)
        }
      }}
    />
  )
}
