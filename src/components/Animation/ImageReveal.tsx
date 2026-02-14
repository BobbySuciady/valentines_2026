import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import clsx from 'clsx'

interface ImageRevealProps {
  src: string
  alt: string
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right'
}

export function ImageReveal({ src, alt, className, direction = 'up' }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  const clipFrom: Record<string, string> = {
    up: 'inset(100% 0% 0% 0%)',
    down: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }

  useGSAP(
    () => {
      if (!ref.current) return
      gsap.fromTo(
        ref.current,
        { clipPath: clipFrom[direction] },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={clsx('overflow-hidden', className)} style={{ clipPath: clipFrom[direction] }}>
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    </div>
  )
}
