import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from './store'

gsap.registerPlugin(ScrollTrigger)

/**
 * Fade-and-rise reveal for children marked [data-r], staggered,
 * fired once when the container enters the viewport.
 */
export function useReveal<T extends HTMLElement>(start = 'top 74%') {
  const ref = useRef<T | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const items = el.querySelectorAll('[data-r]')
    if (items.length === 0) return
    if (scrollState.reduced) {
      gsap.set(items, { opacity: 1, y: 0 })
      return
    }
    const tw = gsap.fromTo(
      items,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: el, start, once: true },
      },
    )
    return () => {
      tw.scrollTrigger?.kill()
      tw.kill()
    }
  }, [start])
  return ref
}
