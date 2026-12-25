import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { ROUTES } from '@/shared/constants/routes'
import { getDictionary } from '@/shared/i18n/dictionaries'
import { localePath } from '@/shared/i18n/locale'
import type { CompanyInfo, Field, Locale, SupportContact } from '@/shared/types'

interface FooterProps {
  locale: Locale
  company: CompanyInfo
  fields: readonly Field[]
  supports: readonly SupportContact[]
}

export function Footer({ locale, company, fields, supports }: FooterProps) {
  const t = getDictionary(locale)

  const quickLinks = [
    { label: t.nav.about, href: localePath(locale, ROUTES.about) },
    { label: t.about.orgTitle, href: localePath(locale, ROUTES.orgChart) },
    { label: t.about.projectsTitle, href: localePath(locale, ROUTES.projects) },
    { label: t.nav.memberUnits, href: localePath(locale, ROUTES.memberUnits) },
    { label: t.nav.news, href: localePath(locale, ROUTES.news) },
    { label: t.nav.contact, href: localePath(locale, ROUTES.contact) },
  ]

  return (
    <footer className="border-t-2 border-vermilion bg-obsidian text-on-dark">
      <div className="mx-auto max-w-[1360px] px-5 py-11 sm:px-8 lg:px-10">
        <div className="grid gap-9 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-surface p-1.5">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold tracking-[0.04em] text-on-dark">
                  {company.displayName}
                </p>
                <p className="font-mono-tech text-[12px] font-extrabold tracking-[0.12em] text-on-dark uppercase">
                  {company.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-on-dark-muted">
              {t.nav.megaAboutLead}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <nav aria-label={t.nav.footerMenuAria} className="lg:col-span-3">
            <h2 className="font-mono-tech text-xs font-bold tracking-[0.16em] text-on-dark uppercase">
              {t.footer.quickLinksHeading}
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-on-dark-muted transition hover:text-on-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: 6 Core Fields */}
          <div className="lg:col-span-3">
            <h2 className="font-mono-tech text-xs font-bold tracking-[0.16em] text-on-dark uppercase">
              {t.footer.fieldsHeading}
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {fields.map((field) => (
                <li key={field.slug}>
                  <Link
                    href={localePath(locale, `${ROUTES.fields}/${field.slug}`)}
                    className="font-medium text-on-dark-muted transition hover:text-on-dark"
                  >
                    {field.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Headquarters */}
          <div className="lg:col-span-3">
            <h2 className="font-mono-tech text-xs font-bold tracking-[0.16em] text-on-dark uppercase">
              {t.footer.contactHeading}
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-on-dark-muted">
              <li className="flex items-start gap-2.5">
                <Icon name="mapPin" className="mt-1 h-4 w-4 shrink-0 text-vermilion" />
                <span className="leading-relaxed text-on-dark">{company.address}</span>
              </li>
              {supports.map((person) => (
                <li key={person.tel} className="flex items-start gap-2.5">
                  <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                  <div className="flex flex-col leading-snug">
                    <a
                      href={`tel:${person.tel}`}
                      className="font-mono-tech font-bold text-on-dark transition hover:text-vermilion"
                    >
                      {person.phone}
                    </a>
                    <span className="text-xs text-on-dark-muted">{person.name}</span>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-vermilion" />
                <a
                  href={`mailto:${company.email}`}
                  className="font-medium text-on-dark transition hover:text-vermilion"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="clock" className="h-4 w-4 shrink-0 text-on-dark-muted" />
                <span className="text-on-dark-muted">{company.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline-dark pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p className="font-mono-tech">{company.website}</p>
        </div>
      </div>
    </footer>
  )
}
