const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')
const features = require('../content/screenr-features')
const guides = require('../content/screenr-guides')

const appStore = 'https://apps.apple.com/app/id6822501070'
// Pages that stay on screenr.club, linked from the footer and the guides section.
const screenrClubPages = ['privacy', 'terms', 'support', 'docs/api'].map(page => `https://screenr.club/${page}`)
const pages = [
  '/',
  '/screenr',
  '/screenr/guides',
  ...Object.keys(features).map(key => `/screenr/${key}`),
  ...Object.keys(guides).map(key => `/screenr/guides/${key}`)
]

// test/appSite.test.js runs the checks every app's pages share.
describe('Screenr site', function () {
  it('sends people to screenr.club\'s documents and the App Store, noting that joining needs an invitation', async function () {
    const landing = (await request(app).get('/screenr').expect(200)).text
    const hero = landing.match(/<section class="as-container as-hero"[\s\S]*?<\/section>/)[0]
    expect(hero).to.include(`href="${appStore}"`)
    expect(hero.match(/<p class="as-hero-note">([\s\S]*?)<\/p>/)[1]).to.match(/invitation/i)
    const footer = landing.match(/<footer[\s\S]*?<\/footer>/)[0]
    expect(footer).to.include(`href="${appStore}"`)
    expect(footer).to.match(/invitation/i)
    const guidesNote = landing.match(/aria-labelledby="guides-title"[\s\S]*?<p class="as-note">([\s\S]*?)<\/p>/)[1]
    for (const link of screenrClubPages) {
      expect(footer, `footer links ${link}`).to.include(`href="${link}"`)
      expect(guidesNote, `guides note links ${link}`).to.include(`href="${link}"`)
    }
  })

  // Screenr is only an iPhone app: screenr.club has nothing to sign in to.
  it('never describes or links to Screenr on the web', async function () {
    for (const page of pages) {
      const html = (await request(app).get(page).expect(200)).text
      expect(html.match(/.{0,60}\bweb\b.{0,60}/gi), `${page} mentions the web`).to.equal(null)
      for (const [, link] of html.matchAll(/href="(https?:\/\/(?:www\.)?screenr\.club[^"]*)"/g)) {
        expect(screenrClubPages, `${page} links`).to.include(link)
      }
    }
  })

  it('says that Screenr is for iPhone and that joining needs one', async function () {
    const landing = (await request(app).get('/screenr').expect(200)).text
    expect(landing.match(/<p class="as-hero-note">([\s\S]*?)<\/p>/)[1]).to.include('For iPhone ·')
    const home = (await request(app).get('/').expect(200)).text
    expect(home).to.include('<span class="as-eyebrow">Screenr · iPhone</span>')
    const guide = (await request(app).get('/screenr/guides/getting-started').expect(200)).text
    expect(guide).to.include('Joining needs an iPhone')
  })
})
