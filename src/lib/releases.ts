export type Asset = { name: string; browser_download_url: string; size: number }
export type Release = { tag_name: string; name: string; published_at: string; html_url: string; assets: Asset[]; repo: string }

/** GitHub may return rate-limit/error JSON; never let it crash the download UI.
 * Keep releases scoped to their repository and exclude drafts/prereleases. */
export function parseReleases(value: unknown, repo: string): Release[] {
  if (!Array.isArray(value)) return []
  const prefix = 'https://github.com/' + repo + '/releases/'
  const releases: Release[] = []
  for (const item of value) {
    if (!item || item.draft || item.prerelease || typeof item.tag_name !== 'string' ||
      typeof item.published_at !== 'string' || !Number.isFinite(Date.parse(item.published_at)) ||
      typeof item.html_url !== 'string' || !item.html_url.startsWith(prefix) ||
      !Array.isArray(item.assets)) continue
    const assets = item.assets.filter((a: unknown): a is Asset => {
      if (!a || typeof a !== 'object') return false
      const x = a as Partial<Asset>
      return typeof x.name === 'string' && typeof x.size === 'number' && Number.isFinite(x.size) &&
        x.size > 0 && typeof x.browser_download_url === 'string' && x.browser_download_url.startsWith(prefix + 'download/')
    })
    releases.push({ tag_name: item.tag_name, name: typeof item.name === "string" ? item.name : item.tag_name, published_at: item.published_at, html_url: item.html_url, assets, repo })
  }
  return releases.sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
}

export function findArtifact(releases: Release[], repo: string, pattern: RegExp) {
  for (const release of releases.filter(r => r.repo === repo).sort(
    (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))) {
    const asset = release.assets.find(a => pattern.test(a.name))
    if (asset) return { asset, release }
  }
  return undefined
}

export function repositoryFor(family: string, apps: string, iot: string) {
  return family === 'Desktop' || family === 'Mobile' || family === 'Browser' ? apps : iot
}
