const request = require('supertest')
const { expect } = require('chai')
const app = require('../app')

const source = 'https://github.com/jubishop/groceries'
const guide = `${source}#run-your-own`

async function page() {
  return (await request(app).get('/groceries').expect(200)).text
}

// The page's words, without its tags.
const words = html => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

// test/appSite.test.js runs the checks every app's pages share.
describe('Groceries site', function () {
  it('says at the top and in the footer that Groceries is private, and links its source, not a download', async function () {
    const html = await page()
    const hero = html.match(/<section class="as-container as-hero"[\s\S]*?<\/section>/)[0]
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0]
    for (const [part, text] of [['hero', hero], ['footer', footer]]) {
      expect(text.match(/<a class="as-button" href="([^"]*)"/)[1], `${part} main button`).to.equal(source)
      expect(text, part).to.match(/private app/i)
      expect(text, part).to.match(/no download/i)
      expect(text, part).to.match(/agent/i)
    }
  })

  it('links neither TestFlight nor the household\'s server', async function () {
    const offsite = [...(await page()).matchAll(/<a [^>]*href="(https?:[^"]*)"/g)].map(([, href]) => href)
    expect(new Set(offsite)).to.deep.equal(new Set([source, guide]))
  })

  it('explains running your own copy with an agent, on your own private server, from the source', async function () {
    const own = (await page()).match(/<section [^>]*id="your-own"[\s\S]*?<\/section>/)[0]
    expect(own).to.match(/agent/i)
    expect(own).to.match(/your own private server/i)
    expect(own).to.match(/exactly two people/i)
    expect(own).to.include(`href="${source}"`)
    expect(own).to.include(`href="${guide}"`)
  })

  it('says what the app needs, and that the household\'s server keeps its locations', async function () {
    const text = words(await page())
    expect(text).to.include('No accounts')
    expect(text).to.include('iOS 27.3 or later and Apple Intelligence')
    expect(text).to.include('needs each phone’s precise location')
    expect(text).to.include('server keeps those locations')
    expect(text).not.to.match(/location[^.]*(stays|never leaves|only) on (the|your) phone/i)
  })

  it('covers each part of the app, and lists each in the contents', async function () {
    const html = await page()
    const contents = html.match(/<div class="as-index">[\s\S]*?<\/section>/)[0]
    const sections = ['list', 'adding', 'stores', 'order', 'pictures', 'history', 'cart', 'offline', 'made', 'your-own']
    expect([...contents.matchAll(/href="#([^"]*)"/g)].map(([, id]) => id)).to.deep.equal(sections)
    for (const id of sections) expect(html, id).to.match(new RegExp(`<section [^>]*id="${id}"`))
  })

  it('shows every screenshot it has', async function () {
    const { screenshots } = require('../content/private-apps').find(({ key }) => key === 'groceries')
    const shown = new Set([...(await page()).matchAll(/data-screenshot="([^"]*)"/g)].map(([, id]) => id))
    expect([...shown].sort()).to.deep.equal(Object.keys(screenshots).sort())
  })
})
