import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { OrgChartViewer } from '@/components/corporate/OrgChartViewer'
import { SectionRail } from '@/components/layout/SectionRail'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { getAboutSectionData } from '@/services/corporate.service'
import { STATIC_MEDIA } from '@/shared/constants/branding'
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
  return { title: t.about.orgTitle, description: t.about.orgSub }
}

export default async function OrgChartPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const data = getAboutSectionData(locale)

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.about}
        title={t.about.orgTitle}
        subtitle={t.about.orgSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.about.sectionTitle, href: localePath(locale, ROUTES.about) },
          { label: t.about.orgTitle },
        ]}
      />

      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-3">
          <SectionRail
            heading={t.about.sectionTitle}
            links={data.navLinks}
            helpHeading={t.fields.sidebarNeedHelp}
            phone={data.company.phone}
            tel={data.company.tel}
            email={data.company.email}
          />
        </div>

        <div className="space-y-8 lg:col-span-9">
          <OrgChartViewer
            src={STATIC_MEDIA.orgChart}
            alt={t.about.orgTitle}
            caption={t.about.orgNote}
            labels={{
              zoomIn: t.lightbox.zoomIn,
              zoomOut: t.lightbox.zoomOut,
              reset: t.lightbox.reset,
            }}
          />

          <section className="border border-hairline bg-surface p-6 sm:p-9">
            <h2 className="font-display text-xl font-bold text-ink">{t.about.orgUnitsHeading}</h2>
            <ol className="mt-6 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
              {data.orgUnits.map((unit, idx) => (
                <li key={unit} className="flex items-start gap-3.5 bg-surface px-5 py-4">
                  <span className="font-mono-tech text-xs font-semibold text-vermilion">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-ink">{unit}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  )
}
