import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseReleases, findArtifact, repositoryFor } from '../src/lib/releases.ts'

const apps = 'Thothcraft/thothcraft-apps'
const iot = 'Thothcraft/thothcraft-iot'
function release(repo, tag, date, name, extra = {}) {
  return { tag_name: tag, published_at: date, html_url: `https://github.com/${repo}/releases/tag/${tag}`, assets: [
    { name, size: 123, browser_download_url: `https://github.com/${repo}/releases/download/${tag}/${name}` }
  ], ...extra }
}
test('malformed and rate limited release feeds fail closed', () => {
  assert.deepEqual(parseReleases({message:'Rate limited'}, apps), [])
  assert.deepEqual(parseReleases([null, {}, release(iot,'x','2026-12-21','firmware.zip')], apps), [])
})
test('drafts, prereleases and untrusted download URLs are excluded', () => {
  const bad = release(apps,'bad','2026-12-21','ThothSetup.exe', {assets:[{name:'ThothSetup.exe',size:10,browser_download_url:'https://unknown.test/file'}]})
  const result = parseReleases([bad, release(apps,'draft','2026-12-21','ThothSetup.exe',{draft:true}), release(apps,'preview','2026-12-21','ThothSetup.exe',{prerelease:true})], apps)
  assert.equal(result.length, 1)
  assert.deepEqual(result[0].assets, [])
})
test('asset selection never crosses apps and firmware repos and preserves exact release for checksum', () => {
  const releases = [
    ...parseReleases([release(apps,'v1','2026-12-18','ThothSetup.exe'),release(apps,'v2','2026-12-19','ThothSetup.exe')],apps),
    ...parseReleases([release(iot,'v9','2026-12-21','ThothSetup.exe')],iot)
  ]
  const selected = findArtifact(releases,apps,/\.exe$/)
  assert.equal(selected.release.tag_name,'v2')
  assert.equal(selected.release.repo,apps)
  assert.equal(findArtifact(releases,apps,/\.ipa$/),undefined)
})
test('desktop, mobile and browser assets use apps releases; edge and firmware use IoT', () => {
  for (const family of ['Desktop','Mobile','Browser']) assert.equal(repositoryFor(family,apps,iot),apps)
  for (const family of ['Edge','Firmware']) assert.equal(repositoryFor(family,apps,iot),iot)
})
