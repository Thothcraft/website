import { Link } from 'react-router-dom'

const TRAITS = [
  'Edge Brain — local compute',
  'Room1 — radar sensing',
  'Watch — motion sensing',
  'Necklace — audio capture',
  'Desktop · phone · Chrome · Hub',
]

/**
 * Section F — Room1. The room node of the person1 kit: a Raspberry Pi–based
 * sensing node (radar + 2× ESP32-C6 CSI), introduced only after the platform
 * story is told.
 */
export function ThothOneSection() {
  return (
    <section className="section thoth-one" aria-labelledby="thoth-one-h">
      <div className="thoth-one-grid">
        <div>
          <p className="kicker">PERSON1</p>
          <h2 id="thoth-one-h">One person. One personal computer.</h2>
          <p className="lede">
            Four connected nodes. One persistent assistant, available through your apps.
          </p>
          <div className="thoth-one-ctas">
            <Link className="btn btn-primary" to="/product">Explore person1</Link>
            <Link className="btn btn-ghost" to="/download">See the apps</Link>
          </div>
        </div>
        <ul className="thoth-one-traits">
          {TRAITS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
