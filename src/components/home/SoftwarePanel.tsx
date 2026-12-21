/** An illustrative interaction, not a live product capture or API response. */
export function SoftwarePanel() {
  return (
    <div className="software-panel">
      <div className="qa-block">
        <p className="iface-kind">Illustrative assistant interaction</p>
        <p className="qa-question">“Summarize what I worked on this morning.”</p>
        <p className="qa-answer">Thoth uses your timeline and working context to prepare a summary.</p>
      </div>
      <div className="iface-grid">
        {['Desktop', 'Phone', 'Chrome'].map(app => (
          <div key={app} className="iface">
            <p className="iface-kind">{app}</p>
            <span>Shared assistant</span>
          </div>
        ))}
      </div>
    </div>
  )
}
