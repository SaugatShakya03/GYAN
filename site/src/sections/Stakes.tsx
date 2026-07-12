import { useReveal } from '../lib/useReveal'

export default function Stakes() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="statement" id="stakes" data-node="stakes" ref={ref}>
      <div className="card">
        <span className="kicker" data-r>
          The stakes
        </span>
        <h2 data-r>
          A confident wrong answer is worse than no answer.
        </h2>
        <p className="lede" data-r>
          Large language models hallucinate. In most settings that&rsquo;s an
          inconvenience. In healthcare, finance, and compliance it&rsquo;s a
          liability — decisions rest on figures that must trace back to source
          records.
        </p>
        <p className="lede" data-r>
          An answer without provenance can&rsquo;t be audited, can&rsquo;t be
          verified, and can&rsquo;t be defended. Regulated enterprises
          don&rsquo;t run on faith. They run on proof.
        </p>
      </div>
    </section>
  )
}
