import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { CellLogo } from '../components/brand/CellLogo'
import './docs.css'

const GH = 'https://github.com/Thothcraft'

interface DocCard {
  comp: string
  repo: string
  tone: string
  blurb: string
  pages: { label: string; href: string }[]
}

const CARDS: DocCard[] = [
  {
    comp: 'Whispy SDK',
    repo: `${GH}/whispy`,
    tone: 'sense',
    blurb:
      'The sensor/actuator/model plugin SDK every node speaks. Adapters for camera, mic, CSI, radar, BLE, Zigbee, Sense HAT; processors for face, occupancy, speech.',
    pages: [
      { label: 'SDK overview', href: `${GH}/whispy#readme` },
      { label: 'Sensor adapters', href: `${GH}/whispy/tree/main/packages` },
      { label: 'Observation contracts', href: `${GH}/whispy/tree/main/contracts` },
    ],
  },
  {
    comp: 'Room1 node',
    repo: `${GH}/thothcraft-iot/tree/main/firmware/room-node`,
    tone: 'node',
    blurb:
      'The daemon on each device: discovers sensors, streams samples, runs models, serves the local dashboard + API, and bridges actions.',
    pages: [
      { label: 'CLI', href: 'https://docs.thothcraft.com/#/thoth/cli' },
      { label: 'Daemon', href: 'https://docs.thothcraft.com/#/thoth/daemon' },
      { label: 'Local API', href: `${GH}/thothcraft-iot/tree/main/firmware/room-node#readme` },
    ],
  },
  {
    comp: 'ESP32 firmware',
    repo: `${GH}/thothcraft-iot/tree/main/firmware/esp32`,
    tone: 'edge',
    blurb:
      'One unified ESP32-C6 image — roles over the serial console: CSI send/receive plus a raw 802.15.4 (Zigbee) scanner/broadcaster.',
    pages: [
      { label: 'Firmware README', href: `${GH}/thothcraft-iot/tree/main/firmware/esp32#readme` },
      { label: 'Roles + console', href: `${GH}/thothcraft-iot/tree/main/firmware/esp32#firmware` },
      { label: 'Flash tooling', href: `${GH}/thothcraft-iot/blob/main/firmware/esp32/flash.py` },
    ],
  },
  {
    comp: 'Edge Brain + Thoth',
    repo: `${GH}/thothcraft-brain`,
    tone: 'cloud',
    blurb:
      'Local inference, timeline, persistent assistant and task runtime. The cloud profile handles accounts and connectivity.',
    pages: [
      { label: 'v1 API', href: `${GH}/thothcraft-brain#readme` },
      { label: 'Events / SSE', href: `${GH}/thothcraft-brain` },
      { label: 'Context map', href: `${GH}/thothcraft-brain` },
    ],
  },
  {
    comp: 'thothHUB',
    repo: `${GH}/thothcraft-apps/tree/main/web/hub`,
    tone: 'hub',
    blurb:
      'Signed-in web interface for the account and connected fleet.',
    pages: [
      { label: 'Portal', href: 'https://hub.thothcraft.com' },
      { label: 'Auth', href: `${GH}/thothcraft-apps/tree/main/web/hub` },
      { label: 'Room scene', href: `${GH}/thothcraft-apps/tree/main/web/hub` },
    ],
  },
  {
    comp: 'thoth-app',
    repo: `${GH}/thothcraft-apps`,
    tone: 'phone',
    blurb:
      'The Flutter companion app — your pocket dashboard: nodes, live context, capture labeling, BLE map, watch relay, automations.',
    pages: [
      { label: 'Install', href: '/download' },
      { label: 'Agent skill', href: '/skill' },
      { label: 'Repo', href: `${GH}/thothcraft-apps` },
    ],
  },
  {
    comp: 'Browser companion',
    repo: `${GH}/thothcraft-apps/tree/main/web/extension`,
    tone: 'edge',
    blurb:
      'The Chrome/Edge extension — a digital sensor and an assistant at once: context-aware sidebar, activity sensing into the unified timeline, web memory, task delegation and approval-gated automation.',
    pages: [
      { label: 'Extension README', href: `${GH}/thothcraft-apps/tree/main/web/extension#readme` },
      { label: 'Install', href: '/download' },
      { label: 'Edge Brain', href: `${GH}/thothcraft-brain/tree/main/deploy/edge` },
    ],
  },
]

const PATHS = [
  {
    n: '01',
    title: 'Set up Edge Brain',
    body: 'Follow the deployment documentation and pair your owner account.',
    code: 'github.com/Thothcraft/thothcraft-brain/tree/main/deploy/edge',
  },
  {
    n: '02',
    title: 'Flash an ESP32',
    body: 'One unified image — flip roles over serial. recv feeds whispy-sensor-csi; zb scans 802.15.4.',
    code: 'python flash.py --port COM10\nrole=zb        # scanner\nzb tx cafe00   # broadcast',
  },
  {
    n: '03',
    title: 'Use the assistant',
    body: 'With an authenticated owner session, the Edge Brain exposes the shared Thoth state.',
    code: 'GET /v1/thoth/state',
  },
]

export default function Docs() {
  return (
    <main className="docs-page">
      <section className="docs-hero">
        <motion.div
          className="docs-hero-mark"
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 0.75, 0.25, 1] }}
        >
          <CellLogo size={132} animated />
          <span className="dl-orbit" aria-hidden="true" />
        </motion.div>
        <div className="docs-hero-copy">
          <p className="eyebrow">Documentation</p>
          <h1>
            Every component.
            <br />
            One map.
          </h1>
          <p className="lede">
            Source and setup guides for person1, Whispy, Edge Brain, Thoth and the apps.
          </p>
        </div>
      </section>

      <section className="docs-grid" aria-label="Components">
        {CARDS.map((c, i) => (
          <motion.article
            key={c.comp}
            className={`doc-card tone-${c.tone}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <header className="doc-card-head">
              <h2>{c.comp}</h2>
              <a href={c.repo} target="_blank" rel="noopener" className="doc-repo">
                repo ↗
              </a>
            </header>
            <p className="doc-blurb">{c.blurb}</p>
            <ul className="doc-links">
              {c.pages.map((p) => (
                <li key={p.label}>
                  {p.href.startsWith('/') ? (
                    <Link to={p.href}>{p.label}</Link>
                  ) : (
                    <a href={p.href} target="_blank" rel="noopener">
                      {p.label} ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </section>

      <section className="docs-paths" aria-label="Paths">
        <p className="eyebrow">Three ways in</p>
        <h2 className="docs-paths-title">Pick a path</h2>
        <div className="docs-paths-grid">
          {PATHS.map((p) => (
            <div key={p.n} className="path-card">
              <span className="path-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <pre className="cli-box"><code>{p.code}</code></pre>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-foot">
        <p>
          Something missing? The deep doc set lives beside the code — every repo
          keeps its markdown in <code>docs/</code> and PRs are the feedback loop.
        </p>
        <div className="docs-foot-cta">
          <Link className="tab-btn" to="/skill">Agent skill</Link>
          <a className="tab-btn" href="https://hub.thothcraft.com/auth" target="_blank" rel="noopener">
            Sign in ↗
          </a>
        </div>
      </section>
    </main>
  )
}
