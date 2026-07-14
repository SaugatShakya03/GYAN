import { Suspense, lazy } from 'react'
import { useScrollEngine } from './lib/useScroll'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Stakes from './sections/Stakes'
import Checkpoints from './sections/Checkpoints'
import Capabilities from './sections/Agentic'
import Outro from './sections/Outro'
import About from './sections/About'
import Overlays from './sections/Overlays'

const Scene = lazy(() => import('./three/Scene'))

export default function App() {
  useScrollEngine()
  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <div id="whiteout" aria-hidden />
      <div className="progress-bar" aria-hidden />
      <Header />
      <main>
        <Hero />
        <Stakes />
        <Checkpoints />
        <Capabilities />
        <Outro />
        <About />
      </main>
      <Overlays />
    </>
  )
}
