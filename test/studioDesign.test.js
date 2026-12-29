const fs = require('fs')
const path = require('path')
const ejs = require('ejs')
const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')
const privateApps = require('../content/private-apps')

const stylesheetPath = path.join(__dirname, '../public/css/studio.css')
const feedURL = 'file://' + path.join(__dirname, 'fixtures', 'feed-with-html-description.xml')

// One page of each type, with the app whose accent tokens it uses.
const pageTypes = [
  ['/', 'studio'],
  ['/podhaven', 'podhaven'],
  ['/podhaven/recommendations', 'podhaven'],
  ['/podhaven/privacy', 'podhaven'],
  ['/podhaven/guides', 'podhaven'],
  ['/podhaven/guides/getting-started', 'podhaven'],
  ['/screenr', 'screenr'],
  ['/screenr/feed', 'screenr'],
  ['/screenr/guides', 'screenr'],
  ['/screenr/guides/getting-started', 'screenr'],
  ...privateApps.map(({ key }) => [`/${key}`, key]),
  ['/no-such-page', 'studio']
]

async function rssPaths() {
  const { parsePodcastFeed } = require('../services/rssParser')
  const { episodes } = await parsePodcastFeed(feedURL)
  const query = `feedURL=${encodeURIComponent(feedURL)}`
  return [
    [`/podhaven/podcast?${query}`, 'podhaven'],
    [`/podhaven/episode?${query}&guid=${encodeURIComponent(episodes[0].guid)}`, 'podhaven']
  ]
}

function stylesheet() {
  return fs.readFileSync(stylesheetPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
}

function tokens(block) {
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]))
}

function block(css, pattern, label) {
  const match = css.match(pattern)
  expect(match, label).to.not.equal(null)
  return tokens(match[1])
}

function neutrals(css) {
  return {
    light: block(css, /(?:^|\})\s*:root\s*\{([^}]*--paper:[^}]*)\}/, 'light neutrals'),
    dark: block(css, /@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([^}]*--paper:[^}]*)\}/, 'dark neutrals')
  }
}

function luminance(hex) {
  expect(hex, 'contrast-checked tokens must be six-digit hex colors').to.match(/^#[0-9a-f]{6}$/i)
  const channel = value => {
    const c = parseInt(value, 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  const [r, g, b] = [1, 3, 5].map(i => channel(hex.slice(i, i + 2)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

// A PNG has an alpha channel through a color type with alpha (4 or 6) or a tRNS chunk.
function pngHasAlpha(png) {
  if ([4, 6].includes(png[25])) return true
  for (let offset = 8; offset + 8 <= png.length; offset += 12 + png.readUInt32BE(offset)) {
    const type = png.toString('latin1', offset + 4, offset + 8)
    if (type === 'tRNS') return true
    if (type === 'IEND') break
  }
  return false
}

describe('Shared studio design', function () {
  it('styles every page type with only the shared stylesheet and its app accent', async function () {
    for (const [route, appName] of [...pageTypes, ...await rssPaths()]) {
      const response = await request(app).get(route)
      const stylesheets = [...response.text.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)].map(([tag]) => tag)
      expect(stylesheets, route).to.have.length(1)
      expect(stylesheets[0], route).to.include('href="/public/css/studio.css?v=')
      expect(response.text, route).to.include(`<body data-app="${appName}">`)
      expect(response.text, route).not.to.match(/<script\b/i)
    }
  })

  it('sets every page type\'s theme colors to the stylesheet\'s light and dark paper', async function () {
    const { light: { paper: light }, dark: { paper: dark } } = neutrals(stylesheet())
    for (const [route] of [...pageTypes, ...await rssPaths()]) {
      const html = (await request(app).get(route)).text
      const themeColors = [...html.matchAll(/<meta name="theme-color" content="([^"]*)" media="\(prefers-color-scheme: (\w+)\)">/g)]
        .map(([, color, mode]) => [mode, color])
      expect(themeColors, route).to.deep.equal([['light', light], ['dark', dark]])
    }
  })

  // Podcast and episode pages use the feed's artwork as their icon instead.
  it('declares a versioned PNG of at least 180 × 180 as every page type\'s icons, its touch icon opaque and square', async function () {
    for (const [route] of pageTypes) {
      const html = (await request(app).get(route)).text
      for (const rel of ['icon', 'apple-touch-icon']) {
        const link = html.match(new RegExp(`<link rel="${rel}" href="([^"]*)"`))
        expect(link, `${route} declares ${rel}`).to.not.equal(null)
        const url = new URL(link[1], 'https://artisanalsoftware.com')
        expect(url.pathname, `${route} ${rel}`).to.match(/^\/public\/[\w/-]+\.png$/)
        // Chrome and Firefox can't decode a TIFF or other image named .png.
        const png = fs.readFileSync(path.join(__dirname, '..', url.pathname))
        expect(png.subarray(0, 8).toString('hex'), `${route} ${rel} PNG signature`).to.equal('89504e470d0a1a0a')
        expect(png.readUInt32BE(16), `${route} ${rel} width`).to.be.at.least(180)
        expect(png.readUInt32BE(20), `${route} ${rel} height`).to.be.at.least(180)
        expect(url.search, `${route} ${rel} declared through assetUrl()`).to.match(/^\?v=[0-9a-f]{8}$/)
        // iOS rounds a touch icon itself and fills its transparent pixels with black.
        if (rel === 'apple-touch-icon') {
          expect(pngHasAlpha(png), `${route} ${rel} has no alpha channel`).to.equal(false)
          expect(png.readUInt32BE(16), `${route} ${rel} is square`).to.equal(png.readUInt32BE(20))
        }
      }
    }
  })

  // A touch icon can't have transparency, so only an app whose mark has some needs a second file for it.
  it('declares each app page\'s brand mark as its icons, so the page downloads the artwork once', async function () {
    for (const [route] of pageTypes.filter(([, appName]) => appName !== 'studio')) {
      const html = (await request(app).get(route)).text
      const mark = html.match(/<img class="as-brand-mark" src="([^"]*)"/)
      expect(mark, `${route} brand mark`).to.not.equal(null)
      const markPng = fs.readFileSync(path.join(__dirname, '..', new URL(mark[1], 'https://artisanalsoftware.com').pathname))
      for (const rel of pngHasAlpha(markPng) ? ['icon'] : ['icon', 'apple-touch-icon']) {
        expect(html.match(new RegExp(`<link rel="${rel}" href="([^"]*)"`))[1], `${route} ${rel}`).to.equal(mark[1])
      }
    }
  })

  it('retires the per-page stylesheets', async function () {
    for (const retired of ['podhavenLanding.css', 'podhaven.css', 'styles.css']) {
      await request(app).get(`/public/css/${retired}`).expect(404)
    }
  })

  it('keeps every app accent at WCAG AA contrast in light and dark modes', function () {
    const css = stylesheet()
    const { light, dark } = neutrals(css)
    const band = block(css, /\.as-band-ink\s*\{([^}]*)\}/, 'ink band')
    const apps = [...css.matchAll(/\[data-app="([\w-]+)"\]\s*\{([^}]*)\}/g)].map(([, name, body]) => [name, tokens(body)])
    expect(apps.map(([name]) => name)).to.include.members(['studio', 'podhaven', 'screenr', ...privateApps.map(({ key }) => key)])

    const failures = []
    const check = (label, foreground, background) => {
      const ratio = contrast(foreground, background)
      if (ratio < 4.5) failures.push(`${label}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1`)
    }
    for (const [name, accent] of apps) {
      for (const [mode, neutrals] of [['light', light], ['dark', dark]]) {
        const tint = accent[`accent-${mode}-tint`]
        const accentColor = accent[`accent-${mode}`]
        const onAccent = accent[`on-accent-${mode}`] || light[`on-accent-${mode}`]
        for (const background of ['paper', 'paper-alt', 'surface']) {
          for (const text of ['ink', 'copy', 'muted']) check(`${name} ${mode} ${text} on ${background}`, neutrals[text], neutrals[background])
          check(`${name} ${mode} accent on ${background}`, accentColor, neutrals[background])
        }
        for (const text of ['ink', 'copy', 'muted']) check(`${name} ${mode} ${text} on tint`, neutrals[text], tint)
        check(`${name} ${mode} accent on tint`, accentColor, tint)
        check(`${name} ${mode} text on accent`, onAccent, accentColor)
        check(`${name} ${mode} text on accent hover`, onAccent, accent[`accent-${mode}-hover`])
      }
      for (const text of ['ink', 'copy', 'muted']) check(`${name} ink band ${text}`, band[text], accent['accent-deep'])
      check(`${name} ink band accent`, accent['accent-dark'], accent['accent-deep'])
    }
    expect(failures).to.deep.equal([])
  })

  it('defines every studio class the pages use and uses every class it defines', async function () {
    const routes = [...pageTypes, ...await rssPaths()].map(([route]) => route)
    let html = ''
    for (const route of routes) html += (await request(app).get(route)).text
    // A missing capture renders a placeholder; generated markup comes from services.
    html += await ejs.renderFile(path.join(__dirname, '../views/partials/screenshot.ejs'), {
      id: 'missing', compact: true, screenshots: { missing: { title: 'Missing capture', src: null } }
    })
    for (const file of fs.readdirSync(path.join(__dirname, '../services'))) {
      html += fs.readFileSync(path.join(__dirname, '../services', file), 'utf8')
    }
    const used = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap(([, list]) => list.split(/\s+/)).filter(Boolean))

    const selectors = [...stylesheet().matchAll(/([^{}]+)\{/g)].map(([, prelude]) => prelude.trim()).filter(prelude => !prelude.startsWith('@'))
    const defined = new Set(selectors.flatMap(selector => [...selector.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(([, name]) => name)))

    expect([...defined].filter(name => !used.has(name)), 'styled classes no page uses').to.deep.equal([])
    expect([...used].filter(name => name.startsWith('as-') && !defined.has(name)), 'studio classes without styles').to.deep.equal([])
  })
})
