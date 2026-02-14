import { gsap } from './gsap-setup'

export function createImageReveal(selector: string | Element) {
  return gsap.fromTo(
    selector,
    { clipPath: 'inset(100% 0% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
  )
}

export function createFadeIn(selector: string | Element, options?: { y?: number; duration?: number }) {
  const { y = 30, duration = 0.8 } = options ?? {}
  return gsap.from(selector, {
    autoAlpha: 0,
    y,
    duration,
    ease: 'power3.out',
  })
}

export function createParallax(selector: string | Element, speed: number = 0.5) {
  return gsap.to(selector, {
    yPercent: -30 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: selector,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}
