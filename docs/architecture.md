---
status: current
---

# Application architecture

Artisanal Software is an Express 5 application on the latest Node LTS (minimum
24). EJS templates render the studio homepage, PodHaven, Screenr, Honeydo, and
Groceries marketing pages, and RSS podcast pages. All pages use server-rendered
HTML and CSS. Do not add client-side JavaScript.

## Request handling

`app.js` connects configuration, middleware, controllers, and templates.
`config/index.js` reads process environment variables. Helmet supplies security
headers, compression reduces responses, and the rate limiter bounds requests.
The app trusts the Cloudflare-to-Railway proxy chain. Review the actual proxy
configuration before changing client-IP or rate-limit behavior.

RSS routes validate input in `middleware/validateFeedUrl.js`, then use the
controllers and `services/rssParser.js` to fetch and parse a feed. EJS renders
the result. `services/urlHelper.js` builds web, custom-scheme, and Universal
Links. `services/htmlHelper.js` prepares description text for metadata.

## Public routes

| Route | Purpose |
| --- | --- |
| `/` | Artisanal Software studio homepage. |
| `/podhaven` | PodHaven feature overview. |
| `/podhaven/privacy` | PodHaven privacy information. |
| `/podhaven/<feature>` | Feature pages and screenshots. |
| `/podhaven/guides` and `/podhaven/guides/<guide>` | App guides. |
| `/podhaven/podcast?feedURL=...` | Podcast metadata and episode list. |
| `/podhaven/episode?feedURL=...&guid=...` | Episode details and audio player. |
| `/podhaven/open/podcast` and `/podhaven/open/episode` | App Store fallback for app-opening links. |
| `/screenr` | Screenr feature overview. |
| `/screenr/<feature>` | Screenr feature pages and screenshots. |
| `/screenr/guides` and `/screenr/guides/<guide>` | Screenr guides. |
| `/honeydo` | Honeydo, a [private app](#one-page-apps), on one page. |
| `/groceries` | Groceries, a [private app](#one-page-apps), on one page. |
| `/.well-known/apple-app-site-association` | Apple's app-to-domain association JSON. |
| `/health` | Health response: HTTP 200 with `ok`. |
| `/public/...` | Static images and stylesheets. |

RSS routes return 400 for missing or invalid input and 500 for fetch or parse
errors. An episode missing from its feed returns 404. Episode links support the
optional `startTime` timestamp in seconds. Marketing copy and screenshot
placements are in the [PodHaven](podhaven-content.md),
[Screenr](screenr-content.md), [Honeydo](honeydo-content.md), and
[Groceries](groceries-content.md) content guides.
Each app's feature and guide routes take their lowercase keys from its content
modules and, like every Express route, match them in any case; an unknown key
returns 404, and one that isn't valid percent-encoding returns 400. Screenr's
privacy policy, terms, support page, and API reference stay on screenr.club.
Link activation and device checks are in [the Universal Links
runbook](universal-links.md).

## Existing content decisions

These constraints predate the foundation adoption. Their original decision
dates are not recorded here.

- Render RSS `<content:encoded>` as trusted HTML with EJS's unescaped output.
  Escape plain `<description>` and other plain-text fallbacks. This preserves
  rich publisher content; it is an explicit trust boundary.
- Keep all interaction server-rendered. Use ordinary links, HTML controls,
  and CSS without client-side scripts.
- Use `assetUrl(...)` for reused static asset paths in templates. It appends
  a content hash so changed assets receive a new URL. The
  [cache incident](../memory/archive/asset-cache-busting.md) explains why this matters.
- Preserve existing public feature, guide, podcast, and episode URLs when
  reorganizing content.

## Shared design

Every page uses one stylesheet, `public/css/studio.css`. On 2026-12-16 the
owner asked for one studio design across the site, leaving its direction to
the implementer (jubishop/artisanalsoftware.com#16); it uses warm paper
neutrals, serif display type, and one accent color per app. It
defines the design tokens (color, type scale, and spacing) as CSS custom
properties, the shared components (header, footer, buttons, cards, eyebrows,
and screenshot frames), and the page layouts. Its classes start with `as-` so
they don't collide with classes in trusted RSS HTML. Light and dark modes
follow `prefers-color-scheme`.

Each page's `<body>` names its app with `data-app`: `studio` for the homepage
and error pages, `podhaven` for PodHaven's pages, including the podcast and
episode pages, `screenr` for Screenr's, `honeydo` for Honeydo's, and `groceries`
for Groceries'. An app's pages differ only in their accent tokens and content. A
`data-app` attribute on an element inside a page switches that part to another
app's accent, as the homepage does for each app's panel or card. To add an app,
add a `[data-app="<app>"]` block that sets only the seven `--accent-*` tokens,
then set `data-app` on its pages.

The studio header and footer are `views/partials/studio-header.ejs` and
`studio-footer.ejs`; PodHaven's and Screenr's are in `views/<app>/partials/`,
and a one-page app's in its layout, with the same shared classes. Every app's
pages frame screenshots with `views/partials/screenshot.ejs`, and every page's
head takes its `theme-color` from `views/partials/theme-color.ejs`.

One render helper, `controllers/appSite.js`, serves every app's marketing pages
from a description of each app, in its controller for PodHaven and Screenr: its
name, base path, icon and touch icon, detail-page eyebrow and closing heading,
and content modules. Every marketing page uses the shared head,
`views/partials/app-head.ejs`, and every feature, guide, and PodHaven privacy
page renders from `views/app-detail.ejs`. PodHaven and Screenr keep their own
landing page, guide index, nav, and footer in `views/<app>/`, since their copy
differs.

### One-page apps

An app with one page, and no feature pages or guides, renders from
`views/one-page.ejs`. Every word that is about the app comes from its content
module, such as its main button, whether it can be downloaded, and its footer
links, so the layout fits any app. A section shows one or two screenshots beside
its text, a grid of cards, or a list with buttons, whichever parts its content
has.

`content/private-apps.js` lists the owner's private apps, which are only on the
homepage's Private apps group and in the studio footer, not in the top menu or
beside the products (the owner's decision, 2026-12-28, jubishop/honeydo#101).
Adding one there, with its content module, accent tokens, and images, gives it
its page, homepage card, footer link, and the tests that apps share. Then add a
content guide, and a test of its own copy as `test/honeydoSite.test.js` is.

### Icons

The homepage and error pages use `public/images/studio-icon.png` as their
icon and Apple touch icon: the header's "A" mark scaled to 180 × 180, in New
York at weight 500 on `--accent-light`. It has square corners and no
transparency, as Apple touch icons should, since iOS rounds them itself.
PodHaven's marketing pages use `public/images/podhaven/app-icon.png`, its
square, opaque app icon at 180 × 180, as their icon, Apple touch icon, and
brand mark. Screenr's pages use its rounded `app-icon.png` as their icon and,
as their Apple touch icon, `apple-touch-icon.png`: Screenr's iOS app icon
scaled to 180 × 180. A private app's page uses its square, opaque
`public/images/<app>/app-icon.png` for all three, as PodHaven's do. Podcast and
episode pages use the feed's artwork.

`test/studioDesign.test.js` checks that every page type:

- links only this stylesheet and names its app;
- sets its theme colors to the stylesheet's light and dark `--paper`;
- except podcast and episode pages, declares as its icons a PNG of at least
  180 × 180 through `assetUrl(...)`, since Chrome and Firefox can't decode a
  TIFF or other image named `.png`, and as its Apple touch icon a square one
  without an alpha channel;
- on an app's marketing pages, declares its brand mark as its icon, and as its
  Apple touch icon unless the mark has transparency, so the page downloads
  that artwork once.

It also checks that every app's accent tokens meet WCAG AA contrast against
the light and dark neutrals, and that the stylesheet defines every `as-` class
the pages use and styles no class they don't.

## Application layout

| Location | Responsibility |
| --- | --- |
| `app.js`, `config/` | Server composition and process configuration. |
| `controllers/`, `middleware/` | Requests, rendering, and input validation. |
| `services/` | RSS parsing, links, and HTML text handling. |
| `content/` | PodHaven and Screenr feature copy, guides, and screenshots, PodHaven's privacy page, and each private app's page. |
| `views/` | EJS layouts, pages, and partials. |
| `public/` | Styles and images. |
| `test/` | Mocha application tests and local RSS fixtures. |
| `tests/`, `bin/` | Foundation tests and repository tools. |

There is no application build step. Railway runs `node app.js`. See
[deployment](deployment.md) for service settings and verification.
