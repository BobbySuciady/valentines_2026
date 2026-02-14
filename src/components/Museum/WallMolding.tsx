import clsx from 'clsx'

interface WallMoldingProps {
  position: 'top' | 'bottom'
  className?: string
}

export function WallMolding({ position, className }: WallMoldingProps) {
  return (
    <div
      className={clsx(
        'pointer-events-none absolute left-0 w-full opacity-30',
        position === 'top' ? 'top-0' : 'bottom-0',
        className,
      )}
    >
      <svg
        width="100%"
        height="20"
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Scallop/wave border */}
        <path
          d="M0 10 Q5 4 10 10 Q15 16 20 10 Q25 4 30 10 Q35 16 40 10 Q45 4 50 10 Q55 16 60 10 Q65 4 70 10 Q75 16 80 10 Q85 4 90 10 Q95 16 100 10 Q105 4 110 10 Q115 16 120 10 Q125 4 130 10 Q135 16 140 10 Q145 4 150 10 Q155 16 160 10 Q165 4 170 10 Q175 16 180 10 Q185 4 190 10 Q195 16 200 10"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
        {/* Thin dashed accent line */}
        <line
          x1="0"
          y1={position === 'top' ? '17' : '3'}
          x2="200"
          y2={position === 'top' ? '17' : '3'}
          stroke="var(--color-accent-light)"
          strokeWidth="0.5"
          strokeDasharray="3 6"
          opacity="0.5"
        />
      </svg>
    </div>
  )
}
