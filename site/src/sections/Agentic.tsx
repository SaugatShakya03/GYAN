import { useReveal } from '../lib/useReveal'

type Cap = [string, 'live' | 'road']

const GROUPS: { name: string; sub: string; caps: Cap[] }[] = [
  {
    name: 'Where it looks',
    sub: 'One governed view across everything the company knows.',
    caps: [
      ['Company knowledge base, 55,500 records', 'live'],
      ['Pre-authorized doc sets + Google Drive', 'live'],
      ['Web search', 'live'],
      ['SQL warehouse', 'road'],
      ['SharePoint', 'road'],
    ],
  },
  {
    name: 'How it thinks',
    sub: 'Analytical depth with the receipts attached.',
    caps: [
      ['Multi-hop analytical queries', 'live'],
      ['Six-step citation protocol', 'live'],
      ['Confidence calibration + outlier flags', 'live'],
      ['Trend detection', 'live'],
      ['Forecasting, with a human in the loop', 'road'],
    ],
  },
  {
    name: 'What it does',
    sub: 'From insight to finished artifact, without leaving the loop.',
    caps: [
      ['Notion dashboards + version reports', 'live'],
      ['Gmail, read + draft', 'live'],
      ['Google Calendar, create events', 'live'],
      ['Drive / Docs, create + upload', 'live'],
      ['Branded slide decks from templates', 'live'],
      ['Sheets, update + pull', 'live'],
      ['Slack posts', 'road'],
      ['Jira + ticketing', 'road'],
      ['Webhooks', 'road'],
    ],
  },
  {
    name: 'How it scales',
    sub: 'An architecture that grows without rewrites.',
    caps: [
      ['New connectors with zero core-code change', 'live'],
      ['Human approval on every send, confirm, and RSVP', 'live'],
      ['Multi-agent workflows', 'road'],
      ['Specialized sub-agents', 'road'],
      ['Scheduled + auditing agents', 'road'],
    ],
  },
  {
    name: 'How it stays safe',
    sub: 'Access is scoped, delegated, and revocable.',
    caps: [
      ['OAuth 2.0 delegated access', 'live'],
      ['Per-project scoped tools', 'live'],
      ['Credentials isolated, never in code', 'live'],
      ['HIPAA · SOX · GDPR alignment', 'road'],
    ],
  },
]

export default function Agentic() {
  const introRef = useReveal<HTMLDivElement>()
  const gridRef = useReveal<HTMLDivElement>('top 78%')
  return (
    <section id="caps" data-node="caps">
      <div className="agentic-intro" ref={introRef}>
        <div className="card">
          <span className="kicker" data-r>
            The full capability map
          </span>
          <h2 data-r>Everything it does, tagged honestly.</h2>
          <p className="lede" data-r>
            Gyan drafts, creates, and files on its own. A person still sends,
            confirms, and approves. Every capability below is marked for what
            it is today: live, or on the roadmap.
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
