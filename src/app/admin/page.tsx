import { AdminConsole } from '@/components/admin/AdminConsole'
import { getCompanyProfile } from '@/services/corporate.service'
import { getDictionary } from '@/shared/i18n/dictionaries'

export default function AdminPage() {
  const company = getCompanyProfile('vi')
  const t = getDictionary('vi')
  return <AdminConsole company={company} labels={t.admin} loadingLabel={t.common.loading} />
}
