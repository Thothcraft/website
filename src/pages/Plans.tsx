import { Link } from 'react-router-dom'
import './plans.css'

const PORTAL_AUTH = 'https://hub.thothcraft.com/auth'

interface Plan {
  id: 'free' | 'pro'
  title: string
  price: string
  devices: string
  note: string
  features: string[]
  featured?: boolean
}

// Current public catalog mirrors server/plans.py; the Hub owns actual Stripe pricing.
const PLANS: Plan[] = [
  { id: 'free', title: 'Free', price: '$0', devices: 'Basic', note: 'Personal workspace.',
    features: ['5 hours of transcription / month', '30 chat questions / month', 'Unlimited memories and notes'] },
  { id: 'pro', title: 'Thothcraft Pro', price: 'See Hub', devices: 'Pro', featured: true, note: 'Expanded usage.',
    features: ['Unlimited transcription', '1,000 chat questions / month', 'Agentic tasks with Codex'] },
]
type CellValue = string | boolean
interface CompareRow { feature: string; free: CellValue; pro: CellValue }
const COMPARE_ROWS: CompareRow[] = [
  { feature: 'Transcription / month', free: '5 hours', pro: 'Unlimited' },
  { feature: 'Chat questions / month', free: '30', pro: '1,000' },
  { feature: 'Memories and notes', free: 'Unlimited', pro: 'Unlimited' },
  { feature: 'Price', free: 'Free', pro: 'See Hub' },
]

function Cell({ value }: { value: CellValue }) {
  if (value === true) return <span className="check">✓</span>
  if (value === false) return <span className="dash">—</span>
  return <span className="value">{value}</span>
}

const FAQS = [
  { q: 'Where do I see the current price?', a: 'Sign in to Hub and open Settings and billing.' },
  { q: 'Is hardware included?', a: 'Hardware availability is separate. See the person1 page.' },
]

export default function Plans() {
  return (
    <div className="plans-page">
      <section className="plans-hero">
        <div>
          <p className="eyebrow">THOTHCRAFT PLANS</p>
          <h1>Your account.<br />Your plan.</h1>
        </div>
        <div className="hero-copy">
          <p>
            Choose your usage allocation. Current availability and pricing are shown in Hub.
          </p>
          <p className="note">
            Hardware availability is separate.
          </p>
        </div>
      </section>

      <section className="billing-strip">
        <span className="eyebrow">BILLING CADENCE</span>
        <div className="billing-pill">See available billing intervals in Hub</div>
      </section>

      <section className="plan-grid">
        {PLANS.map((plan, index) => (
          <article key={plan.id} className={`plan-card ${plan.featured ? 'featured' : ''}`}>
            <div className="plan-meta">
              <span>0{index + 1}</span>
              <span>{plan.devices}</span>
            </div>
            <h2>{plan.title}</h2>
            <div className="plan-price">{plan.price}</div>
            <p className="plan-note">{plan.note}</p>
            <ul>
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href={PORTAL_AUTH} target="_blank" rel="noopener">
              {plan.id === 'free' ? 'Sign in' : 'See plan'}
            </a>
          </article>
        ))}
      </section>

      <section className="device-band">
        <div>
          <span className="eyebrow">HARDWARE</span>
          <h2>person1 hardware.</h2>
        </div>
        <div className="device-copy">
          <p>
            Edge Brain, Room1, watch and necklace.
          </p>
          <Link to="/product">Explore person1</Link>
        </div>
      </section>

      <section className="compare-wrap">
        <h2>Compare Plans</h2>
        <div className="compare-card">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="feature-col">Feature</th>
                {PLANS.map((p) => (
                  <th key={p.id} className={p.featured ? 'highlighted' : ''}>{p.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="feature-name">{row.feature}</td>
                  {PLANS.map((p) => (
                    <td key={p.id} className={p.featured ? 'highlighted' : ''}>
                      <Cell value={row[p.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="faq-wrap">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {FAQS.map((faq) => (
            <article key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
