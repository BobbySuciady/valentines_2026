import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { ExhibitNumber } from '@/components/Museum/ExhibitNumber'
import { WallMolding } from '@/components/Museum/WallMolding'
import { drawHeart, drawSparkle } from '@/lib/canvas-shapes'

/* ═══════════════════════════════════════════
   SVG Flower Image — dual-layer rendering:
   green base (stems) + masked pink top (petals)
   ═══════════════════════════════════════════ */
function FlowerImage({ href, x, y, w, h, rotation = 0, petalFilter, stemFilter = 'color-green', mirror = false, skewX = 0, className }: {
  href: string; x: number; y: number; w: number; h: number
  rotation?: number; petalFilter: string; stemFilter?: string; mirror?: boolean; skewX?: number; className?: string
}) {
  const sx = mirror ? -1 : 1
  const skew = skewX ? ` skewX(${skewX})` : ''
  return (
    <g className={className}
       transform={`translate(${x},${y}) rotate(${rotation}) scale(${sx},1)${skew}`}
       style={{ transformOrigin: '0 0' }}>
      <image href={href} x={-w / 2} y={-h / 2} width={w} height={h}
             filter={`url(#${stemFilter})`} />
      <image href={href} x={-w / 2} y={-h / 2} width={w} height={h}
             filter={`url(#${petalFilter})`} mask="url(#petal-mask)" />
    </g>
  )
}

/* ═══════════════════════════════════════════
   Flower data arrays — organized by layer
   ═══════════════════════════════════════════ */
const SVG_A = '/photos/32541.svg'
const SVG_B = '/photos/296789.svg'
const SVG_C = '/photos/1298017.svg'

interface FlowerSpec {
  href: string; x: number; y: number; w: number; h: number
  rotation: number; petalFilter: string; stemFilter?: string; mirror?: boolean; skewX?: number
}

const BACK_FLOWERS: FlowerSpec[] = [
  { href: SVG_C, x: 250, y: 350, w: 120, h: 180, rotation: -15, petalFilter: 'color-blush' },
  { href: SVG_C, x: 550, y: 340, w: 110, h: 170, rotation: 20, petalFilter: 'color-rose-light', mirror: true },
  { href: SVG_A, x: 180, y: 380, w: 80, h: 160, rotation: -25, petalFilter: 'color-rose-light', stemFilter: 'color-sage' },
  { href: SVG_A, x: 620, y: 370, w: 80, h: 160, rotation: 30, petalFilter: 'color-blush', stemFilter: 'color-sage', mirror: true },
]

const MID_FLOWERS: FlowerSpec[] = [
  { href: SVG_B, x: 300, y: 360, w: 200, h: 200, rotation: -8, petalFilter: 'color-rose-light', skewX: -3 },
  { href: SVG_B, x: 500, y: 350, w: 190, h: 190, rotation: 12, petalFilter: 'color-blush', mirror: true, skewX: 4 },
  { href: SVG_C, x: 350, y: 320, w: 150, h: 220, rotation: -5, petalFilter: 'color-rose' },
  { href: SVG_C, x: 450, y: 310, w: 150, h: 220, rotation: 8, petalFilter: 'color-white', mirror: true },
  { href: SVG_A, x: 220, y: 340, w: 90, h: 180, rotation: -30, petalFilter: 'color-rose', stemFilter: 'color-sage', skewX: -5 },
  { href: SVG_A, x: 580, y: 330, w: 90, h: 180, rotation: 25, petalFilter: 'color-rose-light', stemFilter: 'color-sage', mirror: true, skewX: 5 },
]

const FRONT_FLOWERS: FlowerSpec[] = [
  { href: SVG_B, x: 350, y: 400, w: 250, h: 250, rotation: -5, petalFilter: 'color-rose' },
  { href: SVG_B, x: 450, y: 390, w: 240, h: 240, rotation: 8, petalFilter: 'color-rose', mirror: true },
  { href: SVG_C, x: 400, y: 370, w: 200, h: 300, rotation: 0, petalFilter: 'color-rose', skewX: -2 },
  { href: SVG_C, x: 300, y: 420, w: 160, h: 240, rotation: -10, petalFilter: 'color-rose-light' },
  { href: SVG_C, x: 500, y: 410, w: 160, h: 240, rotation: 12, petalFilter: 'color-blush', mirror: true },
  { href: SVG_A, x: 350, y: 280, w: 100, h: 200, rotation: -10, petalFilter: 'color-rose', stemFilter: 'color-sage' },
  { href: SVG_A, x: 460, y: 270, w: 100, h: 200, rotation: 15, petalFilter: 'color-rose-light', stemFilter: 'color-sage', mirror: true },
]

const ACCENT_FLOWERS: FlowerSpec[] = [
  { href: SVG_A, x: 400, y: 250, w: 70, h: 140, rotation: 0, petalFilter: 'color-blush', stemFilter: 'color-sage' },
  { href: SVG_B, x: 250, y: 440, w: 100, h: 100, rotation: -20, petalFilter: 'color-white', skewX: 3 },
  { href: SVG_B, x: 540, y: 430, w: 100, h: 100, rotation: 15, petalFilter: 'color-white', mirror: true, skewX: -3 },
]

/* ═══════════════════════════════════════════
   Baby's Breath — small dot clusters
   ═══════════════════════════════════════════ */
const BB_BRANCHES = [
  { dx: -10, dy: -20, r: 3.0 }, { dx: 3, dy: -26, r: 2.5 },
  { dx: -14, dy: -14, r: 2.0 }, { dx: 8, dy: -18, r: 2.8 },
  { dx: -6, dy: -30, r: 1.8 }, { dx: 12, dy: -22, r: 2.2 },
  { dx: -2, dy: -34, r: 1.5 }, { dx: 16, dy: -16, r: 2.0 },
  { dx: -16, dy: -24, r: 1.6 }, { dx: 6, dy: -32, r: 2.0 },
]
const BB_FILLS = ['#FFCDD2', 'white', '#FFF0F5']

function BabyBreath({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g className="bb-all" transform={`translate(${cx},${cy}) scale(${scale})`}>
      {BB_BRANCHES.map((b, i) => (
        <g key={i}>
          <line x1={0} y1={0} x2={b.dx} y2={b.dy} stroke="#81C784" strokeWidth="0.6" opacity="0.45" />
          <circle cx={b.dx} cy={b.dy} r={b.r} fill={BB_FILLS[i % 3]} opacity="0.9" />
          <circle cx={b.dx} cy={b.dy} r={b.r * 0.4} fill="#F48FB1" opacity="0.3" />
        </g>
      ))}
    </g>
  )
}

/* ═══════════════════════════════════════════
   Leaf — gradient + veins
   ═══════════════════════════════════════════ */
const LEAF_PATH = 'M0,0 Q-10,-25 -4,-55 Q0,-62 4,-55 Q10,-25 0,0Z'

function Leaf({ cx, cy, rotation, scale = 1 }: {
  cx: number; cy: number; rotation: number; scale?: number
}) {
  return (
    <g className="leaf-all" transform={`translate(${cx},${cy}) rotate(${rotation}) scale(${scale})`}
       style={{ transformOrigin: '0px 0px' }}>
      <path d={LEAF_PATH} fill="url(#leaf-grad)" opacity="0.75" />
      <line x1="0" y1="-3" x2="0" y2="-52" stroke="#388E3C" strokeWidth="0.7" opacity="0.35" />
      <line x1="0" y1="-15" x2="-5" y2="-22" stroke="#388E3C" strokeWidth="0.3" opacity="0.2" />
      <line x1="0" y1="-25" x2="5" y2="-33" stroke="#388E3C" strokeWidth="0.3" opacity="0.2" />
    </g>
  )
}

/* ═══════════════════════════════════════════
   SVG Defs — color filters, masks & gradients
   ═══════════════════════════════════════════ */
function BouquetDefs() {
  return (
    <defs>
      <filter id="color-rose" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#F06292" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="color-rose-light" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#F48FB1" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="color-blush" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#FFCDD2" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="color-white" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#FFF5EE" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="color-green" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#689F38" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="color-sage" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#7BA68C" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>

      <linearGradient id="stem-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="white" />
        <stop offset="55%" stopColor="white" />
        <stop offset="75%" stopColor="black" />
        <stop offset="100%" stopColor="black" />
      </linearGradient>
      <mask id="petal-mask" maskContentUnits="objectBoundingBox">
        <rect x="0" y="0" width="1" height="1" fill="url(#stem-fade)" />
      </mask>

      <linearGradient id="leaf-grad" x1="50%" y1="100%" x2="50%" y2="0%">
        <stop offset="0%" stopColor="#388E3C" />
        <stop offset="50%" stopColor="#66BB6A" />
        <stop offset="100%" stopColor="#81C784" />
      </linearGradient>
      <linearGradient id="stem-grad" x1="50%" y1="100%" x2="50%" y2="0%">
        <stop offset="0%" stopColor="#2E7D32" />
        <stop offset="100%" stopColor="#4CAF50" />
      </linearGradient>

      <filter id="flower-shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#880E4F" floodOpacity="0.15" />
      </filter>
    </defs>
  )
}

/* ═══════════════════════════════════════════
   Bokeh Background — soft blurred light orbs
   ═══════════════════════════════════════════ */
const BOKEH_COLORS = ['#F06292', '#FFD54F', '#F8BBD0', '#FFFFFF', '#FFB74D']

function BokehBackground({ activeRef }: { activeRef: React.RefObject<boolean | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId: number
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)

    const COUNT = window.innerWidth < 640 ? 6 : 10
    interface BokehOrb { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; color: string; phase: number; pulseSpeed: number }
    function makeOrb(): BokehOrb {
      const cw = canvas?.width ?? 800, ch = canvas?.height ?? 600
      return {
        x: Math.random() * cw, y: Math.random() * ch,
        size: 30 + Math.random() * 50,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
        opacity: 0.06 + Math.random() * 0.09,
        color: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)],
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.0008 + Math.random() * 0.0006,
      }
    }
    const orbs: BokehOrb[] = Array.from({ length: COUNT }, () => makeOrb())

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (activeRef.current) {
        const now = Date.now()
        for (const o of orbs) {
          o.x += o.speedX
          o.y += o.speedY
          // Soft bounce off edges
          if (o.x < -o.size) o.x = canvas.width + o.size
          if (o.x > canvas.width + o.size) o.x = -o.size
          if (o.y < -o.size) o.y = canvas.height + o.size
          if (o.y > canvas.height + o.size) o.y = -o.size

          const pulse = 0.5 + 0.5 * Math.sin(now * o.pulseSpeed + o.phase)
          const alpha = o.opacity * pulse

          const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.size)
          grad.addColorStop(0, o.color + Math.round(alpha * 255).toString(16).padStart(2, '0'))
          grad.addColorStop(0.6, o.color + Math.round(alpha * 128).toString(16).padStart(2, '0'))
          grad.addColorStop(1, o.color + '00')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(o.x, o.y, o.size, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [activeRef])
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[6] h-full w-full" />
}

/* ═══════════════════════════════════════════
   Petal Rain — falling petal particles
   ═══════════════════════════════════════════ */
const PETAL_COLORS = ['#F06292', '#F48FB1', '#FFCDD2', '#FFE0E6', '#FFF0F5']

function PetalRain({ activeRef }: { activeRef: React.RefObject<boolean | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId: number
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)

    const COUNT = window.innerWidth < 640 ? 15 : 25
    interface Petal { x: number; y: number; size: number; speedY: number; rotation: number; rotSpeed: number; phase: number; swayAmp: number; opacity: number; color: string; aspect: number }
    function makePetal(): Petal {
      const cw = canvas?.width ?? 800, ch = canvas?.height ?? 600
      return {
        x: Math.random() * cw,
        y: -20 - Math.random() * ch, // start above viewport, spread out
        size: 6 + Math.random() * 8,
        speedY: 0.3 + Math.random() * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
        swayAmp: 0.3 + Math.random() * 0.5,
        opacity: 0.3 + Math.random() * 0.4,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        aspect: 0.4 + Math.random() * 0.3,
      }
    }
    const petals: Petal[] = Array.from({ length: COUNT }, () => makePetal())

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (activeRef.current) {
        for (const p of petals) {
          p.y += p.speedY
          p.x += Math.sin(p.y * 0.005 + p.phase) * p.swayAmp
          p.rotation += p.rotSpeed

          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.scale(p.aspect, 1)
          ctx.globalAlpha = p.opacity
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()

          // Reset at bottom
          if (p.y > canvas.height + 20) {
            p.y = -20
            p.x = Math.random() * canvas.width
          }
        }
        ctx.globalAlpha = 1
      }
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [activeRef])
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[17] h-full w-full" />
}

/* ═══════════════════════════════════════════
   Sparkle canvas (hearts + sparkles)
   ═══════════════════════════════════════════ */
function BouquetSparkles({ activeRef }: { activeRef: React.RefObject<boolean | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId: number
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    const COLORS = ['#F06292', '#FFCDD2', '#FF80AB', '#FFD54F', '#F8BBD0']
    const COUNT = window.innerWidth < 640 ? 15 : 25
    interface Spark { x: number; y: number; size: number; speedY: number; phase: number; opacity: number; color: string; rotation: number; rotSpeed: number; swayAmp: number; type: 'heart' | 'sparkle' }
    function makeSpark(): Spark {
      const cw = canvas?.width ?? 800, ch = canvas?.height ?? 600
      return { x: cw * 0.2 + Math.random() * cw * 0.6, y: Math.random() * ch, size: Math.random() * 8 + 4, speedY: -(Math.random() * 0.5 + 0.2), phase: Math.random() * Math.PI * 2, opacity: Math.random() * 0.4 + 0.3, color: COLORS[Math.floor(Math.random() * COLORS.length)], rotation: Math.random() * Math.PI * 2, rotSpeed: (Math.random() - 0.5) * 0.02, swayAmp: Math.random() * 0.5 + 0.2, type: Math.random() < 0.4 ? 'heart' : 'sparkle' }
    }
    const sparks: Spark[] = Array.from({ length: COUNT }, () => makeSpark())
    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (activeRef.current) {
        const now = Date.now()
        for (const s of sparks) {
          s.y += s.speedY; s.x += Math.sin(s.y * 0.004 + s.phase) * s.swayAmp; s.rotation += s.rotSpeed
          ctx.globalAlpha = s.opacity * (0.5 + 0.5 * Math.sin(now * 0.0015 + s.phase))
          ctx.fillStyle = s.color
          if (s.type === 'heart') drawHeart(ctx, s.x, s.y, s.size, s.rotation)
          else drawSparkle(ctx, s.x, s.y, s.size, s.rotation)
          if (s.y < -20) { s.y = canvas.height + 20; s.x = canvas.width * 0.2 + Math.random() * canvas.width * 0.6 }
        }
        ctx.globalAlpha = 1
      }
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [activeRef])
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[18] h-full w-full" />
}

/* ═══════════════════════════════════════════
   Stems — originate from bottom, fan upward
   ═══════════════════════════════════════════ */
const STEMS = [
  { d: 'M400,700 C400,620 400,500 400,350', w: 3.5 },
  { d: 'M400,700 C380,600 340,480 290,350', w: 3 },
  { d: 'M400,700 C420,600 460,480 510,350', w: 3 },
  { d: 'M400,700 C370,580 310,460 250,320', w: 2.5 },
  { d: 'M400,700 C430,580 490,460 550,320', w: 2.5 },
  { d: 'M400,700 C395,580 380,450 370,280', w: 2 },
  { d: 'M400,700 C405,580 420,450 430,280', w: 2 },
]

/* ═══════════════════════════════════════════
   God-rays conic gradient style
   ═══════════════════════════════════════════ */
const GOD_RAYS_BG = `conic-gradient(
  from 0deg at 50% 60%,
  transparent 0deg, rgba(255,205,210,0.12) 15deg, transparent 30deg,
  rgba(255,182,193,0.08) 45deg, transparent 60deg, rgba(255,205,210,0.10) 75deg,
  transparent 90deg, rgba(255,182,193,0.06) 105deg, transparent 120deg,
  rgba(255,205,210,0.12) 135deg, transparent 150deg, rgba(255,182,193,0.08) 165deg,
  transparent 180deg, rgba(255,205,210,0.10) 195deg, transparent 210deg,
  rgba(255,182,193,0.06) 225deg, transparent 240deg, rgba(255,205,210,0.12) 255deg,
  transparent 270deg, rgba(255,182,193,0.08) 285deg, transparent 300deg,
  rgba(255,205,210,0.10) 315deg, transparent 330deg, rgba(255,182,193,0.06) 345deg,
  transparent 360deg
)`

/* ═══════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════ */
export function PhotoGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const sparklesActive = useRef(false)
  const petalActive = useRef(false)
  const bokehActive = useRef(false)
  const breathTween = useRef<gsap.core.Tween | null>(null)
  const rayTween = useRef<gsap.core.Tween | null>(null)

  useGSAP(() => {
    if (!sectionRef.current) return

    // Setup: stem stroke dash
    gsap.utils.toArray<SVGPathElement>('.bouquet-stem').forEach((path) => {
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    })

    // Setup: hide everything via clip-path (flowers reveal bottom→top)
    gsap.set('.flower-back', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 })
    gsap.set('.flower-mid', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 })
    gsap.set('.flower-front', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 })
    gsap.set('.flower-accent', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 })
    gsap.set('.bb-all', { scale: 0, opacity: 0, transformOrigin: 'center center' })
    gsap.set('.leaf-all', { scaleY: 0, opacity: 0, transformOrigin: 'bottom center' })

    // Setup: ribbon elements — all paths hidden via stroke-dash
    gsap.utils.toArray<SVGPathElement>('.ribbon-wrap, .ribbon-loop-l, .ribbon-loop-r, .ribbon-tail').forEach((path) => {
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    })
    gsap.set('.ribbon-loop-l, .ribbon-loop-r', { fillOpacity: 0 })
    gsap.set('.ribbon-knot', { scale: 0, opacity: 0, transformOrigin: 'center center' })

    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, pin: true, scrub: 1, start: 'top top', end: '+=300%' },
    })

    // Phase 1: Hold in darkness
    tl.to({}, { duration: 0.05 }, 0)

    // Phase 2: Stems draw on + lighten slightly
    tl.to('.bouquet-stem', { strokeDashoffset: 0, duration: 0.12, ease: 'power1.inOut', stagger: 0.01 }, 0.05)
    tl.to('.dark-overlay', { opacity: 0.6, duration: 0.12, ease: 'power2.inOut' }, 0.05)

    // Phase 3: Leaves grow up from stems
    tl.to('.leaf-all', { scaleY: 1, opacity: 0.75, duration: 0.10, ease: 'power2.out', stagger: 0.012 }, 0.12)

    // Phase 3b: Ribbon wraps around stems (continuous drawing)
    tl.to('.ribbon-wrap', { strokeDashoffset: 0, duration: 0.04, ease: 'power1.inOut' }, 0.15)

    // Phase 3c: Bow loops draw on simultaneously
    tl.to('.ribbon-loop-l', { strokeDashoffset: 0, duration: 0.03, ease: 'power2.out' }, 0.175)
    tl.to('.ribbon-loop-r', { strokeDashoffset: 0, duration: 0.03, ease: 'power2.out' }, 0.18)
    tl.to('.ribbon-loop-l, .ribbon-loop-r', { fillOpacity: 0.3, duration: 0.02, ease: 'power1.out' }, 0.195)

    // Phase 3d: Knot appears + tighten pulse
    tl.to('.ribbon-knot', { scale: 1, opacity: 1, duration: 0.02, ease: 'back.out(2)' }, 0.20)
    tl.to('.ribbon-group', { scaleX: 0.95, scaleY: 1.03, duration: 0.015, ease: 'power2.in', transformOrigin: '400px 587px' }, 0.205)
    tl.to('.ribbon-group', { scaleX: 1, scaleY: 1, duration: 0.015, ease: 'elastic.out(1,0.5)', transformOrigin: '400px 587px' }, 0.22)

    // Phase 3e: Tails drop down
    tl.to('.ribbon-tail', { strokeDashoffset: 0, duration: 0.04, ease: 'power1.out', stagger: 0.008 }, 0.21)

    // Phase 4: Back flowers — clip-path reveal bottom→top
    tl.to('.flower-back', { opacity: 1, duration: 0.02 }, 0.18)
    tl.to('.flower-back', {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.15, ease: 'power2.out', stagger: 0.03,
    }, 0.18)
    tl.to('.dark-overlay', { opacity: 0.3, duration: 0.10, ease: 'power2.inOut' }, 0.22)

    // Phase 5: Mid flowers — clip-path reveal
    tl.to('.flower-mid', { opacity: 1, duration: 0.02 }, 0.28)
    tl.to('.flower-mid', {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.15, ease: 'power2.out', stagger: 0.025,
    }, 0.28)

    // Phase 6: Front flowers — clip-path reveal (grandest)
    tl.to('.flower-front', { opacity: 1, duration: 0.02 }, 0.36)
    tl.to('.flower-front', {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.18, ease: 'power2.out', stagger: 0.02,
    }, 0.36)

    // Phase 7: Accent flowers — clip-path reveal
    tl.to('.flower-accent', { opacity: 1, duration: 0.02 }, 0.42)
    tl.to('.flower-accent', {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.12, ease: 'power2.out', stagger: 0.02,
    }, 0.42)

    // Phase 8: Baby's breath pops
    tl.to('.bb-all', { scale: 1, opacity: 1, duration: 0.08, ease: 'elastic.out(1,0.6)', stagger: 0.012 }, 0.48)

    // Phase 9: Light reveals + god-rays
    tl.to('.dark-overlay', { opacity: 0, duration: 0.15, ease: 'power2.inOut' }, 0.50)
    tl.to('.warm-glow', { opacity: 1, duration: 0.20, ease: 'power2.inOut' }, 0.50)
    tl.to('.god-rays', { opacity: 0.7, duration: 0.15, ease: 'power2.out' }, 0.50)
    tl.to('.light-wash', { opacity: 0.85, duration: 0.20, ease: 'power2.inOut' }, 0.52)

    // Phase 10: Bokeh activates + god-rays start rotating + bouquet breathing
    tl.call(() => {
      bokehActive.current = true
      rayTween.current = gsap.to('.god-rays', { rotation: 15, duration: 20, ease: 'none', repeat: -1 })
    }, [], 0.55)

    tl.call(() => {
      breathTween.current = gsap.to('.bouquet-group', {
        scale: 1.03, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1,
        transformOrigin: '400px 450px',
      })
    }, [], 0.60)

    // Phase 11: "For You" text
    tl.from('.for-you-text', { autoAlpha: 0, y: 30, scale: 0.9, duration: 0.12, ease: 'power3.out' }, 0.65)

    // Phase 12: Petal rain + sparkles
    tl.call(() => { petalActive.current = true }, [], 0.68)
    tl.call(() => { sparklesActive.current = true }, [], 0.70)

    // Phase 13: Hold
    tl.to({}, { duration: 0.25 }, 0.75)

    return () => {
      breathTween.current?.kill()
      rayTween.current?.kill()
    }
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="photo-gallery"
      className="relative h-[100dvh] w-full overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a0a10 0%, #2d0f1a 50%, #1a0a10 100%)' }}>

      <WallMolding position="top" />

      {/* Warm glow (z-4) */}
      <div className="warm-glow pointer-events-none absolute inset-0 z-[4] opacity-0"
           style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(240,98,146,0.25) 0%, rgba(255,205,210,0.1) 40%, transparent 70%)' }} />

      {/* Light wash (z-5) */}
      <div className="light-wash pointer-events-none absolute inset-0 z-[5] opacity-0"
           style={{ background: 'linear-gradient(180deg, rgba(255,240,243,0.9) 0%, rgba(252,228,236,0.85) 50%, rgba(255,245,245,0.9) 100%)' }} />

      {/* Bokeh background (z-6) */}
      <BokehBackground activeRef={bokehActive} />

      {/* Dark overlay (z-10) */}
      <div className="dark-overlay pointer-events-none absolute inset-0 z-10" style={{ background: 'rgba(10,4,6,0.92)' }} />

      {/* God-rays (z-12) */}
      <div className="god-rays pointer-events-none absolute inset-0 z-[12] opacity-0"
           style={{ background: GOD_RAYS_BG, filter: 'blur(8px)' }} />

      {/* Exhibit label (z-20) */}
      <div className="absolute top-0 left-0 right-0 z-20 flex flex-col items-center pt-6">
        <ExhibitNumber number={4} className="mb-2" />
        <h2 className="text-sm tracking-[0.3em] uppercase opacity-50"
            style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,205,210,0.6)' }}>
          The Bouquet
        </h2>
      </div>

      {/* ═══════════ SVG Grand Bouquet (z-15) ═══════════ */}
      <svg viewBox="0 0 800 900" className="absolute inset-0 z-[15] h-full w-full"
           preserveAspectRatio="xMidYMax meet" fill="none">
        <BouquetDefs />

        <g className="bouquet-group" style={{ transformOrigin: '400px 700px' }}>

          {/* ── 1. Stems ── */}
          {STEMS.map((s, i) => (
            <path key={i} className="bouquet-stem" d={s.d} stroke="url(#stem-grad)" strokeWidth={s.w} strokeLinecap="round" />
          ))}

          {/* ── 2. Ribbon (continuous bow-tying animation) ── */}
          <g className="ribbon-group">
            {/* Wrap around stems */}
            <path className="ribbon-wrap"
                  d="M350,587 C350,578 370,575 400,575 C430,575 450,578 450,587 C450,596 430,599 400,599 C370,599 350,596 350,587Z"
                  stroke="#F48FB1" strokeWidth="8" fill="none" strokeLinecap="round" />
            {/* Left bow loop */}
            <path className="ribbon-loop-l"
                  d="M400,587 C388,574 362,562 350,572 C338,582 360,596 400,587Z"
                  stroke="#F06292" strokeWidth="6" fill="rgba(240,98,146,0.3)" strokeLinecap="round" strokeLinejoin="round" />
            {/* Right bow loop */}
            <path className="ribbon-loop-r"
                  d="M400,587 C412,574 438,562 450,572 C462,582 440,596 400,587Z"
                  stroke="#F06292" strokeWidth="6" fill="rgba(240,98,146,0.3)" strokeLinecap="round" strokeLinejoin="round" />
            {/* Center knot */}
            <ellipse className="ribbon-knot" cx={400} cy={587} rx={6} ry={5} fill="#E91E63" />
            {/* Trailing ends */}
            <path className="ribbon-tail" d="M396,592 C390,620 384,650 378,690" stroke="#F48FB1" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path className="ribbon-tail" d="M404,592 C410,620 416,650 422,690" stroke="#F48FB1" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>

          {/* ── 3. Back leaves ── */}
          <Leaf cx={300} cy={560} rotation={-35} scale={1.0} />
          <Leaf cx={500} cy={550} rotation={30} scale={1.0} />
          <Leaf cx={230} cy={520} rotation={-50} scale={0.9} />
          <Leaf cx={570} cy={515} rotation={45} scale={0.9} />

          {/* ── 3. Back flowers ── */}
          {BACK_FLOWERS.map((f, i) => (
            <FlowerImage key={`back-${i}`} className="flower-back" {...f} />
          ))}

          {/* ── 4. Back baby's breath ── */}
          <BabyBreath cx={210} cy={410} scale={0.7} />
          <BabyBreath cx={590} cy={400} scale={0.7} />

          {/* ── 5. Mid flowers ── */}
          {MID_FLOWERS.map((f, i) => (
            <FlowerImage key={`mid-${i}`} className="flower-mid" {...f} />
          ))}

          {/* ── 6. Mid baby's breath ── */}
          <BabyBreath cx={270} cy={380} scale={0.8} />
          <BabyBreath cx={530} cy={370} scale={0.8} />
          <BabyBreath cx={360} cy={350} scale={0.65} />
          <BabyBreath cx={440} cy={345} scale={0.65} />

          {/* ── 7. Front flowers ── */}
          {FRONT_FLOWERS.map((f, i) => (
            <FlowerImage key={`front-${i}`} className="flower-front" {...f} />
          ))}

          {/* ── 8. Front baby's breath ── */}
          <BabyBreath cx={310} cy={490} scale={0.6} />
          <BabyBreath cx={490} cy={480} scale={0.6} />

          {/* ── 9. Accent/filler flowers ── */}
          {ACCENT_FLOWERS.map((f, i) => (
            <FlowerImage key={`accent-${i}`} className="flower-accent" {...f} />
          ))}

          {/* ── 10. Front leaves ── */}
          <Leaf cx={260} cy={580} rotation={-25} scale={1.1} />
          <Leaf cx={540} cy={570} rotation={22} scale={1.1} />
        </g>
      </svg>

      {/* Petal rain (z-17) */}
      <PetalRain activeRef={petalActive} />

      {/* Sparkles (z-18) */}
      <BouquetSparkles activeRef={sparklesActive} />

      {/* "For You" text (z-20) */}
      <div className="for-you-text absolute inset-x-0 bottom-[12%] z-20 text-center invisible">
        <p className="text-[clamp(2.5rem,8vw,5rem)] leading-tight"
           style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--color-wine)' }}>
          For You
        </p>
      </div>
    </section>
  )
}
