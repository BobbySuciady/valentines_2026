import { useState, useEffect } from 'react'
import { ScrollTrigger } from '@/lib/gsap-setup'

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setProgress(self.progress),
    })
    return () => trigger.kill()
  }, [])

  return progress
}
