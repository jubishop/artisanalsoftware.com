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
})
