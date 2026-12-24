import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import { SectionIndex } from '@/components/ui/SectionIndex'
import type { AgencyItem, Locale, PartnerItem } from '@/shared/types'

interface PartnersAgenciesStripProps {
  locale: Locale
  indexCode: string
  heading: string
  sub: string
  partnersLabel: string
  agenciesLabel: string
  visitWebsiteLabel: string
  partners: readonly PartnerItem[]
  agencies: readonly AgencyItem[]
}

export function PartnersAgenciesStrip({
  locale,
  indexCode,
  heading,
  sub,
  partnersLabel,
  agenciesLabel,
  visitWebsiteLabel,
  partners,
  agencies,
}: PartnersAgenciesStripProps) {
  return (
    <section id="partners" className="border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <SectionIndex code={indexCode} />
        <h2 className="font-display mt-4 text-3xl font-bold text-ink sm:text-4xl">{heading}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          {sub}
        </p>

        {/* Strategic Partners */}
        <div className="mt-10">
          <p className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-ink-muted uppercase">
            {partnersLabel}
          </p>
          <div className="mt-4 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
            {partners.map((partner) => (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-5 bg-surface p-5 transition hover:bg-canvas sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-28 shrink-0 items-center justify-center border border-hairline bg-canvas p-2">
                    <SafeImage
                      src={partner.image}
                      alt={partner.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink group-hover:text-vermilion">
                      {partner.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {partner.role[locale]}
                    </p>
                    <p className="font-mono-tech mt-1.5 text-[11px] text-ink-muted">
                      {partner.domain}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs font-medium text-ink transition group-hover:text-vermilion">
                  <span>{visitWebsiteLabel}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Relevant Authorities */}
        <div className="mt-10">
          <p className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-ink-muted uppercase">
            {agenciesLabel}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {agencies.map((agency) => (
              <a
                key={agency.id}
                href={agency.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${agency.name[locale]} – ${visitWebsiteLabel}`}
                className="group flex flex-col overflow-hidden border border-hairline bg-surface transition hover:-translate-y-0.5 hover:border-ink"
              >
                <div className="aspect-[24/11] w-full overflow-hidden border-b border-hairline bg-obsidian">
                  <SafeImage
                    src={agency.image}
                    alt={agency.name[locale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <p className="font-mono-tech text-[11px] font-medium text-ink-muted">
                      {agency.group[locale]}
                    </p>
                    <h3 className="font-display mt-1 text-sm font-bold leading-snug text-ink transition group-hover:text-vermilion">
                      {agency.name[locale]}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5 text-xs text-ink-muted">
                    <span className="truncate font-mono-tech text-[11px]">{agency.domain}</span>
                    <Icon
                      name="arrowUpRight"
                      className="h-3.5 w-3.5 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
