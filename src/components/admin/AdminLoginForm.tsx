'use client'

import Link from 'next/link'
import { useState } from 'react'
import { apiClient } from '@/client/api-client'
import { Icon } from '@/components/ui/Icon'
import { ROUTES } from '@/shared/constants/routes'
import { localePath } from '@/shared/i18n/locale'
import type { CompanyInfo } from '@/shared/types'

interface AdminLoginFormProps {
  company: CompanyInfo
  configured: boolean
  onAuthenticated: () => void
  labels: {
    readonly brandSubtitle: string
    readonly backToSite: string
    readonly loginTitle: string
    readonly loginSub: string
    readonly notConfiguredTitle: string
    readonly notConfiguredText: string
    readonly passwordLabel: string
    readonly passwordPlaceholder: string
    readonly showPassword: string
    readonly hidePassword: string
    readonly loginSubmit: string
    readonly loggingIn: string
  }
}

export function AdminLoginForm({
  company,
  configured,
  onAuthenticated,
  labels,
}: AdminLoginFormProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const res = await apiClient.loginAdmin(password)
    setSubmitting(false)

    if (!res.ok) {
      setError(res.message)
      return
    }
    onAuthenticated()
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-obsidian px-5 py-16 text-on-dark blueprint-grid-dark">
      <div className="w-full max-w-md border border-hairline-dark bg-surface text-ink">
        <div className="border-b-2 border-vermilion bg-graphite px-7 py-6 text-on-dark">
          <div className="flex items-center gap-3">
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
        </div>

        <div className="p-7">
          <h1 className="font-display text-2xl font-bold text-ink">{labels.loginTitle}</h1>
          <p className="mt-1.5 text-sm text-ink-secondary">{labels.loginSub}</p>

          {!configured ? (
            <div role="alert" className="mt-6 border-l-4 border-vermilion bg-vermilion-soft p-4">
              <p className="text-sm font-bold text-vermilion-hover">{labels.notConfiguredTitle}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {labels.notConfiguredText}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <input
                type="text"
                name="username"
                autoComplete="username"
                defaultValue="admin"
                readOnly
                tabIndex={-1}
                aria-hidden="true"
                className="sr-only"
              />
              {error && (
                <div
                  role="alert"
                  className="border-l-4 border-vermilion bg-vermilion-soft px-4 py-3 text-xs font-medium text-vermilion-hover"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold tracking-wider text-ink uppercase"
                >
                  {labels.passwordLabel}
                </label>
                <div className="relative mt-2">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    placeholder={labels.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="field-input min-h-11 pr-11"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? labels.hidePassword : labels.showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <Icon name={showPassword ? 'eyeOff' : 'eye'} className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-vermilion px-5 py-3 text-sm font-semibold text-surface transition hover:bg-vermilion-hover disabled:opacity-60 cursor-pointer"
              >
                <Icon name="shield" className="h-4 w-4" />
                <span>{submitting ? labels.loggingIn : labels.loginSubmit}</span>
              </button>
            </form>
          )}

          <div className="mt-6 border-t border-hairline pt-4">
            <Link
              href={localePath('vi', ROUTES.home)}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-ink-muted hover:text-ink"
            >
              <span>← {labels.backToSite}</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
