import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from '../lib/store'

gsap.registerPlugin(ScrollTrigger)

export default function Split() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const head = el.querySelector('.split-head')
    const base = el.querySelector('.verdict.baseline')
    const gyan = el.querySelector('.verdict.gyan')
    const punch = el.querySelector('.split-punch')
    if (scrollState.reduced) {
      gsap.set([head, base, gyan, punch], { opacity: 1, x: 0, y: 0 })
      return
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 55%',
        end: 'bottom 98%',
        scrub: 0.45,
      },
    })
    tl.fromTo(head, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.22 })
      .fromTo(
        base,
        { opacity: 0, x: -70 },
        { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' },
        0.16,
      )
      .fromTo(
        gyan,
        { opacity: 0, x: 70 },
        { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' },
        0.24,
      )
      .fromTo(
        punch,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.26 },
        0.62,
      )
      .to({}, { duration: 0.3 })
    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <section className="split" id="split" data-node="split" ref={ref}>
      <div className="split-sticky">
        <div className="split-head" style={{ opacity: 0 }}>
          <span className="kicker">The journey · 04</span>
          <h2>Same model. Same question. Different physics.</h2>
        </div>
        <div className="split-grid">
          <div className="verdict baseline" style={{ opacity: 0 }}>
            <span className="tag">Baseline</span>
            <h4>Claude Sonnet 4.6, raw</h4>
            <ul>
              <li>Silently dropped two of the three filters</li>
              <li>
                Reported on 18,269 emergency admissions — not the 3,035-patient
                high-risk cohort the question defined
              </li>
              <li>Fully confident. No flags, no warnings, nothing to trace</li>
            </ul>
            <div className="score">
              <span>Citation traceability</span>
              <b>0 / 4</b>
            </div>
          </div>
          <div className="verdict gyan" style={{ opacity: 0 }}>
            <span className="tag">Gyan</span>
            <h4>Claude Sonnet 4.6 + MCP-RAG</h4>
            <ul>
              <li>Exact 3,035-patient cohort — all three filters honored</li>
              <li>
                Document IDs, SQL-equivalent query, retrieval confidence,
                record-level identifiers
              </li>
              <li>Verification steps an auditor can replay end-to-end</li>
            </ul>
            <div className="score">
              <span>Citation traceability</span>
              <b>4 / 4</b>
            </div>
          </div>
        </div>
        <div className="split-punch" style={{ opacity: 0 }}>
          The difference was never the answer. <em>It was the proof.</em>
        </div>
      </div>
    </section>
  )
}
