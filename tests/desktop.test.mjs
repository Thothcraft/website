import { test } from 'node:test'
import assert from 'node:assert/strict'
import { latestPublic, APPS, IOT } from '../src/pages/releases.ts'

const win = /^thothcraft-windows-setup-.*\.exe$/
function release(tag, day = 1, repo = APPS) {
  const base = 'https://github.com/' + repo + '/releases/'
  const asset = name => ({ name, browser_download_url: base+'download/'+tag+'/'+name,
    size: 100, state: 'uploaded', digest: 'sha256:'+'a'.repeat(64) })
  return { tag_name: tag, name: null, draft: false, prerelease: false,
    html_url: base+'tag/'+tag, published_at: '2026-01-0'+day+'T00:00:00Z',
    assets: [asset('thothcraft-windows-setup-1.2.3.exe'),asset('SHA256SUMS')] }
}
test('matches the selected repository, date, checksum and digest', () => {
  const data = [release('old'),release('new',2),release('pi',3,IOT)]
  const result = latestPublic(data,APPS,win)
  assert.equal(result.tag,'new')
  assert.equal(result.digest,'a'.repeat(64))
  assert.match(result.sums.browser_download_url,/\/new\/SHA256SUMS$/)
  assert.equal(data[0].tag_name,'old')
})
test('never borrows another release’s checksum', () => {
  const newest=release('v2',2)
  newest.assets.pop()
  assert.equal(latestPublic([newest,release('v1')],APPS,win).sums,undefined)
})
for (const changes of [{draft:true},{prerelease:true},{published_at:null},{name:'Nightly'},{name:'private build'},{name:'Debug'},{name:'beta 1'}]) {
  test('excludes '+JSON.stringify(changes),()=>assert.equal(latestPublic([{...release('v1'),...changes}],APPS,win),undefined))
}
test('rejects missing, malformed or cross-origin files',()=>{
  for(const patch of [{state:'new'}, {size:0},{browser_download_url:'https://example.com/evil.exe'},{name:'../unsafe.exe'}]){
    const r=release('v1')
    Object.assign(r.assets[0],patch)
    assert.equal(latestPublic([r],APPS,win),undefined)
  }
  assert.equal(latestPublic([null,{},release('v1-rc1')],APPS,win),undefined)
})
test('mixed release exposes only its named desktop files',()=>{
  const r=release('iter-002')
  r.name='iter-002 — Edge mode (desktop 1.0.35 + Android dev)'
  for (const name of ['thothcraft-1.0.35.dmg','thothcraft-android-public-1.2.3.apk','unreviewed.zip']) {
    r.assets.push({name,state:'uploaded',size:500,browser_download_url:'https://github.com/'+APPS+'/releases/download/iter-002/'+name})
  }
  assert.equal(latestPublic([r],APPS,/\.dmg$/).file.name,'thothcraft-1.0.35.dmg')
  assert.equal(latestPublic([r],APPS,/\.dmg$/).notes,undefined)
  assert.equal(latestPublic([r],APPS,/\.apk$/),undefined)
  assert.equal(latestPublic([r],APPS,/\.zip$/),undefined)
})

test('preview is opt-in and requires the exact desktop file, origin, tag and hash', async () => {
  const { desktopPreview } = await import('../src/pages/releases.ts')
  const r = release('edge-1.0.37-preview.1')
  r.prerelease = true
  const a = r.assets[0]
  a.name = a.name.replace('1.2.3','1.0.37')
  a.browser_download_url = a.browser_download_url.replace('1.2.3','1.0.37')
  assert.equal(desktopPreview([r],'windows').file.name,a.name)
  assert.equal(latestPublic([r],APPS,win),undefined)
  for (const platform of ['android','watch','linux','ios']) assert.equal(desktopPreview([r],platform),undefined)
  for (const change of [{digest:''},{browser_download_url:'https://example.org'},{state:'new'},{name:'private.apk'}]) {
    assert.equal(desktopPreview([{...r,assets:[{...a,...change}]}],'windows'),undefined)
  }
})

test('the Mac preview only advertises the verified Apple Silicon DMG', async () => {
  const { desktopPreview } = await import('../src/pages/releases.ts')
  const r = release('edge-1.0.37-preview.1')
  r.prerelease = true
  const a = r.assets[0]
  a.name = 'thothcraft-1.0.37.dmg'
  a.browser_download_url = a.browser_download_url.replace('thothcraft-windows-setup-1.2.3.exe',a.name)
  assert.equal(desktopPreview([r],'macos').file.name,a.name)
  assert.equal(desktopPreview([r],'windows'),undefined)
})
