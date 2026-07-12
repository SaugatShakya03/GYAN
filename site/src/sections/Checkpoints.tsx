// The journey: five empty scroll sections (world scroll room) + ONE fixed
// bottom-left checkpoint list (VECTR-style). The active item expands into a
// card; others collapse to number + title. Cards never fly off screen.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { journeyAt, scrollState, localOf } from '../lib/store'

interface CP {
  num: string
  short: string
  kicker: string
  title: string
  body: ReactNode
  quote?: string
  action?: { label: string; modal: 'inside' | 'proof' }
  note?: string
}

const CPS: CP[] = [
  {
    num: '01',
    short: 'Meridian Health',
    kicker: 'Where it starts',
    title: 'A compliance officer needs an answer she can defend.',
    body: (
      <>
        Meridian Health&rsquo;s Chief Compliance Officer asks in plain
        language, the same way she would ask a colleague. No SQL. No
        dashboard. No ticket to the data team.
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
  },
  {
    num: '05',
    short: 'Response with provenance',
    kicker: 'The handoff',
    title: 'She gets an answer she can put her name on.',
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

function InsideModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <span className="kicker">Inside the Gyan server</span>
        <h3>What happens between the question and the proof.</h3>
        <div className="diagram">
          <div className="dbox in">Plain-language question</div>
          <div className="dline" />
          <div className="dbox hub">Gyan MCP server</div>
          <div className="dline" />
          <div className="drow">
            <div className="dbox">Retrieval pipeline</div>
            <div className="dbox">
              Vector database
              <small>55,500 records</small>
            </div>
            <div className="dbox">The model</div>
          </div>
          <div className="dline" />
          <div className="dbox">Citation layer</div>
          <div className="dline" />
          <div className="dbox out">Response with provenance</div>
        </div>
        <p className="dnote">
          Every retrieval is logged, every passage keeps its source, and the
          model only answers from what it can cite.
        </p>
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
              <div className="cp-row">
                <span className="cp-num">{cp.num}</span>
                <span className="cp-short">{cp.short}</span>
              </div>
              <div className="cp-card">
                <span className="cp-kicker">{cp.kicker}</span>
                <h3>{cp.title}</h3>
                <p>{cp.body}</p>
                {cp.quote && <div className="cp-quote">{cp.quote}</div>}
                {cp.action && (
                  <button
                    className="btn btn-ghost cp-action"
                    onClick={() => setModal(cp.action!.modal)}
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
