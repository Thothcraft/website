import { useEffect, useState } from 'react'
import { CellLogo } from '../components/brand/CellLogo'
import { APPS, IOT, desktopPreview, latestPublic, type Repo } from './releases'
import './download.css'

interface Platform {
  id: string
  name: string
  repo: Repo
  pattern: RegExp
  steps: [string, string][]
}

const platforms: Platform[] = [
  { id: 'windows', name: 'Windows', repo: APPS, pattern: /^thothcraft-(?:windows-setup-\d+\.\d+\.\d+|setup)\.exe$/i,
    steps: [['Install', 'Open the Windows installer and launch Thothcraft.'],
      ['Pair', 'Sign in with your Google account and pair your Edge Brain using the code from the Hub.'],
      ['Allow control', 'For remote tasks, approve OpenSSH when prompted by the app. Older versions may lack this option.']] },
  { id: 'macos', name: 'macOS', repo: APPS, pattern: /^(?:thothcraft|omi)(?:-[\d.]+)?\.(pkg|dmg)$/i,
    steps: [['Install', 'Open the package or drag Thothcraft into Applications.'],
      ['Pair', 'Sign in with Google and pair your Edge Brain.'],
      ['Set permissions', 'Choose which screen and accessibility permissions to allow in System Settings.']] },
  { id: 'android', name: 'Android', repo: APPS, pattern: /^thothcraft-android-public-\d+\.\d+\.\d+\.apk$/i,
    steps: [['Install', 'Use your private test build if you’re enrolled.'],
      ['Pair', 'Sign in with Google and pair your Edge Brain.'],
      ['Connect', 'Allow Nearby devices and open Devices to check your watch and necklace.']] },
  { id: 'linux', name: 'Linux', repo: APPS, pattern: /^thoth_.*_amd64\.deb$/i,
    steps: [['Check', 'Use an amd64 Debian or Ubuntu machine.'], ['Install', 'Open the .deb with your package manager.'], ['Pair', 'Run thoth pair and follow the prompts.']] },
  { id: 'pi', name: 'Raspberry Pi', repo: IOT, pattern: /^(?:Thoth-?RPi.*\.img\.(gz|xz)|thoth_.*_arm64\.deb)$/i,
    steps: [['Prepare', 'Use a spare SD card for an image or an existing arm64 system for a .deb.'], ['Install', 'Write the image with Raspberry Pi Imager or install the package.'], ['Connect', 'Start the Pi on your local network and open Devices on your phone.']] },
  { id: 'ios', name: 'iOS', repo: APPS, pattern: /^thothcraft-ios-public-\d+\.\d+\.\d+\.ipa$/i,
    steps: [['Access', 'Use a TestFlight invitation if you have one.'], ['Sign in', 'Choose the Google account you used on the Hub.'], ['Pair', 'Open Devices and select your Edge Brain.']] },
  { id: 'watch', name: 'Watch', repo: IOT, pattern: /^thothiot.*\.zip$/i,
    steps: [['Charge', 'Charge your watch and keep it close to the phone.'], ['Check', 'Open Devices and select your paired watch.'], ['Update', 'Use the update control in the app. Keep the phone nearby until the watch restarts.']] },
  { id: 'esp32', name: 'ESP32', repo: IOT, pattern: /^(thoth_csi|thothesp32).*\.bin$/i,
    steps: [['Check', 'Match your board to the firmware in the release notes.'], ['Connect', 'Use a USB data cable.'], ['Install', 'Follow the flashing instructions for your board.']] },
  { id: 'chrome', name: 'Chrome / Edge', repo: APPS, pattern: /^thothcraft-companion.*\.zip$/i,
    steps: [['Extract', 'Unzip the browser companion.'], ['Open extensions', 'Go to your browser’s Extensions page and enable developer mode.'], ['Load', 'Choose Load unpacked and select the extracted folder.']] },
]

function initialPlatform() {
  const requested = new URLSearchParams(location.search).get('platform')
  const ua = navigator.userAgent.toLowerCase()
  const id = /android/.test(ua) ? 'android' : /iphone|ipad|ipod/.test(ua) ? 'ios' :
    /mac os x/.test(ua) ? 'macos' : /linux/.test(ua) ? (/aarch64|armv/.test(ua) ? 'pi' : 'linux') : 'windows'
  return platforms.find(p => p.id === requested) ?? platforms.find(p => p.id === id) ?? platforms[0]
}

export default function Download() {
  const [platform, select] = useState(initialPlatform)
  const [feeds, setFeeds] = useState<Partial<Record<Repo, unknown[] | null>>>({})
  const [retry, setRetry] = useState(0)
  const repo = platform.repo
  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 12000)
    let active = true
    async function load() {
      let data = null
      try {
        const response = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=100', { signal: controller.signal })
        const result: unknown = response.ok ? await response.json() : null
        if (Array.isArray(result)) data = result
      } catch { /* Network and timeout errors have an explicit retry state. */ }
      if (active) setFeeds(old => ({ ...old, [repo]: data }))
      window.clearTimeout(timeout)
    }
    void load()
    return () => { active = false; window.clearTimeout(timeout); controller.abort() }
  }, [repo, retry])
  const feed = feeds[repo]
  const release = latestPublic(feed, repo, platform.pattern)
  const preview = desktopPreview(feed, platform.id)
  return <main className="download-page dl2">
    <section className="dl-hero">
      <div className="dl-hero-mark"><CellLogo size={116} animated /></div>
      <div className="dl-hero-copy">
        <p className="eyebrow">Downloads</p>
        <h1>Install Thothcraft</h1>
        <p className="lede">Choose your device to see its latest public release and setup steps.</p>
      </div>
    </section>
    <section className="dl-installer" aria-label="Device setup">
      <div className="platform-tabs" role="group" aria-label="Platform">
        {platforms.map(p => <button key={p.id} type="button" aria-pressed={p.id === platform.id}
          className={'tab-btn' + (p.id === platform.id ? ' active' : '')} onClick={() => select(p)}>{p.name}</button>)}
      </div>
      <div className="dl-cta" aria-live="polite">
        {preview ? <>
          <div className="dl-preview">
            <strong>Thothcraft 1.0.37 · Desktop preview</strong>
            <p>New setup, file search and voice shortcuts. Requires a paired Brain reachable on this computer at 127.0.0.1 port 18000.</p>
            {platform.id === 'windows' && <p>This preview is unsigned. Windows may block installation. Keep SmartScreen enabled. Wait for a signed build if your PC requires one.</p>}
            {platform.id === 'macos' && <p>Apple Silicon only. This build has an ad hoc signature and is not notarized. macOS may block installation.</p>}
          </div>
          <a className="download-button" href={preview.file.browser_download_url}>Download {platform.name} preview
            <small>{(preview.file.size / 1e6).toFixed(1)} MB</small></a>
          <a className="dl-release-meta" href={preview.notes}>Setup instructions</a>
        </> : release ? <>
          <a className="download-button" href={release.file.browser_download_url}>Download for {platform.name}
            <small>{(release.file.size / 1e6).toFixed(1)} MB</small></a>
          {release.notes ? <a className="dl-release-meta" href={release.notes}>Release notes · {release.tag}</a>
            : <span className="dl-release-meta">{release.file.name}</span>}
        </> : feed === undefined ? <span>Checking releases…</span> : feed === null ? <>
          <span>Couldn’t check {platform.name} releases.</span>
          <button type="button" className="tab-btn" onClick={() => {
            setFeeds(old => ({ ...old, [repo]: undefined }))
            setRetry(n => n + 1)
          }}>Try again</button>
        </> : <span>No stable download for {platform.name} yet.</span>}
      </div>
      {!preview && release && (release.digest || release.sums) && <details className="dl-check">
        <summary>Verify your download</summary>
        <p>{release.file.name}</p>
        {release.digest && <p>SHA-256 <code>{release.digest}</code></p>}
        {release.sums && <a href={release.sums.browser_download_url}>Download checksums</a>}
      </details>}
      {preview && <details key={platform.id} className="dl-check">
        <summary>Verify this preview</summary>
        <p>{preview.file.name}</p>
        <p>SHA-256 <code>{preview.file.digest?.slice(7)}</code></p>
      </details>}
      {preview && release && <details key={'previous-'+platform.id} className="dl-check">
        <summary>Previous desktop version</summary>
        <p>This build uses the previous interface and setup.</p>
        <a href={release.file.browser_download_url}>{release.file.name}</a>
        {release.digest && <p>SHA-256 <code>{release.digest}</code></p>}
        {release.sums && <a href={release.sums.browser_download_url}>Download checksums</a>}
      </details>}
    </section>
    <section className="dl-steps" aria-label={platform.name + ' setup steps'}>
      {(preview ? [
        ['Connect', 'Use an existing paired Brain. A Brain on another computer needs a trusted local connection forwarded to port 18000.'],
        ['Sign in', 'Open Thothcraft and choose the Google account linked to your Brain.'],
        ['Set up', 'Choose capture permissions, optionally index files, then open the quick panel to try voice.']
      ] : platform.steps).map(([title, text], i) => <div key={title}><span>0{i+1}</span><h2>{title}</h2><p>{text}</p></div>)}
    </section>
  </main>
}
