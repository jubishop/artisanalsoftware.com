---
status: current
---

# Groceries website content

`/groceries` is one page that explains Groceries, a private app, for people who
want to see what it is and how it works (the owner's decision, 2026-12-28,
jubishop/groceries#180). Its copy, homepage card, and screenshot list are in
`content/groceries.js`, which it renders from through the [one-page
layout](architecture.md#one-page-apps). Restart the server after changing it.

The page uses the shared studio stylesheet with Groceries' leaf green accent
tokens, taken from its app icon. `public/images/groceries/app-icon.png` is that
icon, `ios/Groceries/Assets.xcassets/AppIcon.appiconset/AppIcon.png` in
`jubishop/groceries`, scaled to 180 × 180.

## A private app

The owner decided on 2026-12-28 that wherever the site introduces Groceries, on
the homepage, the page, or its footer, it says both of these:

- **Groceries is private,** made for one household, with no download. The page
  has no install button, and its main button goes to
  https://github.com/jubishop/groceries.
- **It isn't a single-click install, but anyone with an agent could repurpose
  it** to run for themselves, on their own private server. The page links the
  [steps](https://github.com/jubishop/groceries#run-your-own) in its README.

The page also states these limits, so keep them when changing it:

- It runs only on iPhone, for exactly two people, with no accounts.
- It needs each phone's precise location, and the household's own server keeps
  those locations with a record of how the app is used. So never say or imply
  that the location stays on the phone.
- Adding items with Siri needs iOS 27.3 or later and Apple Intelligence, and
  works only in builds for internal testers.

Link neither TestFlight nor the household's server, and leave out how that
server is reached and hosted, and the household's names, stores, addresses, and
real purchases. `test/groceriesSite.test.js` checks these points, the links, and
that the page covers each part of the app.

## Screenshots

The screenshots come from Groceries'
[`ios/Screenshots/`](https://github.com/jubishop/groceries/tree/main/ios/Screenshots),
which its [`retake`
script](https://github.com/jubishop/groceries/blob/main/docs/ios-app.md#screenshots)
remakes with made-up people, stores, and purchases, at 1206 × 2622. To update
them, with `groceries` a checkout of that repository:

```sh
cp groceries/ios/Screenshots/*.png public/images/groceries/screenshots/
```

Then check that each one still matches its `title` and `alt` in
`content/groceries.js`. The test fails when the page doesn't show a listed one.

## Source evidence

Checked on 2026-12-28 against Groceries `main` at `b68a6ef`
(jubishop/groceries#180). Its [product
brief](https://github.com/jubishop/groceries/blob/main/docs/product-brief.md)
decides what the app does. In the table, GroceriesKit is
`ios/GroceriesKit/Sources/GroceriesKit/`, and the app `ios/Groceries/`.

| Section | Source evidence |
| --- | --- |
| One shared list | `ListModel.swift` and `ListContents.swift` in GroceriesKit; `ListView.swift` in the app; `docs/sync-design.md`, for changes that show while the app is open |
| Adding items | `ListModel.swift` and `RememberedItemsModel.swift` in GroceriesKit; `AddItemsIntent.swift` in the app; the product brief's "Adding by voice with Siri" |
| Store views | `Stores.swift` and `StoreFinder.swift` in GroceriesKit; the product brief's "Household stores and store views", "What the Main List shows" (checked on 2027-01-01 at `39b398f`), and "The store the phone is in" |
| An order that learns | `LearnedOrder.swift`, `Trip.swift`, `Drag.swift`, and `Visits.swift` in GroceriesKit |
| Clip art & photos | `Packages/ClipArt/catalog.json`, with 429 drawings; `ArtGuesser.swift` and `ItemImageModel.swift` in GroceriesKit; `ItemImageEditor.swift` in the app |
| Purchases & visits | `PurchaseLine.swift`, `PurchaseGap.swift`, and `Visits.swift` in GroceriesKit; `VisitsView.swift` in the app |
| The cart | `CheckedRows.swift` and `CartMove.swift` in GroceriesKit |
| Offline & in step | `Packages/AppSyncPhone/Sources/AppSyncPhone/SyncModel.swift`; `docs/sync-design.md`'s "Merge rules", where renaming one item to two names keeps both, unlike in Honeydo; `harness/Tests/HarnessTests/` |
| How it's made | `docs/architecture.md`; `SentryReporter.swift` and `EventLog.swift` in GroceriesKit; the product brief's "Precise location is required" and "A record of use", for what the server keeps; `docs/vps-service/README.md`'s "Backups" |
| Run your own | `README.md`'s "Run your own" |

The page leaves out finer rules, such as how a drag and later trips weigh
against each other, and the limits on items, stores, and photos.

## Studio homepage

Checked on 2026-12-28: the claims under Philosophy hold for Groceries too. Sentry
gets its diagnostics and any feedback someone sends, its source is public, and
it has no ads, subscriptions, or account. The cards that name PodHaven and
Screenr make no claim about it.
