export const BRAND_COLORS = {
  themeColor: '#0E1116',
  canvas: '#F7F6F3',
  surface: '#FFFFFF',
  recessed: '#EEECE6',
  obsidian: '#0E1116',
  graphite: '#161B22',
  vermilion: '#C41E24',
  vermilionHover: '#9F161B',
  ink: '#0E1116',
  inkSecondary: '#434B56',
  inkMuted: '#646E7A',
  hairline: '#DCDAD2',
  // Subtle seasonal canvas particle colors (only rendered when admin enables seasonal mode)
  seasonalSnowFill: 'rgba(255, 255, 255, 0.72)',
  seasonalSnowShadow: 'rgba(14, 17, 22, 0.16)',
  seasonalTetPetalPrimary: '#D9777F',
  seasonalTetPetalGold: '#D4A853',
} as const

export const FLAG_COLORS = {
  vietnamRed: '#DA251D',
  vietnamYellow: '#FFCD00',
  ukBlue: '#012169',
  ukRed: '#C8102E',
  white: '#FFFFFF',
} as const

export const EXTERNAL_SERVICES = {
  unsplashBaseUrl: 'https://images.unsplash.com',
  resendApiUrl: 'https://api.resend.com/emails',
  googleMapsBaseUrl: 'https://www.google.com/maps',
} as const

export const STATIC_MEDIA = {
  logoSvg: '/images/logo.svg',
  orgChart: '/images/so-do-to-chuc.png',
  heroCommercial: '/images/hero-commercial.jpg',
  fieldConstruction: '/images/field-construction.jpg',
  fieldMep: '/images/field-mep.jpg',
  fieldFireSafety: '/images/field-fire-safety.jpg',
  architecture1: '/images/kien-truc-1.png',
  architecture2: '/images/kien-truc-2.png',
  architecture3: '/images/kien-truc-3.png',
  partnerHolcim: '/images/partners/holcim.svg',
  partnerPortcoast: '/images/partners/portcoast.svg',
} as const

export function buildUnsplashUrl(photoId: string, width = 1400): string {
  return `${EXTERNAL_SERVICES.unsplashBaseUrl}/photo-${photoId}?auto=format&fit=crop&w=${width}&q=82`
}

export function buildGoogleMapsEmbedUrl(address: string, locale: 'vi' | 'en'): string {
  return `${EXTERNAL_SERVICES.googleMapsBaseUrl}?q=${encodeURIComponent(address)}&hl=${locale}&z=16&output=embed`
}

export function buildGoogleMapsOpenUrl(address: string): string {
  return `${EXTERNAL_SERVICES.googleMapsBaseUrl}/search/?api=1&query=${encodeURIComponent(address)}`
}
