import { Link } from 'react-router-dom'
import { featureCaptures } from '@/data/feature-captures'

const FEATURES = [
  { id: 'assistant', title: 'Thoth', description: 'One persistent assistant, including the desktop status bar.' },
  { id: 'timeline', title: 'Timeline', description: 'Physical, verbal and digital activity in one place.' },
  { id: 'tasks', title: 'Tasks', description: 'Delegate work, track progress and approve actions.' },
] as const

export function UserLayers() {
  return (
    <section className="section users" id="developers" aria-labelledby="users-h">
      <div className="section-head">
        <p className="kicker">THE EXPERIENCE</p>
        <h2 id="users-h">One assistant across your devices.</h2>
      </div>
      <div className="users-grid">
        {FEATURES.map((feature) => {
          const capture = featureCaptures[feature.id]
          return (
            <article key={feature.id} className="user-block" id={feature.id === 'tasks' ? 'research' : undefined}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              {capture ? (
                capture.kind === 'video' ? (
                  <video className="feature-capture" controls preload="metadata" src={capture.src} aria-label={capture.alt} />
                ) : (
                  <img className="feature-capture" loading="lazy" src={capture.src} alt={capture.alt} />
                )
              ) : (
                <p className="feature-unavailable">Verified product capture not yet available.</p>
              )}
              <Link to="/download">Apps →</Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}
