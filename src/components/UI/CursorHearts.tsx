import { useEffect, useRef } from 'react'
import { drawHeart, drawSparkle } from '@/lib/canvas-shapes'

const COLORS = ['#F06292', '#E57373', '#FF80AB', '#FFCDD2']

interface CursorParticle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  color: string
  rotation: number
  rotationSpeed: number
  isSparkle: boolean
  life: number
  maxLife: number
}

export function CursorHearts() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Desktop only
    if ('ontouchstart' in window) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    const particles: CursorParticle[] = []
    let lastSpawn = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastSpawn < 50) return // throttle 50ms
      lastSpawn = now

      // Remove oldest if at cap
      if (particles.length >= 40) particles.shift()

      particles.push({
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 6 + 4,
        speedX: (Math.random() - 0.5) * 1,
        speedY: -(Math.random() * 1 + 0.5),
        opacity: 0.7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        isSparkle: Math.random() < 0.2,
        life: 0,
        maxLife: Math.random() * 20 + 40,
      })
    }
    window.addEventListener('mousemove', onMouseMove)

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life++
        p.x += p.speedX
        p.y += p.speedY
        p.rotation += p.rotationSpeed

        const progress = p.life / p.maxLife
        const scale = 1 - progress * 0.7 // shrink to 0.3x
        const currentSize = p.size * scale

        ctx.globalAlpha = p.opacity * (1 - progress)
        ctx.fillStyle = p.color

        if (p.isSparkle) {
          drawSparkle(ctx, p.x, p.y, currentSize, p.rotation)
        } else {
          drawHeart(ctx, p.x, p.y, currentSize, p.rotation)
        }

        if (p.life >= p.maxLife) {
          particles.splice(i, 1)
        }
      }
      ctx.globalAlpha = 1

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-35"
    />
  )
}
