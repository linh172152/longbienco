import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DynamicGalleryCarousel } from '@/components/fields/DynamicGalleryCarousel'
import { PcccEquipmentCatalog } from '@/components/fields/PcccEquipmentCatalog'
import { ProcessTimeline } from '@/components/fields/ProcessTimeline'
import { SectionRail } from '@/components/layout/SectionRail'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { getFieldBySlug, getFieldsSectionData } from '@/services/corporate.service'
import { listGallery } from '@/services/gallery.service'
import { FIELD_SLUGS, ROUTES } from '@/shared/constants/routes'
import { DEFAULT_GALLERY_ITEMS, FIELDS_CONTENT } from '@/shared/i18n/content/fields'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { isLocale, LOCALES, localePath } from '@/shared/i18n/locale'

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    FIELDS_CONTENT[locale].map((field) => ({ locale, slug: field.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const field = getFieldBySlug(locale, slug)
  if (!field) return {}
  return { title: field.name, description: field.desc }
}

export default async function FieldDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const field = getFieldBySlug(locale, slug)
  if (!field) notFound()

  const t = getDictionary(locale)
  const { fields, workSteps, pcccEquipment, supports } = getFieldsSectionData(locale)
  const railLinks = fields.map((f) => ({
    label: f.name,
    href: localePath(locale, `${ROUTES.fields}/${f.slug}`),
  }))

  const isArchitecture = slug === FIELD_SLUGS.architecture
  const isInterior = slug === FIELD_SLUGS.interiorExterior
  const isPccc = slug === FIELD_SLUGS.fireProtectionMep

  const galleryCategory = isArchitecture ? 'kien-truc' : 'noi-ngoai-that'
  const initialGallery =
    isArchitecture || isInterior
      ? (
          await listGallery(galleryCategory).catch(() => ({
            items: DEFAULT_GALLERY_ITEMS.filter((item) => item.category === galleryCategory),
          }))
        ).items
      : []

  return (
    <>
      <SubPageMasthead
        indexCode={t.home.sectionIndices.fields}
        title={field.name}
        subtitle={field.desc}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.fields.sectionTitle, href: localePath(locale, ROUTES.fields) },
          { label: field.name },
        ]}
      />

      <div className="mx-auto grid max-w-[1360px] gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-3">
          <SectionRail heading={t.fields.sectionTitle} links={railLinks} />
        </div>

        <div className="space-y-8 lg:col-span-9">
          {/* Editorial Feature Visual & Overview */}
          <article className="border border-hairline bg-surface">
            <div className="aspect-[16/8] w-full overflow-hidden bg-obsidian">
              <SafeImage
                src={field.image}
                alt={field.name}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-7">
              <div className="space-y-3.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {field.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 border-t border-hairline pt-6">
                <h2 className="font-display text-xl font-bold text-ink">{t.fields.scopeHeading}</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {field.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center bg-obsidian text-on-dark">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Dynamic Gallery for Architecture / Interior-Exterior */}
          {(isArchitecture || isInterior) && (
            <DynamicGalleryCarousel
              locale={locale}
              category={isArchitecture ? 'kien-truc' : 'noi-ngoai-that'}
              heading={
                isArchitecture ? t.fields.archGalleryHeading : t.fields.interiorGalleryHeading
              }
              emptyLabel={t.fields.galleryEmpty}
              initialItems={initialGallery}
              lightboxLabels={t.lightbox}
            />
          )}

          {/* PCCC & Security Equipment Catalog */}
          {isPccc && (
            <PcccEquipmentCatalog
              heading={t.fields.pcccGalleryHeading}
              sub={t.fields.pcccGallerySub}
              items={pcccEquipment}
              lightboxLabels={t.lightbox}
            />
          )}

          {/* 4-Step Delivery Process */}
          <ProcessTimeline heading={t.fields.processHeading} steps={workSteps} />

          {/* Direct Consultation CTA Band */}
          <section className="flex flex-col items-start justify-between gap-5 border border-hairline-dark bg-obsidian p-6 text-on-dark sm:flex-row sm:items-center sm:p-7">
            <div>
              <h2 className="font-display text-xl font-bold text-on-dark">
                {`${t.fields.consultHeadingPrefix} ${field.name}?`}
              </h2>
              <p className="mt-2 text-sm text-on-dark-muted">
                {t.fields.consultTextStart}{' '}
                {supports.map((person, idx) => (
                  <span key={person.tel}>
                    {idx > 0 && ' / '}
                    <a
                      href={`tel:${person.tel}`}
                      className="font-mono-tech font-bold text-on-dark underline hover:text-vermilion"
                    >
                      {person.phone}
                    </a>{' '}
                    ({person.name})
                  </span>
                ))}{' '}
                {t.fields.consultTextEnd}
              </p>
            </div>
            <Link
              href={localePath(locale, ROUTES.contact)}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 bg-vermilion px-6 py-3 text-xs font-bold tracking-[0.08em] text-surface uppercase transition hover:bg-vermilion-hover"
            >
              <span>{t.fields.consultCta}</span>
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </div>
    </>
  )
}
