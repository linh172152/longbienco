'use client'

import { useCallback, useEffect, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { SEASONAL_STORAGE_SYNC_KEY } from '@/shared/constants/seasonal-theme'
import type {
  ActiveSeasonalEffect,
  SeasonalScheduleSummary,
  SeasonalSettings,
  SeasonalTestMode,
} from '@/shared/types'

interface SeasonalControlPanelProps {
  labels: {
    readonly seasonalHeading: string
    readonly seasonalSub: string
    readonly seasonalActiveLabel: string
    readonly seasonalNone: string
    readonly seasonalChristmas: string
    readonly seasonalTet: string
    readonly seasonalTestHeading: string
    readonly seasonalTestOff: string
    readonly seasonalTestChristmas: string
    readonly seasonalTestTet: string
    readonly seasonalChristmasDesc: string
    readonly seasonalTetDesc: string
    readonly seasonalAutoHeading: string
    readonly seasonalAutoTitle: string
    readonly seasonalAutoHint: string
    readonly seasonalChristmasScheduleLabel: string
    readonly seasonalTetScheduleLabel: string
    readonly seasonalSaveSuccess: string
    readonly seasonalAutoDisabledHint: string
    readonly seasonalLoadError: string
    readonly seasonalRetry: string
  }
}

function ToggleSwitch({
  checked,
  disabled,
  onClick,
  ariaLabel,
  activeColor = 'bg-obsidian',
}: {
  checked: boolean
  disabled?: boolean
  onClick: () => void
  ariaLabel: string
  activeColor?: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className="group -my-2 inline-flex min-h-11 min-w-13 shrink-0 items-center justify-center rounded-full cursor-pointer disabled:cursor-not-allowed"
    >
      <span
        className={`relative inline-flex h-7 w-13 items-center rounded-full p-1 transition ${
          disabled
            ? 'bg-hairline opacity-60'
            : checked
              ? activeColor
              : 'bg-hairline-strong group-hover:bg-ink-muted'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-surface shadow-xs transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  )
}

export function SeasonalControlPanel({ labels }: SeasonalControlPanelProps) {
  const [loaded, setLoaded] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)
  const [settings, setSettings] = useState<SeasonalSettings>({
    testMode: 'off',
    autoSchedule: false,
    updatedAt: '',
  })
  const [activeEffect, setActiveEffect] = useState<ActiveSeasonalEffect>('none')
  const [schedule, setSchedule] = useState<SeasonalScheduleSummary>({
    christmasRange: '',
    tetRange: '',
  })
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)

  const loadSettings = useCallback(async () => {
    setLoadFailed(false)
    const res = await apiClient.fetchSeasonalStatus()
    if (!res.ok) {
      setLoadFailed(true)
      setLoaded(true)
      return
    }
    setSettings(res.settings)
    setActiveEffect(res.activeEffect)
    setSchedule(res.schedule)
    setLoaded(true)
  }, [])

  useEffect(() => {
    void loadSettings()
  }, [loadSettings])

  const updateSeasonal = async (nextTestMode: SeasonalTestMode, nextAutoSchedule: boolean) => {
    setSaving(true)
    setFeedback(null)
    const res = await apiClient.updateSeasonalSettings({
      testMode: nextTestMode,
      autoSchedule: nextTestMode === 'off' ? nextAutoSchedule : false,
    })
    setSaving(false)

    if (!res.ok) {
      setFeedback({ kind: 'error', text: res.message })
      return
    }

    setSettings(res.settings)
    setActiveEffect(res.activeEffect)
    setSchedule(res.schedule)
    setFeedback({ kind: 'success', text: labels.seasonalSaveSuccess })
    try {
      window.localStorage.setItem(SEASONAL_STORAGE_SYNC_KEY, String(Date.now()))
      window.dispatchEvent(
        new CustomEvent(SEASONAL_STORAGE_SYNC_KEY, { detail: res.activeEffect }),
      )
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }

  if (!loaded || loadFailed) {
    return (
      <section className="max-w-5xl border border-hairline bg-surface p-6 sm:p-8">
        {loadFailed ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm font-medium text-vermilion">
              {labels.seasonalLoadError}
            </p>
            <button
              type="button"
              onClick={() => void loadSettings()}
              className="border border-obsidian px-4 py-2 text-xs font-semibold text-ink transition hover:bg-obsidian hover:text-on-dark cursor-pointer"
            >
              {labels.seasonalRetry}
            </button>
          </div>
        ) : (
          <p className="text-sm text-ink-secondary">...</p>
        )}
      </section>
    )
  }

  const isChristmasTest = settings.testMode === 'christmas'
  const isTetTest = settings.testMode === 'tet'
  const isAnyTestOn = settings.testMode !== 'off'

  const activeBadge =
    activeEffect === 'christmas'
      ? {
          label: labels.seasonalChristmas,
          cls: 'border-obsidian bg-canvas text-ink',
        }
      : activeEffect === 'tet'
        ? {
            label: labels.seasonalTet,
            cls: 'border-vermilion-border bg-vermilion-soft text-vermilion',
          }
        : {
            label: labels.seasonalNone,
            cls: 'border-hairline bg-canvas text-ink-secondary',
          }

  return (
    <section className="max-w-5xl border border-hairline bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-ink">{labels.seasonalHeading}</h2>
          <p className="mt-1 text-sm text-ink-secondary">{labels.seasonalSub}</p>
        </div>
        <span className={`border px-3.5 py-1.5 text-xs font-bold ${activeBadge.cls}`}>
          {activeBadge.label}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {/* 1. Test Christmas */}
        <div
          className={`flex flex-col justify-between gap-4 border p-5 transition ${
            isChristmasTest ? 'border-obsidian bg-canvas' : 'border-hairline bg-surface'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] font-bold tracking-wider text-ink uppercase">
                {labels.seasonalTestHeading}
              </p>
              <h3 className="mt-1 text-base font-bold text-ink">{labels.seasonalTestChristmas}</h3>
            </div>
            <ToggleSwitch
              checked={isChristmasTest}
              disabled={saving}
              activeColor="bg-obsidian"
              ariaLabel={labels.seasonalTestChristmas}
              onClick={() => void updateSeasonal(isChristmasTest ? 'off' : 'christmas', false)}
            />
          </div>
          <p className="text-xs leading-relaxed text-ink-secondary">{labels.seasonalChristmasDesc}</p>
        </div>

        {/* 2. Test Tet */}
        <div
          className={`flex flex-col justify-between gap-4 border p-5 transition ${
            isTetTest ? 'border-vermilion bg-vermilion-soft/70' : 'border-hairline bg-surface'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] font-bold tracking-wider text-vermilion uppercase">
                {labels.seasonalTestHeading}
              </p>
              <h3 className="mt-1 text-base font-bold text-ink">{labels.seasonalTestTet}</h3>
            </div>
            <ToggleSwitch
              checked={isTetTest}
              disabled={saving}
              activeColor="bg-vermilion"
              ariaLabel={labels.seasonalTestTet}
              onClick={() => void updateSeasonal(isTetTest ? 'off' : 'tet', false)}
            />
          </div>
          <p className="text-xs leading-relaxed text-ink-secondary">{labels.seasonalTetDesc}</p>
        </div>

        {/* 3. Auto Schedule (locked whenever either Test switch is ON) */}
        <div
          className={`flex flex-col justify-between gap-4 border p-5 transition ${
            isAnyTestOn
              ? 'border-dashed border-hairline-strong bg-recessed/70 opacity-80'
              : settings.autoSchedule
                ? 'border-success bg-success-soft/70'
                : 'border-hairline bg-surface'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] font-bold tracking-wider text-success uppercase">
                {labels.seasonalAutoHeading}
              </p>
              <h3 className="mt-1 text-base font-bold text-ink">{labels.seasonalAutoTitle}</h3>
            </div>
            <ToggleSwitch
              checked={settings.autoSchedule && !isAnyTestOn}
              disabled={saving || isAnyTestOn}
              activeColor="bg-success"
              ariaLabel={labels.seasonalAutoTitle}
              onClick={() => void updateSeasonal('off', !settings.autoSchedule)}
            />
          </div>
          <div className="space-y-1 text-xs leading-relaxed text-ink-secondary">
            {isAnyTestOn ? (
              <p className="font-semibold text-vermilion">{labels.seasonalAutoDisabledHint}</p>
            ) : (
              <>
                <p>
                  • {labels.seasonalChristmasScheduleLabel}{' '}
                  <strong className="font-mono-tech text-ink">{schedule.christmasRange}</strong>
                </p>
                <p>
                  • {labels.seasonalTetScheduleLabel}{' '}
                  <strong className="font-mono-tech text-ink">{schedule.tetRange}</strong>
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`mt-5 border-l-4 px-4 py-3 text-xs font-medium ${
            feedback.kind === 'error'
              ? 'border-vermilion bg-vermilion-soft text-vermilion-hover'
              : 'border-success bg-success-soft text-success'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </section>
  )
}
