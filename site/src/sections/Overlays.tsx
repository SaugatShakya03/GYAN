// App-level overlays: the global "Works with" modal (opened from nav, the
// capabilities logo strip, or the cp4 button) and the 3D hover tooltip.
import { useEffect, useReducer, useState } from 'react'
import { hideTip, subscribeTip, tip } from '../lib/ui'

type Tool = { logo?: string; name: string; live: boolean }
export const INTEGRATIONS: { cat: string; tools: Tool[] }[] = [
  {
    cat: 'Google Workspace',
    tools: [
      { logo: 'gmail', name: 'Gmail', live: true },
      { logo: 'drive', name: 'Drive', live: true },
      { logo: 'docs', name: 'Docs', live: true },
      { logo: 'sheets', name: 'Sheets', live: true },
      { logo: 'calendar', name: 'Calendar', live: true },
      { logo: 'slides', name: 'Slides', live: true },
      { logo: 'forms', name: 'Forms', live: true },
    ],
  },
  {
    cat: 'AI models',
    tools: [
      { logo: 'claude', name: 'Claude Sonnet 4.6', live: true },
      { logo: 'openai', name: 'OpenAI', live: true },
      { logo: 'gemini', name: 'Gemini', live: true },
    ],
  },
  {
    cat: 'Productivity',
    tools: [
      { logo: 'notion', name: 'Notion', live: true },
      { logo: 'slack', name: 'Slack', live: true },
    ],
  },
  {
    cat: 'Developer & infrastructure',
    tools: [
      { logo: 'mcp', name: 'MCP servers', live: true },
      { logo: 'github', name: 'GitHub', live: true },
      { logo: 'vercel', name: 'Vercel', live: true },
      { logo: 'n8n', name: 'n8n', live: true },
    ],
  },
  {
    cat: 'Vector databases',
    tools: [
      { logo: 'vectordb', name: 'ChromaDB', live: true },
      { name: 'Pinecone', live: false },
      { name: 'Weaviate', live: false },
      { name: 'Qdrant', live: false },
    ],
  },
  {
    cat: 'Data & analytics',
    tools: [
      { name: 'Postgres', live: false },
      { name: 'Snowflake', live: false },
      { name: 'Tableau', live: false },
      { name: 'Power BI', live: false },
      { name: 'Looker', live: false },
    ],
  },
  {
    cat: 'Cloud & operations',
    tools: [
      { name: 'AWS', live: false },
      { name: 'Azure', live: false },
      { name: 'Jira', live: false },
    ],
  },
  {
    cat: 'Microsoft 365',
    tools: [
      { logo: 'outlook', name: 'Outlook', live: false },
      { logo: 'onedrive', name: 'OneDrive', live: false },
      { logo: 'word', name: 'Word', live: false },
      { logo: 'excel', name: 'Excel', live: false },
      { logo: 'powerpoint', name: 'PowerPoint', live: false },
    ],
  },
]

function monogram(name: string) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean)
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

function WorksWithModal({ onClose }: { onClose: () => void }) {
  const base = import.meta.env.BASE_URL
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-brand">
          GYA<b>N</b>
        </div>
        <span className="kicker">Works with</span>
        <h3>One governed hub, across the tools an enterprise runs on.</h3>
        <p className="modal-lede">
          Because the architecture is modular, a new connector is a
          configuration change, not a rewrite. Live today, or on the roadmap,
          every action stays scoped and logged.
        </p>
        <div className="legend" style={{ marginBottom: 22 }}>
          <span className="live">
            <i /> Live today
          </span>
          <span className="road">
            <i /> On the roadmap
          </span>
        </div>
        {INTEGRATIONS.map((group) => (
          <div className="int-group" key={group.cat}>
            <h4>{group.cat}</h4>
            <div className="int-grid">
              {group.tools.map((t) => (
                <div className={`int-tool${t.live ? ' live' : ''}`} key={t.name}>
                  {t.logo ? (
                    <img src={`${base}logos/${t.logo}.svg`} alt="" />
                  ) : (
                    <span className="int-mono">{monogram(t.name)}</span>
                  )}
                  <span>{t.name}</span>
                  <i className={t.live ? 'dot-live' : 'dot-road'} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Overlays() {
  const [worksWith, setWorksWith] = useState(false)
  const [, force] = useReducer((x) => x + 1, 0)

  useEffect(() => {
    const open = () => setWorksWith(true)
    window.addEventListener('gyan:works-with', open)
    return () => window.removeEventListener('gyan:works-with', open)
  }, [])

  useEffect(() => subscribeTip(force), [])
  useEffect(() => {
    const mm = (e: MouseEvent) => {
      tip.x = e.clientX
      tip.y = e.clientY
      if (tip.show) force()
    }
    window.addEventListener('mousemove', mm)
    window.addEventListener('scroll', hideTip, { passive: true })
    return () => {
      window.removeEventListener('mousemove', mm)
      window.removeEventListener('scroll', hideTip)
    }
  }, [])

  return (
    <>
      {worksWith && <WorksWithModal onClose={() => setWorksWith(false)} />}
      {tip.show && (
        <div
          className="tip3d"
          style={{
            left: Math.min(tip.x + 16, window.innerWidth - 260),
            top: tip.y + 16,
          }}
        >
          {tip.text}
        </div>
      )}
    </>
  )
}
