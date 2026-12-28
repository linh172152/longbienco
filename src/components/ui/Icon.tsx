export type IconName =
  | 'phone'
  | 'mail'
  | 'mapPin'
  | 'clock'
  | 'arrowRight'
  | 'arrowUpRight'
  | 'chevronDown'
  | 'chevronLeft'
  | 'chevronRight'
  | 'menu'
  | 'close'
  | 'check'
  | 'building'
  | 'zoom'
  | 'zoomIn'
  | 'zoomOut'
  | 'refresh'
  | 'copy'
  | 'pause'
  | 'play'
  | 'eye'
  | 'eyeOff'
  | 'upload'
  | 'trash'
  | 'globe'
  | 'shield'
  | 'sparkles'
  | 'send'
  | 'bot'

interface IconProps {
  name: IconName
  className?: string
}

export function Icon({ name, className = 'h-4 w-4' }: IconProps) {
  const base = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <rect width="20" height="16" x="2" y="4" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      )
    case 'mapPin':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      )
    case 'arrowRight':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      )
    case 'arrowUpRight':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      )
    case 'chevronDown':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      )
    case 'chevronLeft':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="m15 18-6-6 6-6" />
        </svg>
      )
    case 'chevronRight':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      )
    case 'menu':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      )
    case 'close':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      )
    case 'check':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )
    case 'building':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M3 21h18" />
          <path d="M5 21V5l7-2v18" />
          <path d="M12 9h7v12" />
          <path d="M8 9h1M8 13h1M8 17h1M15 13h1M15 17h1" />
        </svg>
      )
    case 'zoom':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
          <path d="M11 8v6M8 11h6" />
        </svg>
      )
    case 'zoomIn':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
        </svg>
      )
    case 'zoomOut':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5M8 11h6" />
        </svg>
      )
    case 'refresh':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      )
    case 'copy':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <rect width="13" height="13" x="9" y="9" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )
    case 'pause':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      )
    case 'play':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
      )
    case 'eye':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'eyeOff':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
          <line x1="2" x2="22" y1="2" y2="22" />
        </svg>
      )
    case 'upload':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
      )
    case 'trash':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      )
    case 'globe':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      )
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        </svg>
      )
    case 'sparkles':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
        </svg>
      )
    case 'send':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      )
    case 'bot':
      return (
        <svg viewBox="0 0 24 24" {...base}>
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
        </svg>
      )
  }
}
