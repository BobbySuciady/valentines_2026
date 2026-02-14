import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { story } from '@/data/story'
import { GoldFrame } from '@/components/Museum/GoldFrame'
import { Spotlight } from '@/components/Museum/Spotlight'
import { MuseumPlaque } from '@/components/Content/MuseumPlaque'
import { PictureHook } from '@/components/Museum/PictureHook'
import { ExhibitNumber } from '@/components/Museum/ExhibitNumber'
import { WallMolding } from '@/components/Museum/WallMolding'
import { drawSparkle, drawHeart } from '@/lib/canvas-shapes'

/* ── Giant Curling Rose Vine ── */
function GiantVine({ side }: { side: 'left' | 'right' }) {
  const mirror = side === 'right'

  // Main vine path — a thick curving stem from bottom corner up ~70% of the viewport
  const vinePath =
    'M 10 700 C 30 620 60 560 45 480 C 25 400 70 340 55 260 C 35 180 75 130 60 70 C 50 30 65 10 55 0'

  // Heart-shaped buds along the vine
  const buds = [
    { cx: 42, cy: 500, size: 22, rot: -15 },
    { cx: 60, cy: 380, size: 28, rot: 10 },
    { cx: 35, cy: 270, size: 20, rot: -20 },
    { cx: 68, cy: 160, size: 25, rot: 5 },
    { cx: 50, cy: 60, size: 18, rot: -10 },
  ]

  // Leaf shapes branching off the stem
  const leaves = [
    { x: 48, y: 550, rot: 30 },
    { x: 30, y: 440, rot: -25 },
    { x: 65, y: 320, rot: 40 },
    { x: 28, y: 210, rot: -35 },
    { x: 62, y: 110, rot: 20 },
  ]

  return (
    <svg
      className={`giant-vine pointer-events-none absolute bottom-0 ${side === 'left' ? 'left-0' : 'right-0'} z-[1] invisible`}
      width="100"
      height="700"
      viewBox="0 0 100 700"
      fill="none"
      style={{
        height: '70vh',
        width: 'auto',
        ...(mirror ? { transform: 'scaleX(-1)' } : {}),
      }}
    >
      {/* Main vine stem */}
      <path
        className="vine-path"
        d={vinePath}
        stroke="var(--color-accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.35"
        fill="none"
      />

      {/* Smaller spiraling tendrils */}
      <path
        className="vine-path"
        d="M 45 480 C 75 470 85 440 70 420"
        stroke="var(--color-accent-light)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.25"
        fill="none"
      />
      <path
        className="vine-path"
        d="M 55 260 C 20 250 10 220 25 200"
        stroke="var(--color-accent-light)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.25"
        fill="none"
      />

      {/* Heart buds */}
      {buds.map((b, i) => (
        <g key={`bud-${i}`} transform={`translate(${b.cx},${b.cy}) rotate(${b.rot})`}>
          <path
            className="vine-bud"
            d={`M 0 ${b.size * 0.35} C ${-b.size * 0.5} ${-b.size * 0.2} ${-b.size * 0.25} ${-b.size * 0.6} 0 ${-b.size * 0.2} C ${b.size * 0.25} ${-b.size * 0.6} ${b.size * 0.5} ${-b.size * 0.2} 0 ${b.size * 0.35} Z`}
            fill="var(--color-accent)"
            opacity="0.3"
          />
        </g>
      ))}

      {/* Leaves */}
      {leaves.map((l, i) => (
        <g key={`leaf-${i}`} transform={`translate(${l.x},${l.y}) rotate(${l.rot})`}>
          <ellipse rx="8" ry="14" fill="var(--color-accent-light)" opacity="0.2" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="var(--color-accent)" strokeWidth="0.6" opacity="0.3" />
        </g>
      ))}
    </svg>
  )
}

/* ── Heart Bokeh — dreamy blurred heart shapes ── */
const BOKEH_HEARTS = [
  { x: '8%', y: '12%', size: 140, blur: 35, opacity: 0.15, color: 'var(--color-accent)' },
  { x: '85%', y: '18%', size: 120, blur: 30, opacity: 0.12, color: 'var(--color-rose)' },
  { x: '5%', y: '55%', size: 160, blur: 40, opacity: 0.18, color: 'var(--color-blush)' },
  { x: '90%', y: '50%', size: 100, blur: 25, opacity: 0.14, color: 'var(--color-accent-light)' },
  { x: '15%', y: '78%', size: 180, blur: 40, opacity: 0.12, color: 'var(--color-accent)' },
  { x: '80%', y: '75%', size: 130, blur: 30, opacity: 0.16, color: 'var(--color-rose)' },
  { x: '30%', y: '25%', size: 90, blur: 28, opacity: 0.1, color: 'var(--color-blush)' },
  { x: '70%', y: '35%', size: 110, blur: 32, opacity: 0.13, color: 'var(--color-accent-light)' },
]

function HeartBokeh() {
  return (
    <>
      {BOKEH_HEARTS.map((h, i) => (
        <div
          key={i}
          className={`bokeh-heart pointer-events-none absolute z-0 invisible`}
          style={{
            left: h.x,
            top: h.y,
            width: h.size,
            height: h.size,
            filter: `blur(${h.blur}px)`,
            opacity: h.opacity,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" width="100%" height="100%">
            <path
              d="M50 85 C50 85 15 55 15 35 C15 20 25 12 35 18 C42 22 47 28 50 35 C53 28 58 22 65 18 C75 12 85 20 85 35 C85 55 50 85 50 85Z"
              fill={h.color}
            />
          </svg>
        </div>
      ))}
    </>
  )
}

/* ── Full Sparkle & Heart Rain canvas ── */
function SparkleHeartRain() {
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

    const COLORS = ['#F06292', '#F48FB1', '#E57373', '#FFCDD2', '#FFD54F', '#CE93D8']

    interface Particle {
      x: number; y: number; size: number; speedY: number
      phase: number; opacity: number; color: string
      rotation: number; rotSpeed: number; swayAmp: number
      type: 'heart' | 'sparkle'
    }

    const particles: Particle[] = []
    for (let i = 0; i < 30; i++) {
      particles.push(makeParticle())
    }

    function makeParticle(): Particle {
      const cw = canvas?.width ?? 800
      const ch = canvas?.height ?? 600
      return {
        x: Math.random() * cw,
        y: Math.random() * ch,
        size: Math.random() * 10 + 6,
        speedY: -(Math.random() * 0.3 + 0.15),
        phase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.4 + 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        swayAmp: Math.random() * 0.4 + 0.2,
        type: Math.random() < 0.5 ? 'heart' : 'sparkle',
      }
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const now = Date.now()

      for (const p of particles) {
        p.y += p.speedY
        p.x += Math.sin(p.y * 0.005 + p.phase) * p.swayAmp
        p.rotation += p.rotSpeed
        const twinkle = p.opacity * (0.6 + 0.4 * Math.sin(now * 0.0015 + p.phase))

        ctx.globalAlpha = twinkle
        ctx.fillStyle = p.color

        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation)
        } else {
          drawSparkle(ctx, p.x, p.y, p.size, p.rotation)
        }

        // Wrap around
        if (p.y < -20) {
          p.y = canvas.height + 20
          p.x = Math.random() * canvas.width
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
      className="sparkle-rain pointer-events-none absolute inset-0 z-[1] h-full w-full invisible"
    />
  )
}

/* ── Heart-Shaped Mini Photo ── */
function HeartPhoto({ src, side }: { src: string; side: 'left' | 'right' }) {
  const tilt = side === 'left' ? -6 : 6
  const pos = side === 'left' ? 'left-[13%]' : 'right-[13%]'

  return (
    <div
      className={`heart-photo pointer-events-none absolute ${pos} top-[32%] z-[2] invisible`}
      style={{
        width: 130,
        height: 130,
        transform: `rotate(${tilt}deg)`,
        filter: 'drop-shadow(0 4px 12px rgba(240,98,146,0.3))',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          clipPath: 'path("M65 120 C65 120 13 78 13 45.5 C13 19.5 32.5 6.5 52 26 C58.5 32.5 62.4 39 65 45.5 C67.6 39 71.5 32.5 78 26 C97.5 6.5 117 19.5 117 45.5 C117 78 65 120 65 120Z")',
          overflow: 'hidden',
        }}
      >
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          style={{ width: 130, height: 130 }}
        />
      </div>
    </div>
  )
}

/* ── Supersized Doodles ── */
function BigDoodle({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div className={`big-doodle pointer-events-none absolute ${className}`}>
      {children}
    </div>
  )
}

export function TheBeginning() {
  const sectionRef = useRef<HTMLElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const plaqueRef = useRef<HTMLDivElement>(null)
  const storyTextRef = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      // Big doodle ambient float
      gsap.utils.toArray<HTMLElement>('.big-doodle').forEach((el, i) => {
        gsap.to(el, {
          y: '+=10',
          duration: 3.5 + i * 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.4,
        })
      })

      // Heart bokeh float
      gsap.utils.toArray<HTMLElement>('.bokeh-heart').forEach((el, i) => {
        gsap.to(el, {
          y: '+=15',
          scale: 1.1,
          duration: 4 + i * 0.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.5,
        })
      })

      // Vine stroke dash animation setup
      gsap.utils.toArray<SVGPathElement>('.vine-path').forEach((path) => {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: '+=180%',
        },
      })

      // Spotlight expands
      tl.from(spotlightRef.current, { scale: 0.3, opacity: 0, duration: 0.3, ease: 'power2.out' }, 0)

      // ── LAYER 1: Giant Vines draw in ──
      tl.to('.vine-path', {
        strokeDashoffset: 0,
        duration: 0.5,
        ease: 'power1.inOut',
        stagger: 0.05,
      }, 0.02)
      tl.from('.giant-vine', { autoAlpha: 0, duration: 0.2, ease: 'power2.out' }, 0.02)
      tl.from('.vine-bud', {
        scale: 0,
        opacity: 0,
        transformOrigin: 'center center',
        duration: 0.2,
        ease: 'back.out(2)',
        stagger: 0.03,
      }, 0.15)

      // ── LAYER 2: Heart bokeh fades in ──
      tl.from('.bokeh-heart', { autoAlpha: 0, scale: 0.5, duration: 0.3, ease: 'power2.out', stagger: 0.02 }, 0.05)

      // ── LAYER 3: Sparkle rain appears ──
      tl.from('.sparkle-rain', { autoAlpha: 0, duration: 0.3, ease: 'power2.out' }, 0.08)

      // ── LAYER 5: Heart photos fade in ──
      tl.from('.heart-photo', {
        autoAlpha: 0,
        scale: 0.6,
        duration: 0.25,
        ease: 'back.out(1.8)',
        stagger: 0.05,
      }, 0.12)

      // Heart photo ambient float
      gsap.utils.toArray<HTMLElement>('.heart-photo').forEach((el, i) => {
        gsap.to(el, {
          y: '+=8',
          rotation: `+=${i === 0 ? 2 : -2}`,
          duration: 4 + i,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.6,
        })
      })

      // ── LAYER 4: Big doodles pop in ──
      tl.from('.big-doodle', {
        autoAlpha: 0,
        scale: 0.3,
        rotation: -15,
        duration: 0.25,
        ease: 'back.out(1.5)',
        stagger: 0.03,
      }, 0.1)

      // Frame fades in
      tl.from(frameRef.current, { autoAlpha: 0, scale: 0.9, duration: 0.3, ease: 'power3.out' }, 0.1)

      // Photo reveals inside frame
      tl.fromTo(
        imageRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'power3.inOut' },
        0.2,
      )

      // Plaque slides up
      tl.from(plaqueRef.current, { autoAlpha: 0, y: 30, duration: 0.2, ease: 'power3.out' }, 0.4)

      // Story text reveals
      tl.from(storyTextRef.current, { autoAlpha: 0, y: 20, duration: 0.2, ease: 'power3.out' }, 0.55)

      // Hold for reading time
      tl.to({}, { duration: 0.2 })

      // Exit
      tl.to(sectionRef.current?.querySelector('.scene-content'), { autoAlpha: 0, y: -20, duration: 0.15 }, 0.85)
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="the-beginning" className="scene-vignette bg-romantic-pattern relative h-[100dvh] w-full overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFF3E0 0%, #FFECCC 40%, #FFF8F0 100%)' }}>
      <WallMolding position="top" />

      {/* ── LAYER 1: Giant Curling Rose Vines ── */}
      <GiantVine side="left" />
      <GiantVine side="right" />

      {/* ── LAYER 2: Dreamy Heart Bokeh ── */}
      <HeartBokeh />

      {/* ── LAYER 3: Sparkle & Heart Rain ── */}
      <SparkleHeartRain />

      {/* ── LAYER 5: Heart-Shaped Mini Photos ── */}
      <HeartPhoto src={story.memories[0].photo} side="left" />
      <HeartPhoto src={story.memories[1].photo} side="right" />

      {/* ── LAYER 4: Supersized Doodles ── */}
      {/* Left side */}
      <BigDoodle className="top-[10%] left-[3%] opacity-45">
        <svg width="70" height="70" viewBox="0 0 28 28" fill="none">
          {/* Big flower — 5 petals */}
          <circle cx="14" cy="8" r="4" fill="var(--color-accent)" opacity="0.6" />
          <circle cx="20" cy="13" r="4" fill="var(--color-accent)" opacity="0.5" />
          <circle cx="18" cy="21" r="4" fill="var(--color-accent)" opacity="0.6" />
          <circle cx="10" cy="21" r="4" fill="var(--color-accent)" opacity="0.5" />
          <circle cx="8" cy="13" r="4" fill="var(--color-accent)" opacity="0.6" />
          <circle cx="14" cy="15" r="3" fill="var(--color-rose)" />
        </svg>
      </BigDoodle>

      <BigDoodle className="top-[40%] left-[14%] opacity-40">
        <svg width="65" height="75" viewBox="0 0 24 28" fill="none">
          {/* Big music notes */}
          <circle cx="5" cy="22" r="3.5" fill="var(--color-accent)" opacity="0.6" />
          <line x1="8.5" y1="22" x2="8.5" y2="4" stroke="var(--color-accent)" strokeWidth="1.2" opacity="0.5" />
          <circle cx="17" cy="19" r="3.5" fill="var(--color-rose)" opacity="0.5" />
          <line x1="20.5" y1="19" x2="20.5" y2="2" stroke="var(--color-rose)" strokeWidth="1.2" opacity="0.5" />
          <path d="M8.5 4 Q14 0 20.5 2" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" opacity="0.5" />
        </svg>
      </BigDoodle>

      <BigDoodle className="top-[70%] left-[2%] opacity-40">
        <svg width="65" height="50" viewBox="0 0 22 18" fill="none">
          {/* Big love envelope */}
          <rect x="1" y="4" width="20" height="13" rx="1.5" stroke="var(--color-accent)" strokeWidth="1" fill="none" />
          <path d="M1 4 L11 12 L21 4" stroke="var(--color-accent)" strokeWidth="1" fill="none" />
          <path d="M11 1.5 C11 1.5 9 -0.5 9 0.8 C9 1.8 10 2.8 11 1.8 C12 2.8 13 1.8 13 0.8 C13 -0.5 11 1.5 11 1.5Z" fill="var(--color-rose)" />
        </svg>
      </BigDoodle>

      {/* Right side */}
      <BigDoodle className="top-[8%] right-[3%] opacity-45">
        <svg width="80" height="65" viewBox="0 0 30 24" fill="none">
          {/* Big star cluster */}
          <path d="M8 5 L9 8 L12 8 L9.5 10 L10.5 13 L8 11 L5.5 13 L6.5 10 L4 8 L7 8Z" fill="var(--color-accent)" opacity="0.7" />
          <path d="M22 3 L23 5.5 L25.5 5.5 L23.5 7 L24.3 9.5 L22 8 L19.7 9.5 L20.5 7 L18.5 5.5 L21 5.5Z" fill="var(--color-rose)" opacity="0.5" />
          <path d="M16 14 L16.6 16 L18.5 16 L17 17 L17.5 19 L16 18 L14.5 19 L15 17 L13.5 16 L15.4 16Z" fill="var(--color-accent-light)" opacity="0.6" />
        </svg>
      </BigDoodle>

      <BigDoodle className="top-[42%] right-[14%] opacity-40">
        <svg width="70" height="70" viewBox="0 0 24 24" fill="none">
          {/* Big spiral */}
          <path d="M12 12 C12 9 15 7 17 9 C19 11 17 15 14 15 C10 15 7 11 9 7 C11 3 17 3 20 7" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.6" />
        </svg>
      </BigDoodle>

      <BigDoodle className="top-[72%] right-[4%] opacity-45">
        <svg width="75" height="60" viewBox="0 0 28 22" fill="none">
          {/* Big cupid arrow through heart */}
          <path d="M14 18 C14 18 7 12 7 8 C7 5 9.5 3.5 11 5.5 C12 6.5 13 7.5 14 9 C15 7.5 16 6.5 17 5.5 C18.5 3.5 21 5 21 8 C21 12 14 18 14 18Z" stroke="var(--color-rose)" strokeWidth="1" fill="var(--color-rose)" fillOpacity="0.15" opacity="0.6" />
          <line x1="4" y1="14" x2="24" y2="4" stroke="var(--color-accent)" strokeWidth="1" opacity="0.5" />
          <path d="M24 4 L22 2 M24 4 L22 6" stroke="var(--color-accent)" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
        </svg>
      </BigDoodle>

      {/* Mid-zone doodles */}
      <BigDoodle className="top-[55%] left-[18%] opacity-40">
        <svg width="60" height="55" viewBox="0 0 30 26" fill="none">
          {/* Double heart */}
          <path d="M10 20 C10 20 2 14 2 9 C2 5 5 3 7.5 5.5 C8.5 6.5 9.5 7.5 10 9 C10.5 7.5 11.5 6.5 12.5 5.5 C15 3 18 5 18 9 C18 14 10 20 10 20Z" fill="var(--color-accent)" opacity="0.5" />
          <path d="M20 17 C20 17 13.5 12 13.5 8 C13.5 5 16 3.5 18 5.5 C19 6.5 19.5 7 20 8 C20.5 7 21 6.5 22 5.5 C24 3.5 26.5 5 26.5 8 C26.5 12 20 17 20 17Z" fill="var(--color-rose)" opacity="0.4" />
        </svg>
      </BigDoodle>

      <BigDoodle className="top-[22%] right-[16%] opacity-40">
        <svg width="55" height="50" viewBox="0 0 28 24" fill="none">
          {/* Cute bow/ribbon */}
          <ellipse cx="9" cy="10" rx="7" ry="5" fill="var(--color-accent)" opacity="0.4" transform="rotate(-20 9 10)" />
          <ellipse cx="19" cy="10" rx="7" ry="5" fill="var(--color-accent)" opacity="0.4" transform="rotate(20 19 10)" />
          <circle cx="14" cy="11" r="2.5" fill="var(--color-rose)" opacity="0.6" />
          <path d="M12 13 Q14 22 14 22 Q14 22 16 13" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" opacity="0.4" />
          <path d="M10 14 Q14 24 14 24 Q14 24 18 14" stroke="var(--color-accent-light)" strokeWidth="1" fill="none" opacity="0.3" />
        </svg>
      </BigDoodle>

      <div className="scene-content flex h-full flex-col items-center justify-center px-[5vw] pb-[18vh]">
        {/* Exhibit number */}
        <ExhibitNumber number={1} className="mb-4" />

        {/* Spotlight */}
        <div ref={spotlightRef} className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2">
          <Spotlight intensity="bright" />
        </div>

        {/* Framed photo */}
        <div ref={frameRef} className="relative mb-5 invisible">
          <PictureHook className="mb-2" />
          <GoldFrame size="lg">
            <div
              ref={imageRef}
              className="h-[35vh] w-[min(70vw,400px)] overflow-hidden"
              style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            >
              {story.beginning.photo ? (
                <img
                  src={story.beginning.photo}
                  alt="How we met"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-[var(--color-bg-warm)]" />
              )}
            </div>
          </GoldFrame>
        </div>

        {/* Museum plaque */}
        <div ref={plaqueRef} className="invisible">
          <MuseumPlaque
            date={story.beginning.date}
            title={story.beginning.location}
          />
        </div>

        {/* Story text */}
        <p
          ref={storyTextRef}
          className="mt-5 max-w-md text-center font-[var(--font-body)] text-sm leading-relaxed text-[var(--color-text-primary)] opacity-70 invisible"
        >
          {story.beginning.story}
        </p>
      </div>
    </section>
  )
}
