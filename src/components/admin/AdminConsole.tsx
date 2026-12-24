'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import { AdminLoginForm } from './AdminLoginForm'
import { GalleryManagerPanel } from './GalleryManagerPanel'
import { SeasonalControlPanel } from './SeasonalControlPanel'
import type { CompanyInfo } from '@/shared/types'
import type { AppDictionary } from '@/shared/i18n/dictionaries'

interface AdminConsoleProps {
  company: CompanyInfo
  labels: AppDictionary['admin']
  loadingLabel: string
}

export function AdminConsole({ company, labels, loadingLabel }: AdminConsoleProps) {
  const [checked, setChecked] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [configured, setConfigured] = useState(true)
  const [activeTab, setActiveTab] = useState<'gallery' | 'seasonal'>('gallery')

  useEffect(() => {
    apiClient.checkAdminSession().then((res) => {
      if (res.ok) {
        setAuthenticated(res.authenticated)
        setConfigured(res.configured)
      }
      setChecked(true)
    })
  }, [])

  const handleLogout = async () => {
    await apiClient.logoutAdmin()
    setAuthenticated(false)
  }

  if (!checked) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-obsidian text-on-dark">
        <span className="font-mono-tech text-xs tracking-[0.2em] uppercase">{loadingLabel}</span>
      </div>
    )
  }

  if (!authenticated) {
    return (
      <AdminLoginForm
        company={company}
        configured={configured}
        onAuthenticated={() => setAuthenticated(true)}
        labels={labels}
      />
    )
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="border-b-2 border-vermilion bg-obsidian text-on-dark">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center bg-surface p-1">
              <img src={company.logo} alt={company.name} className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-[0.04em]">{company.displayName}</p>
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-on-dark-muted uppercase">
                {labels.brandSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={localePath('vi', ROUTES.home)}
              className="border border-hairline-dark px-4 py-2 text-xs font-medium text-on-dark transition hover:border-on-dark"
            >
              {labels.backToSite}
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="bg-vermilion px-4 py-2 text-xs font-semibold text-surface transition hover:bg-vermilion-hover cursor-pointer"
            >
              {labels.logout}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] px-5 py-10 sm:px-8 lg:px-12">
        <div role="tablist" className="mb-8 inline-flex border border-hairline bg-surface">
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'gallery'}
            onClick={() => setActiveTab('gallery')}
            className={`min-h-11 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
              activeTab === 'gallery'
                ? 'bg-obsidian text-on-dark'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {labels.tabGallery}
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'seasonal'}
            onClick={() => setActiveTab('seasonal')}
            className={`min-h-11 border-l border-hairline px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
              activeTab === 'seasonal'
                ? 'bg-obsidian text-on-dark'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {labels.tabSeasonal}
          </button>
        </div>

        {activeTab === 'gallery' ? (
          <GalleryManagerPanel labels={labels} />
        ) : (
          <SeasonalControlPanel labels={labels} />
        )}
      </main>
    </div>
  )
}
