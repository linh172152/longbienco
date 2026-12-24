import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectionRail } from '@/components/layout/SectionRail'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { Icon } from '@/components/ui/Icon'
import { getAboutSectionData } from '@/services/corporate.service'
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
  return { title: t.about.sectionTitle, description: t.about.sectionSub }
}

export default async function AboutOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const data = getAboutSectionData(locale)
  const { company } = data

  const profileRows = [
    { label: t.about.profileLabels.legalName, value: company.legalName, strong: true },
    { label: t.about.profileLabels.oldName, value: company.oldName },
    { label: t.about.profileLabels.englishName, value: company.englishName },
    { label: t.about.profileLabels.abbreviation, value: company.abbreviation, mono: true },
    { label: t.about.profileLabels.address, value: company.address },
    { label: t.about.profileLabels.phone, value: company.phone, mono: true },
    { label: t.about.profileLabels.email, value: company.email },
    { label: t.about.profileLabels.website, value: company.website, mono: true },
    { label: t.about.profileLabels.taxCode, value: company.taxCode, mono: true },
    { label: t.about.profileLabels.bank, value: `${company.bankAccount} — ${company.bankName}` },
    { label: t.about.profileLabels.capital, value: company.charterCapital, strong: true },
    { label: t.about.profileLabels.registration, value: company.registration },
  ]

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.about}
        title={t.about.sectionTitle}
        subtitle={t.about.sectionSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.about.sectionTitle },
        ]}
      />

      <div className="mx-auto grid max-w-[1360px] gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-3">
          <SectionRail
            heading={t.about.sectionTitle}
            links={data.navLinks}
            helpHeading={t.fields.sidebarNeedHelp}
            phone={company.phone}
            tel={company.tel}
            email={company.email}
          />
        </div>

        <div className="space-y-6 lg:col-span-9">
          {/* I. Introduction */}
          <section className="border border-hairline bg-surface p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-5 border-b border-hairline pb-6">
              <img
                src={company.logo}
                alt={company.name}
                className="h-16 w-16 object-contain"
              />
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">{t.about.pageIntroHeading}</h2>
                <p className="font-mono-tech mt-1 text-xs text-ink-muted">{company.legalName}</p>
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-secondary">
              {company.historyParagraph}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
              {t.about.criteriaIntro}
            </p>
          </section>

          {/* II. Corporate Legal Profile Table */}
          <section className="border border-hairline bg-surface p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-ink">{t.about.pageProfileHeading}</h2>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              {profileRows.map((row) => (
                <div key={row.label} className="grid gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd
                    className={`text-sm leading-relaxed sm:col-span-8 ${
                      row.strong ? 'font-semibold text-ink' : 'text-ink-secondary'
                    } ${row.mono ? 'font-mono-tech' : ''}`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* III. 6 Business Fields Summary */}
          <section className="border border-hairline bg-surface p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-ink">{t.about.pageFieldsHeading}</h2>
            <div className="mt-6 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
              {data.fields.map((field, idx) => (
                <Link
                  key={field.slug}
                  href={localePath(locale, `${ROUTES.fields}/${field.slug}`)}
                  className="group flex flex-col justify-between bg-surface p-5 transition hover:bg-canvas"
                >
                  <div>
                    <span className="font-mono-tech text-xs text-vermilion">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display mt-1.5 text-base font-bold text-ink group-hover:text-vermilion">
                      {field.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{field.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono-tech text-xs font-medium text-ink">
                    <span>{t.fields.viewDetail}</span>
                    <Icon name="arrowUpRight" className="h-3.5 w-3.5 text-vermilion" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* IV. 4 Core Criteria */}
          <section className="border border-hairline bg-surface p-5 sm:p-7">
            <h2 className="font-display text-2xl font-bold text-ink">{t.about.pageCriteriaHeading}</h2>
            <div className="mt-6 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
              {data.criteria.map((c, idx) => (
                <div key={c.title} className="bg-canvas p-6">
                  <span className="font-mono-tech text-xs font-semibold text-vermilion">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-bold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
