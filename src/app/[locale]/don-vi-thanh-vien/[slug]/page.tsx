import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MemberUnitDetailView } from '@/components/corporate/MemberUnitDetailView'
import { SectionRail } from '@/components/layout/SectionRail'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import {
  getCompanyProfile,
  getMemberUnitBySlug,
  getMemberUnitsData,
} from '@/services/corporate.service'
import { MEMBER_UNIT_SLUGS, ROUTES } from '@/shared/constants/routes'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { isLocale, LOCALES, localePath } from '@/shared/i18n/locale'

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    MEMBER_UNIT_SLUGS.map((slug) => ({ locale, slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const unit = getMemberUnitBySlug(locale, slug)
  if (!unit) return {}
  return { title: unit.title, description: unit.shortDesc }
}

export default async function MemberUnitSlugPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const unit = getMemberUnitBySlug(locale, slug)
  if (!unit) notFound()

  const t = getDictionary(locale)
  const company = getCompanyProfile(locale)
  const allUnits = getMemberUnitsData(locale)
  const railLinks = allUnits.map((u) => ({
    label: u.title,
    href: localePath(locale, `${ROUTES.memberUnits}/${u.slug}`),
  }))

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.ecosystem}
        title={unit.title}
        subtitle={unit.shortDesc}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.memberUnits.sectionTitle, href: localePath(locale, ROUTES.memberUnits) },
          { label: unit.title },
        ]}
      />

      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-3">
          <SectionRail
            heading={t.memberUnits.sectionTitle}
            links={railLinks}
            helpHeading={t.fields.sidebarNeedHelp}
            phone={company.phone}
            tel={company.tel}
            email={company.email}
          />
        </div>

        <div className="lg:col-span-9">
          <MemberUnitDetailView section={unit} labels={t.memberUnits} />
        </div>
      </div>
    </>
  )
}
