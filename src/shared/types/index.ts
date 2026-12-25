import type { GALLERY_CATEGORIES, MEMBER_UNIT_SLUGS } from '@/shared/constants/routes'

export type Locale = 'vi' | 'en'

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]
export type MemberUnitSlug = (typeof MEMBER_UNIT_SLUGS)[number]
export type StorageMode = 'supabase' | 'local'

export type SeasonalTestMode = 'off' | 'christmas' | 'tet'
export type ActiveSeasonalEffect = 'none' | 'christmas' | 'tet'

export interface CompanyInfo {
  readonly name: string
  readonly displayName: string
  readonly legalName: string
  readonly oldName: string
  readonly englishName: string
  readonly abbreviation: string
  readonly tagline: string
  readonly address: string
  readonly phone: string
  readonly tel: string
  readonly secondaryPhone: string
  readonly secondaryTel: string
  readonly email: string
  readonly website: string
  readonly taxCode: string
  readonly bankAccount: string
  readonly bankName: string
  readonly charterCapital: string
  readonly registration: string
  readonly foundedYear: number
  readonly hours: string
  readonly logo: string
  readonly historyParagraph: string
}

export interface Slide {
  readonly src: string
  readonly title: string
  readonly sub: string
}

export interface Criterion {
  readonly title: string
  readonly text: string
}

export interface Person {
  readonly title?: string
  readonly name: string
  readonly role: string
  readonly lines: readonly string[]
  readonly phone?: string
  readonly email?: string
}

export interface ProjectItem {
  readonly service: string
  readonly name: string
  readonly owner: string
  readonly address: string
  readonly scale: string
  readonly method: string
}

export interface Field {
  readonly slug: string
  readonly name: string
  readonly image: string
  readonly desc: string
  readonly intro: readonly string[]
  readonly points: readonly string[]
}

export interface WorkStep {
  readonly title: string
  readonly text: string
}

export interface MediaShowcaseItem {
  readonly title: string
  readonly note: string
  readonly src: string
  readonly fallback: string
}

export interface GroupCompany {
  readonly name: string
  readonly address: string
  readonly officeAddress?: string
  readonly phone?: string
  readonly fax?: string
  readonly taxCode?: string
  readonly directorTitle: string
  readonly director: string
}

export interface ConstructionEnterprise {
  readonly name: string
  readonly director: string
  readonly phone?: string
  readonly address: string
  readonly activities: readonly string[]
}

export interface MemberUnitSection {
  readonly slug: MemberUnitSlug
  readonly title: string
  readonly shortDesc: string
  readonly kind: 'group' | 'enterprise' | 'joint-ventures'
  readonly companies?: readonly GroupCompany[]
  readonly enterprise?: ConstructionEnterprise
  readonly jointVentures?: readonly string[]
}

export interface PartnerItem {
  readonly id: 'holcim' | 'portcoast'
  readonly name: string
  readonly url: string
  readonly domain: string
  readonly image: string
  readonly role: Record<Locale, string>
}

export interface AgencyItem {
  readonly id: string
  readonly code: string
  readonly name: Record<Locale, string>
  readonly group: Record<Locale, string>
  readonly url: string
  readonly domain: string
  readonly image: string
}

export interface NewsArticle {
  readonly slug: string
  readonly title: string
  readonly date: string
  readonly isoDate: string
  readonly category: string
  readonly text: string
  readonly image: string
  readonly cover: string
  readonly body: readonly string[]
}

export interface LiveNewsItem {
  readonly id: string
  readonly title: string
  readonly link: string
  readonly source: string
  readonly category: string
  readonly date: string
  readonly isoDate: string
  readonly summary: string
  readonly image: string | null
  readonly isExternal: true
}

export interface SupportContact {
  readonly name: string
  readonly role: string
  readonly phone: string
  readonly tel: string
  readonly email: string
}

export interface NavItem {
  readonly label: string
  readonly href: string
  readonly description?: string
  readonly children?: readonly NavItem[]
}

export interface GalleryItem {
  readonly id: string
  readonly category: GalleryCategory
  readonly titleVi: string
  readonly titleEn: string
  readonly noteVi: string
  readonly noteEn: string
  readonly imageUrl: string
  readonly createdAt: string
  readonly isDefault?: boolean
}

export interface SeasonalSettings {
  readonly testMode: SeasonalTestMode
  readonly autoSchedule: boolean
  readonly updatedAt: string
}

export interface SeasonalScheduleSummary {
  readonly christmasRange: string
  readonly tetRange: string
}

export interface SeasonalStatusPayload {
  readonly ok: true
  readonly settings: SeasonalSettings
  readonly activeEffect: ActiveSeasonalEffect
  readonly scheduledNow: ActiveSeasonalEffect
  readonly schedule: SeasonalScheduleSummary
}

export type ChatRole = 'user' | 'assistant'

export interface ChatMessageItem {
  readonly role: ChatRole
  readonly content: string
}

export type ApiErrorCode =
  | 'INVALID_JSON'
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'NOT_CONFIGURED'
  | 'RATE_LIMITED'
  | 'NOT_FOUND'
  | 'FORBIDDEN_OPERATION'
  | 'MAIL_NOT_CONFIGURED'
  | 'MAIL_DELIVERY_FAILED'
  | 'AI_NOT_CONFIGURED'
  | 'AI_PROVIDER_ERROR'
  | 'INTERNAL_ERROR'

export interface ApiErrorResponse {
  readonly ok: false
  readonly code: ApiErrorCode
  readonly message: string
  readonly fieldErrors?: Record<string, string>
}
