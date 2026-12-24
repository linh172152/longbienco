import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import { SubtleSeasonalOverlay } from '@/components/seasonal/SubtleSeasonalOverlay'
import { BRAND_COLORS } from '@/shared/constants/branding'
import { getPublicSiteUrl } from '@/shared/config/env'
import { getDictionary } from '@/shared/i18n/dictionaries'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
})

const defaultDict = getDictionary('vi')

export const metadata: Metadata = {
  metadataBase: new URL(getPublicSiteUrl()),
  title: defaultDict.meta.siteTitle,
  description: defaultDict.meta.siteDescription,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: BRAND_COLORS.themeColor,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnamPro.variable} suppressHydrationWarning>
      <body className="min-h-dvh bg-canvas text-ink antialiased">
        {children}
        <SubtleSeasonalOverlay />
      </body>
    </html>
  )
}
