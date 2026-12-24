import type { MetadataRoute } from 'next'
import { getPublicSiteUrl } from '@/shared/config/env'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getPublicSiteUrl()
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
