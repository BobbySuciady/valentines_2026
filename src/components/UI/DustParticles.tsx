import { useEffect, useRef } from 'react'
import { drawHeart, drawSparkle } from '@/lib/canvas-shapes'

const COLORS = ['#F06292', '#E57373', '#FFCDD2', '#FF80AB', '#F8BBD0', '#FFD1DC']

type ParticleType = 'heart' | 'sparkle' | 'dot'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  color: string
  rotation: number
  rotationSpeed: number
  type: ParticleType
  phase: number
}

function randomType(): ParticleType {
  const r = Math.random()
  if (r < 0.55) return 'heart'
  if (r < 0.85) return 'sparkle'
  return 'dot'
}

function randomSize(): number {
  const r = Math.random()
  if (r < 0.6) return Math.random() * 2 + 4     // small: 4-6
  if (r < 0.9) return Math.random() * 2 + 7     // medium: 7-9
  return Math.random() * 2 + 10                  // large: 10-12
}

export function DustParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles: Particle[] = []

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: randomSize(),
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -Math.random() * 0.2 - 0.04,
        opacity: Math.random() * 0.35 + 0.25,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: randomType(),
        phase: Math.random() * Math.PI * 2,
      })
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const now = Date.now()

      for (const p of particles) {
        // Sinusoidal horizontal drift
        p.x += p.speedX + Math.sin(p.y * 0.01 + p.phase) * 0.3
        p.y += p.speedY
        p.rotation += p.rotationSpeed

        // Wrap around
        if (p.y < -20) p.y = canvas.height + 20
        if (p.x < -20) p.x = canvas.width + 20
        if (p.x > canvas.width + 20) p.x = -20

        // Opacity pulsing (twinkle)
        const twinkle = 0.85 + 0.15 * Math.sin(now * 0.001 + p.phase)
        ctx.globalAlpha = p.opacity * twinkle
        ctx.fillStyle = p.color

        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation)
        } else if (p.type === 'sparkle') {
          drawSparkle(ctx, p.x, p.y, p.size, p.rotation)
        } else {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.3, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }
      ctx.globalAlpha = 1

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
    />
  )
}
