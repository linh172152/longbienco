export const LIMITS = {
  adminCookieName: 'lbc2_admin_session',
  adminMinPasswordLength: 6,
  adminMinSecretLength: 16,
  adminSessionTtlSeconds: 60 * 60 * 12, // 12 hours
  adminLoginRateWindowMs: 15 * 60 * 1000, // 15 minutes
  adminLoginMaxAttempts: 10,

  contactRateWindowMs: 10 * 60 * 1000, // 10 minutes
  contactMaxRequests: 5,
  chatRateWindowMs: 10 * 60 * 1000, // 10 minutes
  chatMaxRequests: 25,
  chatMaxMessageLength: 1000,
  chatMaxHistoryMessages: 10,
  chatTimeoutMs: 25000,
  rateStoreMaxEntries: 500,

  galleryMaxUploadBytes: 5 * 1024 * 1024, // 5MB
  galleryTitleMaxLen: 140,
  galleryNoteMaxLen: 240,

  newsCacheTtlMs: 6 * 60 * 60 * 1000, // 6 hours
  newsFetchTimeoutMs: 5000,
  newsDefaultLimit: 6,
  newsMaxLimit: 12,
} as const

export const STORAGE_PATHS = {
  localDataDir: 'data',
  localGalleryFile: 'gallery.json',
  localSeasonalFile: 'seasonal.json',
  localUploadRelativeSegments: ['public', 'uploads', 'gallery'] as const,
  localUploadPublicPrefix: '/uploads/gallery/',
  supabaseGalleryTable: 'gallery_items',
  supabaseSettingsTable: 'site_settings',
  supabaseSeasonalKey: 'seasonal',
  defaultGalleryPrefix: 'default-kt-',
} as const
