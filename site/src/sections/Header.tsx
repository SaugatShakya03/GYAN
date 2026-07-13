import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/useScroll'

// Story opens a coming-soon panel; the rest scroll to their section.
const LINKS: { label: string; id?: string; modal?: 'story' }[] = [
  { label: 'Story', modal: 'story' },
  { label: 'Proof', id: 'cp3' },
  { label: 'Capabilities', id: 'caps' },
  { label: 'About', id: 'about' },
]

function StoryModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="soon">
          <span className="soon-badge">
            <i /> Coming soon
          </span>
          <h3>The story behind Gyan.</h3>
          <p className="modal-lede" style={{ margin: '0 auto' }}>
            From Google Cloud Next &rsquo;25 to a year of independent build.
            Photos from the trip that sparked the idea and the people who
            shaped the research are on their way here.
          </p>
          <div className="soon-frames">
            <div className="soon-frame">At Google Cloud Next &rsquo;25</div>
            <div className="soon-frame">Building the thesis</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [story, setStory] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <a
          className="wordmark"
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('hero')
          }}
        >
          <i />
          GYAN
        </a>
        <nav className="nav">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.id ? `#${link.id}` : '#'}
              onClick={(e) => {
                e.preventDefault()
                if (link.modal) setStory(true)
                else if (link.id) scrollToId(link.id)
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-primary"
            href="mailto:saugatshakya03@gmail.com?subject=IS%20Thesis%20Request%20-%20Gyan"
          >
            Request the thesis
          </a>
        </nav>
      </header>
      {story && <StoryModal onClose={() => setStory(false)} />}
    </>
  )
}
