import { useState } from 'react'

type LayerCmd = { kind: 'pypi' | 'apt' | 'shell'; label: string; cmd: string }
type LayerLink = { href: string; label: string }

const STACK: Array<{ name: string; desc: string; cmds: LayerCmd[]; links: LayerLink[] }> = [
  { name: 'WHISPY', desc: 'Sensor and device interfaces.', cmds: [], links: [{ href: 'https://github.com/Thothcraft/whispy', label: 'SDK' }] },
  { name: 'EDGE BRAIN', desc: 'Local collection, inference, context and execution.', cmds: [], links: [{ href: 'https://github.com/Thothcraft/thothcraft-brain', label: 'Source' }] },
  { name: 'THOTH', desc: 'Persistent, owner-specific assistant and working context.', cmds: [], links: [] },
  { name: 'CLOUD BRAIN', desc: 'Account and remote connectivity.', cmds: [], links: [] },
  { name: 'APPS', desc: 'Desktop, phone, Chrome and Hub interfaces.', cmds: [], links: [{ href: '/download', label: 'Download' }, { href: 'https://hub.thothcraft.com/auth', label: 'Sign in' }] },
]

/** Section E — The stack. */
export function StackSection() {
  const [copied, setCopied] = useState('')

  const copyCmd = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCopied(cmd)
    window.setTimeout(() => setCopied((c) => (c === cmd ? '' : c)), 1500)
  }

  return (
    <section className="section stack" id="stack" aria-labelledby="stack-h">
      <div className="section-head">
        <p className="kicker">THE STACK</p>
        <h2 id="stack-h">One connected system.</h2>
      </div>
      <ol className="stack-list">
        {STACK.map((s, i) => (
          <li key={s.name} className={i === STACK.length - 1 ? 'stack-top' : ''}>
            <div className="stack-row">
              <span className="stack-name">{s.name}</span>
              <div className="stack-body">
                <span className="stack-desc">{s.desc}</span>
                {s.cmds.length > 0 && (
                  <div className="stack-cmds">
                    {s.cmds.map((c) => (
                      <button
                        key={c.cmd}
                        type="button"
                        className="stack-cmd"
                        title={`copy: ${c.cmd}`}
                        onClick={() => copyCmd(c.cmd)}
                      >
                        <span className="stack-cmd-kind">{c.label}</span>
                        <code>{c.cmd}</code>
                        <span className="stack-cmd-copy">{copied === c.cmd ? 'copied' : 'copy'}</span>
                      </button>
                    ))}
                  </div>
                )}
                {s.links.length > 0 && (
                  <div className="stack-links">
                    {s.links.map((l) => (
                      <a key={l.href + l.label} className="stack-link" href={l.href} target="_blank" rel="noopener">
                        {l.label} →
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {i < STACK.length - 1 && <span className="stack-arrow" aria-hidden="true">↓</span>}
          </li>
        ))}
      </ol>
    </section>
  )
}
