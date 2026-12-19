const fs = require('fs')
const path = require('path')
const appSite = require('./appSite')
const screenshotInventory = require('../content/podhaven-screenshots')
const privacy = require('../content/podhaven-privacy')

const screenshots = Object.fromEntries(screenshotInventory.map(shot => {
  const replacement = ['png', 'jpeg', 'jpg']
    .map(extension => `/public/images/podhaven/screenshots/${shot.id}.${extension}`)
    .find(candidate => fs.existsSync(path.join(__dirname, '..', candidate)))
  const src = replacement || (shot.current ? `/public/images/podhaven/${shot.current}` : null)
  return [shot.id, { ...shot, src }]
}))

const podhaven = appSite({
  key: 'podhaven',
  name: 'PodHaven',
  basePath: '/podhaven',
  icon: '/public/images/podhaven/app-icon.png',
  touchIcon: '/public/images/podhaven/app-icon.png',
  ogImage: '/public/images/podhaven/recommended-episode-detail.png',
  featureEyebrow: 'Meet your next podcast app',
  closingHeading: 'There’s more to make your own.',
  features: require('../content/podhaven-features'),
  guides: require('../content/podhaven-guides'),
  screenshots,
  landing: {
    label: 'Podcasts, at your pace',
    description: 'Meet PodHaven: on-device recommendations, Smart Lists, configurable silence skipping, and CarPlay. Make every listen your own.'
  },
  guidesIndex: {
    label: 'Guides',
    description: 'Get more from PodHaven with guides to on-device recommendations, Smart Lists and filters, customization, playback, offline listening, and transcripts.'
  }
})

module.exports = {
  ...podhaven,
  showPrivacy: (req, res) => podhaven.render(res, 'app-detail', privacy, '/podhaven/privacy', 'privacy')
}
