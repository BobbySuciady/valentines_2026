import clsx from 'clsx'

interface PictureHookProps {
  className?: string
}

export function PictureHook({ className }: PictureHookProps) {
  return (
    <div className={clsx('flex justify-center', className)}>
      <svg width="60" height="16" viewBox="0 0 60 16" fill="none" className="opacity-30">
        {/* Nail */}
        <circle cx="30" cy="2" r="2" fill="var(--color-accent-muted)" />
        {/* Left wire */}
        <line x1="30" y1="3" x2="8" y2="15" stroke="var(--color-accent-muted)" strokeWidth="0.7" />
        {/* Right wire */}
        <line x1="30" y1="3" x2="52" y2="15" stroke="var(--color-accent-muted)" strokeWidth="0.7" />
      </svg>
    </div>
  )
}
