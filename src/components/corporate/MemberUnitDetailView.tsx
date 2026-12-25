import type { MemberUnitSection } from '@/shared/types'

interface MemberUnitDetailViewProps {
  section: MemberUnitSection
  labels: {
    readonly enterpriseBadge: string
    readonly groupBadge: string
    readonly jointVentureBadge: string
    readonly activitiesHeading: string
  }
}

export function MemberUnitDetailView({ section, labels }: MemberUnitDetailViewProps) {
  if (section.kind === 'group' && section.companies) {
    return (
      <div className="border border-hairline bg-surface p-6 sm:p-8">
        <span className="font-mono-tech text-[11px] font-bold tracking-[0.16em] text-vermilion uppercase">
          {labels.groupBadge}
        </span>
        <ol className="mt-5 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
          {section.companies.map((company, idx) => (
            <li key={company.name} className="flex items-start gap-3.5 bg-surface px-5 py-5">
              <span className="font-mono-tech mt-0.5 text-xs font-bold text-vermilion">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-base font-bold leading-snug text-ink">
                {company.name}
              </h2>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  if (section.kind === 'enterprise' && section.enterprise) {
    const ent = section.enterprise
    return (
      <article className="border border-hairline bg-surface">
        <div className="border-b-2 border-vermilion bg-obsidian p-6 text-on-dark sm:p-8">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.16em] text-on-dark-muted uppercase">
            {labels.enterpriseBadge}
          </span>
          <h2 className="font-display mt-2 text-2xl font-bold text-on-dark">{ent.name}</h2>
        </div>
        <div className="p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold text-ink">{labels.activitiesHeading}</h3>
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
        <span className="font-mono-tech text-[11px] font-bold tracking-[0.16em] text-vermilion uppercase">
          {labels.jointVentureBadge}
        </span>
        <ol className="mt-5 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {section.jointVentures.map((unit, idx) => (
            <li key={unit} className="flex items-start gap-3.5 bg-surface px-5 py-4">
              <span className="font-mono-tech text-xs font-bold text-vermilion">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-semibold text-ink">{unit}</span>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return null
}
