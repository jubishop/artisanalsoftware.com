const config = require('../config')

// Serves an app's marketing pages. `site` describes the app for the views,
// which read it as `site`: its key, name, base path, icons, Open Graph image,
// detail-page eyebrow and closing heading, content modules, and its landing
// and guide index pages' label and description. Feature and guide pages render
// from app-detail.ejs; the landing and guide index are the app's own views,
// unless `landingView` names a shared one. An app with one page leaves out the
// feature and guide parts, and app.js gives it only the landing route.
function appSite(site) {
  function render(res, template, page, canonicalPath, activePage) {
    res.render(template, {
      baseUrl: config.baseUrl,
      site,
      page,
      features: site.features,
      guides: site.guides,
      screenshots: site.screenshots,
      activePage,
      canonicalPath,
      pageTitle: `${page.label} — ${site.name}`,
      pageDescription: page.description,
      ogImage: site.ogImage
    })
  }

  // Keys are lowercase; Express matches the rest of the path case-insensitively.
  // Unknown keys, including inherited ones such as "constructor", fall through to the 404 handler.
  function showFeature(req, res, next) {
    const key = req.params.feature.toLowerCase()
    if (!Object.hasOwn(site.features, key)) return next()
    render(res, 'app-detail', site.features[key], `${site.basePath}/${key}`, key)
  }

  function showGuide(req, res, next) {
    const key = req.params.guide.toLowerCase()
    if (!Object.hasOwn(site.guides, key)) return next()
    render(res, 'app-detail', site.guides[key], `${site.basePath}/guides/${key}`, 'guides')
  }

  return {
    render,
    showLanding: (req, res) => render(res, site.landingView ?? `${site.key}/landing`, site.landing, site.basePath, 'landing'),
    showGuidesIndex: (req, res) => render(res, `${site.key}/guides/index`, site.guidesIndex, `${site.basePath}/guides`, 'guides'),
    showFeature,
    showGuide
  }
}

module.exports = appSite
