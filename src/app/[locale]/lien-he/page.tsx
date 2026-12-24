import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/home/ContactBand'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { getCompanyProfile, getSupportContacts } from '@/services/corporate.service'
import { ROUTES } from '@/shared/constants/routes'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { isLocale, localePath } from '@/shared/i18n/locale'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  return { title: t.contact.sectionTitle, description: t.contact.pageSub }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const company = getCompanyProfile(locale)
  const supports = getSupportContacts(locale)

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.contact}
        title={t.contact.sectionTitle}
        subtitle={t.contact.pageSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.contact.sectionTitle },
        ]}
      />
      <ContactBand
        locale={locale}
        company={company}
        primarySupport={supports[0]}
        showSectionHeading={false}
      />
    </>
  )
}
