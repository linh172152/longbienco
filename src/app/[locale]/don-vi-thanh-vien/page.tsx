import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectionRail } from '@/components/layout/SectionRail'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { Icon } from '@/components/ui/Icon'
import { getCompanyProfile, getMemberUnitsData } from '@/services/corporate.service'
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
  return { title: t.memberUnits.sectionTitle, description: t.memberUnits.sectionSub }
}

export default async function MemberUnitsOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const company = getCompanyProfile(locale)
  const units = getMemberUnitsData(locale)
  const railLinks = units.map((u) => ({
    label: u.title,
    href: localePath(locale, `${ROUTES.memberUnits}/${u.slug}`),
  }))

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.ecosystem}
        title={t.memberUnits.sectionTitle}
        subtitle={t.memberUnits.sectionSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.memberUnits.sectionTitle },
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

        <div className="grid content-start gap-5 md:grid-cols-2 lg:col-span-9">
          {units.map((unit, idx) => {
            const count =
              unit.companies?.length ?? unit.jointVentures?.length ?? (unit.enterprise ? 1 : 0)
            return (
              <Link
                key={unit.slug}
                href={localePath(locale, `${ROUTES.memberUnits}/${unit.slug}`)}
                className="group flex flex-col justify-between border border-hairline bg-surface p-7 transition hover:border-ink"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold text-vermilion">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono-tech text-[11px] text-ink">
                      {count} {t.common.unitsLabel}
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-xl font-bold text-ink group-hover:text-vermilion">
                    {unit.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {unit.shortDesc}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-ink uppercase group-hover:text-vermilion">
                  <span>{t.memberUnits.viewDetail}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
