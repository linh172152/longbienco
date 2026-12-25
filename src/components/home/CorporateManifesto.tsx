import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { SectionIndex } from '@/components/ui/SectionIndex'
import type { CompanyInfo, Criterion } from '@/shared/types'

interface CorporateManifestoProps {
  indexCode: string
  heading: string
  leadSuffix: string
  viewDetailLabel: string
  company: CompanyInfo
  criteria: readonly Criterion[]
  aboutLinks: readonly { readonly label: string; readonly href: string }[]
}

export function CorporateManifesto({
  indexCode,
  heading,
  leadSuffix,
  viewDetailLabel,
  company,
  criteria,
  aboutLinks,
}: CorporateManifestoProps) {
  return (
    <section id="about" className="border-b border-hairline bg-canvas">
      <div className="mx-auto grid max-w-[1360px] gap-9 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left 5 cols: Editorial Positioning + Architectural Dossier Index */}
        <div className="lg:col-span-5">
          <SectionIndex code={indexCode} />
          <h2 className="font-display mt-4 text-3xl font-bold leading-[1.15] text-ink sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary">
            <strong className="font-bold text-ink">{company.legalName}</strong> (
            {company.abbreviation}) {leadSuffix}
          </p>

          <div className="mt-8">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {aboutLinks.map((link, idx) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group -mx-3 flex min-h-12 items-center justify-between gap-3 px-3 py-2.5 text-[15px] font-bold text-ink transition hover:bg-recessed hover:text-vermilion"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="font-mono-tech text-xs font-bold text-ink-muted group-hover:text-vermilion">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{link.label}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span className="translate-x-1 font-mono-tech text-xs font-bold text-vermilion opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                        {viewDetailLabel}
                      </span>
                      <Icon
                        name="arrowUpRight"
                        className="h-4 w-4 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right 7 cols: 2x2 Architectural Hairline Pillars Matrix */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
            {criteria.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="group relative flex flex-col justify-between bg-surface p-5 transition hover:bg-canvas sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition group-hover:bg-vermilion"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-medium tracking-[0.14em] text-vermilion">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center bg-obsidian text-on-dark">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-lg font-bold text-ink">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{pillar.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 border border-hairline bg-recessed px-6 py-5">
            <p className="text-sm leading-relaxed text-ink-secondary">{company.historyParagraph}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
