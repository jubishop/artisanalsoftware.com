const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

describe('PodHaven feature site', function () {
  for (const route of ['transcripts', 'smart-lists', 'guides/transcripts', 'guides/smart-lists']) {
    it(`serves /podhaven/${route} with a canonical URL and guide navigation`, async function () {
      const response = await request(app).get(`/podhaven/${route}`).expect(200)
      expect(response.text).to.include(`rel="canonical" href="https://artisanalsoftware.com/podhaven/${route}"`)
      expect(response.text).to.include('href="/podhaven/guides"')
      expect(response.text).not.to.match(/<script\b/i)
    })
  }

  it('connects the homepage to transcripts and Smart Lists', async function () {
    const response = await request(app).get('/podhaven').expect(200)
    expect(response.text).to.include('href="/podhaven/transcripts"')
    expect(response.text).to.include('href="/podhaven/smart-lists"')
  })

  it('discloses that a failed OPML import can send a copy of the chosen file', async function () {
    const response = await request(app).get('/podhaven/privacy').expect(200)
    const diagnostics = response.text.match(/<section\b[^>]*id="diagnostics"[\s\S]*?<\/section>/)
    expect(diagnostics, 'diagnostics section').to.not.equal(null)
    expect(diagnostics[0]).to.include('OPML')
    expect(diagnostics[0]).to.include('a copy of the file')
  })

  it('keeps every feature and guide reachable with valid local links and images', async function () {
    const paths = [
      '/podhaven', '/podhaven/privacy', '/podhaven/recommendations', '/podhaven/transcripts',
      '/podhaven/smart-lists', '/podhaven/player', '/podhaven/queue',
      '/podhaven/library', '/podhaven/offline', '/podhaven/customization',
      '/podhaven/guides', '/podhaven/guides/getting-started',
      '/podhaven/guides/settings', '/podhaven/guides/per-podcast-settings',
      '/podhaven/guides/training-recommendations', '/podhaven/guides/transcripts',
      '/podhaven/guides/smart-lists', '/podhaven/guides/listening-tactics',
      '/podhaven/guides/offline-storage', '/podhaven/guides/sharing-and-widgets'
    ]
    const pages = new Map()
    for (const path of paths) {
      const response = await request(app).get(path).expect(200)
      pages.set(path, response.text)
      expect(response.text.match(/<h1\b/g), path).to.have.length(1)
      expect(response.text, path).to.include('id="main"')
      expect(response.text, path).not.to.match(/<script\b/i)
      expect(response.text, path).not.to.include('App screenshot to be added')
      expect(response.text, path).to.include(`rel="canonical" href="https://artisanalsoftware.com${path}"`)
    }
    const assets = new Set()
    for (const [path, html] of pages) {
      for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
        if (!href.startsWith('/') && !href.startsWith('#')) continue
        const url = new URL(href, `https://artisanalsoftware.com${path}`)
        if (url.pathname.startsWith('/public/')) {
          assets.add(url.pathname)
        } else if (url.pathname.startsWith('/podhaven')) {
          expect(pages.has(url.pathname), `${path} links to missing ${url.pathname}`).to.equal(true)
          if (url.hash) expect(pages.get(url.pathname)).to.include(`id="${url.hash.slice(1)}"`)
        }
      }
      for (const [tag, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)) {
        expect(tag, `${path} image needs an alt attribute`).to.match(/\balt="[^"]*"/)
        assets.add(new URL(src, 'https://artisanalsoftware.com').pathname)
      }
    }
    for (const asset of assets) await request(app).get(asset).expect(200)
  })

  // Express matches routes case-insensitively, as PodHaven's per-page routes did.
  it('serves mixed-case feature and guide URLs under their canonical URLs', async function () {
    for (const [path, canonical] of [['/podhaven/Recommendations', '/podhaven/recommendations'], ['/PodHaven/Guides/Smart-Lists', '/podhaven/guides/smart-lists']]) {
      const response = await request(app).get(path).expect(200)
      expect(response.text, path).to.include(`rel="canonical" href="https://artisanalsoftware.com${canonical}"`)
    }
  })

  it('returns 404 for unknown features and guides', async function () {
    for (const path of ['/podhaven/nope', '/podhaven/guides/nope', '/podhaven/constructor', '/podhaven/guides/__proto__', '/podhaven/open']) {
      await request(app).get(path).expect(404)
    }
  })

  // The router rejects a key it can't percent-decode with a 400, which must not become a 500.
  it('returns 400 for a feature or guide key that is not valid percent-encoding', async function () {
    for (const path of ['/podhaven/%E0', '/podhaven/guides/%E0']) {
      const response = await request(app).get(path).expect(400)
      expect(response.text, path).to.include('<h1>Bad Request</h1>')
    }
  })

  it('takes the guide index\'s featured guide and the homepage\'s guide count from the guide content', async function () {
    const { escapeXML } = require('ejs')
    const guides = require('../content/podhaven-guides')
    const index = (await request(app).get('/podhaven/guides').expect(200)).text
    const featured = index.match(/<a class="as-card as-card-feature"[\s\S]*?<\/a>/)[0]
    expect(featured).to.include(`<h2>${escapeXML(guides['getting-started'].title)}</h2>`)
    expect(featured).to.include(`<p>${escapeXML(guides['getting-started'].description)}</p>`)
    const landing = (await request(app).get('/podhaven').expect(200)).text
    expect(landing).to.include(`Browse all ${Object.keys(guides).length} guides`)
  })

  it('uses clearly labeled placeholders without broken image requests for missing captures', async function () {
    const ejs = require('ejs')
    const path = require('path')
    const html = await ejs.renderFile(path.join(__dirname, '../views/partials/screenshot.ejs'), {
      id: 'missing-capture',
      screenshots: { 'missing-capture': { title: 'A transcript', src: null } }
    })
    expect(html).to.include('data-screenshot="missing-capture"')
    expect(html).to.include('App screenshot to be added')
    expect(html).not.to.include('<img')
  })
})
