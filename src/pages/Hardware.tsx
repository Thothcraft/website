import { useParams, useSearchParams } from 'react-router-dom'
import { HardwareViewer } from '../components/hardware/HardwareViewer'
import { HARDWARE, type HardwareId } from '../components/hardware/specs'

/**
 * /hardware            — all official devices (tabs)
 * /hardware/:id        — one device (room1 | esp32 | pinetime)
 * ?embed=1             — chrome-less full-viewport view for docs iframes
 */
export default function Hardware() {
  const { id } = useParams()
  const [qs] = useSearchParams()
  const device = id && id in HARDWARE ? (id as HardwareId) : undefined
  if (qs.get('embed') === '1') {
    return (
      <div className="hw-embed">
        <HardwareViewer device={device} showSpecs={false} compact />
      </div>
    )
  }
  return (
    <div className="product-page">
      <section className="included">
        <p className="eyebrow">HARDWARE</p>
        <h2>Thothcraft hardware.</h2>
        <p className="local-intro">
          Explore the person1 nodes and supporting hardware. Drag available models to orbit.
        </p>
        <HardwareViewer device={device} />
      </section>
    </div>
  )
}
