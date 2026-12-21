import { Link } from 'react-router-dom'
import { HardwareViewer } from '../components/hardware/HardwareViewer'
import './product.css'

const INCLUDED = [
  { title: 'Edge Brain', text: 'Local compute for context, memory and task execution.' },
  { title: 'Room1', text: 'Raspberry Pi and 60 GHz radar for room presence and motion.' },
  { title: 'Watch', text: 'Wrist motion and heart-rate observations from PineTime.' },
  { title: 'Necklace', text: 'Wearable audio capture.' },
  { title: 'Apps', text: 'Desktop, phone, Chrome and Hub — interfaces to Thoth.' },
]

const BUNDLES = [
  {
    name: 'person1', for: 'ONE PERSON · FOUR NODES', price: 'Enquire',
    items: ['Edge Brain compute node', 'Room1 radar node', 'Watch wearable', 'Necklace wearable'],
    href: 'mailto:hello@thothcraft.com?subject=person1%20availability', featured: true,
  },
  {
    name: 'Software', for: 'DESKTOP · MOBILE · BROWSER', price: 'Apps',
    items: ['Windows / macOS / Linux', 'Android / iOS', 'Chrome', 'Web Hub'],
    href: '/download', featured: false,
  },
]

export default function Product() {
  return (
    <div className="product-page">
      <section className="product-hero">
        <div className="product-copy">
          <p className="eyebrow">PERSON1 KIT</p>
          <h1>Your personal<br />AI system.</h1>
          <p className="lede">
            Edge Brain, Room1, watch and necklace. Connected to Thoth through your everyday apps.
          </p>
          <div className="product-ctas">
            <a
              className="buy"
              href="https://hub.thothcraft.com/auth"
            >
              Sign in <span>↗</span>
            </a>
            <Link className="buy buy-secondary" to="/download">
              See available apps <span>→</span>
            </Link>
          </div>
        </div>
        <div className="model-wrap">
          <HardwareViewer device="room1" showSpecs={false} compact />
          <Link to="/hardware">All hardware + specs →</Link>
        </div>
      </section>

      <section className="included">
        <p className="eyebrow">OUT OF THE BOX</p>
        <h2>Works locally.<br />On your network.</h2>
        <p className="local-intro">
          Designed around a local Edge Brain and connected nodes.
        </p>
        <div className="included-grid">
          {INCLUDED.map((item, i) => (
            <article key={item.title}>
              <span>0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="included" id="hardware">
        <p className="eyebrow">INSIDE THE KIT</p>
        <h2>Four connected nodes.</h2>
        <HardwareViewer />
      </section>

      <section className="purchase" id="buy">
        <div className="purchase-heading">
          <p className="eyebrow">AVAILABILITY</p>
          <h2>Get connected.</h2>
          <p>
            Contact Thothcraft for hardware availability. Use the apps page for current software releases.
          </p>
        </div>
        <div className="purchase-options">
          {BUNDLES.map((bundle) => (
            <article key={bundle.name} className={bundle.featured ? 'featured' : ''}>
              <p className="bundle-for">{bundle.for}</p>
              <h3>{bundle.name}</h3>
              <p className="bundle-price"><strong>{bundle.price}</strong></p>
              <ul>
                {bundle.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href={bundle.href}>{bundle.featured ? 'Ask about availability' : 'View downloads'} ↗</a>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
