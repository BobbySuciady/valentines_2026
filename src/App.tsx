import { SmoothScroll } from '@/components/Layout/SmoothScroll'
import { DustParticles } from '@/components/UI/DustParticles'
import { CursorHearts } from '@/components/UI/CursorHearts'
import { MuseumFloor } from '@/components/Museum/MuseumFloor'
import { Entrance } from '@/scenes/00-Entrance'
import { TheBeginning } from '@/scenes/01-TheBeginning'
import { FirstMemories } from '@/scenes/02-FirstMemories'
import { OurTimeline } from '@/scenes/03-OurTimeline'
import { PhotoGallery } from '@/scenes/04-PhotoGallery'
import { LoveLetters } from '@/scenes/05-LoveLetters'
import { Finale } from '@/scenes/06-Finale'

function App() {
  return (
    <SmoothScroll>
      <DustParticles />
      <CursorHearts />
      <MuseumFloor />
      <main>
        <Entrance />
        <TheBeginning />
        <FirstMemories />
        <OurTimeline />
        <PhotoGallery />
        <LoveLetters />
        <Finale />
      </main>
    </SmoothScroll>
  )
}

export default App
