import { LIMITS } from '@/shared/constants/limits'
import { RSS_SOURCES, type RssFeedSource } from '@/shared/constants/rss-sources'
import type { Locale } from '@/shared/types'

export interface RawRssFeedResult {
  readonly source: RssFeedSource
  readonly xml: string
}

export interface NewsRssRepository {
  fetchFeeds(locale: Locale): Promise<RawRssFeedResult[]>
}

export const newsRssRepository: NewsRssRepository = {
  async fetchFeeds(locale: Locale): Promise<RawRssFeedResult[]> {
    const sources = RSS_SOURCES[locale]
    const settled = await Promise.allSettled(
      sources.map(async (source) => {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), LIMITS.newsFetchTimeoutMs)
        try {
          const response = await fetch(source.url, {
            signal: controller.signal,
            headers: {
              'User-Agent': 'LongBienCorp-NewsAggregator/2.0',
              Accept: 'application/rss+xml, application/xml, text/xml;q=0.9',
            },
            cache: 'no-store',
          })
          if (!response.ok) throw new Error(`HTTP ${response.status}`)
          const xml = await response.text()
          return { source, xml }
        } finally {
          clearTimeout(timer)
        }
      }),
    )

    const results: RawRssFeedResult[] = []
    for (const outcome of settled) {
      if (outcome.status === 'fulfilled' && outcome.value.xml.trim().length > 0) {
        results.push(outcome.value)
      }
    }
    return results
  },
}
