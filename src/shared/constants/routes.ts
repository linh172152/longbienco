export const ROUTES = {
  home: '/',
  about: '/gioi-thieu',
  orgChart: '/gioi-thieu/so-do-to-chuc',
  board: '/gioi-thieu/hoi-dong-quan-tri',
  keyStaff: '/gioi-thieu/nhan-su-chu-chot',
  projects: '/gioi-thieu/du-an-tieu-bieu',
  fields: '/linh-vuc-hoat-dong',
  memberUnits: '/don-vi-thanh-vien',
  news: '/tin-tuc',
  contact: '/lien-he',
  admin: '/admin',
} as const

export const API_ROUTES = {
  contact: '/api/contact',
  chat: '/api/chat',
  news: '/api/news',
  gallery: '/api/gallery',
  galleryItem: (id: string) => `/api/gallery/${encodeURIComponent(id)}`,
  seasonal: '/api/seasonal',
  adminLogin: '/api/admin/login',
} as const

export const FIELD_SLUGS = {
  architecture: 'kien-truc',
  construction: 'xay-dung',
  interiorExterior: 'noi-ngoai-that',
  fireProtectionMep: 'phong-chay-chua-chay-co-dien',
  tradingServices: 'kinh-doanh-dich-vu',
  consulting: 'tu-van-xay-dung',
} as const

export const GALLERY_CATEGORIES = ['kien-truc', 'noi-ngoai-that'] as const

export const MEMBER_UNIT_SLUGS = [
  'thanh-vien-longbien-group',
  'xi-nghiep-cong-trinh-so-1',
  'xi-nghiep-cong-trinh-so-2',
  'xi-nghiep-cong-trinh-so-3',
  'cac-don-vi-lien-danh-lien-ket',
] as const
