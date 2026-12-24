import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { SectionIndex } from '@/components/ui/SectionIndex'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { Locale, ProjectItem } from '@/shared/types'

interface FeaturedProjectsDossierProps {
  locale: Locale
  indexCode: string
  heading: string
  sub: string
  labels: {
    readonly colCode: string
    readonly colService: string
    readonly colProject: string
    readonly colLocation: string
    readonly colScale: string
    readonly viewAllCta: string
  }
  projects: readonly ProjectItem[]
}

export function FeaturedProjectsDossier({
  locale,
  indexCode,
  heading,
  sub,
  labels,
  projects,
}: FeaturedProjectsDossierProps) {
  return (
    <section id="projects" className="border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionIndex code={indexCode} />
            <h2 className="font-display mt-4 text-3xl font-bold text-ink sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {sub}
            </p>
          </div>
          <Link
            href={localePath(locale, ROUTES.projects)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-ink bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-ink uppercase transition hover:bg-obsidian hover:text-on-dark"
          >
            <span>{labels.viewAllCta}</span>
            <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Desktop Architectural Dossier Table */}
        <div className="mt-10 hidden overflow-hidden border border-hairline bg-surface md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-hairline bg-obsidian font-mono-tech text-[11px] font-medium tracking-[0.14em] text-on-dark-muted uppercase">
                <th className="px-4 py-3">{labels.colCode}</th>
                <th className="px-4 py-3">{labels.colService}</th>
                <th className="px-4 py-3">{labels.colProject}</th>
                <th className="px-4 py-3">{labels.colLocation}</th>
                <th className="px-4 py-3">{labels.colScale}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline text-sm">
              {projects.map((project, idx) => (
                <tr
                  key={project.name}
                  className="transition hover:bg-canvas"
                >
                  <td className="px-4 py-3.5 align-top font-mono-tech text-xs font-semibold text-vermilion">
                    PRJ-{String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <span className="inline-block border border-hairline bg-canvas px-2 py-0.5 font-mono-tech text-[11px] font-medium text-ink">
                      {project.service}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <p className="font-display text-[15px] font-bold text-ink">{project.name}</p>
                    <p className="mt-0.5 text-xs text-ink-secondary">{project.owner}</p>
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-ink-secondary">
                    {project.address}
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <p className="font-mono-tech text-xs font-semibold text-ink">{project.scale}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{project.method}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Dossier Cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {projects.map((project, idx) => (
            <article
              key={project.name}
              className="border border-hairline bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-semibold text-vermilion">
                  PRJ-{String(idx + 1).padStart(2, '0')}
                </span>
                <span className="border border-hairline bg-canvas px-2 py-0.5 font-mono-tech text-[11px] text-ink">
                  {project.service}
                </span>
              </div>
              <h3 className="font-display mt-3 text-base font-bold text-ink">{project.name}</h3>
              <p className="mt-1 text-xs text-ink-secondary">{project.owner}</p>
              <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-hairline pt-3 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">{labels.colLocation}</dt>
                  <dd className="text-right text-ink">{project.address}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">{labels.colScale}</dt>
                  <dd className="text-right font-mono-tech font-medium text-ink">
                    {project.scale} · {project.method}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
