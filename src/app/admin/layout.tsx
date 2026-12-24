import type { Metadata } from 'next'
import { getCompanyProfile } from '@/services/corporate.service'
import { getDictionary } from '@/shared/i18n/dictionaries'

const t = getDictionary('vi')
const company = getCompanyProfile('vi')

export const metadata: Metadata = {
  title: `${t.admin.brandSubtitle} | ${company.name}`,
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-canvas text-ink">{children}</div>
}
