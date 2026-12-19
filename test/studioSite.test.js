const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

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

  it('links Screenr from the studio footer', async function () {
    const html = (await request(app).get('/').expect(200)).text
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0]
    expect(footer).to.include('href="/screenr"')
  })
})
