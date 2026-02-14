import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/lib/gsap-setup'
import clsx from 'clsx'

interface SceneContainerProps {
  children: React.ReactNode
  id: string
  pin?: boolean
  scrub?: boolean | number
  end?: string | (() => string)
  className?: string
  onEnter?: () => void
  onLeave?: () => void
}

export function SceneContainer({
  children,
  id,
  pin = true,
  scrub = 1,
  end = '+=100%',
  className,
  onEnter,
  onLeave,
}: SceneContainerProps) {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!containerRef.current) return
      ScrollTrigger.create({
        trigger: containerRef.current,
        pin,
        scrub,
        start: 'top top',
        end,
        onEnter,
        onLeave,
      })
    },
    { scope: containerRef },
  )

  return (
    <section
      ref={containerRef}
      id={id}
      className={clsx('relative min-h-[100dvh] w-full overflow-hidden', className)}
    >
      {children}
    </section>
  )
}
