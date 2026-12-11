const REPO = 'DinhVietKhoi/khoi-git-releases'
const API = `https://api.github.com/repos/${REPO}`

const FILES = [
  { match: (name) => name.endsWith('-mac-arm64.dmg'), label: 'Mac chip Apple (M1 trở lên)', os: 'mac' },
  { match: (name) => name.endsWith('-mac-x64.dmg'), label: 'Mac Intel', os: 'mac' },
  { match: (name) => name.endsWith('-win-x64.exe'), label: 'Windows 64-bit', os: 'win' },
  { match: (name) => name.endsWith('.AppImage'), label: 'Linux (AppImage, mọi bản)', os: 'linux' },
  { match: (name) => name.endsWith('.deb'), label: 'Ubuntu, Debian (.deb)', os: 'linux' },
]

const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

function currentOs() {
  const agent = navigator.userAgent
  if (/Windows/i.test(agent)) return 'win'
  if (/Mac/i.test(agent)) return 'mac'
  if (/Linux|X11/i.test(agent)) return 'linux'
  return ''
}

async function macArchitecture() {
  const data = navigator.userAgentData
  if (!data?.getHighEntropyValues) return ''
  const values = await data.getHighEntropyValues(['architecture']).catch(() => ({}))
  if (values.architecture === 'arm') return 'arm64'
  if (values.architecture === 'x86') return 'x64'
  return ''
}

function renderDownloads(release, arch) {
  const version = release.tag_name.replace(/^v/, '')
  const os = currentOs()
  const items = FILES.flatMap((file) => {
    const asset = release.assets.find((candidate) => file.match(candidate.name))
    return asset ? [{ ...file, asset }] : []
  })
  document.getElementById('download-version').textContent = `Bản mới nhất: ${version}`
  document.getElementById('version-line').textContent = `Phiên bản ${version}`
  const hero = document.getElementById('hero-download')
  const primary = items.find((item) => item.os === os)
  if (os === 'mac' && arch) hero.href = (items.find((item) => item.os === 'mac' && item.asset.name.endsWith(`-${arch}.dmg`)) ?? primary)?.asset.browser_download_url ?? hero.href
  else if (primary) hero.href = primary.asset.browser_download_url
  document.getElementById('downloads').innerHTML = items
    .map((item) => {
      const size = (item.asset.size / 1024 / 1024).toFixed(0)
      const recommended = item.os === os && (os !== 'mac' || (arch !== '' && item.asset.name.endsWith(`-${arch}.dmg`)))
      return `<a class="download${recommended ? ' recommended' : ''}" href="${escapeHtml(item.asset.browser_download_url)}">
        <span class="download-os">${escapeHtml(item.label)}</span>
        <span class="download-name">${escapeHtml(item.asset.name)}</span>
        <span class="download-size">${size} MB</span>
        ${recommended ? '<span class="tag">Máy bạn</span>' : ''}
      </a>`
    })
    .join('')
}

function renderNotes(text) {
  const lines = (text || '').split('\n').map((line) => line.trimEnd())
  const html = []
  let inList = false
  for (const line of lines) {
    const bullet = line.match(/^\s*[-*]\s+(.*)$/)
    if (bullet) {
      if (!inList) html.push('<ul>')
      inList = true
      html.push(`<li>${escapeHtml(bullet[1])}</li>`)
      continue
    }
    if (inList) {
      html.push('</ul>')
      inList = false
    }
    if (line.startsWith('## ')) break
    if (line.trim()) html.push(`<p>${escapeHtml(line)}</p>`)
  }
  if (inList) html.push('</ul>')
  return html.join('')
}

async function loadReleases() {
  const response = await fetch(`${API}/releases?per_page=4`, { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) throw new Error(`GitHub trả ${response.status}`)
  const releases = (await response.json()).filter((release) => !release.draft && !release.prerelease)
  if (releases.length === 0) throw new Error('Chưa có bản phát hành')
  renderDownloads(releases[0], currentOs() === 'mac' ? await macArchitecture() : '')
  document.getElementById('changelog').innerHTML = releases
    .map((release) => `<article class="release">
      <header><h3>${escapeHtml(release.name || release.tag_name)}</h3><time datetime="${release.published_at}">${new Date(release.published_at).toLocaleDateString('vi-VN')}</time></header>
      ${renderNotes(release.body)}
    </article>`)
    .join('')
}

loadReleases().catch((failure) => {
  document.getElementById('version-line').textContent = 'Không lấy được phiên bản mới nhất'
  document.getElementById('changelog').innerHTML = `<p class="muted">${escapeHtml(failure.message)}. Xem <a href="https://github.com/${REPO}/releases">trang phát hành</a>.</p>`
})
