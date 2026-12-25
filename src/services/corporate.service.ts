import { corporateRepository } from '@/data/corporate.repository'
import { ROUTES } from '@/shared/constants/routes'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { localePath } from '@/shared/i18n/locale'
import type { Locale, MemberUnitSlug, NavItem } from '@/shared/types'

export function getCompanyProfile(locale: Locale) {
  return corporateRepository.getCompany(locale)
}

export function getHomeCorporateBundle(locale: Locale) {
  return {
    company: corporateRepository.getCompany(locale),
    slides: corporateRepository.getSlides(locale),
    criteria: corporateRepository.getCriteria(locale),
    aboutLinks: corporateRepository.getAboutSubpages(locale).map((item) => ({
      label: item.label,
      href: localePath(locale, item.path),
    })),
    fields: corporateRepository.getFields(locale),
    projects: corporateRepository.getProjects(locale),
    memberUnits: corporateRepository.getMemberUnits(locale),
    partners: corporateRepository.getStrategicPartners(),
    agencies: corporateRepository.getRelevantAgencies(),
    newsArchive: corporateRepository.getNewsArchive(locale),
    supports: corporateRepository.getSupports(locale),
  }
}

export function getAboutSectionData(locale: Locale) {
  return {
    company: corporateRepository.getCompany(locale),
    supports: corporateRepository.getSupports(locale),
    criteria: corporateRepository.getCriteria(locale),
    orgUnits: corporateRepository.getOrgUnits(locale),
    boardMembers: corporateRepository.getBoardMembers(locale),
    keyStaff: corporateRepository.getKeyStaff(locale),
    projects: corporateRepository.getProjects(locale),
    fields: corporateRepository.getFields(locale),
    navLinks: corporateRepository.getAboutSubpages(locale).map((item) => ({
      label: item.label,
      href: localePath(locale, item.path),
    })),
  }
}

export function getFieldsSectionData(locale: Locale) {
  return {
    fields: corporateRepository.getFields(locale),
    workSteps: corporateRepository.getWorkSteps(locale),
    pcccEquipment: corporateRepository.getPcccEquipment(locale),
    company: corporateRepository.getCompany(locale),
    supports: corporateRepository.getSupports(locale),
  }
}

export function getFieldBySlug(locale: Locale, slug: string) {
  return corporateRepository.getFields(locale).find((field) => field.slug === slug) ?? null
}

export function getMemberUnitsData(locale: Locale) {
  return corporateRepository.getMemberUnits(locale)
}

export function getMemberUnitBySlug(locale: Locale, slug: string) {
  return (
    corporateRepository
      .getMemberUnits(locale)
      .find((section) => section.slug === (slug as MemberUnitSlug)) ?? null
  )
}

export function getNewsArchiveData(locale: Locale) {
  return corporateRepository.getNewsArchive(locale)
}

export function getNewsArticleBySlug(locale: Locale, slug: string) {
  const articles = corporateRepository.getNewsArchive(locale)
  const index = articles.findIndex((article) => article.slug === slug)
  if (index === -1) return null
  return {
    article: articles[index],
    previous: index > 0 ? articles[index - 1] : null,
    next: index < articles.length - 1 ? articles[index + 1] : null,
    related: articles.filter((a) => a.slug !== slug),
  }
}

export function getSupportContacts(locale: Locale) {
  return corporateRepository.getSupports(locale)
}

export function getPrimaryNavigation(locale: Locale): readonly NavItem[] {
  const t = getDictionary(locale)
  const aboutPages = corporateRepository.getAboutSubpages(locale)
  const fields = corporateRepository.getFields(locale)
  const memberUnits = corporateRepository.getMemberUnits(locale)

  return [
    { label: t.nav.home, href: localePath(locale, ROUTES.home) },
    {
      label: t.nav.about,
      href: localePath(locale, ROUTES.about),
      description: t.nav.megaAboutLead,
      children: aboutPages.map((p) => ({
        label: p.label,
        href: localePath(locale, p.path),
      })),
    },
    {
      label: t.nav.fields,
      href: localePath(locale, ROUTES.fields),
      description: t.nav.megaFieldsLead,
      children: fields.map((f) => ({
        label: f.name,
        href: localePath(locale, `${ROUTES.fields}/${f.slug}`),
        description: f.desc,
      })),
    },
    {
      label: t.nav.memberUnits,
      href: localePath(locale, ROUTES.memberUnits),
      description: t.nav.megaMembersLead,
      children: memberUnits.map((u) => ({
        label: u.title,
        href: localePath(locale, `${ROUTES.memberUnits}/${u.slug}`),
        description: u.shortDesc,
      })),
    },
    { label: t.nav.news, href: localePath(locale, ROUTES.news) },
    { label: t.nav.contact, href: localePath(locale, ROUTES.contact) },
  ]
}
