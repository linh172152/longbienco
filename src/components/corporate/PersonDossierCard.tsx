import { Icon } from '@/components/ui/Icon'
import type { Person } from '@/shared/types'

interface PersonDossierCardProps {
  index: number
  person: Person
}

export function PersonDossierCard({ index, person }: PersonDossierCardProps) {
  return (
    <article className="flex flex-col justify-between border border-hairline bg-surface p-5 transition hover:border-ink">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-xs font-medium text-vermilion">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-ink">
            {person.role}
          </span>
        </div>

        <h3 className="font-display mt-3 text-base font-bold text-ink">
          {person.title ? `${person.title} ` : ''}
          {person.name}
        </h3>

        {person.lines.length > 0 && (
          <ul className="mt-2.5 space-y-1 border-t border-hairline pt-2.5">
            {person.lines.map((line) => (
              <li key={line} className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-vermilion" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {(person.phone || person.email) && (
        <div className="mt-5 flex flex-wrap gap-3 border-t border-hairline pt-4 text-xs">
          {person.phone && (
            <a
              href={`tel:${person.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono-tech font-semibold text-vermilion hover:underline"
            >
              <Icon name="phone" className="h-3.5 w-3.5" />
              <span>{person.phone}</span>
            </a>
          )}
          {person.email && (
            <a
              href={`mailto:${person.email}`}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
            >
              <Icon name="mail" className="h-3.5 w-3.5" />
              <span>{person.email}</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}
