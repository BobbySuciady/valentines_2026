import { useRef, useEffect, useMemo } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { ExhibitNumber } from '@/components/Museum/ExhibitNumber'
import { WallMolding } from '@/components/Museum/WallMolding'
import { drawSparkle, drawHeart } from '@/lib/canvas-shapes'

/* ── All 62 photos from firstmemories folder (1:1 with heart tiles) ── */
const ALL_PHOTOS = [
  '/photos/firstmemories/F446A278-5293-47EC-A2DB-E7A53D6A14A2_4_5005_c.jpeg',
  '/photos/firstmemories/022A8B5A-EEBA-426A-9045-24D12405F0F7_4_5005_c.jpeg',
  '/photos/firstmemories/6B71F3CE-6C7A-4F09-8EF4-E1435A1F44B5_4_5005_c.jpeg',
  '/photos/firstmemories/F11B3C9F-018D-4A97-85D1-6E395F93B598_4_5005_c.jpeg',
  '/photos/firstmemories/9A47F644-B373-4B31-BA9C-937F5F8420C4_4_5005_c.jpeg',
  '/photos/firstmemories/824B76FC-BEBF-4BF2-B651-035F632D6212.JPG',
  '/photos/firstmemories/7D175651-C943-46A9-BFE1-963868197A29.JPG',
  '/photos/firstmemories/C4DBFBE6-FCD0-4794-A82B-1A31B8931925.JPG',
  '/photos/firstmemories/E80780AB-E59B-462E-BD73-93FF0B543E61.JPG',
  '/photos/firstmemories/3ED758ED-730D-4E00-AE11-832C97EAB3C7.JPG',
  '/photos/firstmemories/B8A36325-F58B-4833-BB43-C90BA1C4F2BF.JPG',
  '/photos/firstmemories/AE68F744-5563-4EC5-9B52-C7D4ADB566A3.JPG',
  '/photos/firstmemories/383A67A9-4E8D-40B8-8237-4CB206C4EECB_4_5005_c.jpeg',
  '/photos/firstmemories/E7D5A8CB-E72F-42F7-9CEF-67B2C9A1CA4D_4_5005_c.jpeg',
  '/photos/firstmemories/7C435E4D-0D59-452B-99A1-E5AC9F0081F7_4_5005_c.jpeg',
  '/photos/firstmemories/36BAFEF4-13D2-485C-819D-C451EE9F015D_4_5005_c.jpeg',
  '/photos/firstmemories/F9F1B3B3-7B2A-4DAE-9D66-CA36D8B7AF79_4_5005_c.jpeg',
  '/photos/firstmemories/12E9E41D-DE0A-4A27-9383-83C5F3401DCF_4_5005_c.jpeg',
  '/photos/firstmemories/C8017E7F-536E-43A6-B4E3-F92392428BB2_4_5005_c.jpeg',
  '/photos/firstmemories/39429C8E-1141-4ED1-B677-EAD5299D5665_4_5005_c.jpeg',
  '/photos/firstmemories/A1E8147C-CC17-4E4C-9BD6-57AAC790BF1B_4_5005_c.jpeg',
  '/photos/firstmemories/E2DC7B23-24C0-4AFE-83D7-2E38DB65D10D_4_5005_c.jpeg',
  '/photos/firstmemories/90D652A1-8A0F-422E-A9FD-158D93684361_4_5005_c.jpeg',
  '/photos/firstmemories/75D1ABEC-F039-4B4F-B9EC-2DEDD397B014_4_5005_c.jpeg',
  '/photos/firstmemories/6E78C0DE-1549-4CDB-81E8-3BD4E18F1C05_4_5005_c.jpeg',
  '/photos/firstmemories/38C0182E-D852-429C-BBA3-A926BA23312C_4_5005_c.jpeg',
  '/photos/firstmemories/5D056169-2637-4690-999D-3E48BAE43B7E_4_5005_c.jpeg',
  '/photos/firstmemories/19937BF9-1ABB-41E1-AAFD-06E226FE7AB7_4_5005_c.jpeg',
  '/photos/firstmemories/98553070-5758-4B16-82CA-D90E2186C6B1.JPG',
  '/photos/firstmemories/4ECD70B0-AE86-4A38-828C-1D732B1B41C7_4_5005_c.jpeg',
  '/photos/firstmemories/ECBA77E1-A6CB-4EC7-AB6D-D5D5CC83609D.JPG',
  '/photos/firstmemories/909C69DB-669D-49BF-9045-4E5B20F5EC59_4_5005_c.jpeg',
  '/photos/firstmemories/151C0A7E-54C8-4905-BC97-9013FA6DC38A.JPG',
  '/photos/firstmemories/7FD7D375-6BAC-4F9E-BCC8-72D4E12ABCB3_4_5005_c.jpeg',
  '/photos/firstmemories/F18247D2-A425-4F93-A593-99BB766CBBAF_4_5005_c.jpeg',
  '/photos/firstmemories/1B737C69-BE56-40B8-885D-BB303BB1B8E8_4_5005_c.jpeg',
  '/photos/firstmemories/F70D9E4A-5EA2-4BB3-ABE9-C62CA2AFC457_4_5005_c.jpeg',
  '/photos/firstmemories/BDC32A3C-8351-4081-B286-9F918D8C6382_4_5005_c.jpeg',
  '/photos/firstmemories/E599B42C-B9BC-44E4-8318-870BEFA52181_4_5005_c.jpeg',
  '/photos/firstmemories/48EF596C-F85F-46CB-8478-EAA0DABA39BF_4_5005_c.jpeg',
  '/photos/firstmemories/A0B1DA7C-26C7-407B-9B77-691290EA378B_4_5005_c.jpeg',
  '/photos/firstmemories/149095A4-66B5-4B7C-8AC1-0DF3F9C7556D_4_5005_c.jpeg',
  '/photos/firstmemories/4D8551B4-7360-41E2-B1ED-043289AB2C4A_4_5005_c.jpeg',
  '/photos/firstmemories/9EBDA413-DA91-4B94-9FED-1C9E0F4C9D87_4_5005_c.jpeg',
  '/photos/firstmemories/856EAA0D-31CB-492F-9815-63AD47D6A17C_4_5005_c.jpeg',
  '/photos/firstmemories/85BAFBE6-488D-4993-B1D7-4A1A5AE3555E_4_5005_c.jpeg',
  '/photos/firstmemories/E6053C94-27B3-44CD-820A-BBDC840AA277_4_5005_c.jpeg',
  '/photos/firstmemories/ED80A218-9E76-4973-A4C6-0E8E41247B70_4_5005_c.jpeg',
  '/photos/firstmemories/E506E441-8B76-419E-B6A6-F8627A6BDF9B_4_5005_c.jpeg',
  '/photos/firstmemories/63DFC939-B44B-4CC5-A55E-69045C05469F_4_5005_c.jpeg',
  '/photos/firstmemories/B1BDCFA5-4ABE-4342-B18D-2A4DBCD82DEF_4_5005_c.jpeg',
  '/photos/firstmemories/41B4F539-CA87-43B5-B988-7194D1189EB3_4_5005_c.jpeg',
  '/photos/firstmemories/1A16BD74-08D8-48EF-A2D2-55B97C69D6DE_4_5005_c.jpeg',
  '/photos/firstmemories/DC4D4AEC-D966-4871-A929-50B1AB77C8BB_4_5005_c.jpeg',
  '/photos/firstmemories/76071AF6-1BA2-4903-B71E-A3D3BF18302A_4_5005_c.jpeg',
  '/photos/firstmemories/7F1A8034-121F-4FBF-8871-1A3AC6AE081E_4_5005_c.jpeg',
  '/photos/firstmemories/E3298351-7CFC-41A1-B309-461CAD4B6F7E_4_5005_c.jpeg',
  '/photos/firstmemories/C2534FD6-229C-4A94-BE9A-0407038C8D5B_4_5005_c.jpeg',
  '/photos/firstmemories/1FAAF5AD-CEED-4D2E-B134-E9582F3106FB_4_5005_c.jpeg',
  '/photos/firstmemories/E10ED528-DF28-4F3C-85E0-987CDAA89A98_4_5005_c.jpeg',
  '/photos/firstmemories/A56B6E09-A82B-49B7-B4BE-D9E7FD1B8B7A_4_5005_c.jpeg',
  '/photos/firstmemories/E25A82E0-684A-4478-91B6-0EB3B311C610_4_5005_c.jpeg',
]

/* ── Heart grid (1 = photo tile, 0 = empty) ── */
const HEART_GRID = [
  [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
]

const COLS = 10
const ROWS = HEART_GRID.length
const TILE_SIZE = 60
const GAP = 5
const STEP = TILE_SIZE + GAP

/* Deterministic pseudo-random from seed */
function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

interface TileData {
  gridX: number
  gridY: number
  photo: string
  scatterX: number
  scatterY: number
  scatterRot: number
  scatterScale: number
}

function computeTiles(): TileData[] {
  const tiles: TileData[] = []
  const totalW = COLS * STEP - GAP
  const totalH = ROWS * STEP - GAP
  let photoIdx = 0

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if (!HEART_GRID[row][col]) continue

      const gridX = col * STEP - totalW / 2
      const gridY = row * STEP - totalH / 2
      const seed = photoIdx * 7 + 42

      tiles.push({
        gridX,
        gridY,
        photo: ALL_PHOTOS[photoIdx % ALL_PHOTOS.length],
        scatterX: (seededRandom(seed) - 0.5) * 900,
        scatterY: (seededRandom(seed + 1) - 0.5) * 600,
        scatterRot: (seededRandom(seed + 2) - 0.5) * 60,
        scatterScale: 0.5 + seededRandom(seed + 3) * 0.8,
      })
      photoIdx++
    }
  }
  return tiles
}

/* ── Heart Bokeh (toned down) ── */
const BOKEH_HEARTS = [
  { x: '8%', y: '20%', size: 150, blur: 35, opacity: 0.15, color: '#CE93D8' },
  { x: '90%', y: '25%', size: 130, blur: 30, opacity: 0.13, color: 'var(--color-blush)' },
  { x: '5%', y: '70%', size: 170, blur: 35, opacity: 0.16, color: 'var(--color-accent-light)' },
  { x: '88%', y: '65%', size: 140, blur: 30, opacity: 0.14, color: '#CE93D8' },
  { x: '50%', y: '85%', size: 180, blur: 38, opacity: 0.18, color: 'var(--color-blush)' },
  { x: '45%', y: '15%', size: 120, blur: 28, opacity: 0.12, color: 'var(--color-accent-light)' },
]

function MemoryBokeh() {
  return (
    <>
      {BOKEH_HEARTS.map((h, i) => (
        <div
          key={i}
          className="memory-bokeh pointer-events-none absolute z-0 invisible"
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

/* ── Heart Burst (one-shot radial explosion on beat 3) ── */
function HeartBurst({ triggerRef }: { triggerRef: React.RefObject<boolean | null> }) {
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

    const COLORS = ['#F06292', '#FFD54F', '#FFCDD2', '#FF80AB', '#E1BEE7', '#FFF8E1']

    interface BurstParticle {
      x: number; y: number; vx: number; vy: number
      size: number; opacity: number; color: string
      rotation: number; rotSpeed: number
      type: 'heart' | 'sparkle'
      life: number; maxLife: number
    }

    let particles: BurstParticle[] = []
    let hasTriggered = false

    function spawnBurst() {
      const cx = canvas!.width / 2
      const cy = canvas!.height / 2
      particles = []
      for (let i = 0; i < 28; i++) {
        const angle = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.4
        const speed = 3 + Math.random() * 5
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 4 + Math.random() * 8,
          opacity: 0.7 + Math.random() * 0.3,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.06,
          type: Math.random() < 0.5 ? 'heart' : 'sparkle',
          life: 0,
          maxLife: 60 + Math.random() * 40,
        })
      }
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (triggerRef.current && !hasTriggered) {
        hasTriggered = true
        spawnBurst()
      }
      if (!triggerRef.current) {
        hasTriggered = false
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life++
        if (p.life > p.maxLife) { particles.splice(i, 1); continue }
        p.vx *= 0.96
        p.vy *= 0.96
        p.vy += 0.02
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotSpeed
        const lifeRatio = 1 - p.life / p.maxLife
        ctx.globalAlpha = p.opacity * lifeRatio
        ctx.fillStyle = p.color
        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size * lifeRatio, p.rotation)
        } else {
          drawSparkle(ctx, p.x, p.y, p.size * lifeRatio, p.rotation)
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
  }, [triggerRef])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  )
}

/* ── Sparkle Rain (lighter) ── */
function SparkleRain() {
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

    const COLORS = ['#CE93D8', '#F48FB1', '#FFCDD2', '#FFD54F', '#E1BEE7']

    interface Particle {
      x: number; y: number; size: number; speedY: number
      phase: number; opacity: number; color: string
      rotation: number; rotSpeed: number; swayAmp: number
      type: 'heart' | 'sparkle'
    }

    const particles: Particle[] = []
    for (let i = 0; i < 15; i++) {
      particles.push(makeParticle())
    }

    function makeParticle(): Particle {
      const cw = canvas?.width ?? 800
      const ch = canvas?.height ?? 600
      return {
        x: Math.random() * cw,
        y: Math.random() * ch,
        size: Math.random() * 8 + 5,
        speedY: -(Math.random() * 0.25 + 0.1),
        phase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.3 + 0.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        swayAmp: Math.random() * 0.3 + 0.15,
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
        const twinkle = p.opacity * (0.5 + 0.5 * Math.sin(now * 0.0012 + p.phase))
        ctx.globalAlpha = twinkle
        ctx.fillStyle = p.color
        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation)
        } else {
          drawSparkle(ctx, p.x, p.y, p.size, p.rotation)
        }
        if (p.y < -15) {
          p.y = canvas.height + 15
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
      className="memory-sparkles pointer-events-none absolute inset-0 z-0 h-full w-full invisible"
    />
  )
}

export function FirstMemories() {
  const sectionRef = useRef<HTMLElement>(null)
  const mosaicRef = useRef<HTMLDivElement>(null)
  const burstActive = useRef<boolean>(false)
  const pulseHasPlayed = useRef(false)
  const tiles = useMemo(() => computeTiles(), [])

  useGSAP(
    () => {
      if (!sectionRef.current || !mosaicRef.current) return

      // Bokeh ambient float
      gsap.utils.toArray<HTMLElement>('.memory-bokeh').forEach((el, i) => {
        gsap.to(el, {
          y: '+=12',
          scale: 1.08,
          duration: 4 + i * 0.7,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.4,
        })
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: '+=200%',
        },
      })

      // Bokeh + sparkles appear
      tl.from('.memory-bokeh', { autoAlpha: 0, scale: 0.5, duration: 0.15, stagger: 0.02, ease: 'power2.out' }, 0)
      tl.from('.memory-sparkles', { autoAlpha: 0, duration: 0.15, ease: 'power2.out' }, 0)

      // Title fades in
      tl.from('.memories-title', { autoAlpha: 0, y: 20, duration: 0.1, ease: 'power3.out' }, 0)

      // Tiles appear (scattered)
      tl.from('.heart-tile', {
        autoAlpha: 0,
        duration: 0.08,
        stagger: { each: 0.003, from: 'random' },
        ease: 'power2.out',
      }, 0.05)

      // Tiles fly from scatter positions to grid positions
      const tileEls = gsap.utils.toArray<HTMLElement>('.heart-tile')
      tileEls.forEach((el, i) => {
        const tile = tiles[i]
        if (!tile) return

        // Set initial scatter position
        gsap.set(el, {
          x: tile.scatterX,
          y: tile.scatterY,
          rotation: tile.scatterRot,
          scale: tile.scatterScale,
        })

        // Animate to grid position (x:0, y:0 = CSS position)
        tl.to(el, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.35,
          ease: 'power3.inOut',
        }, 0.15 + i * 0.003)
      })

      // ── Celebration: Neon heart pulse gate ──
      gsap.set(mosaicRef.current, { transformOrigin: 'center center' })

      // Glow fades in as heart forms
      tl.to('.heart-glow', { opacity: 0.3, duration: 0.08, ease: 'power2.out' }, 0.50)

      // Background warms from lavender to pink
      tl.to(sectionRef.current, {
        background: 'linear-gradient(180deg, #FCE4EC 0%, #F8BBD0 50%, #FCE4EC 100%)',
        duration: 0.25,
        ease: 'power1.inOut',
      }, 0.40)

      // Reset pulse when scrolling back
      tl.call(() => { pulseHasPlayed.current = false }, [], 0.40)

      // Trigger auto-playing pulse when heart is formed
      tl.call(() => {
        if (pulseHasPlayed.current) return
        pulseHasPlayed.current = true

        const pulseTl = gsap.timeline()

        // Beat 1: mosaic scale + neon heart pulse
        pulseTl.to(mosaicRef.current, { scale: 1.06, duration: 0.15, ease: 'power2.out' })
        pulseTl.to(mosaicRef.current, { scale: 1, duration: 0.2, ease: 'power1.inOut' })
        pulseTl.fromTo('.heart-pulse-svg',
          { opacity: 0.8, scale: 1 },
          { opacity: 0, scale: 2.5, duration: 0.8, ease: 'power2.out' },
          0)

        // Beat 2: bigger
        pulseTl.to(mosaicRef.current, { scale: 1.08, duration: 0.15, ease: 'power2.out' }, 0.5)
        pulseTl.to(mosaicRef.current, { scale: 1, duration: 0.2, ease: 'power1.inOut' }, 0.65)
        pulseTl.fromTo('.heart-pulse-svg',
          { opacity: 0.9, scale: 1 },
          { opacity: 0, scale: 3, duration: 0.8, ease: 'power2.out' },
          0.5)

        // Beat 3: biggest + sparkle burst
        pulseTl.to(mosaicRef.current, { scale: 1.10, duration: 0.15, ease: 'power2.out' }, 1.1)
        pulseTl.to(mosaicRef.current, { scale: 1, duration: 0.25, ease: 'elastic.out(1,0.5)' }, 1.25)
        pulseTl.fromTo('.heart-pulse-svg',
          { opacity: 1, scale: 1 },
          { opacity: 0, scale: 3.5, duration: 1, ease: 'power2.out' },
          1.1)
        pulseTl.call(() => { burstActive.current = true }, [], 1.1)
        pulseTl.call(() => { burstActive.current = false }, [], 1.8)

        // Glow intensifies on beat 3
        pulseTl.to('.heart-glow', { opacity: 0.8, scale: 1.1, duration: 0.3 }, 1.1)
        pulseTl.to('.heart-glow', { opacity: 0.4, scale: 1, duration: 0.5 }, 1.5)
      }, [], 0.55)

      // Dead zone: user scrolls but nothing visual changes (pulse plays during this)
      tl.to({}, { duration: 0.25 }, 0.55)

      // Fade out
      tl.to(sectionRef.current?.querySelector('.scene-content'), {
        autoAlpha: 0,
        y: -30,
        duration: 0.15,
      }, 0.80)
    },
    { scope: sectionRef },
  )

  const totalW = COLS * STEP - GAP
  const totalH = ROWS * STEP - GAP

  return (
    <section
      ref={sectionRef}
      id="first-memories"
      className="scene-vignette bg-romantic-pattern relative h-[100dvh] w-full overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #F3E5F5 0%, #EDE0F0 50%, #F8F0FA 100%)' }}
    >
      <WallMolding position="top" />

      {/* Background layers */}
      <MemoryBokeh />
      <SparkleRain />

      <div className="scene-content flex h-full flex-col items-center justify-center">
        {/* Title */}
        <div className="memories-title mb-8 flex flex-col items-center invisible">
          <ExhibitNumber number={2} className="mb-3" />
          <div className="flex items-center">
            <div className="h-px w-12 bg-[var(--color-accent-muted)] opacity-40" />
            <h2 className="mx-6 font-[var(--font-display)] text-[clamp(1.5rem,4vw,2.5rem)] text-[var(--color-accent)] tracking-wide">
              First Memories
            </h2>
            <div className="h-px w-12 bg-[var(--color-accent-muted)] opacity-40" />
          </div>
        </div>

        {/* Radial warmth glow (behind mosaic) */}
        <div
          className="heart-glow pointer-events-none absolute z-0"
          style={{
            width: '150%',
            height: '150%',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(ellipse at center, rgba(240,98,146,0.35) 0%, rgba(244,143,177,0.15) 30%, rgba(255,205,210,0.05) 55%, transparent 75%)',
            opacity: 0,
            filter: 'blur(20px)',
          }}
        />

        {/* Neon heart-shaped pulse */}
        <svg className="heart-pulse-svg pointer-events-none absolute z-[5]"
             viewBox="0 0 100 100"
             style={{
               width: 350, height: 350,
               left: '50%', top: '50%',
               transform: 'translate(-50%, -50%)',
               opacity: 0,
             }}>
          <defs>
            <filter id="neon-glow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M50 85 C50 85 15 55 15 35 C15 20 25 12 35 18 C42 22 47 28 50 35 C53 28 58 22 65 18 C75 12 85 20 85 35 C85 55 50 85 50 85Z"
            fill="none"
            stroke="#F06292"
            strokeWidth="3"
            filter="url(#neon-glow)"
          />
        </svg>

        {/* Heart mosaic */}
        <div
          ref={mosaicRef}
          className="relative"
          style={{ width: totalW, height: totalH }}
        >
          {tiles.map((tile, i) => (
            <div
              key={i}
              className="heart-tile absolute overflow-hidden rounded-lg shadow-md invisible"
              style={{
                width: TILE_SIZE,
                height: TILE_SIZE,
                left: tile.gridX + totalW / 2,
                top: tile.gridY + totalH / 2,
              }}
            >
              <img
                src={tile.photo}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Sparkle burst canvas */}
        <HeartBurst triggerRef={burstActive} />
      </div>
    </section>
  )
}
