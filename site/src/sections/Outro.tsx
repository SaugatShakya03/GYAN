import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from '../lib/store'

gsap.registerPlugin(ScrollTrigger)

const LINES = [
  'One brain across the stack.',
  'Every answer carries its evidence.',
  'Every action leaves a trail.',
]

export default function Outro() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const lines = el.querySelectorAll<HTMLElement>('.outro-line:not(.outro-final)')
    const final = el.querySelector<HTMLElement>('.outro-final')
    const whiteout = document.getElementById('whiteout')

    if (scrollState.reduced) {
      if (final) gsap.set(final, { opacity: 1 })
      if (whiteout) gsap.set(whiteout, { opacity: 0.9 })
      return
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      },
    })
    lines.forEach((line) => {
      tl.fromTo(
        line,
        { opacity: 0, y: 34 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      ).to(line, { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' }, '+=0.25')
    })
    if (final) {
      tl.fromTo(
        final,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' },
      ).to({}, { duration: 0.5 })
    }

    const wo = whiteout
      ? gsap.fromTo(
          whiteout,
          { opacity: 0 },
          {
            opacity: 0.92,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 5%',
              scrub: 0.4,
            },
          },
        )
      : null

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
      wo?.scrollTrigger?.kill()
      wo?.kill()
    }
  }, [])

  return (
    <section className="outro" id="outro" data-node="outro" ref={ref}>
      <div className="outro-sticky">
        {LINES.map((l) => (
          <div className="outro-line" key={l}>
            {l}
          </div>
        ))}
        <div className="outro-line outro-final">
          <span className="gy">
            GYA<b>N</b>
          </span>
          <span className="tail">Intelligence you can prove</span>
        </div>
      </div>
    </section>
  )
}
