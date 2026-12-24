import type { MetadataRoute } from 'next'
import { getPublicSiteUrl } from '@/shared/config/env'
import { MEMBER_UNIT_SLUGS, ROUTES } from '@/shared/constants/routes'
import { FIELDS_CONTENT } from '@/shared/i18n/content/fields'
import { NEWS_ARCHIVE } from '@/shared/i18n/content/news'
import { LOCALES, localePath } from '@/shared/i18n/locale'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getPublicSiteUrl()
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  const staticPaths = [
    ROUTES.home,
    ROUTES.about,
    ROUTES.orgChart,
    ROUTES.board,
    ROUTES.keyStaff,
    ROUTES.projects,
    ROUTES.fields,
    ROUTES.memberUnits,
    ROUTES.news,
    ROUTES.contact,
  ]

  for (const locale of LOCALES) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}${localePath(locale, path)}`,
        lastModified: now,
        priority: path === ROUTES.home ? 1.0 : 0.8,
      })
    }
    for (const field of FIELDS_CONTENT[locale]) {
      entries.push({
        url: `${base}${localePath(locale, `${ROUTES.fields}/${field.slug}`)}`,
        lastModified: now,
        priority: 0.75,
      })
    }
    for (const slug of MEMBER_UNIT_SLUGS) {
      entries.push({
        url: `${base}${localePath(locale, `${ROUTES.memberUnits}/${slug}`)}`,
        lastModified: now,
        priority: 0.7,
      })
    }
    for (const article of NEWS_ARCHIVE[locale]) {
      entries.push({
        url: `${base}${localePath(locale, `${ROUTES.news}/${article.slug}`)}`,
        lastModified: new Date(article.isoDate),
        priority: 0.65,
      })
    }
  }

  return entries
}
