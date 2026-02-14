import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/gsap-setup'

interface WalkingCoupleProps {
  scrollProgress: number
  isAtEnd: boolean
}

// Color constants
const SKIN = '#F0C9A0'
const HAIR = '#1A1215'
const GUY_SHIRT = '#F0F0F0'
const GUY_PANTS = '#6B7280'
const GUY_SHOES = '#F5F5F5'
const GLASSES = '#4A4A4A'
const GIRL_SHIRT = '#F0F0F0'
const GIRL_SKIRT = '#1A1215'
const GIRL_SHOES = '#2C2420'
const GIRL_LIPS = '#D4919A'

export function WalkingCouple({ scrollProgress, isAtEnd }: WalkingCoupleProps) {
  const coupleRef = useRef<SVGGElement>(null)
  const figure1Ref = useRef<SVGGElement>(null)

  // Figure 1 limbs (guy)
  const f1FrontLegRef = useRef<SVGGElement>(null)
  const f1BackLegRef = useRef<SVGGElement>(null)
  const f1FrontArmRef = useRef<SVGGElement>(null)
  const f1BackArmRef = useRef<SVGGElement>(null)

  // Figure 2 limbs (girl)
  const f2FrontLegRef = useRef<SVGGElement>(null)
  const f2BackLegRef = useRef<SVGGElement>(null)
  const f2FrontArmRef = useRef<SVGGElement>(null)
  const f2BackArmRef = useRef<SVGGElement>(null)
  const holdingHandsRef = useRef<SVGGElement>(null)

  // Walk cycle state
  const walkPhaseRef = useRef(0)
  const prevProgressRef = useRef(0)
  const wasAtEndRef = useRef(false)

  // Walk cycle animation driven by scroll
  useEffect(() => {
    const delta = Math.abs(scrollProgress - prevProgressRef.current)
    prevProgressRef.current = scrollProgress

    if (isAtEnd) return

    walkPhaseRef.current += delta * 80

    const phase = walkPhaseRef.current
    const legSwing = Math.sin(phase) * 18
    const armSwing = Math.sin(phase) * 12
    const bodyBob = Math.sin(phase * 2) * 1.5
    const tilt = Math.sin(phase) * 1

    // Figure 1 limbs
    gsap.set(f1FrontLegRef.current, { rotation: legSwing, transformOrigin: 'top center' })
    gsap.set(f1BackLegRef.current, { rotation: -legSwing, transformOrigin: 'top center' })
    gsap.set(f1FrontArmRef.current, { rotation: 0, transformOrigin: 'top center' })
    gsap.set(f1BackArmRef.current, { rotation: armSwing, transformOrigin: 'top center' })

    // Figure 2 limbs (offset phase)
    const phase2 = phase + Math.PI * 0.5
    const legSwing2 = Math.sin(phase2) * 16
    const armSwing2 = Math.sin(phase2) * 10

    gsap.set(f2FrontLegRef.current, { rotation: legSwing2, transformOrigin: 'top center' })
    gsap.set(f2BackLegRef.current, { rotation: -legSwing2, transformOrigin: 'top center' })
    gsap.set(f2FrontArmRef.current, { rotation: -armSwing2, transformOrigin: 'top center' })
    gsap.set(f2BackArmRef.current, { rotation: 0, transformOrigin: 'top center' })

    // Body bob and tilt
    gsap.set(coupleRef.current, { y: bodyBob, rotation: tilt, transformOrigin: 'bottom center' })
  }, [scrollProgress, isAtEnd])

  // Finale pose: stop and face each other
  useEffect(() => {
    if (isAtEnd && !wasAtEndRef.current) {
      wasAtEndRef.current = true

      gsap.to(figure1Ref.current, { scaleX: -1, x: 12, duration: 0.6, ease: 'power2.inOut' })

      const allLimbs = [
        f1FrontLegRef, f1BackLegRef, f1FrontArmRef, f1BackArmRef,
        f2FrontLegRef, f2BackLegRef, f2FrontArmRef, f2BackArmRef,
      ]
      allLimbs.forEach((ref) => {
        gsap.to(ref.current, { rotation: 0, duration: 0.4, ease: 'power2.out' })
      })

      gsap.to(coupleRef.current, { y: 0, rotation: 0, duration: 0.4, ease: 'power2.out' })
      gsap.to(holdingHandsRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' })
    } else if (!isAtEnd && wasAtEndRef.current) {
      wasAtEndRef.current = false
      gsap.to(figure1Ref.current, { scaleX: 1, x: 0, duration: 0.4, ease: 'power2.inOut' })
      gsap.to(holdingHandsRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' })
    }
  }, [isAtEnd])

  return (
    <svg viewBox="0 0 105 85" className="h-full" fill="none">
      <g ref={coupleRef}>

        {/* ===== GUY (Figure 1) — taller, right-facing profile ===== */}
        <g ref={figure1Ref} transform="translate(8, 0)">

          {/* -- Back arm (behind body, renders first) -- */}
          <g ref={f1BackArmRef}>
            {/* Sleeve */}
            <path d="M11 22 L7 28 L9 29 L13 23 Z" fill={GUY_SHIRT} />
            {/* Forearm */}
            <path d="M8 28 L5 36" stroke={SKIN} strokeWidth="2.2" strokeLinecap="round" />
            {/* Hand */}
            <circle cx="4.5" cy="36.5" r="1.5" fill={SKIN} />
          </g>

          {/* -- Back leg (behind body) -- */}
          <g ref={f1BackLegRef}>
            {/* Pant leg */}
            <path d="M11 46 L8 63 L12 63 L14 46 Z" fill={GUY_PANTS} />
            {/* Shoe */}
            <path d="M7 62 L13 62 L14 65 L6 65 Z" fill={GUY_SHOES} rx="1" />
            <path d="M6 65 L14 65" stroke="#D4D4D4" strokeWidth="0.5" />
          </g>

          {/* -- Torso (white button-up shirt) -- */}
          <path d="M10 16 L16 16 L17 18 L16 46 L10 46 L9 18 Z" fill={GUY_SHIRT} />
          {/* Collar */}
          <path d="M10 16 L13 20 L16 16" stroke="#D4D4D4" strokeWidth="0.6" fill="none" />
          {/* Buttons */}
          <circle cx="13" cy="24" r="0.6" fill="#D4D4D4" />
          <circle cx="13" cy="30" r="0.6" fill="#D4D4D4" />
          <circle cx="13" cy="36" r="0.6" fill="#D4D4D4" />

          {/* -- Front arm (inner — reaches toward girl) -- */}
          <g ref={f1FrontArmRef}>
            {/* Sleeve */}
            <path d="M15 22 L19 28 L17 29 L13 23 Z" fill={GUY_SHIRT} />
            {/* Forearm */}
            <path d="M18 28 L28 35" stroke={SKIN} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* -- Front leg -- */}
          <g ref={f1FrontLegRef}>
            {/* Pant leg */}
            <path d="M12 46 L9 63 L13 63 L15 46 Z" fill={GUY_PANTS} />
            {/* Shoe */}
            <path d="M8 62 L14 62 L15 65 L7 65 Z" fill={GUY_SHOES} rx="1" />
            <path d="M7 65 L15 65" stroke="#D4D4D4" strokeWidth="0.5" />
          </g>

          {/* -- Head -- */}
          <g>
            {/* Face */}
            <circle cx="14" cy="9" r="6.5" fill={SKIN} />
            {/* Ear (left side) */}
            <ellipse cx="7.8" cy="9.5" rx="1.2" ry="1.8" fill={SKIN} />
            {/* Korean 2-block haircut — longer swooping top */}
            <path d="M7 6 Q9 -1 18 2 Q21 3 20.5 7 L19 6 Q16 3.5 10 5 Z" fill={HAIR} />
            {/* Short faded sides */}
            <path d="M7.5 6 L7.5 9" stroke={HAIR} strokeWidth="1" opacity="0.4" />
            {/* Round glasses */}
            <circle cx="12" cy="9.5" r="2.8" stroke={GLASSES} strokeWidth="0.7" fill="none" />
            <circle cx="17.5" cy="9.5" r="2.8" stroke={GLASSES} strokeWidth="0.7" fill="none" />
            {/* Bridge */}
            <path d="M14.8 9.5 L15 9.3" stroke={GLASSES} strokeWidth="0.5" />
            {/* Temple arm going back */}
            <path d="M9.2 9 L7.5 8.5" stroke={GLASSES} strokeWidth="0.5" />
            {/* Nose */}
            <path d="M19 10 Q19.5 11 19 11.5" stroke="#D4A07A" strokeWidth="0.5" fill="none" />
            {/* Mouth */}
            <path d="M16 13 L18 13" stroke="#C49070" strokeWidth="0.5" strokeLinecap="round" />
          </g>
        </g>

        {/* ===== GIRL (Figure 2) — shorter, right-facing profile ===== */}
        <g transform="translate(38, 6)">

          {/* -- Back arm (inner — reaches toward guy) -- */}
          <g ref={f2BackArmRef}>
            {/* Sleeve */}
            <path d="M11 20 L8 25 L10 26 L13 21 Z" fill={GIRL_SHIRT} />
            {/* Forearm */}
            <path d="M9 25 L-2 29" stroke={SKIN} strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* -- Back leg (behind body, below skirt) -- */}
          <g ref={f2BackLegRef}>
            {/* Leg */}
            <path d="M11 42 L9 57" stroke={SKIN} strokeWidth="2.5" strokeLinecap="round" />
            {/* Shoe */}
            <path d="M7.5 56 L11.5 56 L12 59 L7 59 Z" fill={GIRL_SHOES} rx="1" />
          </g>

          {/* -- Torso (white shirt + black skirt) -- */}
          {/* White shirt */}
          <path d="M10 14 L16 14 L17 16 L16.5 36 L9.5 36 L9 16 Z" fill={GIRL_SHIRT} />
          {/* Neckline */}
          <path d="M10.5 14 L13 17 L15.5 14" stroke="#D4D4D4" strokeWidth="0.5" fill="none" />
          {/* Black skirt (static, doesn't swing with legs) */}
          <path d="M8 36 L9.5 36 L13 36 L16.5 36 L18 36 L19 44 Q13 46 7 44 Z" fill={GIRL_SKIRT} />

          {/* -- Front arm -- */}
          <g ref={f2FrontArmRef}>
            {/* Sleeve */}
            <path d="M15 20 L18 25 L16 26 L13 21 Z" fill={GIRL_SHIRT} />
            {/* Forearm */}
            <path d="M17 25 L20 32" stroke={SKIN} strokeWidth="1.8" strokeLinecap="round" />
            {/* Hand */}
            <circle cx="20.5" cy="32.5" r="1.3" fill={SKIN} />
          </g>

          {/* -- Front leg (below skirt) -- */}
          <g ref={f2FrontLegRef}>
            {/* Leg */}
            <path d="M13 42 L11 57" stroke={SKIN} strokeWidth="2.5" strokeLinecap="round" />
            {/* Shoe */}
            <path d="M9.5 56 L13.5 56 L14 59 L9 59 Z" fill={GIRL_SHOES} rx="1" />
          </g>

          {/* -- Head -- */}
          <g>
            {/* Face */}
            <circle cx="14" cy="8" r="5.8" fill={SKIN} />
            {/* Ear */}
            <ellipse cx="8.5" cy="8.5" rx="1" ry="1.5" fill={SKIN} />
            {/* Long black hair — back layer (behind head, flowing right) */}
            <path d="M8 4 Q6 8 7 16 Q8 22 10 26" stroke={HAIR} strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Hair — top */}
            <path d="M8 4 Q10 0 17 1 Q20 2 20 5 L19 4 Q15 2 10 4 Z" fill={HAIR} />
            {/* Hair — flowing right past shoulder */}
            <path d="M18 4 Q21 5 22 10 Q22 16 21 22 Q20 26 19 28" stroke={HAIR} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Hair strand detail */}
            <path d="M20 8 Q21 14 20 20" stroke={HAIR} strokeWidth="1.5" fill="none" opacity="0.7" />
            {/* Nose */}
            <path d="M18.5 8.5 Q19 9.5 18.5 10" stroke="#D4A07A" strokeWidth="0.4" fill="none" />
            {/* Lips */}
            <path d="M16 11.5 Q17 12.2 18 11.5" stroke={GIRL_LIPS} strokeWidth="0.6" fill="none" />
            {/* Eye hint */}
            <path d="M14.5 7.5 L16.5 7.5" stroke={HAIR} strokeWidth="0.5" strokeLinecap="round" />
          </g>
        </g>

        {/* Clasped hands */}
        <g ref={holdingHandsRef}>
          <ellipse cx="36" cy="35" rx="2.8" ry="2" fill={SKIN} />
          <path d="M33.5 35 Q36 32.5 38.5 35" stroke="#E8B88A" strokeWidth="0.5" fill="none" />
        </g>
      </g>
    </svg>
  )
}
