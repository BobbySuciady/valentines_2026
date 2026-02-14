import { ReactLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap-setup'

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<React.ComponentRef<typeof ReactLenis>>(null)

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(update)
    }
  }, [])

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.1 }} ref={lenisRef}>
      {children}
    </ReactLenis>
  )
}
