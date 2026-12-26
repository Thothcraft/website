export const APPS = 'Thothcraft/thothcraft-apps'
export const IOT = 'Thothcraft/thothcraft-iot'
export type Repo = typeof APPS | typeof IOT

interface Artifact {
  name: string
  size: number
  browser_download_url: string
  digest?: string
  state: string
}
interface Release {
  draft: boolean
  prerelease: boolean
  tag_name: string
  name: string | null
  published_at: string
  html_url: string
  assets: Artifact[]
}

const internal = /(?:^|[^a-z])(?:alpha|beta|rc|test|debug|dev|private|internal|nightly|preview|unsigned|staging)(?:[^a-z]|$)/i
const safeName = /^[a-z0-9][a-z0-9._-]*$/i

export function latestPublic(feed: unknown, repo: Repo, pattern: RegExp) {
  if (!Array.isArray(feed)) return
  const root = 'https://github.com/' + repo + '/releases/'
  // This public release contains three stable desktop assets alongside an
  // Android test build. Permit only the named desktop files, never its APK.
  const mixed = (r: Release) => repo === APPS && r.tag_name === 'iter-002' &&
    r.name === 'iter-002 — Edge mode (desktop 1.0.35 + Android dev)'
  const desktopFiles = new Set(['thothcraft-1.0.35.dmg', 'thoth_1.0.35_amd64.deb',
    'thothcraft-companion-0.1.1.zip', 'SHA256SUMS'])
  const releases = (feed as Release[]).filter(r =>
    r?.draft === false && r.prerelease === false && typeof r.tag_name === 'string' &&
    safeName.test(r.tag_name) && (mixed(r) || !internal.test(r.tag_name + ' ' + (r.name ?? ''))) &&
    r.html_url === root + 'tag/' + r.tag_name && Number.isFinite(Date.parse(r.published_at)) &&
    Array.isArray(r.assets))
  for (const r of releases.sort((a,b) => Date.parse(b.published_at) - Date.parse(a.published_at))) {
    const assets = r.assets.filter(a => a?.state === 'uploaded' && Number.isSafeInteger(a.size) &&
      a.size > 0 && (!mixed(r) || desktopFiles.has(a.name)) && typeof a.name === 'string' && safeName.test(a.name) && !internal.test(a.name) &&
      a.browser_download_url === root + 'download/' + r.tag_name + '/' + a.name)
    const file = assets.find(a => pattern.test(a.name))
    if (!file) continue
    const sums = assets.find(a => /^SHA256SUMS(-iot)?(?:\.txt)?$/i.test(a.name))
    const digest = /^sha256:[0-9a-f]{64}$/i.test(file.digest ?? '') ? file.digest?.slice(7) : undefined
    return { file, sums, digest, tag: r.tag_name, notes: mixed(r) ? undefined : r.html_url }
  }
}

// Keep previews separate from automatic selection of stable, public downloads.
// Only this exact desktop build is eligible. Never surface debug APKs or firmware.
export function desktopPreview(feed: unknown, platform: string) {
  const target = platform === 'windows' ? 'thothcraft-windows-setup-1.0.37.exe'
    : platform === 'macos' ? 'thothcraft-1.0.37.dmg'
    : platform === 'linux' ? 'thoth_1.0.37_amd64.deb' : undefined
  if (!target || !Array.isArray(feed)) return
  const tag = 'edge-1.0.37-preview.1'
  const root = 'https://github.com/' + APPS + '/releases/'
  const release = (feed as Release[]).find(r => r?.draft === false && r.prerelease === true &&
    r.tag_name === tag && r.html_url === root + 'tag/' + tag && Array.isArray(r.assets))
  const file = release?.assets.find(a => a?.name === target && a.state === 'uploaded' &&
    Number.isSafeInteger(a.size) && a.size > 0 && /^sha256:[a-f0-9]{64}$/.test(a.digest ?? '') &&
    a.browser_download_url === root + 'download/' + tag + '/' + target)
  if (file && release) return {file, notes: release.html_url}
}
