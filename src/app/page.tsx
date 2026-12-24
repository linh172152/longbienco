import { redirect } from 'next/navigation'
import { DEFAULT_LOCALE, localePath } from '@/shared/i18n/locale'

export default function RootRedirectPage() {
  redirect(localePath(DEFAULT_LOCALE, '/'))
}
