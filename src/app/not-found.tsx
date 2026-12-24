import Link from 'next/link'
import { DEFAULT_LOCALE, localePath } from '@/shared/i18n/locale'
import { getDictionary } from '@/shared/i18n/dictionaries'

export default function NotFoundPage() {
  const t = getDictionary(DEFAULT_LOCALE)
  return (
    <main className="flex min-h-dvh items-center justify-center bg-obsidian px-6 py-24 text-on-dark blueprint-grid-dark">
      <div className="w-full max-w-xl border border-hairline-dark bg-graphite p-10 sm:p-14">
        <p className="font-mono-tech text-xs tracking-[0.22em] text-vermilion uppercase">
          ERROR · {t.notFound.code}
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-on-dark sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-on-dark-muted">{t.notFound.text}</p>
        <div className="mt-8 border-t border-hairline-dark pt-6">
          <Link
            href={localePath(DEFAULT_LOCALE, '/')}
            className="inline-flex min-h-11 items-center gap-2 bg-vermilion px-6 py-3 text-sm font-semibold text-surface transition hover:bg-vermilion-hover"
          >
            {t.notFound.backHome}
          </Link>
        </div>
      </div>
    </main>
  )
}
