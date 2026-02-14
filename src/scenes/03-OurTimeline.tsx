import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { story } from '@/data/story'
import { ExhibitNumber } from '@/components/Museum/ExhibitNumber'
import { WallMolding } from '@/components/Museum/WallMolding'

export function OurTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGLineElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current || !containerRef.current || !lineRef.current) return

      // Size SVG to match content container
      const svg = lineRef.current.closest('svg')
      if (svg) {
        svg.setAttribute('height', String(containerRef.current.offsetHeight))
      }

      // Draw the line
      const lineLength = lineRef.current.getTotalLength()
      gsap.set(lineRef.current, { strokeDasharray: lineLength, strokeDashoffset: lineLength })

      gsap.to(lineRef.current, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          scrub: 1,
        },
      })

      // Animate each timeline node
      gsap.utils.toArray<HTMLElement>('.timeline-node').forEach((node) => {
        gsap.from(node, {
          autoAlpha: 0,
          x: node.dataset.side === 'left' ? -40 : 40,
          scale: 0.9,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      // Animate the dots
      gsap.utils.toArray<HTMLElement>('.timeline-dot').forEach((dot) => {
        gsap.from(dot, {
          scale: 0,
          duration: 0.4,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: dot,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="our-timeline"
      className="scene-vignette bg-romantic-pattern relative w-full overflow-hidden pt-20 pb-[18vh]"
      style={{ background: 'linear-gradient(180deg, #E8F5E9 0%, #DFF0E1 50%, #F0F8F0 100%)' }}
    >
      <WallMolding position="top" />
      <WallMolding position="bottom" />

      {/* Section title */}
      <div className="flex flex-col items-center pb-12">
        <ExhibitNumber number={3} className="mb-3" />
        <div className="flex items-center">
          <div className="h-px w-12 bg-[var(--color-accent-muted)] opacity-40" />
          <h2 className="mx-6 font-[var(--font-display)] text-[clamp(1.5rem,4vw,2.5rem)] text-[var(--color-accent)] tracking-wide">
            Our Timeline
          </h2>
          <div className="h-px w-12 bg-[var(--color-accent-muted)] opacity-40" />
        </div>
      </div>

      <div className="w-full px-[5vw]">
        <div ref={containerRef} className="relative">
          {/* Vertical line */}
          <svg
            className="absolute left-1/2 top-0 -translate-x-px"
            width="2"
            aria-hidden="true"
          >
            <line
              ref={lineRef}
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              opacity="0.6"
            />
          </svg>

          {/* Timeline nodes */}
          {story.timeline.map((milestone, i) => {
            const isLeft = i % 2 === 0
            return (
              <div
                key={i}
                className="timeline-node invisible flex items-start"
                data-side={isLeft ? 'left' : 'right'}
                style={{ paddingTop: i === 0 ? 0 : '80px' }}
              >
                {/* Left side */}
                <div className="flex-1 pr-6 text-right">
                  {isLeft && (
                    <>
                      <span className="font-[var(--font-body)] text-xs tracking-[0.2em] text-[var(--color-accent)] uppercase">
                        {milestone.date}
                      </span>
                      <h3 className="mt-2 font-[var(--font-display)] text-lg font-bold text-[var(--color-text-primary)]">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 font-[var(--font-body)] text-sm text-[var(--color-text-primary)] opacity-60 leading-relaxed">
                        {milestone.description}
                      </p>
                    </>
                  )}
                </div>

                {/* Center dot */}
                <div className="relative z-10 flex w-10 shrink-0 justify-center pt-0.5">
                  <div
                    className="timeline-dot h-4 w-4 rounded-full border-2 border-[var(--color-accent)] bg-white"
                    style={{ boxShadow: '0 0 12px var(--color-accent-glow)' }}
                  />
                </div>

                {/* Right side */}
                <div className="flex-1 pl-6">
                  {!isLeft && (
                    <>
                      <span className="font-[var(--font-body)] text-xs tracking-[0.2em] text-[var(--color-accent)] uppercase">
                        {milestone.date}
                      </span>
                      <h3 className="mt-2 font-[var(--font-display)] text-lg font-bold text-[var(--color-text-primary)]">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 font-[var(--font-body)] text-sm text-[var(--color-text-primary)] opacity-60 leading-relaxed">
                        {milestone.description}
                      </p>
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
