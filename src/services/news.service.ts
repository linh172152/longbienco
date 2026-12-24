import { createHash } from 'node:crypto'
import { newsRssRepository, type NewsRssRepository } from '@/data/news-rss.repository'
import { LIMITS } from '@/shared/constants/limits'
import type { LiveNewsItem, Locale } from '@/shared/types'

const NAMED_HTML_ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
  aacute: 'á',
  agrave: 'à',
  acirc: 'â',
  atilde: 'ã',
  Aacute: 'Á',
  Agrave: 'À',
  Acirc: 'Â',
  Atilde: 'Ã',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  Eacute: 'É',
  Egrave: 'È',
  Ecirc: 'Ê',
  iacute: 'í',
  igrave: 'ì',
  Iacute: 'Í',
  Igrave: 'Ì',
  oacute: 'ó',
  ograve: 'ò',
  ocirc: 'ô',
  otilde: 'õ',
  Oacute: 'Ó',
  Ograve: 'Ò',
  Ocirc: 'Ô',
  Otilde: 'Õ',
  uacute: 'ú',
  ugrave: 'ù',
  Uacute: 'Ú',
  Ugrave: 'Ù',
  yacute: 'ý',
  Yacute: 'Ý',
}

interface FeedCacheEntry {
  readonly expiresAt: number
  readonly updatedAt: string
  readonly items: readonly LiveNewsItem[]
}

const feedCache = new Map<Locale, FeedCacheEntry>()

export function clearNewsCache() {
  feedCache.clear()
}

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => {
      const code = Number.parseInt(hex, 16)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&([a-zA-Z]+);/g, (full, name: string) => NAMED_HTML_ENTITIES[name] ?? full)
}

export function stripHtmlTags(input: string): string {
  return decodeHtmlEntities(input)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function sanitizeExternalHttpUrl(raw: string | undefined): string | null {
  if (!raw) return null
  const decoded = decodeHtmlEntities(raw).trim()
  const normalized = decoded.startsWith('//') ? `https:${decoded}` : decoded
  try {
    const parsed = new URL(normalized)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString()
    }
    return null
  } catch {
    return null
  }
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i')
  const match = block.match(regex)
  return match ? match[1].trim() : ''
}

function extractImageFromBlock(block: string, rawDescription: string, rawContent: string): string | null {
  const candidates: (string | undefined)[] = [
    block.match(/<media:content[^>]+url=["']([^"']+)["']/i)?.[1],
    block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i)?.[1],
    block.match(/<enclosure[^>]+url=["']([^"']+)["']/i)?.[1],
    decodeHtmlEntities(rawDescription).match(/<img[^>]+src=["']([^"']+)["']/i)?.[1],
    decodeHtmlEntities(rawContent).match(/<img[^>]+src=["']([^"']+)["']/i)?.[1],
  ]

  for (const candidate of candidates) {
    const clean = sanitizeExternalHttpUrl(candidate)
    if (clean) return clean
  }
  return null
}

function formatDate(rawPubDate: string): { date: string; isoDate: string; sortMs: number } {
  const parsed = rawPubDate ? new Date(rawPubDate) : new Date()
  const valid = !Number.isNaN(parsed.getTime()) ? parsed : new Date()
  const dd = String(valid.getDate()).padStart(2, '0')
  const mm = String(valid.getMonth() + 1).padStart(2, '0')
  const yyyy = valid.getFullYear()
  return {
    date: `${dd}/${mm}/${yyyy}`,
    isoDate: valid.toISOString(),
    sortMs: valid.getTime(),
  }
}

export function parseRssItems(
  xml: string,
  meta: { defaultSource: string; category: string },
): (LiveNewsItem & { readonly sortMs: number })[] {
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? []
  const parsed: (LiveNewsItem & { readonly sortMs: number })[] = []

  for (const block of itemMatches.slice(0, 12)) {
    const title = stripHtmlTags(extractTag(block, 'title'))
    const link = sanitizeExternalHttpUrl(extractTag(block, 'link'))
    if (!title || !link) continue

    const rawDesc = extractTag(block, 'description')
    const rawContent = extractTag(block, 'content:encoded')
    const summaryText = stripHtmlTags(rawDesc || rawContent)
    const summary = summaryText.length > 220 ? `${summaryText.slice(0, 217).trim()}…` : summaryText
    const pubDate = stripHtmlTags(extractTag(block, 'pubDate'))
    const { date, isoDate, sortMs } = formatDate(pubDate)
    const image = extractImageFromBlock(block, rawDesc, rawContent)
    const id = createHash('sha1').update(link).digest('hex').slice(0, 12)

    parsed.push({
      id,
      title,
      link,
      source: meta.defaultSource,
      category: meta.category,
      date,
      isoDate,
      summary,
      image,
      isExternal: true,
      sortMs,
    })
  }

  return parsed
}

export async function getLiveNews(
  options: {
    locale: Locale
    limit?: number
    refresh?: boolean
    nowMs?: number
  },
  repo: NewsRssRepository = newsRssRepository,
): Promise<{
  readonly locale: Locale
  readonly updatedAt: string
  readonly cached: boolean
  readonly items: readonly LiveNewsItem[]
}> {
  const nowMs = options.nowMs ?? Date.now()
  const limit = Math.max(1, Math.min(options.limit ?? LIMITS.newsDefaultLimit, LIMITS.newsMaxLimit))
  const cachedEntry = feedCache.get(options.locale)

  if (!options.refresh && cachedEntry && cachedEntry.expiresAt > nowMs) {
    return {
      locale: options.locale,
      updatedAt: cachedEntry.updatedAt,
      cached: true,
      items: cachedEntry.items.slice(0, limit),
    }
  }

  const rawFeeds = await repo.fetchFeeds(options.locale)
  const combined: (LiveNewsItem & { readonly sortMs: number })[] = []
  const seenLinks = new Set<string>()

  for (const feed of rawFeeds) {
    for (const item of parseRssItems(feed.xml, feed.source)) {
      if (seenLinks.has(item.link)) continue
      seenLinks.add(item.link)
      combined.push(item)
    }
  }

  combined.sort((a, b) => b.sortMs - a.sortMs)
  const items: LiveNewsItem[] = combined.slice(0, LIMITS.newsMaxLimit).map((entry) => ({
    id: entry.id,
    title: entry.title,
    link: entry.link,
    source: entry.source,
    category: entry.category,
    date: entry.date,
    isoDate: entry.isoDate,
    summary: entry.summary,
    image: entry.image,
    isExternal: entry.isExternal,
  }))

  const updatedAt = new Date(nowMs).toISOString()
  if (items.length > 0) {
    feedCache.set(options.locale, {
      expiresAt: nowMs + LIMITS.newsCacheTtlMs,
      updatedAt,
      items,
    })
  }

  return {
    locale: options.locale,
    updatedAt,
    cached: false,
    items: items.slice(0, limit),
  }
}
