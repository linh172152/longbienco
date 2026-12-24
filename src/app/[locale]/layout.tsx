import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FloatingSupportDrawer } from '@/components/contact/FloatingSupportDrawer'
import { Footer } from '@/components/layout/Footer'
import { MegaHeader } from '@/components/layout/MegaHeader'
import { RouteProgressBar } from '@/components/layout/RouteProgressBar'
import { TopStrip } from '@/components/layout/TopStrip'
import { SubtleSeasonalOverlay } from '@/components/seasonal/SubtleSeasonalOverlay'
import {
  getCompanyProfile,
  getFieldsSectionData,
  getPrimaryNavigation,
  getSupportContacts,
} from '@/services/corporate.service'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { isLocale, LOCALES } from '@/shared/i18n/locale'

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  return {
    title: {
      default: t.meta.siteTitle,
      template: `%s | ${getCompanyProfile(locale).name}`,
    },
    description: t.meta.siteDescription,
    alternates: {
      languages: {
        vi: '/vi',
        en: '/en',
      },
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const company = getCompanyProfile(locale)
  const navigation = getPrimaryNavigation(locale)
  const { fields } = getFieldsSectionData(locale)
  const supports = getSupportContacts(locale)

  return (
    <div lang={locale} className="flex min-h-dvh flex-col bg-canvas text-ink">
      <RouteProgressBar />
      <a href="#main-content" className="skip-link">
        {t.common.skipToContent}
      </a>

      <TopStrip
        locale={locale}
        company={company}
        langSwitchAria={t.nav.langSwitchAria}
        viLabel={t.nav.vietnameseLabel}
        enLabel={t.nav.englishLabel}
      />

      <MegaHeader
        locale={locale}
        company={company}
        navigation={navigation}
        labels={{
          mainMenuAria: t.nav.mainMenuAria,
          mobileMenuAria: t.nav.mobileMenuAria,
          openMenu: t.nav.openMenu,
          closeMenu: t.nav.closeMenu,
          requestConsultCta: t.nav.requestConsultCta,
          viewAll: t.common.viewAll,
        }}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer locale={locale} company={company} fields={fields} />

      <FloatingSupportDrawer contacts={supports} labels={t.support} />
      <SubtleSeasonalOverlay />
    </div>
  )
}
