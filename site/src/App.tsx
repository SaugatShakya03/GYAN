import { Suspense, lazy } from 'react'
import { useScrollEngine } from './lib/useScroll'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Stakes from './sections/Stakes'
import Meridian from './sections/Meridian'
import { Ask, Retrieve, Prove } from './sections/Nodes'
import Split from './sections/Split'
import Evidence from './sections/Evidence'
import Agentic from './sections/Agentic'
import Outro from './sections/Outro'
import About from './sections/About'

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
        <Meridian />
        <Ask />
        <Retrieve />
        <Prove />
        <Split />
        <Evidence />
        <Agentic />
        <Outro />
        <About />
      </main>
    </>
  )
}
