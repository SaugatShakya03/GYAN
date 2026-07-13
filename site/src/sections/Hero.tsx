import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from '../lib/store'

gsap.registerPlugin(ScrollTrigger)

const WORDS = ['Enterprise', 'answers', 'you', 'can', 'prove.']

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll('.w')
    const desc = el.querySelector('.hero-desc')
    const wordmark = el.querySelector('.hero-wordmark')
    const cue = el.querySelector('.hero-cue')
    if (scrollState.reduced) {
      gsap.set([words, desc, wordmark, cue], { opacity: 1, y: 0 })
      return
    }
    const tl = gsap.timeline({ delay: 0.25 })
    tl.fromTo(
      wordmark,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
    )
      .fromTo(
        words,
        { opacity: 0, y: 44 },
        { opacity: 1, y: 0, duration: 1.05, ease: 'power3.out', stagger: 0.09 },
        '-=0.3',
      )
      .fromTo(
        desc,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5',
      )
      .fromTo(
        cue,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.4',
      )
    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section className="hero" id="hero" data-node="hero">
      <div className="hero-inner" ref={ref}>
        <div className="hero-glow" />
        <div className="hero-wordmark" style={{ opacity: 0 }}>
          GYA<b>N</b>
        </div>
        <h1 aria-label="Enterprise answers you can prove.">
          {WORDS.map((w, i) => (
            <span key={i}>
              <span className="w" style={{ opacity: 0 }}>
                {i === WORDS.length - 1 ? <em>{w}</em> : w}
              </span>
              {i < WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <p className="hero-desc" style={{ opacity: 0 }}>
          An Agentic MCP-RAG Architecture for Enterprise Intelligence
        </p>
        <div className="hero-cue" style={{ opacity: 0 }}>
          <span>Scroll to follow the data</span>
          <i />
        </div>
      </div>
    </section>
  )
}
