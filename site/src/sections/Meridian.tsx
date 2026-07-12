import { useReveal } from '../lib/useReveal'

export default function Meridian() {
  const ref = useReveal<HTMLElement>()
  return (
    <section
      className="statement right"
      id="meridian"
      data-node="meridian"
      ref={ref}
    >
      <div className="card">
        <span className="kicker" data-r>
          A working scenario
        </span>
        <h2 data-r>Meet Meridian Health.</h2>
        <p className="lede" data-r>
          A national hospital network. 55,500 patient records. Knowledge
          scattered across databases, Drive, Gmail, Notion, and calendars.
          Meridian&rsquo;s Chief Data Officer doesn&rsquo;t just need answers
          that sound right — she needs answers that hold up in front of an
          auditor.
        </p>
        <div className="note" data-r>
          Meridian is illustrative. The records, the questions, and every
          result that follows are from the actual study.
        </div>
      </div>
    </section>
  )
}
