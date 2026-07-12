// Journey nodes 01–03: sticky sections whose bullets scrub in with scroll.
// All cards sit LEFT and stay compact so they never cover the focal model.
import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState, type SectionId } from '../lib/store'

gsap.registerPlugin(ScrollTrigger)

interface NodeProps {
  id: SectionId
  num: string
  title: string
  body: ReactNode
  quote?: ReactNode
  bullets: ReactNode[]
}

function JourneyNode({ id, num, title, body, quote, bullets }: NodeProps) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const card = el.querySelector('.node-card')
    const items = el.querySelectorAll('.jn-b')
    if (scrollState.reduced) {
      gsap.set([card, items], { opacity: 1, y: 0 })
      return
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 62%',
        end: 'bottom 96%',
        scrub: 0.45,
      },
    })
    tl.fromTo(
      card,
      { opacity: 0, y: 46 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
    )
      .fromTo(
        items,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, stagger: 0.16, duration: 0.26, ease: 'power2.out' },
        0.2,
      )
      .to({}, { duration: 0.35 })
    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <section className="node" id={id} data-node={id} ref={ref}>
      <div className="node-sticky">
        <div className="node-card card" style={{ opacity: 0 }}>
          <div className="node-head">
            <span className="node-num">{num}</span>
            <span className="node-kicker">The journey</span>
          </div>
          <h3>{title}</h3>
          <p className="body">{body}</p>
          {quote && <div className="quote">{quote}</div>}
          <ul className="jn-bullets">
            {bullets.map((b, i) => (
              <li className="jn-b" key={i} style={{ opacity: 0 }}>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Ask() {
  return (
    <JourneyNode
      id="ask"
      num="01"
      title="One question. Three conditions at once."
      body={
        <>
          The Chief Data Officer asks in plain English. No SQL. No dashboard.
          No ticket to the data team.
        </>
      }
      quote={
        <>
          &ldquo;Identify our high-risk patients. Emergency admissions with
          abnormal test results and above-average billing. How many are
          there, and what do they look like?&rdquo;
        </>
      }
      bullets={[
        <>Questions arrive in plain language, straight from the person who
        needs the answer</>,
        <>Three conditions resolved together, in a single pass</>,
        <>No queries to write, no analyst queue to wait in</>,
      ]}
    />
  )
}

export function Retrieve() {
  return (
    <JourneyNode
      id="retrieve"
      num="02"
      title="Gyan goes and gets the evidence."
      body={
        <>
          Behind the scenes, the question is matched against every record the
          company has authorized. The strongest matches come back as
          evidence, each one tagged with where it came from.
        </>
      }
      bullets={[
        <>
          <b>Step 1.</b> The question is turned into a search
        </>,
        <>
          <b>Step 2.</b> 55,500 records are scanned for the closest matches
        </>,
        <>
          <b>Step 3.</b> The best evidence returns with its source attached
        </>,
      ]}
    />
  )
}

export function Prove() {
  return (
    <JourneyNode
      id="prove"
      num="03"
      title="Every claim comes with a receipt."
      body={
        <>
          Before the answer goes out, Gyan assembles the proof behind it. The
          exact records used. The calculation it ran. The steps an auditor
          would follow to check the work.
        </>
      }
      bullets={[
        <>A six-step citation protocol on every analytical answer</>,
        <>Record-level identifiers and confidence scores</>,
        <>Verification steps anyone can replay</>,
      ]}
    />
  )
}
