import type { Locale } from '@/shared/types'

export interface RssFeedSource {
  readonly url: string
  readonly defaultSource: string
  readonly category: string
}

/**
 * Strict SSRF allowlist of external industry RSS feeds.
 * Never fetched from user-controlled URLs.
 */
export const RSS_SOURCES: Readonly<Record<Locale, readonly RssFeedSource[]>> = {
  vi: [
    {
      url: 'https://vnexpress.net/rss/bat-dong-san.rss',
      defaultSource: 'VnExpress',
      category: 'Xây dựng & Đô thị',
    },
    {
      url: 'https://tuoitre.vn/rss/nha-dat.rss',
      defaultSource: 'Tuổi Trẻ',
      category: 'Nhà đất & Hạ tầng',
    },
    {
      url: 'https://thanhnien.vn/rss/kinh-te/dia-oc.rss',
      defaultSource: 'Thanh Niên',
      category: 'Địa ốc & Xây dựng',
    },
    {
      url: 'https://dantri.com.vn/rss/bat-dong-san.rss',
      defaultSource: 'Dân Trí',
      category: 'Kiến trúc & Xây dựng',
    },
  ],
  en: [
    {
      url: 'https://www.archdaily.com/rss',
      defaultSource: 'ArchDaily',
      category: 'Architecture & Design',
    },
    {
      url: 'https://e.vnexpress.net/rss/business.rss',
      defaultSource: 'VnExpress International',
      category: 'Vietnam Market & Infrastructure',
    },
  ],
}
