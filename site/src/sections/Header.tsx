import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/useScroll'

const LINKS: [string, string][] = [
  ['Story', 'meridian'],
  ['Evidence', 'evidence'],
  ['Capabilities', 'agentic'],
  ['About', 'about'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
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
        {LINKS.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault()
              scrollToId(id)
            }}
          >
            {label}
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
  )
}
