import clsx from 'clsx'

interface GoldFrameProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      className={clsx('absolute opacity-45', className)}
      aria-hidden="true"
    >
      {/* Curling vine */}
      <path
        d="M2 26 C2 26 2 14 8 8 C10 6 14 4 14 8 C14 4 18 6 20 8 C26 14 26 26 26 26"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Tiny heart bud */}
      <path
        d="M14 12 C14 12 11 9 11 7.5 C11 6 12.5 5 14 7 C15.5 5 17 6 17 7.5 C17 9 14 12 14 12Z"
        fill="var(--color-accent)"
        opacity="0.6"
      />
    </svg>
  )
}

export function GoldFrame({ children, size = 'md', className }: GoldFrameProps) {
  const sizeClasses = {
    sm: 'p-2.5 sm:p-3',
    md: 'p-3 sm:p-4',
    lg: 'p-4 sm:p-5',
  }

  return (
    <div
      className={clsx(
        'relative',
        sizeClasses[size],
        className,
      )}
    >
      {/* Outer frame border */}
      <div className="absolute inset-0 rounded-2xl border-[3px] border-[var(--color-accent-light)] bg-gradient-to-br from-white via-white to-[#FFF5F5] opacity-50 shadow-[0_4px_20px_rgba(240,98,146,0.15)]" />
      {/* Inner frame border (inset) */}
      <div className="absolute inset-[4px] rounded-xl border-2 border-[var(--color-accent-light)] opacity-35" />
      {/* Inner shadow for depth */}
      <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_12px_rgba(240,98,146,0.08)]" />
      {/* Background fill */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white via-white to-[#FFF5F5] -z-10" />

      {/* Corner flourishes */}
      <CornerFlourish className="-top-3 -left-3" />
      <CornerFlourish className="-top-3 -right-3 -scale-x-100" />
      <CornerFlourish className="-bottom-3 -left-3 -scale-y-100" />
      <CornerFlourish className="-bottom-3 -right-3 -scale-x-100 -scale-y-100" />

      {/* Content */}
      <div className="relative overflow-hidden rounded-xl">
        {children}
      </div>
    </div>
  )
}
