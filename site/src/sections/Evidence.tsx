import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from '../lib/store'
import { useReveal } from '../lib/useReveal'

gsap.registerPlugin(ScrollTrigger)

export default function Evidence() {
  const ref = useReveal<HTMLElement>('top 70%')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const counters = el.querySelectorAll<HTMLElement>('[data-count]')
    const bar = el.querySelector<HTMLElement>('.bar i')
    if (scrollState.reduced) {
      counters.forEach((c) => {
        c.textContent = c.dataset.count ?? ''
      })
      if (bar) bar.style.width = '98.75%'
      return
    }
    const triggers: ScrollTrigger[] = []
    counters.forEach((c) => {
      const target = parseFloat(c.dataset.count ?? '0')
      const decimals = (c.dataset.count ?? '').includes('.') ? 2 : 0
      const obj = { v: 0 }
      const tw = gsap.to(obj, {
        v: target,
        duration: 1.7,
        ease: 'power2.out',
        onUpdate: () => {
          c.textContent = obj.v.toFixed(decimals)
        },
        scrollTrigger: { trigger: c, start: 'top 82%', once: true },
      })
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger)
    })
    if (bar) {
      const tw = gsap.fromTo(
        bar,
        { width: '0%' },
        {
          width: '98.75%',
          duration: 1.6,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: bar, start: 'top 85%', once: true },
        },
      )
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger)
    }
    return () => triggers.forEach((t) => t.kill())
  }, [ref])

  return (
    <section className="evidence" id="evidence" data-node="evidence" ref={ref}>
      <div className="evidence-inner">
        <span className="kicker" data-r>
          The evidence
        </span>
        <h2 data-r>The gap is not incremental. It is categorical.</h2>
        <div className="stat-grid">
          <div className="stat" data-r>
            <div className="big">
              0.0 <span style={{ color: 'var(--muted)' }}>→</span>{' '}
              <span className="accent" data-count="3.95">
                0
              </span>
              <span style={{ fontSize: '0.55em', color: 'var(--muted)' }}>
                / 4.0
              </span>
            </div>
            <p className="sub">
              Traceability score without Gyan, then with it, on the same 40
              questions. Without the architecture: zero citations, every
              single time.
            </p>
          </div>
          <div className="stat" data-r>
            <div className="big">
              <span className="accent">p &lt; 0.0001</span>
            </div>
            <p className="sub">
              The citation gap is statistically significant by any standard.
              This is not noise. It is one of the cleanest splits an
              evaluation can produce.
            </p>
          </div>
          <div className="stat" data-r>
            <div className="big">
              <span className="data" data-count="0">
                0
              </span>
              <span style={{ fontSize: '0.55em', color: 'var(--muted)' }}>
                hallucinations
              </span>
            </div>
            <p className="sub">
              Across every question, including trick questions designed to
              bait a made-up answer. The model on its own fell for one.
            </p>
          </div>
          <div className="stat" data-r>
            <div className="big">
              <span data-count="98.75">0</span>
              <span style={{ fontSize: '0.55em', color: 'var(--muted)' }}>
                % accuracy
              </span>
            </div>
            <p className="sub">
              Verified against ground truth computed directly from the raw
              data, with the full proof chain attached to every answer.
            </p>
            <div className="bar">
              <i />
            </div>
          </div>
        </div>
        <div className="note" data-r>
          <b>Read it honestly:</b> accuracy stayed on par. That is the point.
          The same model scored zero on traceability without Gyan and 3.95 of
          4 with it. Trust is not a model property. It is infrastructure.
        </div>
      </div>
    </section>
  )
}
