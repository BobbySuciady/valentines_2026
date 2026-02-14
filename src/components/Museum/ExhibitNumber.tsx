import clsx from 'clsx'

interface ExhibitNumberProps {
  number: number
  className?: string
}

export function ExhibitNumber({ number, className }: ExhibitNumberProps) {
  return (
    <div className={clsx('relative inline-flex items-center justify-center', className)} style={{ width: 32, height: 30 }}>
      {/* Heart-shaped badge */}
      <svg viewBox="0 0 32 30" className="absolute inset-0" aria-hidden="true">
        <path
          d="M16 28 C16 28 2 18 2 10 C2 5 6 2 10 5 C12 7 14 8 16 10 C18 8 20 7 22 5 C26 2 30 5 30 10 C30 18 16 28 16 28Z"
          fill="var(--color-accent)"
        />
      </svg>
      <span className="relative z-10 font-[var(--font-body)] text-[10px] font-semibold tracking-wider text-white" style={{ marginTop: -2 }}>
        {String(number).padStart(2, '0')}
      </span>
    </div>
  )
}
