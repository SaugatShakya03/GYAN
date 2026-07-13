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
    const kicker = el.querySelector('.hero-kicker')
    const wordmark = el.querySelector('.hero-wordmark')
    const cue = el.querySelector('.hero-cue')
    const sub = el.querySelector('.hero-sub')
    if (scrollState.reduced) {
      gsap.set([words, kicker, wordmark, cue, sub], { opacity: 1, y: 0 })
      return
    }
    const tl = gsap.timeline({ delay: 0.25 })
    tl.fromTo(
      wordmark,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
    )
      .fromTo(
        kicker,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.35',
      )
      .fromTo(
        words,
        { opacity: 0, y: 44 },
        { opacity: 1, y: 0, duration: 1.05, ease: 'power3.out', stagger: 0.09 },
        '-=0.3',
      )
      .fromTo(
        cue,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.35',
      )
    // the sub-line appears only once the visitor starts scrolling
    const subTw = gsap.fromTo(
      sub,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el.parentElement,
          start: '4% top',
          end: '18% top',
          scrub: 0.4,
        },
      },
    )
    return () => {
      tl.kill()
      subTw.scrollTrigger?.kill()
      subTw.kill()
    }
  }, [])

  return (
    <section className="hero" id="hero" data-node="hero">
      <div className="hero-inner" ref={ref}>
        <div className="hero-glow" />
        <div className="hero-wordmark" style={{ opacity: 0 }}>
          GYA<b>N</b>
        </div>
        <span className="kicker hero-kicker" style={{ opacity: 0 }}>
          An Agentic MCP-RAG Architecture for Enterprise Intelligence
        </span>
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
        <p className="lede hero-sub" style={{ opacity: 0 }}>
          AI that retrieves the evidence, cites its sources, and leaves an
          audit trail.
        </p>
        <div className="hero-cue" style={{ opacity: 0 }}>
          <span>Scroll to follow the data</span>
          <i />
        </div>
      </div>
    </section>
  )
}
