import { z } from 'zod'
import { LIMITS } from '@/shared/constants/limits'
import { GALLERY_CATEGORIES } from '@/shared/constants/routes'

export const galleryCategorySchema = z.enum(GALLERY_CATEGORIES)

export const galleryUploadFieldsSchema = z.object({
  category: galleryCategorySchema,
  titleVi: z.string().trim().min(2).max(LIMITS.galleryTitleMaxLen),
  titleEn: z.string().trim().max(LIMITS.galleryTitleMaxLen).optional().default(''),
  noteVi: z.string().trim().max(LIMITS.galleryNoteMaxLen).optional().default(''),
  noteEn: z.string().trim().max(LIMITS.galleryNoteMaxLen).optional().default(''),
})

export const galleryIdSchema = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9-]+$/)

export type GalleryUploadFields = z.infer<typeof galleryUploadFieldsSchema>
