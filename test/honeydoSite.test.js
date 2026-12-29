const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

const source = 'https://github.com/jubishop/honeydo'
const guide = `${source}/blob/main/docs/run-your-own.md`

async function page() {
  return (await request(app).get('/honeydo').expect(200)).text
}

// test/appSite.test.js runs the checks every app's pages share.
describe('Honeydo site', function () {
  it('says at the top and in the footer that Honeydo is private, and links its source, not a download', async function () {
    const html = await page()
    const hero = html.match(/<section class="as-container as-hero"[\s\S]*?<\/section>/)[0]
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0]
    for (const [part, text] of [['hero', hero], ['footer', footer]]) {
      expect(text.match(/<a class="as-button" href="([^"]*)"/)[1], `${part} main button`).to.equal(source)
      expect(text, part).to.match(/private app/i)
      expect(text, part).to.match(/no download/i)
      expect(text, part).to.match(/agent/i)
    }
    expect(html).not.to.match(/(apps|testflight)\.apple\.com/)
  })

  it('explains running your own copy with an agent, on your own private server, from the source', async function () {
    const own = (await page()).match(/<section [^>]*id="your-own"[\s\S]*?<\/section>/)[0]
    expect(own).to.match(/agent/i)
    expect(own).to.match(/your own private server/i)
    expect(own).to.include(`href="${source}"`)
    expect(own).to.include(`href="${guide}"`)
  })

  it('covers each part of the app, and lists each in the contents', async function () {
    const html = await page()
    const contents = html.match(/<div class="as-index">[\s\S]*?<\/section>/)[0]
    const sections = ['lists', 'assigning', 'dates', 'repeating', 'projects', 'details', 'trust', 'offline', 'made', 'your-own']
    expect([...contents.matchAll(/href="#([^"]*)"/g)].map(([, id]) => id)).to.deep.equal(sections)
    for (const id of sections) expect(html, id).to.match(new RegExp(`<section [^>]*id="${id}"`))
  })

  it('shows every screenshot it has', async function () {
    const { screenshots } = require('../content/private-apps').find(({ key }) => key === 'honeydo')
    const shown = new Set([...(await page()).matchAll(/data-screenshot="([^"]*)"/g)].map(([, id]) => id))
    expect([...shown].sort()).to.deep.equal(Object.keys(screenshots).sort())
  })
})
