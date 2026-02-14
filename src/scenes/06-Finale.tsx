import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { story } from '@/data/story'
import { GoldFrame } from '@/components/Museum/GoldFrame'
import { PictureHook } from '@/components/Museum/PictureHook'
import { drawHeart, drawSparkle } from '@/lib/canvas-shapes'

const CONFETTI_COLORS = ['#F06292', '#E57373', '#FF80AB', '#FFCDD2', '#FFD54F', '#CE93D8']

function ConfettiHearts() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    interface ConfettiParticle {
      x: number; y: number; size: number; speedY: number; phase: number
      swayAmp: number; swayFreq: number; opacity: number; color: string
      rotation: number; rotSpeed: number; type: 'heart' | 'sparkle' | 'confetti'
      width: number; height: number
    }

    const particles: ConfettiParticle[] = []
    for (let i = 0; i < 40; i++) {
      particles.push(makeParticle(canvas.height))
    }

    function makeParticle(startYRange: number): ConfettiParticle {
      const type = Math.random() < 0.5 ? 'heart' : Math.random() < 0.5 ? 'sparkle' : 'confetti'
      return {
        x: Math.random() * (canvas?.width ?? 800),
        y: -Math.random() * startYRange,
        size: Math.random() * 6 + 4,
        speedY: Math.random() * 0.8 + 0.4,
        phase: Math.random() * Math.PI * 2,
        swayAmp: Math.random() * 30 + 15,
        swayFreq: Math.random() * 0.01 + 0.005,
        opacity: Math.random() * 0.4 + 0.4,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.08,
        type,
        width: type === 'confetti' ? Math.random() * 4 + 3 : 0,
        height: type === 'confetti' ? Math.random() * 6 + 4 : 0,
      }
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        p.y += p.speedY
        p.rotation += p.rotSpeed
        const sway = Math.sin(p.y * p.swayFreq + p.phase) * p.swayAmp
        const drawX = p.x + sway

        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color

        if (p.type === 'heart') {
          drawHeart(ctx, drawX, p.y, p.size, p.rotation)
        } else if (p.type === 'sparkle') {
          drawSparkle(ctx, drawX, p.y, p.size, p.rotation)
        } else {
          // Rotating confetti rectangle
          ctx.save()
          ctx.translate(drawX, p.y)
          ctx.rotate(p.rotation)
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height)
          ctx.restore()
        }

        // Reset when below canvas
        if (p.y > canvas.height + 20) {
          p.y = -20
          p.x = Math.random() * canvas.width
          p.phase = Math.random() * Math.PI * 2
        }
      }
      ctx.globalAlpha = 1
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  )
}

function SparkleAccent({ className }: { className: string }) {
  return (
    <svg className={`sparkle-accent ${className}`} width="20" height="20" viewBox="0 0 20 20" fill="var(--color-accent)">
      <path d="M10 0 Q11.5 8.5 20 10 Q11.5 11.5 10 20 Q8.5 11.5 0 10 Q8.5 8.5 10 0Z" opacity="0.5" />
    </svg>
  )
}

export function Finale() {
  const sectionRef = useRef<HTMLElement>(null)
  const messageRef = useRef<HTMLHeadingElement>(null)
  const noteRef = useRef<HTMLParagraphElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      // Heartbeat glow pulse
      gsap.to('.heartbeat-glow', {
        scale: 1.15,
        opacity: 0.25,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // Sparkle accents twinkle
      gsap.utils.toArray<HTMLElement>('.sparkle-accent').forEach((el, i) => {
        gsap.to(el, {
          scale: 1.3,
          opacity: 0.8,
          duration: 1.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.7,
        })
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: '+=250%',
        },
      })

      // Background warms up
      tl.to(sectionRef.current, {
        backgroundColor: '#FCE4EC',
        duration: 0.2,
      }, 0)

      // Main message
      tl.from(messageRef.current, {
        autoAlpha: 0,
        scale: 0.8,
        duration: 0.4,
        ease: 'back.out(1.7)',
      }, 0.1)

      // Photo reveals
      if (photoRef.current) {
        tl.from(photoRef.current, {
          autoAlpha: 0,
          scale: 0.9,
          y: 30,
          duration: 0.3,
          ease: 'power3.out',
        }, 0.35)
      }

      // Closing note
      tl.from(noteRef.current, {
        autoAlpha: 0,
        y: 20,
        duration: 0.2,
        ease: 'power3.out',
      }, 0.55)

      // Hold
      tl.to({}, { duration: 0.3 })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="finale"
      className="scene-vignette bg-romantic-pattern relative h-[100dvh] w-full overflow-hidden bg-[#FFF0F3]"
    >
      {/* Subtle pink glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(240, 98, 146, 0.1) 0%, transparent 60%)',
        }}
      />

      {/* Heartbeat glow behind message */}
      <div
        className="heartbeat-glow pointer-events-none absolute left-1/2 top-[35%] z-0 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '60vw',
          height: '40vh',
          background: 'radial-gradient(ellipse, rgba(240, 98, 146, 0.15) 0%, transparent 70%)',
          opacity: 0.15,
        }}
      />

      {/* Confetti hearts rain */}
      <ConfettiHearts />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-[5vw] pb-[18vh]">
        {/* Sparkle accents flanking message */}
        <SparkleAccent className="absolute left-[15%] top-[30%]" />
        <SparkleAccent className="absolute right-[15%] top-[32%]" />

        {/* Main message */}
        <h1
          ref={messageRef}
          className="text-center font-[var(--font-display)] text-[clamp(2.5rem,10vw,6rem)] font-bold text-[var(--color-accent)] leading-none invisible"
        >
          {story.finale.message}
        </h1>

        {/* Final photo */}
        {story.finale.photo && (
          <div ref={photoRef} className="mt-8 invisible">
            <PictureHook className="mb-2" />
            <GoldFrame size="lg">
              <div className="h-[30vh] w-[min(70vw,400px)] overflow-hidden">
                <img
                  src={story.finale.photo}
                  alt="Us"
                  className="h-full w-full object-cover"
                />
              </div>
            </GoldFrame>
          </div>
        )}

        {/* Closing note */}
        <p
          ref={noteRef}
          className="mt-6 max-w-md text-center font-[var(--font-handwritten)] text-[clamp(1.2rem,3vw,1.8rem)] text-[var(--color-text-primary)] opacity-80 invisible"
        >
          {story.finale.closingNote}
        </p>

        {/* Made with love */}
        <p className="absolute bottom-[20vh] flex items-center gap-2 font-[var(--font-body)] text-sm text-[var(--color-accent-muted)] tracking-[0.2em] uppercase opacity-55">
          <svg width="12" height="11" viewBox="0 0 12 11" fill="var(--color-accent)">
            <path d="M6 10 C6 10 1 6.5 1 3.5 C1 1.8 2.5 0.5 4 1.8 C5 2.5 5.5 3.2 6 4 C6.5 3.2 7 2.5 8 1.8 C9.5 0.5 11 1.8 11 3.5 C11 6.5 6 10 6 10Z" />
          </svg>
          Made with love
          <svg width="12" height="11" viewBox="0 0 12 11" fill="var(--color-accent)">
            <path d="M6 10 C6 10 1 6.5 1 3.5 C1 1.8 2.5 0.5 4 1.8 C5 2.5 5.5 3.2 6 4 C6.5 3.2 7 2.5 8 1.8 C9.5 0.5 11 1.8 11 3.5 C11 6.5 6 10 6 10Z" />
          </svg>
        </p>
      </div>
    </section>
  )
}
