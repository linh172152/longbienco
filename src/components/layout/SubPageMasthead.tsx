import { Breadcrumb, type BreadcrumbItem } from '@/components/ui/Breadcrumb'
import { SectionIndex } from '@/components/ui/SectionIndex'

interface SubPageMastheadProps {
  indexCode: string
  title: string
  subtitle?: string
  breadcrumbs: readonly BreadcrumbItem[]
}

export function SubPageMasthead({
  indexCode,
  title,
  subtitle,
  breadcrumbs,
}: SubPageMastheadProps) {
  return (
    <section className="border-b border-hairline-dark bg-obsidian text-on-dark blueprint-grid-dark">
      <div className="mx-auto max-w-[1360px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <Breadcrumb items={breadcrumbs} tone="dark" />
        <div className="mt-4">
          <SectionIndex code={indexCode} tone="dark" />
          <h1 className="font-display mt-2 max-w-4xl text-2xl font-extrabold leading-[1.15] text-on-dark sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2.5 max-w-3xl text-sm font-medium leading-relaxed text-on-dark-muted sm:text-[15px]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
