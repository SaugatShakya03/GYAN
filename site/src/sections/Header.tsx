import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/useScroll'
import { openWorksWith } from '../lib/ui'

// Story + Works with open panels; the rest scroll to their section.
const LINKS: {
  label: string
  id?: string
  modal?: 'story'
  action?: 'works'
}[] = [
  { label: 'Story', modal: 'story' },
  { label: 'Proof', id: 'cp3' },
  { label: 'Capabilities', id: 'caps' },
  { label: 'Works with', action: 'works' },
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
            The trip that sparked the idea, and the people who shaped the
            research. A fuller story is on its way.
          </p>
          <div className="soon-frames">
            <figure className="soon-frame">
              <img src={`${import.meta.env.BASE_URL}story1.jpg`} alt="Saugat at Google Cloud Next 2025" />
              <figcaption>At Google Cloud Next &rsquo;25</figcaption>
            </figure>
            <figure className="soon-frame">
              <img src={`${import.meta.env.BASE_URL}story2.jpg`} alt="Working on the thesis" />
              <figcaption>Building the thesis</figcaption>
            </figure>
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
                else if (link.action === 'works') openWorksWith()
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
