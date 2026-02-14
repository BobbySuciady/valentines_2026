import clsx from 'clsx'

interface SpotlightProps {
  className?: string
  intensity?: 'soft' | 'medium' | 'bright'
}

export function Spotlight({ className, intensity = 'medium' }: SpotlightProps) {
  const opacityMap = {
    soft: 'opacity-10',
    medium: 'opacity-15',
    bright: 'opacity-20',
  }

  return (
    <div
      className={clsx(
        'pointer-events-none absolute',
        opacityMap[intensity],
        className,
      )}
      style={{
        background: 'radial-gradient(ellipse at center, var(--color-accent-light) 0%, transparent 70%)',
        width: '130%',
        height: '130%',
        top: '-15%',
        left: '-15%',
      }}
    />
  )
}
