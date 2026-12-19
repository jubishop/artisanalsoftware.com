const config = require('../config')
const features = require('../content/screenr-features')
const guides = require('../content/screenr-guides')
const screenshotInventory = require('../content/screenr-screenshots')

const screenshots = Object.fromEntries(screenshotInventory.map(shot => [
  shot.id, { ...shot, src: `/public/images/screenr/screenshots/${shot.id}.png` }
]))

function render(res, template, page, canonicalPath, activePage) {
  res.render(template, {
    baseUrl: config.baseUrl,
    page,
    features,
    guides,
    screenshots,
    activePage,
    canonicalPath,
    pageTitle: `${page.label} — Screenr`,
    pageDescription: page.description,
    ogImage: '/public/images/screenr/screenshots/feed.png'
  })
}

// Unknown keys, including inherited ones such as "constructor", fall through to the 404 handler.
function showFeature(req, res, next) {
  const key = req.params.feature
  if (!Object.hasOwn(features, key)) return next()
  render(res, 'screenr/detail', features[key], `/screenr/${key}`, key)
}

function showGuide(req, res, next) {
  const key = req.params.guide
  if (!Object.hasOwn(guides, key)) return next()
  render(res, 'screenr/detail', guides[key], `/screenr/guides/${key}`, 'guides')
}

module.exports = {
  showLanding: (req, res) => render(res, 'screenr/landing', {
    label: 'TV and movies with friends',
    description: 'Meet Screenr: see what your friends are watching and recommending, keep your own top 10, and talk about every show and movie with the people you know.'
  }, '/screenr', 'landing'),
  showGuidesIndex: (req, res) => render(res, 'screenr/guides/index', {
    label: 'Guides',
    description: 'Get started with Screenr from an invitation, then track what you watch, recommend and review, talk with friends, pick something together, and find every setting.'
  }, '/screenr/guides', 'guides'),
  showFeature,
  showGuide
}
