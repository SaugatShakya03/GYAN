import { useReveal } from '../lib/useReveal'

type Cap = [string, 'live' | 'road']

const GROUPS: { name: string; sub: string; caps: Cap[] }[] = [
  {
    name: 'Sense',
    sub: 'One governed view across the knowledge estate.',
    caps: [
      ['RAG over ChromaDB — 55,500 records', 'live'],
      ['Pre-authorized doc sets + Google Drive', 'live'],
      ['Web search', 'live'],
      ['SQL warehouse', 'road'],
      ['SharePoint', 'road'],
    ],
  },
  {
    name: 'Reason',
    sub: 'Analytical depth with the receipts attached.',
    caps: [
      ['Multi-hop analytical queries', 'live'],
      ['Six-step citation protocol', 'live'],
      ['Confidence calibration + outlier flags', 'live'],
      ['Trend detection', 'live'],
      ['Forecasting — human-in-the-loop', 'road'],
    ],
  },
  {
    name: 'Execute',
    sub: 'From insight to artifact without leaving the loop.',
    caps: [
      ['Notion dashboards + version reports', 'live'],
      ['Gmail — read + send', 'live'],
      ['Drive / Docs — create + upload', 'live'],
      ['Branded slide decks from templates', 'live'],
      ['Sheets — update + pull', 'live'],
      ['Slack posts', 'road'],
      ['Jira + ticketing', 'road'],
      ['Webhooks', 'road'],
    ],
  },
  {
    name: 'Orchestrate',
    sub: 'An architecture that grows without rewrites.',
    caps: [
      ['New connectors with zero core-code change', 'live'],
      ['Multi-agent workflows', 'road'],
      ['Specialized sub-agents', 'road'],
      ['Scheduled + auditing agents', 'road'],
      ['Human-in-the-loop approval gates', 'road'],
    ],
  },
  {
    name: 'Govern',
    sub: 'Access is scoped, delegated, and revocable.',
    caps: [
      ['OAuth 2.0 delegated access', 'live'],
      ['Per-project scoped tools', 'live'],
      ['Credential isolation — never in code', 'live'],
      ['HIPAA · SOX · GDPR alignment', 'road'],
    ],
  },
]

export default function Agentic() {
  const introRef = useReveal<HTMLDivElement>()
  const gridRef = useReveal<HTMLDivElement>('top 78%')
  return (
    <section id="agentic" data-node="agentic">
      <div className="agentic-intro" ref={introRef}>
        <div className="card">
          <span className="kicker" data-r>
            Beyond answers
          </span>
          <h2 data-r>Answers are the beginning. Gyan executes.</h2>
          <p className="lede" data-r>
            The same server that proves an answer can act on it — write the
            Notion report, send the Gmail, build the branded deck, update the
            sheet. One governed hub from question to artifact.
          </p>
          <div className="legend" data-r>
            <span className="live">
              <i /> Live today
            </span>
            <span className="road">
              <i /> On the roadmap
            </span>
          </div>
        </div>
      </div>
      <div className="agentic-groups">
        <div className="groups-grid" ref={gridRef}>
          {GROUPS.map((g) => (
            <div className="group" key={g.name} data-r>
              <h4>{g.name}</h4>
              <p className="gsub">{g.sub}</p>
              <ul>
                {g.caps.map(([label, kind]) => (
                  <li className="cap" key={label}>
                    <span>{label}</span>
                    <span className={`chip ${kind}`}>
                      {kind === 'live' ? 'Live' : 'Roadmap'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
