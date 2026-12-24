import { mkdtemp, rm, stat } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { createGalleryRepository } from '@/data/gallery.repository'
import {
  detectImageFormat,
  listGallery,
  removeGalleryImage,
  uploadGalleryImage,
} from '@/services/gallery.service'
import { getServerEnv } from '@/shared/config/env'

const VALID_PNG = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
])
const VALID_JPG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01])
const VALID_WEBP = Buffer.from([
  0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
])

describe('gallery.service', () => {
  let tempDir: string | null = null

  afterEach(async () => {
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true })
      tempDir = null
    }
  })

  it('validates magic bytes and rejects unsupported or oversized payloads', () => {
    expect(detectImageFormat(VALID_PNG)).toEqual({ ext: 'png', mime: 'image/png' })
    expect(detectImageFormat(VALID_JPG)).toEqual({ ext: 'jpg', mime: 'image/jpeg' })
    expect(detectImageFormat(VALID_WEBP)).toEqual({ ext: 'webp', mime: 'image/webp' })
    expect(detectImageFormat(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>'))).toBeNull()
    expect(detectImageFormat(Buffer.alloc(5 * 1024 * 1024 + 1, 0xff))).toBeNull()
  })

  it('supports local upload, listing with defaults, EN fallback, and safe file deletion', async () => {
    tempDir = await mkdtemp(path.join(os.tmpdir(), 'lbc2-gallery-'))
    const repo = createGalleryRepository(getServerEnv({ NODE_ENV: 'test' }), tempDir)

    const uploaded = await uploadGalleryImage(
      {
        category: 'kien-truc',
        titleVi: 'Tòa nhà văn phòng Q1',
        noteVi: 'Mặt đứng kính kiến trúc',
        buffer: VALID_PNG,
      },
      repo,
    )
    expect(uploaded.ok).toBe(true)
    if (!uploaded.ok) return

    expect(uploaded.item.titleEn).toBe('Tòa nhà văn phòng Q1')
    expect(uploaded.item.noteEn).toBe('Mặt đứng kính kiến trúc')
    expect(uploaded.item.imageUrl).toMatch(/^\/uploads\/gallery\/kien-truc-[0-9a-f-]+\.png$/)

    const savedFile = path.join(tempDir, 'public', uploaded.item.imageUrl)
    await expect(stat(savedFile)).resolves.toBeTruthy()

    const listed = await listGallery('kien-truc', repo)
    expect(listed.storageMode).toBe('local')
    expect(listed.items[0].id).toBe(uploaded.item.id)
    expect(listed.items.length).toBe(4) // 1 custom + 3 default architecture items

    const defaultDel = await removeGalleryImage('default-kt-1', repo)
    expect(defaultDel.ok).toBe(false)
    if (!defaultDel.ok) expect(defaultDel.status).toBe(400)

    const removed = await removeGalleryImage(uploaded.item.id, repo)
    expect(removed).toEqual({ ok: true, deletedId: uploaded.item.id })
    await expect(stat(savedFile)).rejects.toThrow()
  })
})
