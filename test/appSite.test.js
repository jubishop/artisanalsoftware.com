const path = require('path')
const ejs = require('ejs')
const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

// Every app's marketing pages render through controllers/appSite.js, so these
// checks run once per app. Feature and guide paths come from the app's content
// modules, so a new page is checked without a test edit. An app without them,
// such as each private app, has one page. Each app's own copy checks stay in
// its test file.
const apps = [
  {
    key: 'podhaven',
    name: 'PodHaven',
    features: require('../content/podhaven-features'),
    guides: require('../content/podhaven-guides'),
    extraPages: ['/podhaven/privacy'],
    // Universal Links open the app under /podhaven/open; the path itself isn't a page.
    notFound: ['/podhaven/open']
  },
  {
    key: 'screenr',
    name: 'Screenr',
    features: require('../content/screenr-features'),
    guides: require('../content/screenr-guides'),
    extraPages: [],
    // Screenr's privacy policy stays on screenr.club.
    notFound: ['/screenr/privacy']
  },
  ...require('../content/private-apps').map(({ key, name }) => ({ key, name, extraPages: [], notFound: [`/${key}/guides`] }))
]

// Capitalizes each word of a path, as in /Podhaven/Guides/Smart-Lists.
function mixedCase(urlPath) {
  return urlPath.replace(/(^|[/-])([a-z])/g, (match, separator, letter) => separator + letter.toUpperCase())
}

for (const site of apps) {
  const base = `/${site.key}`
  const hasGuides = Boolean(site.guides)
  const featurePaths = Object.keys(site.features ?? {}).map(key => `${base}/${key}`)
  const guidePaths = Object.keys(site.guides ?? {}).map(key => `${base}/guides/${key}`)
  const paths = [base, ...(hasGuides ? [`${base}/guides`] : []), ...featurePaths, ...guidePaths, ...site.extraPages]

  describe(`${site.name} app pages`, function () {
    it('keeps every page reachable with valid local links and images', async function () {
      const pages = new Map()
      for (const page of paths) {
        const response = await request(app).get(page).expect(200)
        pages.set(page, response.text)
        expect(response.text.match(/<h1\b/g), page).to.have.length(1)
        expect(response.text, page).to.include('id="main"')
        expect(response.text, page).to.include(`<body data-app="${site.key}">`)
        expect(response.text, page).not.to.match(/<script\b/i)
        expect(response.text, page).not.to.include('App screenshot to be added')
        expect(response.text, page).to.include(`rel="canonical" href="https://artisanalsoftware.com${page}"`)
        if (hasGuides) expect(response.text, page).to.include(`href="${base}/guides"`)
      }
      const assets = new Set()
      for (const [page, html] of pages) {
        for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
          if (!href.startsWith('/') && !href.startsWith('#')) continue
          const url = new URL(href, `https://artisanalsoftware.com${page}`)
          if (url.pathname.startsWith('/public/')) {
            assets.add(url.pathname)
          } else if (url.pathname === base || url.pathname.startsWith(`${base}/`)) {
            expect(pages.has(url.pathname), `${page} links to missing ${url.pathname}`).to.equal(true)
            if (url.hash) expect(pages.get(url.pathname), `${page} links to missing ${href}`).to.include(`id="${url.hash.slice(1)}"`)
          }
        }
        for (const [tag, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)) {
          expect(tag, `${page} image needs an alt attribute`).to.match(/\balt="[^"]*"/)
          assets.add(new URL(src, 'https://artisanalsoftware.com').pathname)
        }
      }
      for (const asset of assets) await request(app).get(asset).expect(200)
    })

    if (hasGuides) it('links every feature from the homepage and every guide from the guide index', async function () {
      const landing = (await request(app).get(base).expect(200)).text
      const index = (await request(app).get(`${base}/guides`).expect(200)).text
      for (const page of featurePaths) expect(landing, page).to.include(`href="${page}"`)
      for (const page of guidePaths) expect(index, page).to.include(`href="${page}"`)
    })

    if (hasGuides) it('takes the guide index\'s featured guide and the homepage\'s guide count from the guide content', async function () {
      const index = (await request(app).get(`${base}/guides`).expect(200)).text
      const featured = index.match(/<a class="as-card as-card-feature"[\s\S]*?<\/a>/)
      expect(featured, 'featured guide card').to.not.equal(null)
      expect(featured[0]).to.include(`<h2>${ejs.escapeXML(site.guides['getting-started'].title)}</h2>`)
      expect(featured[0]).to.include(`<p>${ejs.escapeXML(site.guides['getting-started'].description)}</p>`)
      const landing = (await request(app).get(base).expect(200)).text
      expect(landing).to.include(`Browse all ${Object.keys(site.guides).length} guides`)
    })

    // Keys are lowercase; Express matches the rest of the path case-insensitively.
    it('serves mixed-case URLs under their canonical URLs', async function () {
      for (const canonical of [base, featurePaths[0], guidePaths[0]].filter(Boolean)) {
        const response = await request(app).get(mixedCase(canonical)).expect(200)
        expect(response.text, canonical).to.include(`rel="canonical" href="https://artisanalsoftware.com${canonical}"`)
      }
    })

    it('returns 404 for unknown features and guides', async function () {
      for (const page of [`${base}/nope`, `${base}/guides/nope`, `${base}/constructor`, `${base}/guides/__proto__`, ...site.notFound]) {
        await request(app).get(page).expect(404)
      }
    })

    // The router rejects a key it can't percent-decode with a 400, which must not become a 500.
    if (hasGuides) it('returns 400 for a feature or guide key that is not valid percent-encoding', async function () {
      for (const page of [`${base}/%E0`, `${base}/guides/%E0`]) {
        const response = await request(app).get(page).expect(400)
        expect(response.text, page).to.include('<h1>Bad Request</h1>')
      }
    })
  })
}

describe('App page screenshots', function () {
  it('uses clearly labeled placeholders without broken image requests for missing captures', async function () {
    const html = await ejs.renderFile(path.join(__dirname, '../views/partials/screenshot.ejs'), {
      id: 'missing-capture',
      screenshots: { 'missing-capture': { title: 'A transcript', src: null } }
    })
    expect(html).to.include('data-screenshot="missing-capture"')
    expect(html).to.include('App screenshot to be added')
    expect(html).not.to.include('<img')
  })
})
