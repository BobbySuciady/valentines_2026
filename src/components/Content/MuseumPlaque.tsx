import clsx from 'clsx'

interface MuseumPlaqueProps {
  title?: string
  description?: string
  date?: string
  className?: string
}

export function MuseumPlaque({ title, description, date, className }: MuseumPlaqueProps) {
  return (
    <div
      className={clsx(
        'mx-auto min-w-[320px] max-w-md rounded-xl border border-[var(--color-accent-light)] bg-white/80 px-6 py-4 text-center shadow-sm backdrop-blur-sm',
        className,
      )}
    >
      {date && (
        <p className="mb-0.5 font-[var(--font-body)] text-[13px] tracking-[0.2em] text-[var(--color-accent)] uppercase">
          {date}
        </p>
      )}
      {title && (
        <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--color-text-primary)]">
          {title}
        </h3>
      )}
      {description && (
        <p className="mt-3 font-[var(--font-body)] text-sm text-[var(--color-text-primary)] leading-relaxed opacity-70">
          {description}
        </p>
      )}
    </div>
  )
}
