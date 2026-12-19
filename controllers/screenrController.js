const appSite = require('./appSite')
const screenshotInventory = require('../content/screenr-screenshots')

module.exports = appSite({
  key: 'screenr',
  name: 'Screenr',
  basePath: '/screenr',
  icon: '/public/images/screenr/app-icon.png',
  touchIcon: '/public/images/screenr/apple-touch-icon.png',
  ogImage: '/public/images/screenr/screenshots/feed.png',
  featureEyebrow: 'TV and movies with friends',
  closingHeading: 'More to share with your friends.',
  features: require('../content/screenr-features'),
  guides: require('../content/screenr-guides'),
  screenshots: Object.fromEntries(screenshotInventory.map(shot => [
    shot.id, { ...shot, src: `/public/images/screenr/screenshots/${shot.id}.png` }
  ])),
  landing: {
    label: 'TV and movies with friends',
    description: 'Meet Screenr: see what your friends are watching and recommending, keep your own top 10, and talk about every show and movie with the people you know.'
  },
  guidesIndex: {
    label: 'Guides',
    description: 'Get started with Screenr from an invitation, then track what you watch, recommend and review, talk with friends, pick something together, and find every setting.'
  }
})
