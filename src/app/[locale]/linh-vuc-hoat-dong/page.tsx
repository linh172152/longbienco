import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { getFieldsSectionData } from '@/services/corporate.service'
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
  return { title: t.fields.sectionTitle, description: t.fields.sectionSub }
}

export default async function FieldsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const { fields } = getFieldsSectionData(locale)

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.fields}
        title={t.fields.sectionTitle}
        subtitle={t.fields.sectionSub}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.fields.sectionTitle },
        ]}
      />

      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {fields.map((field, idx) => (
            <Link
              key={field.slug}
              href={localePath(locale, `${ROUTES.fields}/${field.slug}`)}
              className="group flex flex-col border border-hairline bg-surface transition hover:border-ink"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                <SafeImage
                  src={field.image}
                  alt={field.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 bg-obsidian/90 px-2.5 py-1 font-mono-tech text-xs text-on-dark">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-ink group-hover:text-vermilion">
                    {field.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{field.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-ink uppercase group-hover:text-vermilion">
                  <span>{t.fields.viewDetail}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
