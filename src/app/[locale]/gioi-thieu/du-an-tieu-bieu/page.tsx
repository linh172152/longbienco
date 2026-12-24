import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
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
  return { title: t.about.projectsTitle, description: t.about.projectsSub }
}

export default async function FeaturedProjectsPage({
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
        indexCode={t.home.sectionIndices.projects}
        title={t.about.projectsTitle}
        subtitle={t.about.projectsSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.about.sectionTitle, href: localePath(locale, ROUTES.about) },
          { label: t.about.projectsTitle },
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

        <div className="space-y-5 lg:col-span-9">
          {data.projects.map((project, idx) => (
            <article key={project.name} className="border border-hairline bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-canvas px-6 py-4">
                <span className="font-mono-tech text-xs font-semibold text-vermilion">
                  PRJ-{String(idx + 1).padStart(2, '0')}
                </span>
                <span className="border border-hairline bg-surface px-3 py-1 font-mono-tech text-[11px] font-medium text-ink">
                  {project.service}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-ink">{project.name}</h2>
                <dl className="mt-5 grid gap-4 border-t border-hairline pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                      {t.about.projectRows.owner}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{project.owner}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                      {t.about.projectRows.address}
                    </dt>
                    <dd className="mt-1 text-sm text-ink-secondary">{project.address}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                      {t.about.projectRows.scale}
                    </dt>
                    <dd className="font-mono-tech mt-1 text-sm font-semibold text-ink">
                      {project.scale}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                      {t.about.projectRows.method}
                    </dt>
                    <dd className="mt-1 text-sm text-ink-secondary">{project.method}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
