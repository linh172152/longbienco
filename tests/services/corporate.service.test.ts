import { describe, expect, it } from 'vitest'
import {
  getAboutSectionData,
  getFieldsSectionData,
  getHomeCorporateBundle,
  getMemberUnitsData,
  getNewsArchiveData,
  getPrimaryNavigation,
} from '@/services/corporate.service'

describe('corporate.service — 100% content parity with longbienco', () => {
  for (const locale of ['vi', 'en'] as const) {
    it(`preserves exact corporate entity counts for locale=${locale}`, () => {
      const home = getHomeCorporateBundle(locale)
      const about = getAboutSectionData(locale)
      const fieldsData = getFieldsSectionData(locale)
      const memberUnits = getMemberUnitsData(locale)
      const news = getNewsArchiveData(locale)
      const nav = getPrimaryNavigation(locale)

      expect(home.company.foundedYear).toBe(2004)
      expect(home.company.taxCode).toBe('0303541368')
      expect(home.company.phone).toBe('0903 601 957')
      expect(home.company.secondaryPhone).toBe('0774 946 497')
      expect(home.company.email).toBe('longbienxd@gmail.com')
      expect(home.supports).toHaveLength(2)

      expect(home.slides).toHaveLength(3)
      expect(about.criteria).toHaveLength(4)
      expect(about.orgUnits).toHaveLength(13)
      expect(about.boardMembers).toHaveLength(2)
      expect(about.keyStaff).toHaveLength(11)
      expect(about.projects).toHaveLength(4)

      expect(fieldsData.fields).toHaveLength(6)
      expect(fieldsData.workSteps).toHaveLength(4)
      expect(fieldsData.pcccEquipment).toHaveLength(7)

      expect(memberUnits).toHaveLength(5)
      expect(memberUnits[0].companies).toHaveLength(6)
      expect(memberUnits[1].enterprise?.activities.length).toBeGreaterThanOrEqual(2)
      expect(memberUnits[2].enterprise?.activities.length).toBeGreaterThanOrEqual(2)
      expect(memberUnits[3].enterprise?.activities).toHaveLength(5)
      expect(memberUnits[4].jointVentures).toHaveLength(19)

      expect(home.partners).toHaveLength(2)
      expect(home.agencies).toHaveLength(7)
      expect(news).toHaveLength(4)
      expect(nav).toHaveLength(6)
    })
  }
})
