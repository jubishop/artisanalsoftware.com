const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

// test/appSite.test.js runs the checks every app's pages share.
describe('PodHaven site', function () {
  it('discloses that a failed OPML import can send a copy of the chosen file', async function () {
    const response = await request(app).get('/podhaven/privacy').expect(200)
    const diagnostics = response.text.match(/<section\b[^>]*id="diagnostics"[\s\S]*?<\/section>/)
    expect(diagnostics, 'diagnostics section').to.not.equal(null)
    expect(diagnostics[0]).to.include('OPML')
    expect(diagnostics[0]).to.include('a copy of the file')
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
})
