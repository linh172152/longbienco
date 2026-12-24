import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LiveNewsBand } from '@/components/home/LiveNewsBand'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { getNewsArchiveData } from '@/services/corporate.service'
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
  return { title: t.news.sectionTitle, description: t.news.sectionSub }
}

export default async function NewsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const archive = getNewsArchiveData(locale)

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.news}
        title={t.news.sectionTitle}
        subtitle={t.news.sectionSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.nav.news },
        ]}
      />

      <LiveNewsBand
        locale={locale}
        heading={t.news.liveSectionHeading}
        sub={t.news.autoUpdatedBadge}
        limit={8}
        showViewAll={false}
        fallbackArticles={archive}
        labels={{
          viewAll: t.news.viewAll,
          autoUpdatedBadge: t.news.autoUpdatedBadge,
          refreshButton: t.news.refreshButton,
          refreshing: t.news.refreshing,
          readSource: t.news.readSource,
          viewDetail: t.common.viewDetail,
          loadError: t.news.loadError,
        }}
      />
    </>
  )
}
