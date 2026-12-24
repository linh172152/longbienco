import { Icon } from '@/components/ui/Icon'
import type { MemberUnitSection } from '@/shared/types'

interface MemberUnitDetailViewProps {
  section: MemberUnitSection
  labels: {
    readonly enterpriseBadge: string
    readonly groupBadge: string
    readonly jointVentureBadge: string
    readonly headquartersLabel: string
    readonly officeLabel: string
    readonly addressLabel: string
    readonly phoneLabel: string
    readonly faxLabel: string
    readonly taxCodeLabel: string
    readonly directorLabel: string
    readonly activitiesHeading: string
  }
}

export function MemberUnitDetailView({ section, labels }: MemberUnitDetailViewProps) {
  if (section.kind === 'group' && section.companies) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {section.companies.map((company, idx) => (
          <article key={company.name} className="flex flex-col justify-between border border-hairline bg-surface p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-ink uppercase">
                  {labels.groupBadge}
                </span>
                <span className="font-mono-tech text-xs font-semibold text-vermilion">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h2 className="font-display mt-4 text-lg font-bold text-ink">{company.name}</h2>

              <dl className="mt-4 space-y-2 border-t border-hairline pt-4 text-xs">
                <div>
                  <dt className="font-mono-tech text-[10px] text-ink-muted uppercase">
                    {labels.headquartersLabel}
                  </dt>
                  <dd className="mt-0.5 text-ink-secondary">{company.address}</dd>
                </div>
                {company.officeAddress && (
                  <div>
                    <dt className="font-mono-tech text-[10px] text-ink-muted uppercase">
                      {labels.officeLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink-secondary">{company.officeAddress}</dd>
                  </div>
                )}
                {company.phone && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">{labels.phoneLabel}</dt>
                    <dd className="font-mono-tech text-ink">{company.phone}</dd>
                  </div>
                )}
                {company.fax && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">{labels.faxLabel}</dt>
                    <dd className="font-mono-tech text-ink">{company.fax}</dd>
                  </div>
                )}
                {company.taxCode && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">{labels.taxCodeLabel}</dt>
                    <dd className="font-mono-tech font-medium text-ink">{company.taxCode}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-5 border-t border-hairline pt-4 text-xs">
              <span className="text-ink-muted">{company.directorTitle}: </span>
              <strong className="font-semibold text-ink">{company.director}</strong>
            </div>
          </article>
        ))}
      </div>
    )
  }

  if (section.kind === 'enterprise' && section.enterprise) {
    const ent = section.enterprise
    return (
      <article className="border border-hairline bg-surface">
        <div className="border-b-2 border-vermilion bg-obsidian p-6 text-on-dark sm:p-8">
          <span className="font-mono-tech text-[11px] tracking-[0.16em] text-vermilion uppercase">
            {labels.enterpriseBadge}
          </span>
          <h2 className="font-display mt-2 text-2xl font-bold text-on-dark">{ent.name}</h2>
        </div>
        <div className="p-6 sm:p-8">
          <dl className="grid gap-5 border-b border-hairline pb-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                {labels.directorLabel}
              </dt>
              <dd className="font-display mt-1 text-base font-bold text-ink">{ent.director}</dd>
            </div>
            {ent.phone && (
              <div>
                <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                  {labels.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${ent.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-sm font-semibold text-vermilion hover:underline"
                  >
                    <Icon name="phone" className="h-3.5 w-3.5" />
                    <span>{ent.phone}</span>
                  </a>
                </dd>
              </div>
            )}
            <div className="sm:col-span-2">
              <dt className="font-mono-tech text-[11px] text-ink-muted uppercase">
                {labels.addressLabel}
              </dt>
              <dd className="mt-1 text-sm text-ink-secondary">{ent.address}</dd>
            </div>
          </dl>

          <h3 className="font-display mt-6 text-lg font-bold text-ink">{labels.activitiesHeading}</h3>
          <ul className="mt-4 space-y-2.5">
            {ent.activities.map((activity) => (
              <li key={activity} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-vermilion" aria-hidden="true" />
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    )
  }

  if (section.kind === 'joint-ventures' && section.jointVentures) {
    return (
      <div className="border border-hairline bg-surface p-6 sm:p-8">
        <span className="font-mono-tech text-[11px] tracking-[0.16em] text-vermilion uppercase">
          {labels.jointVentureBadge}
        </span>
        <ol className="mt-5 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {section.jointVentures.map((unit, idx) => (
            <li key={unit} className="flex items-start gap-3.5 bg-surface px-5 py-4">
              <span className="font-mono-tech text-xs font-semibold text-vermilion">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium text-ink">{unit}</span>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return null
}
