// Journey nodes 01–03: sticky sections whose bullets scrub in with scroll
// (the VECTR "centerpiece + synced list" mechanic).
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
  side?: 'left' | 'right'
}

function JourneyNode({
  id,
  num,
  title,
  body,
  quote,
  bullets,
  side = 'left',
}: NodeProps) {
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
      .to({}, { duration: 0.35 }) // dwell tail so bullets finish before leaving
    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <section className="node" id={id} data-node={id} ref={ref}>
      <div className={`node-sticky${side === 'right' ? ' right' : ''}`}>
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
      side="left"
      title="One question. Three simultaneous conditions."
      body={
        <>Meridian&rsquo;s CDO asks Claude in plain English — no SQL, no
        dashboard, no ticket to the data team.</>
      }
      quote={
        <>
          &ldquo;Identify our high-risk patients — Emergency admission,
          Abnormal test results, and billing above the dataset mean. How many
          are there, and what do they look like?&rdquo;
        </>
      }
      bullets={[
        <>Q16 from the study&rsquo;s 40-question evaluation bank</>,
        <>A true multi-hop query: three filters applied at once</>,
        <>
          Drop one filter and the cohort balloons from{' '}
          <b className="mono">3,035</b> to <b className="mono">18,269</b>
        </>,
      ]}
    />
  )
}

export function Retrieve() {
  return (
    <JourneyNode
      id="retrieve"
      num="02"
      side="right"
      title="The question becomes evidence."
      body={
        <>
          Claude calls the Gyan MCP server. The question is embedded and
          matched against all 55,500 records in a ChromaDB vector store — and
          the most relevant evidence returns with document IDs and similarity
          scores attached.
        </>
      }
      bullets={[
        <>
          <span className="mono">query_knowledge_base</span> ·{' '}
          <span className="mono">search_knowledge_base</span>
        </>,
        <>Cosine-similarity search, top-K retrieval</>,
        <>Evidence chunks, not vibes — every passage carries its source</>,
      ]}
    />
  )
}

export function Prove() {
  return (
    <JourneyNode
      id="prove"
      num="03"
      side="left"
      title="Every claim leaves a trail."
      body={
        <>
          The Enterprise Response Framework assembles the answer through a
          six-step citation protocol — from the opening data-access request to
          a consolidated source-citation block.
        </>
      }
      bullets={[
        <>SQL-equivalent queries and explicit calculation methodology</>,
        <>Record-level identifiers and retrieval confidence scores</>,
        <>Step-by-step verification instructions — the report audits itself</>,
      ]}
    />
  )
}
