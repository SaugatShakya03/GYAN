import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { journey, journeyAt, measureSections, scrollState } from './store'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/** smooth-scroll to an anchor id (used by header nav) */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/** Wires Lenis + ScrollTrigger + global progress. Call once in App. */
export function useScrollEngine() {
  useEffect(() => {
    const reduced = scrollState.reduced

    if (!reduced) {
      lenis = new Lenis({ autoRaf: false, lerp: 0.1 })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add((time) => {
        ;(window as unknown as { __tick?: number }).__tick =
          ((window as unknown as { __tick?: number }).__tick ?? 0) + 1
        lenis?.raf(time * 1000)
      })
      gsap.ticker.lagSmoothing(0)
      ;(window as unknown as Record<string, unknown>).__gyanLenis = lenis
    }

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        scrollState.p = self.progress
        document.documentElement.style.setProperty(
          '--sp',
          self.progress.toFixed(4),
        )
      },
    })

    const onMove = (e: PointerEvent) => {
      scrollState.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      scrollState.mouse.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!scrollState.coarse) window.addEventListener('pointermove', onMove)

    measureSections()
    // debug handles for tooling / inspection
    ;(window as unknown as Record<string, unknown>).__gyan = scrollState
    ;(window as unknown as Record<string, unknown>).__journey = journey
    ;(window as unknown as Record<string, unknown>).__journeyAt = journeyAt
    ;(window as unknown as Record<string, unknown>).__gsapTick = () =>
      gsap.ticker.tick()
    ScrollTrigger.addEventListener('refresh', measureSections)
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 120)
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {})
    window.addEventListener('load', () => ScrollTrigger.refresh())

    return () => {
      clearTimeout(t1)
      ScrollTrigger.removeEventListener('refresh', measureSections)
      st.kill()
      window.removeEventListener('pointermove', onMove)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}
