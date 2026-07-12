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
          Large language models hallucinate. In most work, that is an
          inconvenience. In sectors like healthcare, finance, and compliance,
          it is a liability, because every figure has to trace back to a
          source record.
        </p>
        <p className="lede" data-r>
          An answer without provenance cannot be audited, cannot be verified,
          and cannot be defended. Regulated enterprises do not run on faith.
          They run on proof.
        </p>
      </div>
    </section>
  )
}
