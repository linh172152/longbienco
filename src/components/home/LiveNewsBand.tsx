'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { SectionIndex } from '@/components/ui/SectionIndex'
import { STATIC_MEDIA } from '@/shared/constants/branding'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { LiveNewsItem, Locale, NewsArticle } from '@/shared/types'

interface LiveNewsBandProps {
  locale: Locale
  indexCode?: string
  heading: string
  sub?: string
  limit?: number
  showViewAll?: boolean
  fallbackArticles: readonly NewsArticle[]
  labels: {
    readonly viewAll: string
    readonly autoUpdatedBadge: string
    readonly refreshButton: string
    readonly refreshing: string
    readonly readSource: string
    readonly viewDetail: string
    readonly loadError: string
  }
}

const LIVE_NEWS_CLIENT_TTL_MS = 5 * 60 * 1000
const liveNewsClientCache = new Map<
  string,
  { readonly items: readonly LiveNewsItem[]; readonly fetchedAt: number }
>()

export function LiveNewsBand({
  locale,
  indexCode,
  heading,
  sub,
  limit = 4,
  showViewAll = true,
  fallbackArticles,
  labels,
}: LiveNewsBandProps) {
  const cacheKey = `${locale}:${limit}`
  const initialCached = liveNewsClientCache.get(cacheKey)
  const isInitialFresh =
    initialCached !== undefined && Date.now() - initialCached.fetchedAt < LIVE_NEWS_CLIENT_TTL_MS

  const [liveItems, setLiveItems] = useState<readonly LiveNewsItem[]>(
    isInitialFresh ? initialCached.items : [],
  )
  const [loading, setLoading] = useState(!isInitialFresh)
  const [refreshing, setRefreshing] = useState(false)
  const [failed, setFailed] = useState(false)

  const loadFeed = async (forceRefresh: boolean) => {
    const cached = liveNewsClientCache.get(cacheKey)
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < LIVE_NEWS_CLIENT_TTL_MS) {
      setLiveItems(cached.items)
      setFailed(false)
      setLoading(false)
      return
    }

    if (forceRefresh) setRefreshing(true)
    else setLoading(true)

    const res = await apiClient.fetchLiveNews(locale, limit, forceRefresh)
    if (res.ok && res.items.length > 0) {
      liveNewsClientCache.set(cacheKey, { items: res.items, fetchedAt: Date.now() })
      setLiveItems(res.items)
      setFailed(false)
    } else {
      setFailed(true)
    }
    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    void loadFeed(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey])

  const useLive = liveItems.length > 0

  return (
    <section id="news" className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="flex flex-col justify-between gap-5 border-b border-hairline pb-6 lg:flex-row lg:items-end">
          <div>
            {indexCode && <SectionIndex code={indexCode} />}
            <h2 className="font-display mt-4 text-3xl font-bold text-ink sm:text-4xl">{heading}</h2>
            {sub && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {sub}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={refreshing || loading}
              onClick={() => void loadFeed(true)}
              className="inline-flex min-h-11 items-center gap-2 border border-hairline bg-canvas px-4 py-2 text-xs font-semibold text-ink transition hover:border-ink disabled:opacity-50 cursor-pointer"
            >
              <Icon
                name="refresh"
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin text-vermilion' : 'text-ink-muted'}`}
              />
              <span>{refreshing ? labels.refreshing : labels.refreshButton}</span>
            </button>
            {showViewAll && (
              <Link
                href={localePath(locale, ROUTES.news)}
                className="inline-flex min-h-11 items-center gap-2 border border-ink bg-obsidian px-5 py-2 text-xs font-semibold tracking-[0.06em] text-on-dark uppercase transition hover:bg-vermilion hover:border-vermilion"
              >
                <span>{labels.viewAll}</span>
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2 font-mono-tech">
            <span className="h-2 w-2 bg-vermilion" aria-hidden="true" />
            <span>{labels.autoUpdatedBadge}</span>
          </span>
          {failed && !useLive && <span role="status">{labels.loadError}</span>}
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div
            role="status"
            aria-busy="true"
            className="mt-8 grid gap-px border border-hairline bg-hairline lg:grid-cols-12"
          >
            <div className="h-96 animate-pulse bg-canvas lg:col-span-7" />
            <div className="grid gap-px bg-hairline lg:col-span-5">
              <div className="h-32 animate-pulse bg-canvas" />
              <div className="h-32 animate-pulse bg-canvas" />
              <div className="h-32 animate-pulse bg-canvas" />
            </div>
          </div>
        ) : useLive ? (
          /* Editorial 1+3 Lead Layout (+ 4-column grid when limit > 4 on /tin-tuc) */
          <div className="mt-8">
            <div className="grid gap-px border border-hairline bg-hairline lg:grid-cols-12">
              {/* Lead Story */}
              <a
                href={liveItems[0].link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-canvas p-5 transition hover:bg-surface lg:col-span-7 lg:p-6"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian">
                    <SafeImage
                      src={liveItems[0].image || STATIC_MEDIA.heroCommercial}
                      fallback={STATIC_MEDIA.heroCommercial}
                      alt={liveItems[0].title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 bg-obsidian/90 px-3 py-1 font-mono-tech text-[11px] font-medium text-on-dark">
                      {liveItems[0].source}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center gap-3 font-mono-tech text-xs text-ink-muted">
                    <span className="text-vermilion">{liveItems[0].category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{liveItems[0].date}</span>
                  </div>
                  <h3 className="font-display mt-2.5 text-2xl font-bold leading-snug text-ink transition group-hover:text-vermilion">
                    {liveItems[0].title}
                  </h3>
                  {liveItems[0].summary && (
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {liveItems[0].summary}
                    </p>
                  )}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-ink uppercase group-hover:text-vermilion">
                  <span>{labels.readSource}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* Secondary Stories Column (up to 3 stories balanced beside Lead) */}
              <div className="flex flex-col divide-y divide-hairline bg-surface lg:col-span-5">
                {liveItems.slice(1, 4).map((item) => (
                  <a
                    key={item.id}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 gap-4 p-4 transition hover:bg-canvas sm:p-5"
                  >
                    <div className="h-24 w-28 shrink-0 overflow-hidden border border-hairline bg-canvas">
                      <SafeImage
                        src={item.image || STATIC_MEDIA.fieldConstruction}
                        fallback={STATIC_MEDIA.fieldConstruction}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 font-mono-tech text-[11px] text-ink-muted">
                          <span className="font-medium text-vermilion">{item.source}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.date}</span>
                        </div>
                        <h3 className="font-display mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-ink transition group-hover:text-vermilion">
                          {item.title}
                        </h3>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-ink-muted group-hover:text-ink">
                        <span>{labels.readSource}</span>
                        <Icon name="arrowUpRight" className="h-3 w-3" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {liveItems.length > 4 && (
              <div className="grid gap-px border-x border-b border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
                {liveItems.slice(4).map((item) => (
                  <a
                    key={item.id}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between bg-surface p-4 transition hover:bg-canvas sm:p-5"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-canvas">
                        <SafeImage
                          src={item.image || STATIC_MEDIA.fieldConstruction}
                          fallback={STATIC_MEDIA.fieldConstruction}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-3.5 flex items-center gap-2 font-mono-tech text-[11px] text-ink-muted">
                        <span className="font-medium text-vermilion">{item.source}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.date}</span>
                      </div>
                      <h3 className="font-display mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-ink transition group-hover:text-vermilion">
                        {item.title}
                      </h3>
                      {item.summary && (
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                          {item.summary}
                        </p>
                      )}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-ink-muted group-hover:text-vermilion">
                      <span>{labels.readSource}</span>
                      <Icon name="arrowUpRight" className="h-3 w-3" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Fallback to Internal Curated Archive Articles */
          <div className="mt-8 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-4">
            {fallbackArticles.slice(0, limit).map((article) => (
              <Link
                key={article.slug}
                href={localePath(locale, `${ROUTES.news}/${article.slug}`)}
                className="group flex flex-col justify-between bg-surface p-5 transition hover:bg-canvas"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border border-hairline bg-canvas">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-2 font-mono-tech text-[11px] text-ink-muted">
                    <span className="text-vermilion">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-display mt-2 text-base font-bold leading-snug text-ink group-hover:text-vermilion">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-secondary">
                    {article.text}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-ink group-hover:text-vermilion">
                  <span>{labels.viewDetail}</span>
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
