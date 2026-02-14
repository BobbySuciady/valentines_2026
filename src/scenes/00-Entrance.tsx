import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { story } from '@/data/story'
import { drawHeart, drawSparkle } from '@/lib/canvas-shapes'

const BURST_COLORS = ['#F06292', '#E57373', '#FF80AB', '#FFCDD2', '#F8BBD0']

export function Entrance() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftDoorRef = useRef<HTMLDivElement>(null)
  const rightDoorRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const sparkleCanvasRef = useRef<HTMLCanvasElement>(null)
  const burstFiredRef = useRef(false)

  // Sparkle burst when doors open
  useEffect(() => {
    const canvas = sparkleCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function fireSparkleBurst() {
    if (burstFiredRef.current) return
    burstFiredRef.current = true

    const canvas = sparkleCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const cx = canvas.width / 2
    const cy = canvas.height / 2

    interface BurstParticle {
      x: number; y: number; vx: number; vy: number
      size: number; color: string; rotation: number
      rotSpeed: number; isSparkle: boolean; life: number; maxLife: number
    }

    const particles: BurstParticle[] = []
    for (let i = 0; i < 35; i++) {
      const angle = (Math.PI * 2 * i) / 35 + (Math.random() - 0.5) * 0.5
      const speed = Math.random() * 4 + 2
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: Math.random() * 8 + 4,
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.15,
        isSparkle: Math.random() < 0.35,
        life: 0,
        maxLife: Math.random() * 20 + 40,
      })
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      let alive = false
      for (const p of particles) {
        p.life++
        if (p.life >= p.maxLife) continue
        alive = true

        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.97 // decelerate
        p.vy *= 0.97
        p.vy += 0.03 // light gravity
        p.rotation += p.rotSpeed

        const progress = p.life / p.maxLife
        const scale = 1 - progress * 0.6
        ctx.globalAlpha = 1 - progress
        ctx.fillStyle = p.color

        if (p.isSparkle) {
          drawSparkle(ctx, p.x, p.y, p.size * scale, p.rotation)
        } else {
          drawHeart(ctx, p.x, p.y, p.size * scale, p.rotation)
        }
      }
      ctx.globalAlpha = 1

      if (alive) {
        requestAnimationFrame(animate)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }
    requestAnimationFrame(animate)

  }

  useGSAP(
    () => {
      if (!sectionRef.current) return

      // Scroll cue pulse animation (runs on load, not scrubbed)
      gsap.to(scrollCueRef.current, {
        y: 8,
        duration: 1.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // Main entrance timeline, scrubbed to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: '+=200%',
        },
      })

      // Light crack between doors brightens
      tl.to('.door-crack', { opacity: 1, scaleY: 1.5, duration: 0.2 }, 0)
      tl.to('.door-crack-glow', { opacity: 0.8, scaleX: 1.5, duration: 0.25 }, 0)

      // Doors swing open
      tl.to(leftDoorRef.current, { xPercent: -100, duration: 0.5, ease: 'power2.inOut' }, 0.1)
      tl.to(rightDoorRef.current, { xPercent: 100, duration: 0.5, ease: 'power2.inOut' }, 0.1)

      // Sparkle burst at ~30% doors open
      tl.call(() => fireSparkleBurst(), [], 0.25)

      // Title emerges
      tl.from(titleRef.current, { autoAlpha: 0, y: 40, duration: 0.3, ease: 'power3.out' }, 0.4)
      tl.from(subtitleRef.current, { autoAlpha: 0, y: 20, duration: 0.3, ease: 'power3.out' }, 0.55)

      // Scroll cue fades out
      tl.to(scrollCueRef.current, { autoAlpha: 0, duration: 0.15 }, 0.3)

      // Everything fades as we transition to next scene
      tl.to([titleRef.current, subtitleRef.current], { autoAlpha: 0, y: -30, duration: 0.3 }, 0.75)
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="entrance" className="scene-vignette bg-romantic-pattern relative h-[100dvh] w-full overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFF0F3 0%, #FFE4E9 50%, #FFF0F3 100%)' }}>
      {/* Light crack between doors */}
      <div className="door-crack absolute left-1/2 top-0 z-0 h-full w-[3px] -translate-x-1/2 opacity-30"
        style={{ background: 'linear-gradient(to bottom, transparent 10%, var(--color-accent-light) 50%, transparent 90%)', filter: 'blur(2px)' }}
      />
      {/* Wider glow layer behind crack */}
      <div className="door-crack-glow absolute left-1/2 top-0 z-0 h-full w-3 -translate-x-1/2 opacity-0"
        style={{ background: 'linear-gradient(to bottom, transparent 10%, var(--color-accent-light) 50%, transparent 90%)', filter: 'blur(12px)' }}
      />

      {/* Sparkle burst canvas (behind doors) */}
      <canvas
        ref={sparkleCanvasRef}
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* Left door */}
      <div
        ref={leftDoorRef}
        className="absolute left-0 top-0 z-20 h-full w-1/2 bg-[#FFE0E6]"
        style={{ borderRight: '1px solid rgba(240, 98, 146, 0.2)' }}
      >
        {/* Decorative heart */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-25">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="var(--color-accent)">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        {/* Swirl flourish */}
        <svg className="absolute right-4 top-1/2 -translate-y-[120%] opacity-15" width="40" height="60" viewBox="0 0 40 60" fill="none">
          <path d="M20 5 C30 5 35 15 30 25 C25 35 15 30 15 20 C15 12 25 8 30 15" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
        </svg>
        <svg className="absolute right-4 top-1/2 translate-y-[60%] opacity-15" width="40" height="60" viewBox="0 0 40 60" fill="none">
          <path d="M20 55 C30 55 35 45 30 35 C25 25 15 30 15 40 C15 48 25 52 30 45" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
        </svg>
        {/* Dashed inset border */}
        <div className="absolute inset-4 right-6 border border-dashed border-[var(--color-accent)] opacity-10 rounded" />
      </div>

      {/* Right door */}
      <div
        ref={rightDoorRef}
        className="absolute right-0 top-0 z-20 h-full w-1/2 bg-[#FFE0E6]"
        style={{ borderLeft: '1px solid rgba(240, 98, 146, 0.2)' }}
      >
        <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-25">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="var(--color-accent)">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        {/* Swirl flourish */}
        <svg className="absolute left-4 top-1/2 -translate-y-[120%] opacity-15 -scale-x-100" width="40" height="60" viewBox="0 0 40 60" fill="none">
          <path d="M20 5 C30 5 35 15 30 25 C25 35 15 30 15 20 C15 12 25 8 30 15" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
        </svg>
        <svg className="absolute left-4 top-1/2 translate-y-[60%] opacity-15 -scale-x-100" width="40" height="60" viewBox="0 0 40 60" fill="none">
          <path d="M20 55 C30 55 35 45 30 35 C25 25 15 30 15 40 C15 48 25 52 30 45" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
        </svg>
        {/* Dashed inset border */}
        <div className="absolute inset-4 left-6 border border-dashed border-[var(--color-accent)] opacity-10 rounded" />
      </div>

      {/* Title content (behind doors, revealed when they open) */}
      <div className="absolute inset-0 z-5 flex flex-col items-center justify-center px-[5vw]">
        <h1
          ref={titleRef}
          className="font-[var(--font-display)] text-[clamp(3rem,10vw,7rem)] font-bold text-[var(--color-accent)] leading-none invisible"
        >
          {story.title}
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 font-[var(--font-body)] text-[clamp(0.9rem,2vw,1.2rem)] text-[var(--color-text-primary)] opacity-60 invisible"
        >
          {story.subtitle}
        </p>
      </div>

      {/* Scroll cue with heart icon */}
      <div ref={scrollCueRef} className="absolute bottom-[22vh] left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-[var(--font-body)] text-sm tracking-[0.3em] text-[var(--color-accent)] uppercase opacity-60">
          Scroll to enter
        </span>
        <svg width="20" height="18" viewBox="0 0 20 18" fill="var(--color-accent)" className="opacity-50">
          <path d="M10 17 C10 17 1 10 1 5.5 C1 2.5 3.5 0 6 2 C7.5 3 8.8 4 10 6 C11.2 4 12.5 3 14 2 C16.5 0 19 2.5 19 5.5 C19 10 10 17 10 17Z" />
        </svg>
      </div>
    </section>
  )
}
