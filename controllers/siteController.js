const config = require('../config')

const baseUrl = config.baseUrl

function showHome(req, res) {
  res.render('home', {
    baseUrl,
    canonicalPath: '/',
    pageTitle: 'Artisanal Software — PodHaven and Screenr, made by hand',
    pageDescription: 'Artisanal Software is an independent studio building thoughtful, privacy-first software. Maker of PodHaven, an iOS podcast app with on-device recommendations, and Screenr, a social app for TV and movies with your friends.',
    ogImage: '/public/images/studio-preview.png'
  })
}

module.exports = { showHome }
