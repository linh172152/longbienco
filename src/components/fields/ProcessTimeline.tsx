import type { WorkStep } from '@/shared/types'

interface ProcessTimelineProps {
  heading: string
  steps: readonly WorkStep[]
}

export function ProcessTimeline({ heading, steps }: ProcessTimelineProps) {
  return (
    <section className="border border-hairline bg-surface p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{heading}</h2>
      <ol className="mt-5 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <li key={step.title} className="flex flex-col justify-between bg-canvas p-4">
            <span className="font-mono-tech text-xs font-semibold text-vermilion">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className="mt-3.5">
              <h3 className="font-display text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
