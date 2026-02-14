import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap-setup'
import { story } from '@/data/story'
import { ExhibitNumber } from '@/components/Museum/ExhibitNumber'
import { WallMolding } from '@/components/Museum/WallMolding'

function Doodle({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div className={`doodle-float pointer-events-none absolute ${className}`}>
      {children}
    </div>
  )
}

export function LoveLetters() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      // Ambient float on doodles
      gsap.utils.toArray<HTMLElement>('.doodle-float').forEach((el, i) => {
        gsap.to(el, {
          y: '+=8',
          duration: 3 + i * 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.4,
        })
      })

      const quotes = gsap.utils.toArray<HTMLElement>('.love-letter')
      const totalQuotes = quotes.length

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: `+=${totalQuotes * 100}%`,
          snap: {
            snapTo: 1 / (totalQuotes - 1),
            duration: { min: 0.2, max: 0.6 },
            ease: 'power1.inOut',
          },
        },
      })

      quotes.forEach((quote, i) => {
        if (i === 0) {
          tl.from(quote, { autoAlpha: 0, y: 40, scale: 0.95, duration: 0.3, ease: 'power3.out' }, 0)
        }

        if (i < totalQuotes - 1) {
          tl.to(quote, { autoAlpha: 0, y: -30, scale: 1.02, duration: 0.15 }, i + 0.7)
          tl.from(quotes[i + 1], { autoAlpha: 0, y: 40, scale: 0.95, duration: 0.3, ease: 'power3.out' }, i + 0.8)
        }
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="love-letters"
      className="scene-vignette bg-romantic-pattern relative h-[100dvh] w-full overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FCE4EC 0%, #F8D0DC 50%, #FFF0F5 100%)' }}
    >
      <WallMolding position="top" />

      {/* Warm ambient background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(240, 98, 146, 0.08) 0%, transparent 60%)',
        }}
      />

      {/* Scattered hand-drawn doodles */}
      {/* Top-left: envelope with heart seal */}
      <Doodle className="top-[12%] left-[6%] opacity-20">
        <svg width="36" height="28" viewBox="0 0 36 28" fill="none">
          <rect x="2" y="6" width="32" height="20" rx="2" stroke="var(--color-accent)" strokeWidth="1.2" />
          <path d="M2 6 L18 18 L34 6" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" />
          <path d="M18 2 C18 2 15 -1 15 1 C15 2.5 16.5 4 18 2.5 C19.5 4 21 2.5 21 1 C21 -1 18 2 18 2Z" fill="var(--color-rose)" />
        </svg>
      </Doodle>

      {/* Top-right: three tiny stars */}
      <Doodle className="top-[10%] right-[8%] opacity-20">
        <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
          <path d="M10 5 L11 8 L14 8 L11.5 10 L12.5 13 L10 11 L7.5 13 L8.5 10 L6 8 L9 8Z" fill="var(--color-accent)" />
          <path d="M28 3 L29 5.5 L31.5 5.5 L29.5 7 L30.3 9.5 L28 8 L25.7 9.5 L26.5 7 L24.5 5.5 L27 5.5Z" fill="var(--color-rose)" opacity="0.7" />
          <path d="M20 15 L20.7 17 L22.5 17 L21 18 L21.5 20 L20 19 L18.5 20 L19 18 L17.5 17 L19.3 17Z" fill="var(--color-accent-light)" opacity="0.8" />
        </svg>
      </Doodle>

      {/* Left edge: vertical dot trail */}
      <Doodle className="top-[40%] left-[4%] opacity-18">
        <svg width="8" height="60" viewBox="0 0 8 60" fill="none">
          <circle cx="4" cy="5" r="2.5" fill="var(--color-accent)" opacity="0.5" />
          <circle cx="4" cy="20" r="2" fill="var(--color-rose)" opacity="0.4" />
          <circle cx="4" cy="35" r="2.5" fill="var(--color-accent)" opacity="0.3" />
          <circle cx="4" cy="50" r="1.5" fill="var(--color-rose)" opacity="0.4" />
        </svg>
      </Doodle>

      {/* Right edge: small spiral/swirl */}
      <Doodle className="top-[45%] right-[5%] opacity-20">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M15 15 C15 12 18 10 20 12 C22 14 20 18 17 18 C13 18 10 14 12 10 C14 6 20 6 23 10" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      </Doodle>

      {/* Bottom-left: curly arrow */}
      <Doodle className="bottom-[22%] left-[8%] opacity-18">
        <svg width="35" height="25" viewBox="0 0 35 25" fill="none">
          <path d="M5 15 C5 8 12 5 18 8 C24 11 22 18 28 15" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M25 12 L28 15 L25 18" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      </Doodle>

      {/* Bottom-right: interlinked hearts */}
      <Doodle className="bottom-[22%] right-[7%] opacity-20">
        <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
          <path d="M12 18 C12 18 3 11 3 6 C3 3 5.5 1 8 3 C9.5 4 11 5.5 12 7.5 C13 5.5 14.5 4 16 3 C18.5 1 21 3 21 6 C21 11 12 18 12 18Z" stroke="var(--color-accent)" strokeWidth="1" fill="none" />
          <path d="M24 18 C24 18 15 11 15 6 C15 3 17.5 1 20 3 C21.5 4 23 5.5 24 7.5 C25 5.5 26.5 4 28 3 C30.5 1 33 3 33 6 C33 11 24 18 24 18Z" stroke="var(--color-rose)" strokeWidth="1" fill="none" />
        </svg>
      </Doodle>

      {/* Below title: squiggly underline */}
      <Doodle className="top-[18%] left-1/2 -translate-x-1/2 opacity-25">
        <svg width="80" height="8" viewBox="0 0 80 8" fill="none">
          <path d="M0 4 Q5 0 10 4 Q15 8 20 4 Q25 0 30 4 Q35 8 40 4 Q45 0 50 4 Q55 8 60 4 Q65 0 70 4 Q75 8 80 4" stroke="var(--color-accent)" strokeWidth="1.2" fill="none" />
        </svg>
      </Doodle>

      {/* Above bottom line: small decorative cross */}
      <Doodle className="bottom-[25%] left-1/2 -translate-x-1/2 opacity-15">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <line x1="6" y1="0" x2="6" y2="12" stroke="var(--color-accent)" strokeWidth="1" />
          <line x1="0" y1="6" x2="12" y2="6" stroke="var(--color-accent)" strokeWidth="1" />
        </svg>
      </Doodle>

      {/* Section label */}
      <div className="absolute top-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center">
        <ExhibitNumber number={5} className="mb-3" />
        <h2 className="font-[var(--font-display)] text-[clamp(1rem,2vw,1.3rem)] text-[var(--color-accent)] tracking-[0.3em] uppercase opacity-40">
          Love Letters
        </h2>
      </div>

      {/* Quotes container */}
      <div className="relative flex h-full items-center justify-center px-8 pb-[18vh]">
        {story.loveLetters.map((letter, i) => {
          const fontClass = letter.font === 'handwritten'
            ? 'font-[var(--font-handwritten)]'
            : 'font-[var(--font-display)] italic'
          const sizeClass = letter.font === 'handwritten'
            ? 'text-[clamp(1.8rem,5vw,3.5rem)]'
            : 'text-[clamp(1.5rem,4vw,3rem)]'

          return (
            <div
              key={i}
              className="love-letter absolute max-w-xl text-center invisible"
            >
              {/* Decorative quote mark */}
              <span className="block font-[var(--font-display)] text-6xl text-[var(--color-accent)] opacity-30 leading-none mb-4">
                &ldquo;
              </span>
              <p className={`${fontClass} ${sizeClass} text-[var(--color-text-primary)] leading-relaxed`}>
                {letter.text}
              </p>
              {letter.attribution && (
                <p className="mt-6 font-[var(--font-handwritten)] text-lg text-[var(--color-rose)] opacity-60">
                  {letter.attribution}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-[19vh] left-1/2 -translate-x-1/2 h-px w-24 bg-[var(--color-accent)] opacity-20" />
    </section>
  )
}
