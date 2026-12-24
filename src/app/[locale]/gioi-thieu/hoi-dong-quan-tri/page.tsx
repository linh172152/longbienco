import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PersonDossierCard } from '@/components/corporate/PersonDossierCard'
import { SectionRail } from '@/components/layout/SectionRail'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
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
  return { title: t.about.boardTitle, description: t.about.boardSub }
}

export default async function BoardOfDirectorsPage({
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
        title={t.about.boardTitle}
        subtitle={t.about.boardSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.about.sectionTitle, href: localePath(locale, ROUTES.about) },
          { label: t.about.boardTitle },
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

        <div className="grid content-start gap-6 sm:grid-cols-2 lg:col-span-9">
          {data.boardMembers.map((member, idx) => (
            <PersonDossierCard key={member.name} index={idx} person={member} />
          ))}
        </div>
      </div>
    </>
  )
}
