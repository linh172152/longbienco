import {
  ABOUT_SUBPAGES,
  BOARD_MEMBERS,
  COMPANY_CONTENT,
  CORE_CRITERIA,
  FEATURED_PROJECTS,
  HERO_SLIDES,
  KEY_STAFF,
  ORG_UNITS,
  SUPPORT_CONTACTS,
} from '@/shared/i18n/content/corporate'
import { FIELDS_CONTENT, PCCC_EQUIPMENT, WORK_STEPS } from '@/shared/i18n/content/fields'
import { MEMBER_UNITS_CONTENT } from '@/shared/i18n/content/member-units'
import { NEWS_ARCHIVE } from '@/shared/i18n/content/news'
import { RELEVANT_AGENCIES, STRATEGIC_PARTNERS } from '@/shared/i18n/content/partners'
import type { Locale } from '@/shared/types'

export const corporateRepository = {
  getCompany: (locale: Locale) => COMPANY_CONTENT[locale],
  getSlides: (locale: Locale) => HERO_SLIDES[locale],
  getAboutSubpages: (locale: Locale) => ABOUT_SUBPAGES[locale],
  getCriteria: (locale: Locale) => CORE_CRITERIA[locale],
  getOrgUnits: (locale: Locale) => ORG_UNITS[locale],
  getBoardMembers: (locale: Locale) => BOARD_MEMBERS[locale],
  getKeyStaff: (locale: Locale) => KEY_STAFF[locale],
  getProjects: (locale: Locale) => FEATURED_PROJECTS[locale],
  getSupports: (locale: Locale) => SUPPORT_CONTACTS[locale],
  getFields: (locale: Locale) => FIELDS_CONTENT[locale],
  getWorkSteps: (locale: Locale) => WORK_STEPS[locale],
  getPcccEquipment: (locale: Locale) => PCCC_EQUIPMENT[locale],
  getMemberUnits: (locale: Locale) => MEMBER_UNITS_CONTENT[locale],
  getStrategicPartners: () => STRATEGIC_PARTNERS,
  getRelevantAgencies: () => RELEVANT_AGENCIES,
  getNewsArchive: (locale: Locale) => NEWS_ARCHIVE[locale],
}
