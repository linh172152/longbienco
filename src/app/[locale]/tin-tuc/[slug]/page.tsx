import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SubPageMasthead } from '@/components/layout/SubPageMasthead'
import { CopyLinkButton } from '@/components/news/CopyLinkButton'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { getNewsArticleBySlug } from '@/services/corporate.service'
import { ROUTES } from '@/shared/constants/routes'
import { NEWS_ARCHIVE } from '@/shared/i18n/content/news'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { isLocale, LOCALES, localePath } from '@/shared/i18n/locale'

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    NEWS_ARCHIVE[locale].map((article) => ({ locale, slug: article.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const data = getNewsArticleBySlug(locale, slug)
  if (!data) return {}
  return { title: data.article.title, description: data.article.text }
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const data = getNewsArticleBySlug(locale, slug)
  if (!data) notFound()

  const t = getDictionary(locale)
  const { article, previous, next, related } = data

  return (
    <>
      <SubPageMasthead
        indexCode={`${article.category} · ${article.date}`}
        title={article.title}
        subtitle={article.text}
        breadcrumbs={[
          { label: t.nav.home, href: localePath(locale, ROUTES.home) },
          { label: t.nav.news, href: localePath(locale, ROUTES.news) },
          { label: article.title },
        ]}
      />

      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
        <article className="border border-hairline bg-surface lg:col-span-8">
          <div className="aspect-[16/9] w-full overflow-hidden bg-obsidian">
            <SafeImage
              src={article.cover}
              alt={article.title}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
              <p className="font-mono-tech text-xs text-ink-muted">
                {t.news.publishedOn}: <strong className="text-ink">{article.date}</strong>
              </p>
              <CopyLinkButton
                labels={{
                  copyLink: t.news.copyLink,
                  copiedLink: t.news.copiedLink,
                  copyFailed: t.news.copyFailed,
                }}
              />
            </div>

            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.8] text-ink-secondary">
              {article.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
              {previous ? (
                <Link
                  href={localePath(locale, `${ROUTES.news}/${previous.slug}`)}
                  className="border border-hairline bg-canvas p-4 transition hover:border-ink"
                >
                  <span className="font-mono-tech text-[11px] text-ink-muted uppercase">
                    ← {t.news.prevPost}
                  </span>
                  <p className="font-display mt-1 text-sm font-bold text-ink">{previous.title}</p>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  href={localePath(locale, `${ROUTES.news}/${next.slug}`)}
                  className="border border-hairline bg-canvas p-4 text-right transition hover:border-ink"
                >
                  <span className="font-mono-tech text-[11px] text-ink-muted uppercase">
                    {t.news.nextPost} →
                  </span>
                  <p className="font-display mt-1 text-sm font-bold text-ink">{next.title}</p>
                </Link>
              )}
            </div>
          </div>
        </article>

        <aside className="lg:col-span-4">
          <div className="border border-hairline bg-surface">
            <div className="border-b border-hairline bg-obsidian px-5 py-3.5">
              <h2 className="font-mono-tech text-xs font-medium tracking-[0.14em] text-on-dark uppercase">
                {t.news.relatedNews}
              </h2>
            </div>
            <ul className="divide-y divide-hairline">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={localePath(locale, `${ROUTES.news}/${item.slug}`)}
                    className="group block p-5 transition hover:bg-canvas"
                  >
                    <p className="font-mono-tech text-[11px] text-ink-muted">
                      <span className="text-vermilion">{item.category}</span> · {item.date}
                    </p>
                    <p className="font-display mt-1.5 text-sm font-bold text-ink group-hover:text-vermilion">
                      {item.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-hairline p-5">
              <Link
                href={localePath(locale, ROUTES.news)}
                className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold text-ink uppercase hover:text-vermilion"
              >
                <span>{t.news.allNews}</span>
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
