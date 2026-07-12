import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { scrollState } from '../lib/store'

const WORDS_A = ['Both', 'systems', 'can', 'answer.']
const WORDS_B = ['Only', 'one', 'can', 'prove', 'it.']

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll('.w')
    const rest = el.querySelectorAll('.hero-rest')
    if (scrollState.reduced) {
      gsap.set([words, rest], { opacity: 1, y: 0 })
      return
    }
    const tl = gsap.timeline({ delay: 0.25 })
    tl.fromTo(
      words,
      { opacity: 0, y: 42 },
      { opacity: 1, y: 0, duration: 1.05, ease: 'power3.out', stagger: 0.075 },
    ).fromTo(
      rest,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 },
      '-=0.45',
    )
    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section className="hero" id="hero" data-node="hero">
      <div className="hero-inner" ref={ref}>
        <div className="hero-glow" />
        <span className="kicker hero-rest" style={{ opacity: 0 }}>
          Gyan · Agentic MCP-RAG Architecture
        </span>
        <h1 aria-label="Both systems can answer. Only one can prove it.">
          {WORDS_A.map((w, i) => (
            <span className="w" key={`a${i}`} style={{ opacity: 0 }}>
              {w}
              {i < WORDS_A.length - 1 ? ' ' : ''}
            </span>
          ))}
          <br />
          {WORDS_B.map((w, i) => (
            <span className="w" key={`b${i}`} style={{ opacity: 0 }}>
              {i === 1 || i === 3 ? <em>{w}</em> : w}
              {i < WORDS_B.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <p className="lede hero-rest" style={{ opacity: 0 }}>
          Gyan pairs a large language model with retrieval, citation, and
          execution infrastructure — so every answer arrives with a provenance
          chain an auditor can follow.
        </p>
        <div className="hero-cue hero-rest" style={{ opacity: 0 }}>
          <span>Scroll to follow the data</span>
          <i />
        </div>
      </div>
    </section>
  )
}
