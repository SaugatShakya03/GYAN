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
        <h2 data-r>The gap isn&rsquo;t incremental. It&rsquo;s categorical.</h2>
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
              Mean citation-traceability score, baseline vs. Gyan, across all
              40 evaluation questions. The baseline scored zero on every single
              one.
            </p>
          </div>
          <div className="stat" data-r>
            <div className="big">
              z = <span className="accent" data-count="4.78">0</span>
            </div>
            <p className="sub">
              Wilcoxon signed-rank test on citation quality —{' '}
              <b>p &lt; 0.0001</b>, significant far beyond the study&rsquo;s
              pre-registered α = 0.001.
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
              From Gyan across all 40 questions — including two deliberate
              hallucination traps. The baseline produced one, silently.
            </p>
          </div>
          <div className="stat" data-r>
            <div className="big">
              <span data-count="40">0</span>
              <span style={{ fontSize: '0.55em', color: 'var(--muted)' }}>
                questions
              </span>
            </div>
            <p className="sub">
              Scored against precomputed ground truth with two formal
              hypothesis tests — McNemar&rsquo;s exact and Wilcoxon signed-rank.
            </p>
            <div className="bar">
              <i />
            </div>
            <p className="sub" style={{ marginTop: 8 }}>
              98.75% overall accuracy, with full provenance.
            </p>
          </div>
        </div>
        <div className="note" data-r>
          <b>Read the null result honestly:</b> accuracy stayed statistically
          on par — by design. The architecture adds provability without
          costing correctness. The same language model scored 0/4 on citations
          without Gyan and 3.95/4 with it. Trust isn&rsquo;t a model property.
          It&rsquo;s infrastructure.
        </div>
      </div>
    </section>
  )
}
