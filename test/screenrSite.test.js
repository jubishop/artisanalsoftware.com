const fs = require('fs')
const path = require('path')
const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

const appStore = 'https://apps.apple.com/app/id6822501070'

describe('Screenr site', function () {
  const paths = [
    '/screenr', '/screenr/feed', '/screenr/tracking', '/screenr/recommendations',
    '/screenr/conversations', '/screenr/find', '/screenr/watch-together', '/screenr/friends',
    '/screenr/guides', '/screenr/guides/getting-started', '/screenr/guides/tracking',
    '/screenr/guides/recommending', '/screenr/guides/conversations', '/screenr/guides/friends',
    '/screenr/guides/watch-together', '/screenr/guides/settings'
  ]

  it('keeps every feature and guide reachable with valid local links and images', async function () {
    const pages = new Map()
    for (const path of paths) {
      const response = await request(app).get(path).expect(200)
      pages.set(path, response.text)
      expect(response.text.match(/<h1\b/g), path).to.have.length(1)
      expect(response.text, path).to.include('id="main"')
      expect(response.text, path).to.include('<body data-app="screenr">')
      expect(response.text, path).not.to.match(/<script\b/i)
      expect(response.text, path).not.to.include('App screenshot to be added')
      expect(response.text, path).to.include(`rel="canonical" href="https://artisanalsoftware.com${path}"`)
      expect(response.text, path).to.include('href="/screenr/guides"')
    }
    const assets = new Set()
    for (const [path, html] of pages) {
      for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
        if (!href.startsWith('/') && !href.startsWith('#')) continue
        const url = new URL(href, `https://artisanalsoftware.com${path}`)
        if (url.pathname.startsWith('/public/')) {
          assets.add(url.pathname)
        } else if (url.pathname.startsWith('/screenr')) {
          expect(pages.has(url.pathname), `${path} links to missing ${url.pathname}`).to.equal(true)
          if (url.hash) expect(pages.get(url.pathname), `${path} links to missing ${href}`).to.include(`id="${url.hash.slice(1)}"`)
        }
      }
      for (const [tag, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)) {
        expect(tag, `${path} image needs an alt attribute`).to.match(/\balt="[^"]*"/)
        assets.add(new URL(src, 'https://artisanalsoftware.com').pathname)
      }
    }
    for (const asset of assets) await request(app).get(asset).expect(200)
  })

  it('links every feature and guide from the Screenr homepage and guide index', async function () {
    const landing = (await request(app).get('/screenr').expect(200)).text
    const guides = (await request(app).get('/screenr/guides').expect(200)).text
    for (const path of paths.filter(path => !path.includes('/guides') && path !== '/screenr')) {
      expect(landing, path).to.include(`href="${path}"`)
    }
    for (const path of paths.filter(path => path.startsWith('/screenr/guides/'))) {
      expect(guides, path).to.include(`href="${path}"`)
    }
  })

  it('sends people to screenr.club and the App Store, noting that joining needs an invitation', async function () {
    const landing = (await request(app).get('/screenr').expect(200)).text
    for (const link of [appStore, 'https://screenr.club', 'https://screenr.club/privacy', 'https://screenr.club/terms', 'https://screenr.club/support']) {
      expect(landing, link).to.include(`href="${link}"`)
    }
    const hero = landing.match(/<section class="as-container as-hero"[\s\S]*?<\/section>/)[0]
    expect(hero).to.include(`href="${appStore}"`)
    expect(hero.match(/<p class="as-hero-note">([\s\S]*?)<\/p>/)[1]).to.match(/invitation/i)
    const footer = landing.match(/<footer[\s\S]*?<\/footer>/)[0]
    expect(footer).to.include(`href="${appStore}"`)
    expect(footer).to.match(/invitation/i)
  })

  it('returns 404 for unknown features and guides', async function () {
    for (const path of ['/screenr/nope', '/screenr/guides/nope', '/screenr/constructor', '/screenr/guides/__proto__', '/screenr/privacy']) {
      await request(app).get(path).expect(404)
    }
  })
})

// assetUrl() versions only files that exist, so the hash also proves the icon is there.
function expectStudioIcon (html, page) {
  for (const rel of ['icon', 'apple-touch-icon']) {
    const link = html.match(new RegExp(`<link rel="${rel}" href="([^"]*)"`))
    expect(link, `${page} declares ${rel}`).to.not.equal(null)
    expect(link[1], `${page} ${rel}`).to.match(/^\/public\/images\/studio-icon\.png\?v=[0-9a-f]{8}$/)
  }
}

describe('Studio homepage', function () {
  it('presents both apps in the navigation, products, title, and description', async function () {
    const html = (await request(app).get('/').expect(200)).text
    const nav = html.match(/<nav class="as-nav"[\s\S]*?<\/nav>/)[0]
    expect(nav).to.include('href="/podhaven"')
    expect(nav).to.include('href="/screenr"')

    const screenr = html.match(/<article class="as-product" data-app="screenr">[\s\S]*?<\/article>/)
    expect(screenr, 'Screenr product panel').to.not.equal(null)
    for (const link of ['/screenr', '/screenr/guides', 'https://screenr.club']) expect(screenr[0], link).to.include(`href="${link}"`)
    expect(html).to.include('<article class="as-product" data-app="podhaven">')

    const title = html.match(/<title>([^<]*)<\/title>/)[1]
    const description = html.match(/<meta name="description" content="([^"]*)">/)[1]
    for (const text of [title, description]) {
      expect(text).to.include('PodHaven')
      expect(text).to.include('Screenr')
    }
    expect(html.match(/<meta property="og:image" content="([^"]*)">/)[1]).not.to.include('/images/podhaven/')
    expectStudioIcon(html, 'homepage')
  })

  it('gives the error page the studio icon', async function () {
    expectStudioIcon((await request(app).get('/no-such-page').expect(404)).text, 'error page')
  })

  it('ships the studio icon as a PNG of at least 180 × 180', function () {
    const png = fs.readFileSync(path.join(__dirname, '..', 'public', 'images', 'studio-icon.png'))
    expect(png.subarray(0, 8).toString('hex'), 'PNG signature').to.equal('89504e470d0a1a0a')
    expect(png.readUInt32BE(16), 'width').to.be.at.least(180)
    expect(png.readUInt32BE(20), 'height').to.be.at.least(180)
  })

  it('links Screenr from the studio footer', async function () {
    const html = (await request(app).get('/').expect(200)).text
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0]
    expect(footer).to.include('href="/screenr"')
  })
})
