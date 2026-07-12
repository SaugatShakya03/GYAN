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
    const punch = el.querySelector('.split-note')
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
    tl.fromTo(head, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.24 })
      .fromTo(
        base,
        { opacity: 0, x: -70 },
        { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' },
        0.18,
      )
      .fromTo(
        gyan,
        { opacity: 0, x: 70 },
        { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' },
        0.26,
      )
      .fromTo(
        punch,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.26 },
        0.64,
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
          <h2>Same model. Same question. Different architecture.</h2>
          <div className="split-punch">
            The difference was never the answer. <em>It was the proof.</em>
          </div>
        </div>
        <div className="split-grid">
          <div className="verdict baseline" style={{ opacity: 0 }}>
            <span className="tag">Without Gyan</span>
            <h4>The model on its own</h4>
            <ul>
              <li>Quietly dropped two of the three conditions</li>
              <li>Counted 18,269 patients when the true group was 3,035</li>
              <li>Sounded fully confident, with nothing to check</li>
            </ul>
            <div className="score">
              <span>Traceability</span>
              <b>0 / 4</b>
            </div>
          </div>
          <div className="verdict gyan" style={{ opacity: 0 }}>
            <span className="tag">With Gyan</span>
            <h4>The same model, on the architecture</h4>
            <ul>
              <li>All three conditions honored. 3,035 patients, exactly</li>
              <li>Sources, calculation, and record IDs included</li>
              <li>An auditor can replay every step</li>
            </ul>
            <div className="score">
              <span>Traceability</span>
              <b>4 / 4</b>
            </div>
          </div>
        </div>
        <div className="split-note note" style={{ opacity: 0 }}>
          <b>&ldquo;Won&rsquo;t AI just get more accurate?&rdquo;</b> It
          already is accurate. Accuracy was never the gap. Proof is a
          different category, and no amount of model improvement produces it
          on its own.
        </div>
      </div>
    </section>
  )
}
