import { useReveal } from '../lib/useReveal'

export default function Meridian() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="statement" id="meridian" data-node="meridian" ref={ref}>
      <div className="card">
        <span className="kicker" data-r>
          A working scenario
        </span>
        <h2 data-r>Meet Meridian Health.</h2>
        <p className="lede" data-r>
          Meridian Health runs on data no one person can hold in their head.
          Patient records in one system. Approvals buried in email. Plans in
          Notion, schedules across a dozen calendars.
        </p>
        <p className="lede" data-r>
          Its Chief Data Officer does not have an answers problem. She has a
          proof problem.
        </p>
        <div className="note" data-r>
          Meridian is a stand-in. Every number and result on this page comes
          from a real, controlled evaluation.
        </div>
      </div>
    </section>
  )
}
