import { randomUUID } from 'node:crypto'
import { createGalleryRepository, type GalleryRepository } from '@/data/gallery.repository'
import { LIMITS, STORAGE_PATHS } from '@/shared/constants/limits'
import { DEFAULT_GALLERY_ITEMS } from '@/shared/i18n/content/fields'
import type { GalleryCategory, GalleryItem, StorageMode } from '@/shared/types'

export interface DetectedImageFormat {
  readonly ext: 'jpg' | 'png' | 'webp'
  readonly mime: 'image/jpeg' | 'image/png' | 'image/webp'
}

/**
 * Validate uploaded image binary strictly by magic bytes and max size (<= 5MB).
 * Never trust client filename extensions or Content-Type headers alone.
 */
export function detectImageFormat(buffer: Buffer): DetectedImageFormat | null {
  if (buffer.length < 12 || buffer.length > LIMITS.galleryMaxUploadBytes) {
    return null
  }
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' }
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' }
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' }
  }
  return null
}

export async function listGallery(
  category?: GalleryCategory,
  repo: GalleryRepository = createGalleryRepository(),
): Promise<{ readonly storageMode: StorageMode; readonly items: readonly GalleryItem[] }> {
  const customItems = await repo.listCustomItems(category)
  const defaults = category
    ? DEFAULT_GALLERY_ITEMS.filter((item) => item.category === category)
    : DEFAULT_GALLERY_ITEMS
  return {
    storageMode: repo.getStorageMode(),
    items: [...customItems, ...defaults],
  }
}

export async function uploadGalleryImage(
  input: {
    category: GalleryCategory
    titleVi: string
    titleEn?: string
    noteVi?: string
    noteEn?: string
    buffer: Buffer
  },
  repo: GalleryRepository = createGalleryRepository(),
): Promise<
  | { readonly ok: true; readonly item: GalleryItem }
  | { readonly ok: false; readonly status: 400; readonly code: 'VALIDATION_ERROR'; readonly message: string }
> {
  const format = detectImageFormat(input.buffer)
  if (!format) {
    return {
      ok: false,
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'Tệp ảnh không hợp lệ hoặc vượt quá 5MB (chỉ chấp nhận JPG, PNG, WebP).',
    }
  }

  const titleVi = input.titleVi.trim().slice(0, LIMITS.galleryTitleMaxLen)
  const titleEn = (input.titleEn?.trim() || titleVi).slice(0, LIMITS.galleryTitleMaxLen)
  const noteVi = (input.noteVi?.trim() || '').slice(0, LIMITS.galleryNoteMaxLen)
  const noteEn = (input.noteEn?.trim() || noteVi).slice(0, LIMITS.galleryNoteMaxLen)

  const item = await repo.createItem({
    id: randomUUID(),
    category: input.category,
    titleVi,
    titleEn,
    noteVi,
    noteEn,
    buffer: input.buffer,
    ext: format.ext,
    mime: format.mime,
    createdAt: new Date().toISOString(),
  })

  return { ok: true, item }
}

export async function removeGalleryImage(
  id: string,
  repo: GalleryRepository = createGalleryRepository(),
): Promise<
  | { readonly ok: true; readonly deletedId: string }
  | { readonly ok: false; readonly status: 400 | 404; readonly code: 'FORBIDDEN_OPERATION' | 'NOT_FOUND'; readonly message: string }
> {
  if (id.startsWith(STORAGE_PATHS.defaultGalleryPrefix)) {
    return {
      ok: false,
      status: 400,
      code: 'FORBIDDEN_OPERATION',
      message: 'Không thể xóa ảnh mẫu mặc định của hệ thống.',
    }
  }

  const deleted = await repo.deleteItem(id)
  if (!deleted) {
    return {
      ok: false,
      status: 404,
      code: 'NOT_FOUND',
      message: 'Không tìm thấy hình ảnh cần xóa.',
    }
  }

  return { ok: true, deletedId: id }
}
