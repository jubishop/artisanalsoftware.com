// Artisanal Software's private apps, in the order the homepage and footer list
// them. To add one, add its content module here, its accent tokens to
// public/css/studio.css, and its images to public/images/<key>/. That gives it
// its page, homepage card, footer link, and shared tests.
const apps = [
  require('./honeydo'),
  require('./groceries')
]

// Fills in what follows from an app's key, for controllers/appSite.js.
module.exports = apps.map(app => {
  const images = `/public/images/${app.key}`
  const source = id => `${images}/screenshots/${id}.png`
  return {
    ...app,
    basePath: `/${app.key}`,
    icon: `${images}/app-icon.png`,
    touchIcon: `${images}/app-icon.png`,
    ogImage: source(app.landing.hero.screenshots[0]),
    landingView: 'one-page',
    screenshots: Object.fromEntries(app.screenshots.map(shot => [shot.id, { ...shot, src: source(shot.id) }]))
  }
})
