import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearNewsCache,
  decodeHtmlEntities,
  getLiveNews,
  parseRssItems,
  sanitizeExternalHttpUrl,
} from '@/services/news.service'

const SAMPLE_RSS = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <item>
      <title><![CDATA[Bất động sản c&ocirc;ng nghiệp hưởng lợi &#8211; 2026]]></title>
      <link>https://thanhnien.vn/bat-dong-san-cong-nghiep-2026.htm</link>
      <pubDate>Tue, 22 Dec 2026 08:00:00 +0700</pubDate>
      <description><![CDATA[<img src="https://cdn.example.com/photo.jpg" /> Hạ tầng &amp; đ&ocirc; thị phát triển mạnh.]]></description>
    </item>
    <item>
      <title>Blocked XSS Link</title>
      <link>javascript:alert(1)</link>
      <pubDate>Tue, 22 Dec 2026 09:00:00 +0700</pubDate>
    </item>
  </channel>
</rss>`

describe('news.service', () => {
  beforeEach(() => {
    clearNewsCache()
  })

  it('decodes Vietnamese named and numeric HTML entities cleanly', () => {
    expect(decodeHtmlEntities('Bất động sản c&ocirc;ng nghiệp &#8211; TP.HCM &amp; Đ&agrave; Nẵng')).toBe(
      'Bất động sản công nghiệp – TP.HCM & Đà Nẵng',
    )
  })

  it('sanitizes URLs to allow only http/https protocols', () => {
    expect(sanitizeExternalHttpUrl('https://vnexpress.net/test')).toBe('https://vnexpress.net/test')
    expect(sanitizeExternalHttpUrl('//cdn.example.com/a.jpg')).toBe('https://cdn.example.com/a.jpg')
    expect(sanitizeExternalHttpUrl('javascript:alert(1)')).toBeNull()
    expect(sanitizeExternalHttpUrl('data:text/html,boom')).toBeNull()
  })

  it('parses RSS XML safely and caches results with refresh override', async () => {
    const parsed = parseRssItems(SAMPLE_RSS, { defaultSource: 'Thanh Niên', category: 'Địa ốc' })
    expect(parsed).toHaveLength(1)
    expect(parsed[0].title).toBe('Bất động sản công nghiệp hưởng lợi – 2026')
    expect(parsed[0].image).toBe('https://cdn.example.com/photo.jpg')

    const fetchFeeds = vi.fn().mockResolvedValue([
      {
        source: { url: 'https://thanhnien.vn/rss', defaultSource: 'Thanh Niên', category: 'Địa ốc' },
        xml: SAMPLE_RSS,
      },
    ])

    const first = await getLiveNews({ locale: 'vi', limit: 4, nowMs: 1000 }, { fetchFeeds })
    expect(first.cached).toBe(false)
    expect(first.items).toHaveLength(1)

    const second = await getLiveNews({ locale: 'vi', limit: 4, nowMs: 2000 }, { fetchFeeds })
    expect(second.cached).toBe(true)
    expect(fetchFeeds).toHaveBeenCalledTimes(1)

    const refreshed = await getLiveNews(
      { locale: 'vi', limit: 4, refresh: true, nowMs: 3000 },
      { fetchFeeds },
    )
    expect(refreshed.cached).toBe(false)
    expect(fetchFeeds).toHaveBeenCalledTimes(2)
  })
})
