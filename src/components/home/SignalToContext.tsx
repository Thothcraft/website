const COLUMNS = [
  {
    title: 'Observe',
    body: 'Connect sensors and apps.',
    tags: 'Room1 · Watch · Necklace · Desktop · Phone · Chrome',
  },
  {
    title: 'Understand',
    body: 'Edge Brain builds context locally.',
    tags: 'Presence · Activity · Location · Digital activity',
  },
  {
    title: 'Remember',
    body: 'Keep a continuous working context.',
    tags: 'Timeline · Memory · Conversation',
  },
  {
    title: 'Act',
    body: 'Ask Thoth or delegate a task.',
    tags: 'Assistant · Tasks · Approvals',
  },
]

/** Section A — From sensing to action. */
export function SignalToContext() {
  return (
    <section className="section signals" id="platform" aria-labelledby="signals-h">
      <div className="section-head">
        <p className="kicker">HOW IT WORKS</p>
        <h2 id="signals-h">From sensing to action.</h2>
      </div>
      <div className="signals-grid">
        {COLUMNS.map((c, i) => (
          <article key={c.title} className="signal-col">
            <span className="signal-num" aria-hidden="true">0{i + 1}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <p className="signal-tags">{c.tags}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
