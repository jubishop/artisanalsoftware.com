const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

const appStore = 'https://apps.apple.com/app/id6822501070'

// test/appSite.test.js runs the checks every app's pages share.
describe('Screenr site', function () {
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
})
