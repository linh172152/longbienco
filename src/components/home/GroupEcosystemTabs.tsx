'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { SectionIndex } from '@/components/ui/SectionIndex'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { Locale, MemberUnitSection } from '@/shared/types'

interface GroupEcosystemTabsProps {
  locale: Locale
  indexCode: string
  heading: string
  sub: string
  labels: {
    readonly tabGroup: string
    readonly tabEnterprises: string
    readonly tabJointVentures: string
    readonly viewAllCta: string
    readonly directorLabel: string
    readonly taxCodeLabel: string
    readonly phoneLabel: string
    readonly addressLabel: string
    readonly activitiesHeading: string
    readonly enterpriseBadge: string
  }
  memberUnits: readonly MemberUnitSection[]
}

type TabKey = 'group' | 'enterprises' | 'joint-ventures'

export function GroupEcosystemTabs({
  locale,
  indexCode,
  heading,
  sub,
  labels,
  memberUnits,
}: GroupEcosystemTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('group')

  const groupSection = memberUnits.find((section) => section.kind === 'group')
  const enterpriseSections = memberUnits.filter((section) => section.kind === 'enterprise')
  const jointVentureSection = memberUnits.find((section) => section.kind === 'joint-ventures')

  const tabs: readonly { key: TabKey; label: string; code: string }[] = [
    { key: 'group', label: labels.tabGroup, code: '01' },
    { key: 'enterprises', label: labels.tabEnterprises, code: '02' },
    { key: 'joint-ventures', label: labels.tabJointVentures, code: '03' },
  ]

  return (
    <section id="ecosystem" className="border-b border-hairline bg-recessed">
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
            href={localePath(locale, ROUTES.memberUnits)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-ink bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-ink uppercase transition hover:bg-obsidian hover:text-on-dark"
          >
            <span>{labels.viewAllCta}</span>
            <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Hairline Architectural Tablist */}
        <div
          role="tablist"
          aria-label={heading}
          className="mt-10 grid border border-hairline bg-surface sm:grid-cols-3 sm:divide-x sm:divide-hairline"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.key
            return (
              <button
                key={tab.key}
                role="tab"
                id={`ecosystem-tab-${tab.key}`}
                aria-selected={selected}
                aria-controls={`ecosystem-panel-${tab.key}`}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex min-h-12 items-center justify-between gap-3 border-b border-hairline px-5 py-3 text-left transition sm:border-b-0 cursor-pointer ${
                  selected
                    ? 'bg-obsidian text-on-dark'
                    : 'bg-surface text-ink-secondary hover:bg-canvas hover:text-ink'
                }`}
              >
                <span className="font-display text-sm font-bold">{tab.label}</span>
                <span
                  className={`font-mono-tech text-xs ${
                    selected ? 'text-vermilion' : 'text-ink-muted'
                  }`}
                >
                  {tab.code}
                </span>
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-vermilion"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Tab Panel 1: 6 Member Companies */}
        {activeTab === 'group' && groupSection?.companies && (
          <div
            role="tabpanel"
            id="ecosystem-panel-group"
            aria-labelledby="ecosystem-tab-group"
            className="mt-6 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3"
          >
            {groupSection.companies.map((company, idx) => (
              <article key={company.name} className="flex flex-col justify-between bg-surface p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-medium text-vermilion">
                      GRP-{String(idx + 1).padStart(2, '0')}
                    </span>
                    {company.taxCode && (
                      <span className="font-mono-tech text-[11px] text-ink-muted">
                        {labels.taxCodeLabel}: {company.taxCode}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold leading-snug text-ink">
                    {company.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {company.address}
                  </p>
                </div>

                <div className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-sm">
                  <p className="text-ink">
                    <span className="text-ink-muted">{company.directorTitle}: </span>
                    <strong className="font-semibold">{company.director}</strong>
                  </p>
                  {company.phone && (
                    <p className="font-mono-tech text-ink-secondary">
                      {labels.phoneLabel}: {company.phone}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tab Panel 2: 3 Construction Enterprises */}
        {activeTab === 'enterprises' && (
          <div
            role="tabpanel"
            id="ecosystem-panel-enterprises"
            aria-labelledby="ecosystem-tab-enterprises"
            className="mt-6 grid gap-px border border-hairline bg-hairline lg:grid-cols-3"
          >
            {enterpriseSections.map((section, idx) => {
              const ent = section.enterprise
              if (!ent) return null
              return (
                <article key={section.slug} className="flex flex-col justify-between bg-surface p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-ink uppercase">
                        {labels.enterpriseBadge}
                      </span>
                      <span className="font-mono-tech text-xs font-semibold text-vermilion">
                        XN-0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-lg font-bold text-ink">{section.title}</h3>
                    <p className="mt-2 text-sm text-ink-secondary">{ent.address}</p>

                    <p className="font-mono-tech mt-5 text-xs tracking-[0.14em] text-ink-muted uppercase">
                      {labels.activitiesHeading}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {ent.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-vermilion" aria-hidden="true" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4 text-xs">
                    <span className="text-ink">
                      <span className="text-ink-muted">{labels.directorLabel}: </span>
                      <strong>{ent.director}</strong>
                    </span>
                    {ent.phone && (
                      <a
                        href={`tel:${ent.phone.replace(/\s+/g, '')}`}
                        className="font-mono-tech font-medium text-vermilion hover:underline"
                      >
                        {ent.phone}
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Tab Panel 3: 19 Joint Venture & Affiliated Units */}
        {activeTab === 'joint-ventures' && jointVentureSection?.jointVentures && (
          <div
            role="tabpanel"
            id="ecosystem-panel-joint-ventures"
            aria-labelledby="ecosystem-tab-joint-ventures"
            className="mt-6 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3"
          >
            {jointVentureSection.jointVentures.map((name, idx) => (
              <div key={name} className="flex items-start gap-3.5 bg-surface px-5 py-4">
                <span className="font-mono-tech mt-0.5 text-xs font-medium text-vermilion">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-medium leading-snug text-ink">{name}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
