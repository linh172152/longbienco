import { ContactInquiryForm } from '@/components/contact/ContactInquiryForm'
import { Icon } from '@/components/ui/Icon'
import { SectionIndex } from '@/components/ui/SectionIndex'
import { buildGoogleMapsEmbedUrl, buildGoogleMapsOpenUrl } from '@/shared/constants/branding'
import { getDictionary } from '@/shared/i18n/dictionaries'
import type { CompanyInfo, Locale, SupportContact } from '@/shared/types'

interface ContactBandProps {
  locale: Locale
  indexCode?: string
  company: CompanyInfo
  supports?: readonly SupportContact[]
  defaultSubject?: string
  showSectionHeading?: boolean
  showInfoCard?: boolean
}

export function ContactBand({
  locale,
  indexCode,
  company,
  supports = [],
  defaultSubject,
  showSectionHeading = true,
  showInfoCard = true,
}: ContactBandProps) {
  const t = getDictionary(locale)
  const mapEmbed = buildGoogleMapsEmbedUrl(company.address, locale)
  const mapOpen = buildGoogleMapsOpenUrl(company.address)

  return (
    <section id="contact" className="bg-canvas">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {showSectionHeading && (
          <div className="mb-10">
            {indexCode && <SectionIndex code={indexCode} />}
            <h2 className="font-display mt-4 text-3xl font-bold text-ink sm:text-4xl">
              {t.contact.sectionTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t.contact.pageSub}
            </p>
          </div>
        )}

        {showInfoCard && supports.length > 0 ? (
          <>
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left 5 cols: Obsidian Headquarters Dossier */}
              <div className="flex flex-col justify-between border border-hairline-dark bg-obsidian text-on-dark lg:col-span-5">
                <div className="border-b-2 border-vermilion px-6 py-5">
                  <p className="font-mono-tech text-[11px] font-bold tracking-[0.16em] text-on-dark-muted uppercase">
                    {company.abbreviation}
                  </p>
                  <h3 className="font-display mt-1.5 text-xl font-bold text-on-dark">
                    {t.contact.infoHeading}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-on-dark-muted">{company.legalName}</p>
                </div>

                <div className="flex-1 divide-y divide-hairline-dark px-6">
                  <div className="flex items-start gap-3.5 py-4">
                    <Icon name="mapPin" className="mt-1 h-4 w-4 shrink-0 text-vermilion" />
                    <div>
                      <p className="font-mono-tech text-[11px] font-bold tracking-[0.14em] text-on-dark-muted uppercase">
                        {t.contact.addressLabel}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-on-dark">{company.address}</p>
                    </div>
                  </div>

                  {supports.map((person) => (
                    <div key={person.tel} className="flex items-start justify-between gap-4 py-4">
                      <div className="flex items-start gap-3.5">
                        <Icon name="phone" className="mt-1 h-4 w-4 shrink-0 text-vermilion" />
                        <div>
                          <p className="font-mono-tech text-[11px] font-bold tracking-[0.12em] text-on-dark-muted uppercase">
                            {person.name}
                          </p>
                          <p className="text-xs text-on-dark-muted">{person.role}</p>
                          <a
                            href={`tel:${person.tel}`}
                            className="font-mono-tech mt-1 inline-block text-lg font-bold text-on-dark hover:text-vermilion"
                          >
                            {person.phone}
                          </a>
                        </div>
                      </div>
                      <a
                        href={`tel:${person.tel}`}
                        className="inline-flex min-h-10 shrink-0 items-center bg-vermilion px-4 py-2 text-xs font-bold text-surface transition hover:bg-vermilion-hover"
                      >
                        {t.support.call}
                      </a>
                    </div>
                  ))}

                  <div className="flex items-start gap-3.5 py-4">
                    <Icon name="mail" className="mt-1 h-4 w-4 shrink-0 text-vermilion" />
                    <div>
                      <p className="font-mono-tech text-[11px] font-bold tracking-[0.14em] text-on-dark-muted uppercase">
                        {t.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${company.email}`}
                        className="mt-1 inline-block text-sm font-semibold text-on-dark hover:text-vermilion"
                      >
                        {company.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-hairline-dark bg-graphite px-6 py-4 text-xs">
                  <div>
                    <p className="font-mono-tech text-[10px] font-bold tracking-[0.14em] text-on-dark-muted uppercase">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 font-medium text-on-dark">{company.hours}</p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] font-bold tracking-[0.14em] text-on-dark-muted uppercase">
                      {t.contact.taxCodeLabel}
                    </p>
                    <p className="font-mono-tech mt-1 font-bold text-on-dark">{company.taxCode}</p>
                  </div>
                </div>
              </div>

              {/* Right 7 cols: Enterprise Consultation Form */}
              <div className="lg:col-span-7">
                <ContactInquiryForm
                  locale={locale}
                  heading={t.contact.formHeading}
                  sub={t.contact.formSub}
                  defaultSubject={defaultSubject}
                  labels={t.contact.form}
                />
              </div>
            </div>

            {/* Full-Width Location Map Panel */}
            <div className="mt-8 border border-hairline bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <Icon name="mapPin" className="h-4 w-4 text-vermilion" />
                  <h3 className="font-display text-base font-bold text-ink">{t.contact.mapHeading}</h3>
                </div>
                <a
                  href={mapOpen}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border border-ink bg-obsidian px-4 py-2 text-xs font-semibold text-on-dark transition hover:bg-vermilion hover:border-vermilion"
                >
                  <span>{t.contact.openMap}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title={t.contact.mapHeading}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[290px] w-full border-0 sm:h-[340px]"
              />
            </div>
          </>
        ) : (
          /* Home Compact Layout: Consultation Form beside Map (Footer directly below holds Address/Phone/Email/Hours) */
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactInquiryForm
                locale={locale}
                heading={t.contact.formHeading}
                sub={t.contact.formSub}
                defaultSubject={defaultSubject}
                labels={t.contact.form}
              />
            </div>

            <div className="flex flex-col border border-hairline bg-surface lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <Icon name="mapPin" className="h-4 w-4 text-vermilion" />
                  <h3 className="font-display text-base font-bold text-ink">{t.contact.mapHeading}</h3>
                </div>
                <a
                  href={mapOpen}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 border border-ink bg-obsidian px-3.5 py-1.5 text-xs font-semibold text-on-dark transition hover:bg-vermilion hover:border-vermilion"
                >
                  <span>{t.contact.openMap}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title={t.contact.mapHeading}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[320px] w-full flex-1 border-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
