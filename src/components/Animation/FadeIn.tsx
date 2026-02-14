import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import clsx from 'clsx'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  y?: number
  duration?: number
  className?: string
  scrub?: boolean
}

export function FadeIn({
  children,
  delay = 0,
  y = 30,
  duration = 0.8,
  className,
  scrub = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      gsap.from(ref.current, {
        autoAlpha: 0,
        y,
        duration,
        delay: scrub ? 0 : delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          end: 'top 50%',
          scrub: scrub ? 1 : false,
          toggleActions: scrub ? undefined : 'play none none reverse',
        },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={clsx('will-change-transform', className)} style={{ visibility: 'hidden' }}>
      {children}
    </div>
  )
}
