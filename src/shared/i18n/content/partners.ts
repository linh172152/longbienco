import { STATIC_MEDIA } from '@/shared/constants/branding'
import type { AgencyItem, PartnerItem } from '@/shared/types'

export const STRATEGIC_PARTNERS: readonly PartnerItem[] = [
  {
    id: 'holcim',
    name: 'Holcim',
    url: 'https://www.holcim.com/',
    domain: 'holcim.com',
    image: STATIC_MEDIA.partnerHolcim,
    role: {
      vi: 'Tập đoàn Vật liệu & Giải pháp Xây dựng hàng đầu thế giới',
      en: 'Global Leader in Innovative & Sustainable Building Solutions',
    },
  },
  {
    id: 'portcoast',
    name: 'Portcoast',
    url: 'https://www.portcoast.com.vn/',
    domain: 'portcoast.com.vn',
    image: STATIC_MEDIA.partnerPortcoast,
    role: {
      vi: 'Công ty Cổ phần Tư vấn Thiết kế Cảng – Kỹ thuật Biển',
      en: 'Portcoast Consultant Corporation – Port & Coastal Engineering',
    },
  },
]

export const RELEVANT_AGENCIES: readonly AgencyItem[] = [
  {
    id: 'bo-xay-dung',
    code: 'MOC',
    name: { vi: 'Bộ Xây dựng', en: 'Ministry of Construction' },
    group: { vi: 'Cơ quan Trung ương', en: 'Central Ministry' },
    url: 'https://moc.gov.vn/',
    domain: 'moc.gov.vn',
    image: '/images/agencies/bo-xay-dung.svg',
  },
  {
    id: 'tong-cuc-thue',
    code: 'GDT',
    name: { vi: 'Tổng cục Thuế – Bộ Tài chính', en: 'General Department of Taxation' },
    group: { vi: 'Cơ quan Trung ương', en: 'Ministry of Finance' },
    url: 'https://www.gdt.gov.vn/',
    domain: 'gdt.gov.vn',
    image: '/images/agencies/tong-cuc-thue.svg',
  },
  {
    id: 'hcm-cityweb',
    code: 'HCMC',
    name: { vi: 'Cổng Thông tin Điện tử TP. Hồ Chí Minh', en: 'Ho Chi Minh City Portal (CityWeb)' },
    group: { vi: 'UBND TP. Hồ Chí Minh', en: 'Municipal Government' },
    url: 'https://hochiminhcity.gov.vn/',
    domain: 'hochiminhcity.gov.vn',
    image: '/images/agencies/hcm-cityweb.svg',
  },
  {
    id: 'so-xay-dung-tphcm',
    code: 'DOC',
    name: { vi: 'Sở Xây dựng TP. Hồ Chí Minh', en: 'HCMC Department of Construction' },
    group: { vi: 'Sở ban ngành TP.HCM', en: 'Municipal Department' },
    url: 'https://soxaydung.hochiminhcity.gov.vn/',
    domain: 'soxaydung.hochiminhcity.gov.vn',
    image: '/images/agencies/so-xay-dung.svg',
  },
  {
    id: 'so-quy-hoach-kien-truc',
    code: 'DPA',
    name: { vi: 'Sở Quy hoạch – Kiến trúc TP. Hồ Chí Minh', en: 'HCMC Dept. of Planning & Architecture' },
    group: { vi: 'Sở ban ngành TP.HCM', en: 'Municipal Department' },
    url: 'https://qhkt.hochiminhcity.gov.vn/',
    domain: 'qhkt.hochiminhcity.gov.vn',
    image: '/images/agencies/so-quy-hoach-kien-truc.svg',
  },
  {
    id: 'horea',
    code: 'HoREA',
    name: { vi: 'Hiệp hội Bất động sản TP. Hồ Chí Minh', en: 'HCMC Real Estate Association' },
    group: { vi: 'Hiệp hội ngành nghề', en: 'Industry Association' },
    url: 'https://horea.org.vn/',
    domain: 'horea.org.vn',
    image: '/images/agencies/horea.svg',
  },
  {
    id: 'ketcau',
    code: 'KETCAU',
    name: { vi: 'Cộng đồng Kết cấu Xây dựng (KETCAU.COM)', en: 'Structural Engineering Network (KETCAU)' },
    group: { vi: 'Cổng thông tin chuyên ngành', en: 'Engineering Portal' },
    url: 'https://www.ketcau.com/',
    domain: 'ketcau.com',
    image: '/images/agencies/ketcau.svg',
  },
]
