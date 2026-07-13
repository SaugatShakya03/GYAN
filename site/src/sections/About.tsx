import { useReveal } from '../lib/useReveal'

export default function About() {
  const ref = useReveal<HTMLElement>('top 76%')
  return (
    <section className="about" id="about" data-node="about" ref={ref}>
      <div className="about-inner">
        <img
          className="headshot"
          src={`${import.meta.env.BASE_URL}headshot.jpg`}
          alt="Saugat Shakya"
          loading="lazy"
          data-r
        />
        <div>
          <span className="kicker" data-r>
            About the author
          </span>
          <h2 data-r>Built end-to-end by one data scientist.</h2>
          <p className="lede" data-r>
            I&rsquo;m Saugat Shakya, a data scientist and College of Wooster
            graduate, class of 2026. Gyan began as my Independent Study
            thesis,{' '}
            <i>
              &ldquo;Trust but Verify: Evaluating an Agentic MCP-RAG
              Architecture for Reliable Enterprise Intelligence.&rdquo;
            </i>{' '}
            I designed the architecture, built the server and retrieval
            pipeline, wired the enterprise integrations, and ran the
            controlled evaluation behind every number on this page.
          </p>
          <p className="lede" data-r>
            The idea came to me in April 2025, after I took my team to Google
            Cloud Next &rsquo;25. I built it independently over the year that
            followed.
          </p>
          <div className="cta-row" data-r>
            <a
              className="btn btn-primary"
              href="mailto:saugatshakya03@gmail.com?subject=IS%20Thesis%20Request%20-%20Gyan&body=Hi%20Saugat%2C%0A%0AI%27d%20love%20to%20read%20your%20Independent%20Study%20thesis%20on%20the%20Gyan%20MCP-RAG%20architecture.%0A%0AThanks%21"
            >
              Request the thesis
            </a>
            <a
              className="btn btn-ghost"
              href="https://www.linkedin.com/in/saugat-shakya-mr2003/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
          <div className="demo-teaser" data-r>
            <i /> Interactive product demo, coming soon
          </div>
        </div>
      </div>
      <footer className="footer">
        <span>© 2026 Saugat Shakya · Gyan</span>
        <span className="mono">
          No AI-generated imagery. Every pixel on this page is code. React
          Three Fiber · GSAP · Lenis
        </span>
      </footer>
    </section>
  )
}
