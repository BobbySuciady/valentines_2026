import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/gsap-setup'
import { WalkingCouple } from './WalkingCouple'
import { RoomDividers } from './RoomDividers'
import { useScrollProgress } from '@/hooks/useScrollProgress'

export function MuseumFloor() {
  const progress = useScrollProgress()
  const coupleContainerRef = useRef<HTMLDivElement>(null)
  const quickXRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null)

  // Initialize gsap.quickTo for smooth GPU-accelerated horizontal movement
  useEffect(() => {
    if (!coupleContainerRef.current) return
    quickXRef.current = gsap.quickTo(coupleContainerRef.current, 'x', {
      duration: 0.3,
      ease: 'power2.out',
    })
  }, [])

  // Map scroll progress (0→1) to horizontal position (8%→88% of viewport)
  useEffect(() => {
    if (!quickXRef.current) return
    const vw = window.innerWidth
    const minX = vw * 0.08
    const maxX = vw * 0.88
    const targetX = minX + (maxX - minX) * progress
    quickXRef.current(targetX)
  }, [progress])

  const isAtEnd = progress > 0.92

  return (
    <div className="pointer-events-none fixed bottom-0 left-0 z-40 w-full" style={{ height: '18vh' }}>
      {/* Floor line */}
      <div
        className="absolute bottom-[12%] left-0 h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, var(--color-accent-muted) 20%, var(--color-accent) 50%, var(--color-accent-muted) 80%, transparent 100%)',
          opacity: 0.3,
        }}
      />

      {/* Room dividers (heart-on-stem between scenes) */}
      <RoomDividers />

      {/* Walking couple container — translated horizontally via quickTo */}
      <div
        ref={coupleContainerRef}
        className="absolute bottom-[12%] h-[70%]"
        style={{ left: 0, willChange: 'transform' }}
      >
        {/* Ambient glow — moves with the couple */}
        <div
          className="absolute -left-[60px] -top-[20px] rounded-full"
          style={{
            width: '200px',
            height: '120px',
            background: 'radial-gradient(ellipse, rgba(240, 98, 146, 0.08) 0%, transparent 70%)',
          }}
        />
        <WalkingCouple scrollProgress={progress} isAtEnd={isAtEnd} />
      </div>

      {/* Floor reflection / shadow */}
      <div
        className="absolute bottom-0 left-0 h-[12%] w-full"
        style={{
          background: 'linear-gradient(to top, var(--color-bg-floor) 0%, transparent 100%)',
        }}
      />
    </div>
  )
}
