import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/home/ContactBand'
import { CorporateManifesto } from '@/components/home/CorporateManifesto'
import { EditorialHero } from '@/components/home/EditorialHero'
import { FeaturedProjectsDossier } from '@/components/home/FeaturedProjectsDossier'
import { FieldsInteractiveShowcase } from '@/components/home/FieldsInteractiveShowcase'
import { GroupEcosystemTabs } from '@/components/home/GroupEcosystemTabs'
import { LiveNewsBand } from '@/components/home/LiveNewsBand'
import { PartnersAgenciesStrip } from '@/components/home/PartnersAgenciesStrip'
import { getHomeCorporateBundle } from '@/services/corporate.service'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { isLocale } from '@/shared/i18n/locale'

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const bundle = getHomeCorporateBundle(locale)

  return (
    <>
      <EditorialHero
        locale={locale}
        slides={bundle.slides}
        labels={t.home.hero}
      />

      <CorporateManifesto
        indexCode={t.home.sectionIndices.about}
        heading={t.home.about.heading}
        leadSuffix={t.home.about.leadSuffix}
        quickLinksHeading={t.home.about.quickLinksHeading}
        company={bundle.company}
        criteria={bundle.criteria}
        aboutLinks={bundle.aboutLinks}
      />

      <FieldsInteractiveShowcase
        locale={locale}
        indexCode={t.home.sectionIndices.fields}
        heading={t.home.fields.heading}
        sub={t.home.fields.sub}
        keyScopeLabel={t.home.fields.keyScopeLabel}
        viewDetailLabel={t.fields.viewDetail}
        viewAllLabel={t.home.fields.viewAllCta}
        fields={bundle.fields}
      />

      <FeaturedProjectsDossier
        locale={locale}
        indexCode={t.home.sectionIndices.projects}
        heading={t.home.projects.heading}
        sub={t.home.projects.sub}
        labels={t.home.projects}
        projects={bundle.projects}
      />

      <GroupEcosystemTabs
        locale={locale}
        indexCode={t.home.sectionIndices.ecosystem}
        heading={t.home.ecosystem.heading}
        sub={t.home.ecosystem.sub}
        labels={{
          tabGroup: t.home.ecosystem.tabGroup,
          tabEnterprises: t.home.ecosystem.tabEnterprises,
          tabJointVentures: t.home.ecosystem.tabJointVentures,
          viewAllCta: t.home.ecosystem.viewAllCta,
          directorLabel: t.memberUnits.directorLabel,
          taxCodeLabel: t.memberUnits.taxCodeLabel,
          phoneLabel: t.memberUnits.phoneLabel,
          addressLabel: t.memberUnits.addressLabel,
          activitiesHeading: t.memberUnits.activitiesHeading,
          enterpriseBadge: t.memberUnits.enterpriseBadge,
        }}
        memberUnits={bundle.memberUnits}
      />

      <PartnersAgenciesStrip
        locale={locale}
        indexCode={t.home.sectionIndices.partners}
        heading={t.partners.sectionTitle}
        sub={t.partners.sectionSub}
        partnersLabel={t.partners.partnersLabel}
        agenciesLabel={t.partners.agenciesLabel}
        visitWebsiteLabel={t.partners.visitWebsite}
        partners={bundle.partners}
        agencies={bundle.agencies}
      />

      <LiveNewsBand
        locale={locale}
        indexCode={t.home.sectionIndices.news}
        heading={t.news.sectionTitle}
        sub={t.news.sectionSub}
        limit={4}
        fallbackArticles={bundle.newsArchive}
        labels={{
          viewAll: t.news.viewAll,
          autoUpdatedBadge: t.news.autoUpdatedBadge,
          refreshButton: t.news.refreshButton,
          refreshing: t.news.refreshing,
          readSource: t.news.readSource,
          viewDetail: t.common.viewDetail,
          loadError: t.news.loadError,
        }}
      />

      <ContactBand
        locale={locale}
        indexCode={t.home.sectionIndices.contact}
        company={bundle.company}
        primarySupport={bundle.supports[0]}
      />
    </>
  )
}
