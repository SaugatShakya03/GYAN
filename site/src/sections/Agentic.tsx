import { useReveal } from '../lib/useReveal'
import { openWorksWith } from '../lib/ui'

type Cap = [string, 'live' | 'road']

const GROUPS: { name: string; sub: string; caps: Cap[] }[] = [
  {
    name: 'Where GYAN Looks',
    sub: 'One governed view across everything the company knows.',
    caps: [
      ['Searches a 55,500-record knowledge base', 'live'],
      ['Reads pre-authorized docs and Google Drive', 'live'],
      ['Runs live web search', 'live'],
      ['Queries the SQL Warehouse', 'road'],
      ['Pulls from SharePoint', 'road'],
    ],
  },
  {
    name: 'How GYAN Thinks',
    sub: 'Analytical depth with the receipts attached.',
    caps: [
      ['Answers multi-hop analytical queries', 'live'],
      ['Cites every claim with a Six-Step Protocol', 'live'],
      ['Calibrates confidence and flags outliers', 'live'],
      ['Detects trends across the data', 'live'],
      ['Forecasts, with a Human in the Loop', 'road'],
    ],
  },
  {
    name: 'What GYAN Does',
    sub: 'From insight to finished artifact, without leaving the loop.',
    caps: [
      ['Builds Notion dashboards and version reports', 'live'],
      ['Reads and drafts Gmail', 'live'],
      ['Creates Google Calendar events', 'live'],
      ['Creates and uploads Drive and Docs', 'live'],
      ['Designs branded slide decks from templates', 'live'],
      ['Updates and pulls Sheets', 'live'],
      ['Posts to Slack', 'road'],
      ['Files Jira and Ticketing', 'road'],
      ['Triggers Webhooks', 'road'],
    ],
  },
  {
    name: 'How GYAN Scales',
    sub: 'An architecture that grows without rewrites.',
    caps: [
      ['Adds connectors with zero core-code change', 'live'],
      ['Requires human approval on every send, confirm, and RSVP', 'live'],
      ['Runs multi-agent workflows', 'road'],
      ['Spins up specialized sub-agents', 'road'],
      ['Operates Scheduled and Auditing Agents', 'road'],
    ],
  },
  {
    name: 'How GYAN Stays Safe',
    sub: 'Access is scoped, delegated, and revocable.',
    caps: [
      ['Delegates access through OAuth 2.0', 'live'],
      ['Scopes tools per project', 'live'],
      ['Isolates credentials, never in code', 'live'],
      ['Aligns with HIPAA, SOX, and GDPR', 'road'],
    ],
  },
]

// a "works with" logo strip — second entry point into the integrations modal
const STRIP = [
  'gmail', 'drive', 'sheets', 'calendar', 'notion', 'slack',
  'claude', 'openai', 'gemini', 'github', 'vercel', 'mcp',
]

export default function Agentic() {
  const introRef = useReveal<HTMLDivElement>()
  const gridRef = useReveal<HTMLDivElement>('top 78%')
  const base = import.meta.env.BASE_URL
  return (
    <section id="caps" data-node="caps">
      <div className="agentic-intro" ref={introRef}>
        <div className="card">
          <span className="kicker" data-r>
            The full capability map
          </span>
          <h2 data-r>Everything GYAN does, tagged honestly.</h2>
          <p className="lede" data-r>
            GYAN drafts, creates, and files on its own. A person still sends,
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

        {/* Works-with strip: click anywhere to open the full integration list */}
        <button className="works-strip" onClick={openWorksWith}>
          <span className="works-label">Works with</span>
          <span className="works-logos">
            {STRIP.map((l) => (
              <img key={l} src={`${base}logos/${l}.svg`} alt="" />
            ))}
          </span>
          <span className="works-cta">See all 20+ integrations ↗</span>
        </button>
      </div>
    </section>
  )
}
