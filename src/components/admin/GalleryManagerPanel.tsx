'use client'

import { useEffect, useRef, useState } from 'react'
import { apiClient } from '@/client/api-client'
import { Icon } from '@/components/ui/Icon'
import { SafeImage } from '@/components/ui/SafeImage'
import type { GalleryCategory, GalleryItem, StorageMode } from '@/shared/types'

interface GalleryManagerPanelProps {
  labels: {
    readonly storageLabel: string
    readonly storageSupabase: string
    readonly storageLocal: string
    readonly uploadHeading: string
    readonly categoryLabel: string
    readonly categoryArch: string
    readonly categoryInterior: string
    readonly titleViLabel: string
    readonly titleEnLabel: string
    readonly noteViLabel: string
    readonly noteEnLabel: string
    readonly fileLabel: string
    readonly uploadSubmit: string
    readonly uploading: string
    readonly uploadSuccess: string
    readonly filterAll: string
    readonly deleteButton: string
    readonly confirmDelete: string
    readonly cancelDelete: string
    readonly defaultBadge: string
    readonly emptyGallery: string
  }
}

export function GalleryManagerPanel({ labels }: GalleryManagerPanelProps) {
  const [items, setItems] = useState<readonly GalleryItem[]>([])
  const [storageMode, setStorageMode] = useState<StorageMode>('local')
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all')
  const [loading, setLoading] = useState(true)

  const [category, setCategory] = useState<GalleryCategory>('kien-truc')
  const [titleVi, setTitleVi] = useState('')
  const [titleEn, setTitleEn] = useState('')
  const [noteVi, setNoteVi] = useState('')
  const [noteEn, setNoteEn] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const [uploading, setUploading] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadGallery = async () => {
    setLoading(true)
    const res = await apiClient.fetchGallery()
    if (res.ok) {
      setItems(res.items)
      setStorageMode(res.storageMode)
    }
    setLoading(false)
  }

  useEffect(() => {
    void loadGallery()
  }, [])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null
    setFile(selected)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(selected ? URL.createObjectURL(selected) : null)
  }

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback(null)
    if (!file) return

    const formData = new FormData()
    formData.set('category', category)
    formData.set('titleVi', titleVi)
    formData.set('titleEn', titleEn)
    formData.set('noteVi', noteVi)
    formData.set('noteEn', noteEn)
    formData.set('file', file)

    setUploading(true)
    const res = await apiClient.uploadGalleryItem(formData)
    setUploading(false)

    if (!res.ok) {
      setFeedback({ kind: 'error', text: res.message })
      return
    }

    setTitleVi('')
    setTitleEn('')
    setNoteVi('')
    setNoteEn('')
    setFile(null)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    setFeedback({ kind: 'success', text: labels.uploadSuccess })
    await loadGallery()
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    setFeedback(null)
    const res = await apiClient.deleteGalleryItem(id)
    setDeletingId(null)
    setPendingDeleteId(null)

    if (!res.ok) {
      setFeedback({ kind: 'error', text: res.message })
      return
    }
    await loadGallery()
  }

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.category === filter)

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left 5 cols: Upload Form */}
      <form
        onSubmit={handleUpload}
        className="border border-hairline bg-surface p-6 lg:col-span-5 lg:self-start"
      >
        <div className="flex items-center justify-between gap-2 border-b border-hairline pb-4">
          <h2 className="font-display text-lg font-bold text-ink">{labels.uploadHeading}</h2>
          <span className="border border-hairline bg-canvas px-2.5 py-1 font-mono-tech text-[11px] font-medium text-ink">
            {labels.storageLabel}:{' '}
            <strong className="text-vermilion">
              {storageMode === 'supabase' ? labels.storageSupabase : labels.storageLocal}
            </strong>
          </span>
        </div>

        {feedback && (
          <div
            role={feedback.kind === 'error' ? 'alert' : 'status'}
            className={`mt-4 border-l-4 px-4 py-3 text-xs font-medium ${
              feedback.kind === 'error'
                ? 'border-vermilion bg-vermilion-soft text-vermilion-hover'
                : 'border-success bg-success-soft text-success'
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="gallery-category" className="block text-xs font-semibold uppercase tracking-wider text-ink">
              {labels.categoryLabel}
            </label>
            <select
              id="gallery-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="field-input mt-1.5 min-h-11"
            >
              <option value="kien-truc">{labels.categoryArch}</option>
              <option value="noi-ngoai-that">{labels.categoryInterior}</option>
            </select>
          </div>

          <div>
            <label htmlFor="gallery-title-vi" className="block text-xs font-semibold uppercase tracking-wider text-ink">
              {labels.titleViLabel}
            </label>
            <input
              id="gallery-title-vi"
              required
              minLength={2}
              value={titleVi}
              onChange={(e) => setTitleVi(e.target.value)}
              className="field-input mt-1.5 min-h-11"
            />
          </div>

          <div>
            <label htmlFor="gallery-title-en" className="block text-xs font-semibold uppercase tracking-wider text-ink">
              {labels.titleEnLabel}
            </label>
            <input
              id="gallery-title-en"
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              className="field-input mt-1.5 min-h-11"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gallery-note-vi" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                {labels.noteViLabel}
              </label>
              <input
                id="gallery-note-vi"
                value={noteVi}
                onChange={(e) => setNoteVi(e.target.value)}
                className="field-input mt-1.5 min-h-11"
              />
            </div>
            <div>
              <label htmlFor="gallery-note-en" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                {labels.noteEnLabel}
              </label>
              <input
                id="gallery-note-en"
                value={noteEn}
                onChange={(e) => setNoteEn(e.target.value)}
                className="field-input mt-1.5 min-h-11"
              />
            </div>
          </div>

          <div>
            <label htmlFor="gallery-file" className="block text-xs font-semibold uppercase tracking-wider text-ink">
              {labels.fileLabel}
            </label>
            <input
              ref={fileInputRef}
              id="gallery-file"
              type="file"
              required
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="field-input mt-1.5 min-h-11 text-xs"
            />
          </div>

          {previewUrl && (
            <div className="overflow-hidden border border-hairline bg-canvas p-2">
              <img src={previewUrl} alt={titleVi || labels.uploadHeading} className="max-h-48 w-full object-cover" />
            </div>
          )}

          <button
            type="submit"
            disabled={uploading || !file}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-vermilion px-5 py-3 text-sm font-semibold text-surface transition hover:bg-vermilion-hover disabled:opacity-50 cursor-pointer"
          >
            <Icon name="upload" className="h-4 w-4" />
            <span>{uploading ? labels.uploading : labels.uploadSubmit}</span>
          </button>
        </div>
      </form>

      {/* Right 7 cols: Existing Gallery Grid */}
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border border-hairline bg-surface p-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: labels.filterAll },
                { key: 'kien-truc', label: labels.categoryArch },
                { key: 'noi-ngoai-that', label: labels.categoryInterior },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`min-h-9 px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  filter === tab.key
                    ? 'bg-obsidian text-on-dark'
                    : 'border border-hairline bg-canvas text-ink-secondary hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="font-mono-tech text-xs text-ink-muted">{filteredItems.length}</span>
        </div>

        {loading ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="h-56 animate-pulse border border-hairline bg-surface" />
            <div className="h-56 animate-pulse border border-hairline bg-surface" />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-4 border border-hairline bg-surface p-8 text-center text-sm text-ink-muted">
            {labels.emptyGallery}
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {filteredItems.map((item) => (
              <article key={item.id} className="flex flex-col border border-hairline bg-surface">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <SafeImage src={item.imageUrl} alt={item.titleVi} className="h-full w-full object-cover" />
                  <span className="absolute left-3 top-3 bg-obsidian/90 px-2 py-0.5 font-mono-tech text-[10px] text-on-dark">
                    {item.category === 'kien-truc' ? labels.categoryArch : labels.categoryInterior}
                  </span>
                  {item.isDefault && (
                    <span className="absolute right-3 top-3 bg-vermilion px-2 py-0.5 font-mono-tech text-[10px] text-surface">
                      {labels.defaultBadge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-display text-sm font-bold text-ink">{item.titleVi}</h3>
                    {item.noteVi && <p className="mt-1 text-xs text-ink-secondary">{item.noteVi}</p>}
                  </div>
                  {!item.isDefault && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-hairline pt-3">
                      {pendingDeleteId === item.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            className="border border-hairline px-3 py-1.5 text-xs font-medium text-ink cursor-pointer"
                          >
                            {labels.cancelDelete}
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => void handleDelete(item.id)}
                            className="bg-vermilion px-3 py-1.5 text-xs font-semibold text-surface hover:bg-vermilion-hover disabled:opacity-50 cursor-pointer"
                          >
                            {labels.confirmDelete}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(item.id)}
                          className="inline-flex items-center gap-1.5 border border-vermilion-border bg-vermilion-soft px-3 py-1.5 text-xs font-semibold text-vermilion hover:bg-vermilion hover:text-surface cursor-pointer"
                        >
                          <Icon name="trash" className="h-3.5 w-3.5" />
                          <span>{labels.deleteButton}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
