---
status: current
---

# Honeydo website content

`/honeydo` is one page that explains Honeydo, a private app, for people who want
to see what it is and how it works. The owner asked for one page rather than
feature pages and guides (2026-12-28, jubishop/honeydo#101). Its copy, homepage
card, and screenshot list are in `content/honeydo.js`, which it renders from
through the [one-page layout](architecture.md#one-page-apps). Restart the server
after changing it.

The page uses the shared studio stylesheet with Honeydo's honey accent tokens,
taken from its app icon. `public/images/honeydo/app-icon.png` is that icon,
`ios/Honeydo/Assets.xcassets/AppIcon.appiconset/AppIcon.png` in
`jubishop/honeydo`, scaled to 180 × 180.

## A private app

The owner decided on 2026-12-28 that wherever the site introduces Honeydo, on the
homepage, the page, or its footer, it says both of these:

- **Honeydo is private,** made for one household, with no download. The page has
  no install button, and its main button goes to
  https://github.com/jubishop/honeydo.
- **Anyone with an agent could repurpose it** to run for themselves, from the
  source on GitHub, on their own private server. The page links Honeydo's
  [guide](https://github.com/jubishop/honeydo/blob/main/docs/run-your-own.md) to
  that.

Leave out how the owner's own server is reached and hosted, and the household's
names, contact details, and real tasks. `test/honeydoSite.test.js` checks both
points, the links, and that the page covers each part of the app.

## Screenshots

The screenshots come from Honeydo's
[`docs/screenshots/`](https://github.com/jubishop/honeydo/tree/main/docs/screenshots),
which its `bin/screenshots` remakes with made-up people and tasks, at 804 ×
1748. To update them, with `honeydo` a checkout of that repository:

```sh
cp honeydo/docs/screenshots/*.png public/images/honeydo/screenshots/
```

Then check that each one still matches its `title` and `alt` in
`content/honeydo.js`. The test fails when the page doesn't show a listed one.

## Source evidence

Checked on 2027-01-01 against Honeydo `main` at `abbc31d`,
after jubishop/honeydo#163. Its [product
brief](https://github.com/jubishop/honeydo/blob/main/docs/product-brief.md)
decides what the app does. In the table, HoneydoKit is
`ios/HoneydoKit/Sources/HoneydoKit/`, and the app `ios/Honeydo/`.

| Section | Source evidence |
| --- | --- |
| Two lists | `ListModel.swift` and `TaskEdits.swift` in HoneydoKit; `ListView.swift` in the app |
| Assigning & notifications | `NotificationEdits.swift`, `NotificationSystem.swift`, `NotificationsModel.swift`, and `ReminderForm.swift` in HoneydoKit; `RemindInterval.swift` in `shared/Sources/HoneydoSync/`; `Reminders.swift`, `Schedule.swift`, and `Sender.swift` in `server/Sources/HoneydoServer/` |
| Dates & Upcoming | `Due.swift` and `SomedayEdits.swift` in HoneydoKit; `Day.swift`, `Due.swift`, and `Someday.swift` in `shared/Sources/HoneydoSync/` |
| Repeating tasks | `Repeats.swift`, `RepeatText.swift`, and `TaskHistory.swift` in HoneydoKit; `RepeatRule.swift` and `Turn.swift` in `shared/Sources/HoneydoSync/`; for Skip, `SkipQuestion.swift` in HoneydoKit; for a task that schedules another, `Chains.swift` and `Entries.swift` in HoneydoKit, `Pick.swift` and `Template.swift` in `shared/Sources/HoneydoSync/`, and `ScheduleViews.swift` in the app |
| Projects & checklists | `Projects.swift` and `Checklists.swift` in HoneydoKit; `ProjectView.swift` and `ChecklistViews.swift` in the app |
| Notes, links & photos | `NoteLinks.swift` and `PhotoPreparation.swift` in HoneydoKit; `NoteField.swift` and `TaskPhotoViews.swift` in the app |
| Private tasks & Recently Deleted | `DeletionQuestion.swift` and `Erasing.swift` in HoneydoKit; `harness/Tests/HarnessTests/PrivacyTests.swift`; `SettingsView.swift` and `TaskRows.swift` in the app |
| Offline & in step | `Packages/AppSyncPhone/Sources/AppSyncPhone/SyncModel.swift`; `docs/sync-design.md`; `harness/Tests/HarnessTests/`; `docs/architecture.md`'s "The server sends every notification", for what needs a connection |
| How it's made | `docs/architecture.md`; `SentryReporter.swift` in HoneydoKit; `docs/sync-design.md`'s "Sending notifications", for what Apple can read; `docs/vps-service/README.md`'s "Backups" and `docs/app-sync/README.md`'s "A phone set up from another's backup", for the copies kept beyond the phones and server |
| Run your own | `docs/run-your-own.md` |

The page leaves out finer rules, such as how a moved turn of a repeating task
counts, and the limits on items, tasks, and photos.

## Studio homepage

Checked on 2026-12-28: the claims under Philosophy hold for Honeydo too. Sentry
gets its diagnostics and any feedback someone sends, its source is public, and
it has no ads, subscriptions, or account. The cards that name PodHaven and
Screenr make no claim about it.
