import './brand.css'

/**
 * Thoth Cell — the platform mark. Monocolor line art matching the watch
 * face: a hexagonal outline with the three sensing ridges drawn from the
 * centre to the top-left, top-right and bottom vertices, nucleus at the
 * shared vertex: many sensors, one context. Same 64×64 viewBox as the
 * filled variant (cell-geometry.ts) so icons stay interchangeable.
 */

type Tone = 'light' | 'dark'

interface CellLogoProps {
  size?: number
  tone?: Tone
  animated?: boolean
  title?: string
  className?: string
}

export function CellLogo({ size = 28, tone = 'light', animated = false,
  title = 'Thoth', className = '' }: CellLogoProps) {
  return (
    <svg
      className={`cell-logo cell-${tone} ${animated ? 'is-animated' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <polygon className="cell-edge" points="32,6 54.5,19 54.5,45 32,58 9.5,45 9.5,19" />
      <g className="cell-ridges">
        <line x1="32" y1="32" x2="9.5" y2="19" />
        <line x1="32" y1="32" x2="54.5" y2="19" />
        <line x1="32" y1="32" x2="32" y2="58" />
      </g>
      <circle className="cell-nucleus" cx="32" cy="32" r="4" />
    </svg>
  )
}

interface CellLoaderProps {
  label?: string
  progress?: number | null
  tone?: Tone
}

/** Loader: the lattice redraws in sequence and the nucleus pulses; an
 * optional determinate bar tracks real progress (0–1). */
export function CellLoader({ label = 'Loading', progress = null,
  tone = 'light' }: CellLoaderProps) {
  const pct = progress == null ? null : Math.max(0, Math.min(1, progress))
  return (
    <div className={`cell-loader cell-loader-${tone}`} role="status" aria-live="polite">
      <CellLogo size={56} tone={tone} animated className="cell-loader-mark" />
      <div className="cell-loader-bar" aria-hidden="true">
        <span
          className={pct == null ? 'is-indeterminate' : ''}
          style={pct == null ? undefined : { width: `${pct * 100}%` }}
        />
      </div>
      <span className="cell-loader-label">
        {label}{pct == null ? '' : ` · ${Math.round(pct * 100)}%`}
      </span>
    </div>
  )
}

export default CellLogo
