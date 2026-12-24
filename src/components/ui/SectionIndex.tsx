interface SectionIndexProps {
  code: string
  tone?: 'light' | 'dark'
}

export function SectionIndex({ code, tone = 'light' }: SectionIndexProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="h-[2px] w-7 bg-vermilion" aria-hidden="true" />
      <span
        className={`font-mono-tech text-xs font-medium tracking-[0.18em] uppercase ${
          tone === 'dark' ? 'text-on-dark-muted' : 'text-ink-muted'
        }`}
      >
        {code}
      </span>
    </div>
  )
}
