import { mkdir, readFile, realpath, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { getServerEnv, type ServerEnv } from '@/shared/config/env'
import { STORAGE_PATHS } from '@/shared/constants/limits'
import type { GalleryCategory, GalleryItem, StorageMode } from '@/shared/types'

interface SupabaseGalleryRow {
  id: string
  category: GalleryCategory
  title_vi: string
  title_en: string
  note_vi: string
  note_en: string
  image_url: string
  created_at: string
}

export interface GalleryRepository {
  getStorageMode(): StorageMode
  listCustomItems(category?: GalleryCategory): Promise<GalleryItem[]>
  createItem(input: {
    id: string
    category: GalleryCategory
    titleVi: string
    titleEn: string
    noteVi: string
    noteEn: string
    buffer: Buffer
    ext: 'jpg' | 'png' | 'webp'
    mime: string
    createdAt: string
  }): Promise<GalleryItem>
  deleteItem(id: string): Promise<boolean>
}

function getLocalPaths(cwd = process.cwd()) {
  const dataDir = path.resolve(cwd, STORAGE_PATHS.localDataDir)
  const dataFile = path.resolve(dataDir, STORAGE_PATHS.localGalleryFile)
  const uploadDir = path.resolve(cwd, ...STORAGE_PATHS.localUploadRelativeSegments)
  return { dataDir, dataFile, uploadDir }
}

function getSupabaseConfig(env: ServerEnv) {
  if (!env.SUPABASE_URL) return null
  const readKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_ANON_KEY
  if (!readKey) return null
  return {
    url: env.SUPABASE_URL,
    readKey,
    writeKey: env.SUPABASE_SERVICE_ROLE_KEY ?? null,
    bucket: env.SUPABASE_GALLERY_BUCKET,
  }
}

async function readLocalItems(dataFile: string): Promise<GalleryItem[]> {
  try {
    const raw = await readFile(dataFile, 'utf-8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as GalleryItem[]) : []
  } catch {
    return []
  }
}

async function writeLocalItems(dataDir: string, dataFile: string, items: GalleryItem[]): Promise<void> {
  await mkdir(dataDir, { recursive: true })
  await writeFile(dataFile, JSON.stringify(items, null, 2), 'utf-8')
}

async function safeUnlinkWithinUploadRoot(uploadDir: string, imageUrl: string): Promise<void> {
  if (!imageUrl.startsWith(STORAGE_PATHS.localUploadPublicPrefix)) return
  const filename = path.basename(imageUrl)
  if (!filename || filename !== imageUrl.slice(STORAGE_PATHS.localUploadPublicPrefix.length)) return

  const resolvedRoot = await realpath(uploadDir).catch(() => path.resolve(uploadDir))
  const candidate = path.resolve(resolvedRoot, filename)
  const rootPrefix = resolvedRoot.endsWith(path.sep) ? resolvedRoot : `${resolvedRoot}${path.sep}`
  if (!candidate.startsWith(rootPrefix)) return

  const resolvedCandidate = await realpath(candidate).catch(() => null)
  if (!resolvedCandidate || !resolvedCandidate.startsWith(rootPrefix)) return
  await unlink(resolvedCandidate).catch(() => undefined)
}

function mapSupabaseRow(row: SupabaseGalleryRow): GalleryItem {
  return {
    id: row.id,
    category: row.category,
    titleVi: row.title_vi,
    titleEn: row.title_en,
    noteVi: row.note_vi,
    noteEn: row.note_en,
    imageUrl: row.image_url,
    createdAt: row.created_at,
  }
}

export function createGalleryRepository(
  env: ServerEnv = getServerEnv(),
  cwd = process.cwd(),
): GalleryRepository {
  const sb = getSupabaseConfig(env)
  const local = getLocalPaths(cwd)

  return {
    getStorageMode(): StorageMode {
      return sb ? 'supabase' : 'local'
    },

    async listCustomItems(category?: GalleryCategory): Promise<GalleryItem[]> {
      if (sb) {
        const query = new URLSearchParams({
          select: 'id,category,title_vi,title_en,note_vi,note_en,image_url,created_at',
          order: 'created_at.desc',
        })
        if (category) query.set('category', `eq.${category}`)

        const res = await fetch(`${sb.url}/rest/v1/${STORAGE_PATHS.supabaseGalleryTable}?${query.toString()}`, {
          headers: {
            apikey: sb.readKey,
            Authorization: `Bearer ${sb.readKey}`,
          },
          cache: 'no-store',
        })
        if (!res.ok) {
          throw new Error('Failed to load gallery items from cloud storage.')
        }
        const rows = (await res.json()) as SupabaseGalleryRow[]
        return rows.map(mapSupabaseRow)
      }

      const items = await readLocalItems(local.dataFile)
      const filtered = category ? items.filter((item) => item.category === category) : items
      return filtered.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    },

    async createItem(input): Promise<GalleryItem> {
      const filename = `${input.category}-${input.id}.${input.ext}`

      if (sb) {
        if (!sb.writeKey) {
          throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY for cloud uploads.')
        }
        const uploadRes = await fetch(`${sb.url}/storage/v1/object/${sb.bucket}/${filename}`, {
          method: 'POST',
          headers: {
            apikey: sb.writeKey,
            Authorization: `Bearer ${sb.writeKey}`,
            'Content-Type': input.mime,
            'x-upsert': 'false',
          },
          body: new Uint8Array(input.buffer),
        })
        if (!uploadRes.ok) {
          throw new Error('Failed to upload image to cloud storage.')
        }

        const imageUrl = `${sb.url}/storage/v1/object/public/${sb.bucket}/${filename}`
        const insertRes = await fetch(`${sb.url}/rest/v1/${STORAGE_PATHS.supabaseGalleryTable}`, {
          method: 'POST',
          headers: {
            apikey: sb.writeKey,
            Authorization: `Bearer ${sb.writeKey}`,
            'Content-Type': 'application/json',
            Prefer: 'return=representation',
          },
          body: JSON.stringify({
            id: input.id,
            category: input.category,
            title_vi: input.titleVi,
            title_en: input.titleEn,
            note_vi: input.noteVi,
            note_en: input.noteEn,
            image_url: imageUrl,
            created_at: input.createdAt,
          }),
        })
        if (!insertRes.ok) {
          await fetch(`${sb.url}/storage/v1/object/${sb.bucket}/${filename}`, {
            method: 'DELETE',
            headers: { apikey: sb.writeKey, Authorization: `Bearer ${sb.writeKey}` },
          }).catch(() => undefined)
          throw new Error('Failed to save gallery metadata to cloud database.')
        }
        const rows = (await insertRes.json()) as SupabaseGalleryRow[]
        return mapSupabaseRow(rows[0])
      }

      await mkdir(local.uploadDir, { recursive: true })
      const targetPath = path.resolve(local.uploadDir, filename)
      await writeFile(targetPath, input.buffer)

      const newItem: GalleryItem = {
        id: input.id,
        category: input.category,
        titleVi: input.titleVi,
        titleEn: input.titleEn,
        noteVi: input.noteVi,
        noteEn: input.noteEn,
        imageUrl: `${STORAGE_PATHS.localUploadPublicPrefix}${filename}`,
        createdAt: input.createdAt,
      }
      const existing = await readLocalItems(local.dataFile)
      await writeLocalItems(local.dataDir, local.dataFile, [newItem, ...existing])
      return newItem
    },

    async deleteItem(id: string): Promise<boolean> {
      if (sb) {
        if (!sb.writeKey) {
          throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY for cloud deletion.')
        }
        const findRes = await fetch(
          `${sb.url}/rest/v1/${STORAGE_PATHS.supabaseGalleryTable}?id=eq.${encodeURIComponent(id)}&select=id,image_url`,
          {
            headers: { apikey: sb.writeKey, Authorization: `Bearer ${sb.writeKey}` },
            cache: 'no-store',
          },
        )
        if (!findRes.ok) throw new Error('Failed to locate gallery item.')
        const rows = (await findRes.json()) as { id: string; image_url: string }[]
        if (rows.length === 0) return false

        const delRes = await fetch(
          `${sb.url}/rest/v1/${STORAGE_PATHS.supabaseGalleryTable}?id=eq.${encodeURIComponent(id)}`,
          {
            method: 'DELETE',
            headers: { apikey: sb.writeKey, Authorization: `Bearer ${sb.writeKey}` },
          },
        )
        if (!delRes.ok) throw new Error('Failed to delete gallery item from database.')

        const publicMarker = `/storage/v1/object/public/${sb.bucket}/`
        const markerIndex = rows[0].image_url.indexOf(publicMarker)
        if (markerIndex !== -1) {
          const objectPath = rows[0].image_url.slice(markerIndex + publicMarker.length)
          await fetch(`${sb.url}/storage/v1/object/${sb.bucket}/${objectPath}`, {
            method: 'DELETE',
            headers: { apikey: sb.writeKey, Authorization: `Bearer ${sb.writeKey}` },
          }).catch(() => undefined)
        }
        return true
      }

      const existing = await readLocalItems(local.dataFile)
      const target = existing.find((item) => item.id === id)
      if (!target) return false

      const next = existing.filter((item) => item.id !== id)
      await writeLocalItems(local.dataDir, local.dataFile, next)
      await safeUnlinkWithinUploadRoot(local.uploadDir, target.imageUrl)
      return true
    },
  }
}
