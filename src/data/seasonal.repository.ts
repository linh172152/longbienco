import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { getServerEnv, type ServerEnv } from '@/shared/config/env'
import { STORAGE_PATHS } from '@/shared/constants/limits'
import type { SeasonalSettings } from '@/shared/types'

export interface SeasonalRepository {
  read(): Promise<Partial<SeasonalSettings> | null>
  write(settings: SeasonalSettings): Promise<SeasonalSettings>
}

function getLocalFile(cwd = process.cwd()) {
  const dir = path.resolve(cwd, STORAGE_PATHS.localDataDir)
  return { dir, file: path.resolve(dir, STORAGE_PATHS.localSeasonalFile) }
}

export function createSeasonalRepository(
  env: ServerEnv = getServerEnv(),
  cwd = process.cwd(),
): SeasonalRepository {
  const readKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_ANON_KEY
  const sb =
    env.SUPABASE_URL && readKey
      ? {
          url: env.SUPABASE_URL,
          readKey,
          writeKey: env.SUPABASE_SERVICE_ROLE_KEY ?? null,
        }
      : null
  const local = getLocalFile(cwd)

  return {
    async read(): Promise<Partial<SeasonalSettings> | null> {
      if (sb) {
        const res = await fetch(
          `${sb.url}/rest/v1/${STORAGE_PATHS.supabaseSettingsTable}?key=eq.${STORAGE_PATHS.supabaseSeasonalKey}&select=value,updated_at`,
          {
            headers: { apikey: sb.readKey, Authorization: `Bearer ${sb.readKey}` },
            cache: 'no-store',
          },
        )
        if (!res.ok) return null
        const rows = (await res.json()) as { value?: Partial<SeasonalSettings>; updated_at?: string }[]
        if (rows.length === 0 || !rows[0].value) return null
        return {
          ...rows[0].value,
          updatedAt: rows[0].updated_at ?? rows[0].value.updatedAt,
        }
      }

      try {
        const raw = await readFile(local.file, 'utf-8')
        return JSON.parse(raw) as Partial<SeasonalSettings>
      } catch {
        return null
      }
    },

    async write(settings: SeasonalSettings): Promise<SeasonalSettings> {
      if (sb) {
        if (!sb.writeKey) {
          throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY to save seasonal settings.')
        }
        const res = await fetch(`${sb.url}/rest/v1/${STORAGE_PATHS.supabaseSettingsTable}`, {
          method: 'POST',
          headers: {
            apikey: sb.writeKey,
            Authorization: `Bearer ${sb.writeKey}`,
            'Content-Type': 'application/json',
            Prefer: 'resolution=merge-duplicates,return=representation',
          },
          body: JSON.stringify({
            key: STORAGE_PATHS.supabaseSeasonalKey,
            value: settings,
            updated_at: settings.updatedAt,
          }),
        })
        if (!res.ok) {
          throw new Error('Failed to save seasonal settings to cloud database.')
        }
        return settings
      }

      await mkdir(local.dir, { recursive: true })
      await writeFile(local.file, JSON.stringify(settings, null, 2), 'utf-8')
      return settings
    },
  }
}
