---
status: current
---

# PodHaven website content

The `/podhaven` website includes eight feature pages and nine guides. Feature
copy is in `content/podhaven-features.js`; guide copy is in
`content/podhaven-guides.js`, and each object key is its page's URL segment.
They render from `views/app-detail.ejs`, which Screenr's pages share; see
[shared design](architecture.md#shared-design). Existing feature and guide
URLs remain supported.

Screenshot captions, alt text, and capture instructions live in
`content/podhaven-screenshots.js`. New captures go in
`public/images/podhaven/screenshots/<id>.png` (`.jpeg` and `.jpg` also work; PNG takes priority). Restart the server after adding
captures or changing content modules. All 24 screenshot slots use supplied
full-resolution originals. Features without screenshots remain covered in the
page text and guides.

- [Feature accounting and source evidence](podhaven-feature-audit.md)
- [Screenshot inventory and capture instructions](podhaven-screenshots.md)

PodHaven's pages, like every page on the site, use the shared studio stylesheet,
`public/css/studio.css`, with PodHaven's green accent tokens; see
[shared design](architecture.md#shared-design). Mark each new PodHaven page's
`<body>` with `data-app="podhaven"` and build it from the shared `as-` classes.
All pages are server-rendered without client-side JavaScript.


The feature audit is dated evidence. Check the current PodHaven source before
changing feature claims. Restart the server after changing content, controllers,
or reused asset contents; asset hashes are cached for the process lifetime.
