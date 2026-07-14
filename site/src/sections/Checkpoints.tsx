// The journey: five empty scroll sections (world scroll room) + ONE fixed
// bottom-left checkpoint list (VECTR-style). The active item expands into a
// card; others collapse to number + title. Cards never fly off screen.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { journeyAt, scrollState, localOf } from '../lib/store'
import { openWorksWith } from '../lib/ui'

// jump straight to a checkpoint's parked position when its list row is clicked
function jumpToCp(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.offsetTop + el.offsetHeight * 0.26
  const L = (window as unknown as { __gyanLenis?: { scrollTo: (y: number, o?: object) => void } })
    .__gyanLenis
  if (L) L.scrollTo(y, { duration: 1.4 })
  else window.scrollTo({ top: y, behavior: 'smooth' })
}

interface CP {
  num: string
  short: string
  kicker: string
  title: string
  body: ReactNode
  quote?: string
  action?: { label: string; modal: 'inside' | 'proof' | 'works' }
  note?: string
}

const CPS: CP[] = [
  {
    num: '01',
    short: 'Meridian Health',
    kicker: 'Where it starts',
    title: 'A senior executive needs an answer they can defend.',
    body: (
      <>
        A senior executive at Meridian Health asks in plain language, the
        same way they would ask a colleague. No SQL. No dashboard. No ticket
        to the data team.
      </>
    ),
    quote:
      '“Show me our high-risk patients, and show me the evidence behind each one.”',
    note: 'Meridian is a stand-in. Every number on this page comes from a real, controlled evaluation.',
  },
  {
    num: '02',
    short: 'The Gyan server',
    kicker: 'Inside the system',
    title: 'One server does the thinking, and keeps the receipts.',
    body: (
      <>
        The question enters Gyan. It searches the company&rsquo;s own records,
        pulls the exact evidence, and hands the model only what it can cite.
        Nothing invented. Nothing assumed.
      </>
    ),
    action: { label: 'Look inside', modal: 'inside' },
  },
  {
    num: '03',
    short: 'Citation protocol',
    kicker: 'The proof',
    title: 'Every claim comes back with a receipt.',
    body: (
      <>
        Each figure arrives with the records behind it, the way it was
        calculated, and the steps to check it. An auditor can follow the
        trail without taking anyone&rsquo;s word for it.
      </>
    ),
    action: { label: 'Proof it works', modal: 'proof' },
  },
  {
    num: '04',
    short: 'From answer to action',
    kicker: 'Beyond the answer',
    title: 'It acts in the tools you already use.',
    body: (
      <>
        Once the answer is proven, Gyan can act on it. It writes the report
        in Notion, drafts the email, updates the sheet, creates the calendar
        hold. A person still sends, confirms, and approves. Nothing leaves
        the building without a human.
      </>
    ),
    action: { label: 'See all 20+ integrations', modal: 'works' },
  },
  {
    num: '05',
    short: 'Response with provenance',
    kicker: 'The handoff',
    title: 'They get an answer they can put their name on.',
    body: (
      <>
        What comes back is not a guess. It is a report with its evidence
        attached, ready to defend in front of an auditor, a regulator, or
        the board.
      </>
    ),
  },
]

function ProofModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <span className="kicker">The evidence</span>
        <h3>The gap is not incremental. It is categorical.</h3>
        <div className="modal-stats">
          <div className="mstat">
            <b>
              0.0 → <span className="accent">3.95</span> / 4.0
            </b>
            <p>
              Traceability score without Gyan, then with it, on the same 40
              questions. Without the architecture: zero citations, every time.
            </p>
          </div>
          <div className="mstat">
            <b className="accent">p &lt; 0.0001</b>
            <p>
              The citation gap is statistically significant by any standard.
              This is not noise.
            </p>
          </div>
          <div className="mstat">
            <b className="data">0 hallucinations</b>
            <p>
              Across every question, including traps designed to bait a
              made-up answer. The model alone fell for one.
            </p>
          </div>
          <div className="mstat">
            <b>98.75% accuracy</b>
            <p>
              Verified against ground truth computed directly from the raw
              data.
            </p>
          </div>
        </div>
        <div className="note">
          <b>Read it honestly:</b> accuracy stayed on par. That is the point.
          The same model scored zero on traceability without Gyan and 3.95 of
          4 with it. Trust is not a model property. It is infrastructure.
        </div>
      </div>
    </div>
  )
}

const COMPONENTS: { tag: string; name: string; body: ReactNode }[] = [
  {
    tag: 'Protocol',
    name: 'Model Context Protocol (MCP)',
    body: (
      <>
        A session-based JSON-RPC layer that standardizes how the model
        discovers and calls tools at runtime. It collapses the N&times;M
        integration problem, where N applications each need custom connectors
        to M data sources, into N+M. Think USB-C for AI: one interface, any
        compliant tool.
      </>
    ),
  },
  {
    tag: 'Retrieval',
    name: 'Retrieval-Augmented Generation',
    body: (
      <>
        Pairs the model&rsquo;s parametric memory with a non-parametric corpus.
        At query time an encoder embeds the question, the top-K passages are
        retrieved by cosine similarity, and the model answers grounded in that
        evidence instead of fabricating from weights alone. This is the
        mechanism that suppresses hallucination.
      </>
    ),
  },
  {
    tag: 'Storage',
    name: 'Vector database · ChromaDB',
    body: (
      <>
        55,500 patient records, chunked and embedded, stored alongside their
        source text and metadata. High-dimensional similarity search returns
        the exact passages behind every figure, so each answer keeps a path
        back to its evidence.
      </>
    ),
  },
  {
    tag: 'Reasoning',
    name: 'The model · Claude Sonnet 4.6',
    body: (
      <>
        Identical in both the baseline and the treatment condition. Holding the
        model constant is the whole point: any gain in citation quality is
        attributable to the architecture, not to a stronger model.
      </>
    ),
  },
  {
    tag: 'Provenance',
    name: 'Enterprise Response Framework',
    body: (
      <>
        A structured output contract enforcing a six-step citation protocol.
        Every analytical claim ships with the records it used, the calculation
        it ran, and the steps an auditor would follow to reproduce it.
      </>
    ),
  },
  {
    tag: 'Access',
    name: 'OAuth 2.0 + agentic layer',
    body: (
      <>
        Delegated, scoped access to Drive, Gmail, Notion, and Calendar. Tokens
        are stored securely and refreshed automatically. The model senses which
        tools are available at runtime and executes multi-step actions, never
        beyond granted scopes.
      </>
    ),
  },
]


function InsideModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-brand">
          GYA<b>N</b>
        </div>
        <span className="kicker">Inside the architecture</span>
        <h3>What happens between the question and the proof.</h3>
        <p className="modal-lede">
          The same language model runs on both sides of the study. Everything
          that changes what an answer can prove lives in the architecture
          around it. Here is that architecture, end to end.
        </p>

        <div className="diagram">
          <div className="dbox in">Plain-language query</div>
          <div className="dline" />
          <div className="dbox hub">Gyan MCP server</div>
          <div className="dline" />
          <div className="drow">
            <div className="dbox">Retrieval pipeline</div>
            <div className="dbox">
              ChromaDB
              <small>55,500 records</small>
            </div>
            <div className="dbox">Claude Sonnet 4.6</div>
          </div>
          <div className="dline" />
          <div className="dbox">Six-step citation protocol</div>
          <div className="dline" />
          <div className="dbox out">Response with provenance</div>
        </div>

        <div className="comp-grid">
          {COMPONENTS.map((c) => (
            <div className="comp" key={c.name}>
              <span className="comp-tag">{c.tag}</span>
              <h4>{c.name}</h4>
              <p>{c.body}</p>
            </div>
          ))}
        </div>

        <div className="note">
          Drawn from the Independent Study thesis,{' '}
          <i>
            Trust but Verify: Evaluating an Agentic MCP-RAG Architecture for
            Reliable Enterprise Intelligence
          </i>
          . Request the full paper for the methodology, evaluation design, and
          statistical results.
        </div>
      </div>
    </div>
  )
}

export default function Checkpoints() {
  const [active, setActive] = useState(-1)
  const [visible, setVisible] = useState(false)
  const [modal, setModal] = useState<null | 'inside' | 'proof'>(null)
  const raf = useRef(0)

  useEffect(() => {
    let last = -2
    let lastVis = false
    const loop = () => {
      const p = scrollState.p
      const j = journeyAt(p)
      const vis =
        (j.active >= 0 || (j.a === 'stakes' && j.travel > 0.05)) &&
        localOf('caps', p) === 0
      const a = vis ? Math.max(0, j.active) : j.active
      if (a !== last) {
        last = a
        setActive(a)
      }
      if (vis !== lastVis) {
        lastVis = vis
        setVisible(vis)
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <>
      {/* scroll room for each checkpoint */}
      {(['cp1', 'cp2', 'cp3', 'cp4', 'cp5'] as const).map((id) => (
        <section key={id} id={id} data-node={id} className="cp-scroll" />
      ))}

      {/* the fixed checkpoint list */}
      <div
        className={`cp-list${visible ? ' on' : ''}`}
        aria-hidden={!visible}
      >
        {CPS.map((cp, i) => {
          const isActive = i === active
          return (
            <div key={cp.num} className={`cp-item${isActive ? ' active' : ''}`}>
              <button
                className="cp-row"
                onClick={() => jumpToCp(`cp${i + 1}`)}
                aria-label={`Jump to ${cp.short}`}
              >
                <span className="cp-num">{cp.num}</span>
                <span className="cp-short">{cp.short}</span>
              </button>
              <div className="cp-card">
                <span className="cp-kicker">{cp.kicker}</span>
                <h3>{cp.title}</h3>
                <p>{cp.body}</p>
                {cp.quote && <div className="cp-quote">{cp.quote}</div>}
                {cp.action && (
                  <button
                    className="btn btn-ghost cp-action"
                    onClick={() =>
                      cp.action!.modal === 'works'
                        ? openWorksWith()
                        : setModal(cp.action!.modal as 'inside' | 'proof')
                    }
                  >
                    <i className="cp-pulse" />
                    {cp.action.label} ↗
                  </button>
                )}
                {cp.note && <div className="cp-note">{cp.note}</div>}
              </div>
            </div>
          )
        })}
      </div>

      {modal === 'proof' && <ProofModal onClose={() => setModal(null)} />}
      {modal === 'inside' && <InsideModal onClose={() => setModal(null)} />}
    </>
  )
}
