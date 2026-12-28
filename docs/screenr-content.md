---
status: current
---

# Screenr website content

The `/screenr` website describes Screenr and how to use it, as PodHaven's
pages do, through seven feature pages and seven guides
(jubishop/artisanalsoftware.com#14). Feature copy is in
`content/screenr-features.js` and guide copy in `content/screenr-guides.js`;
both render from `views/app-detail.ejs`, which PodHaven's pages share, and
each object key is its page's URL segment. Restart the server after changing
content modules.

Screenr's pages, like every page on the site, use the shared studio
stylesheet with Screenr's deep green and lime accent tokens, taken from its
app icon and wordmark; see [shared design](architecture.md#shared-design).
Mark each new Screenr page's `<body>` with `data-app="screenr"`.

## iPhone only

Screenr is only an iPhone app. Its owner
[removed the web app](https://github.com/jubishop/screenr/blob/main/docs/product-brief.md#iphone-only-without-a-web-app--2026-12-27)
on 2026-12-27, leaving screenr.club a landing page, documentation, the API,
and invitation links, with nothing to sign in to. No page here may describe or
link to Screenr on the web (jubishop/artisanalsoftware.com#41);
`test/screenrSite.test.js` checks Screenr's pages and the studio homepage.

## What stays on screenr.club

Screenr's own decision,
[Screenr pages on Artisanal Software](https://github.com/jubishop/screenr/blob/main/docs/product-brief.md#screenr-pages-on-artisanal-software--2026-12-16),
keeps its privacy policy, terms of use, support page, and member API
reference on screenr.club, where a change to how Screenr works can't miss
them. These pages link there, from the footer and the homepage's guides
section, and never restate them; the API reference is
https://screenr.club/docs/api. They link to nothing else there.

The install link is the App Store listing,
https://apps.apple.com/app/id6822501070, which Screenr's `src/app-store.ts`
defines and its invitation links open. Anyone can install the app, but joining
needs an invitation, so the pages say so beside the link.

Without the app, an invitation link sends an iPhone to the App Store and tells
any other device to open it on an iPhone, and a link shared from Screenr opens
a page that says it opens in the app. Screenr's
[website page](https://github.com/jubishop/screenr/blob/main/docs/website.md#invitation-links)
describes both.

## Screenshots

`content/screenr-screenshots.js` lists the four captures from Screenr's
`app-store/screenshots/APP_IPHONE_61/`, installed as
`public/images/screenr/screenshots/<id>.png` at 1206 × 2622:

| Screenr file | Installed as |
| --- | --- |
| `1-feed.png` | `feed.png` |
| `2-title.png` | `title.png` |
| `3-profile.png` | `profile.png` |
| `4-find.png` | `find.png` |

Screenr's `bin/check-ios` takes the captures, and its
`bin/app-store-listing --screenshots` collects them without uploading anything.
The inventory stays at these four (settled 2026-12-19), so features without a
matching capture, such as For you, Our picks, spoilers, mentions, Settings, and
invitations, are described in text only. To add one, put it in
`public/images/screenr/screenshots/`, add an entry to the inventory, and name
its ID in a section's `screenshots`.

`public/images/studio-preview.png`, the studio homepage's social preview,
places PodHaven's `screenshots/up-next.png` and Screenr's `feed.png` side by
side on their accent tints, at 1200 × 630. After either capture changes, run
`bin/studio-preview`, which rebuilds it with Google Chrome.

## Feature accounting

Audited 2026-12-28 against Screenr `main` at
`9ef4d054bbb8679d925cb5552d844106319700f6`
(jubishop/artisanalsoftware.com#42). Website base: `63b9847`. The first audit,
on 2026-12-19, read `2aa27710ff988a32720c6da3d1d0feb0e3212e10`; this one read
the app's screens again, and the server through its changes since then.

Current app code is the authority for behavior. Screenr's
[product brief](https://github.com/jubishop/screenr/blob/main/docs/product-brief.md)
and decision pages helped find each area, but some decisions were later
reversed or are still open, so every claim was checked in the server (`src/`)
and iPhone (`ios/`) sources. Source paths are relative to `jubishop/screenr`.
The pages use the labels the iPhone app shows, not the longer ones it gives
screen readers: a title page's tiles read Recommend, Rate or review, and Top
10. Name a control that shows only an icon by its accessibility label, and say
what the icon looks like.

| User-facing area | Source evidence | Website coverage |
| --- | --- | --- |
| Invitations: 1–12 signups, 30 days, revoke, who joined, 18+ line | `src/server/invitations.ts`, `ios/Screenr/Screens/InvitesView.swift` | Friends & privacy; getting started and friends guides |
| Invitation links install the app, pickup, and fallback | `src/app/(site)/join/[token]/page.tsx`, `src/app/(site)/join/[token]/install/route.ts`, `src/server/invitation-pickup.ts`, `ios/ScreenrKit/Sources/ScreenrKit/SignIn/InvitationPickup.swift`, `docs/website.md` | Getting started guide |
| Sign in with Apple, Google, and email codes; no passwords | `src/server/auth.ts`, `ios/Screenr/SignIn/SignInView.swift`, `SignInControls.swift` | Getting started and settings guides |
| Terms agreement, 18+, display name and username, automatic inviter friendship | `ios/Screenr/Screens/TermsAgreementView.swift`, `SetupView.swift`, `src/server/invitations.ts` | Friends & privacy; getting started guide |
| Circle feed: entry types, combined cards, ordering, New activity | `src/server/feed.ts`, `src/shared.ts`, `ios/ScreenrKit/Sources/ScreenrKit/Conversation/EntryPresentation.swift` | Friends feed; watch statuses |
| Entry actions, the ⋯ menu, and seven reactions | `ios/Screenr/Conversation/EntryView.swift`, `ReactionControls.swift`, `ios/Screenr/Shared/Titles/TitleMenu.swift`, `src/server/reactions.ts` | Friends feed; tracking, recommending, and conversations guides |
| Watch statuses, Caught up for TV, Clear status, Last finished | `src/server/title-actions.ts`, `ios/Screenr/TitlePage/WatchStatusButton.swift`, `WatchStatusSheet.swift` | Watch statuses; tracking guide |
| Not interested is private and leaves suggestions | `src/server/feed.ts`, `src/server/title-suggestions.ts`, `src/server/friends-recommend.ts` | Watch statuses; tracking guide |
| Want to watch, Watching, and Recommends lists; At home and In theaters | `src/server/profile-lists.ts`, `src/server/title-viewing.ts`, `ios/Screenr/People/ProfileTitleList.swift`, `ios/Screenr/Shared/Titles/ListModePicker.swift` | Watch statuses; tracking guide |
| Recommend and Want to watch are exclusive; restoring reuses the entry | `src/server/title-actions.ts`, `ios/Screenr/TitlePage/TitleHeaderView.swift` | Recommendations; recommending guide |
| Ratings and reviews: 1–5 stars, 2,000 characters, spoilers, Edited | `src/server/reviews.ts`, `ios/Screenr/TitlePage/ReviewSheet.swift` | Recommendations; recommending guide |
| Top 10: add, replace when full, reorder, visibility | `ios/Screenr/Shared/TopTen/`, `ios/Screenr/TitlePage/TopTenReplaceSheet.swift`, `src/server/screens.ts` | Recommendations; recommending guide |
| Friends recommend ordering, Show finished, one-tap Want to watch | `src/server/friends-recommend.ts`, `ios/Screenr/Find/FindListsView.swift`, `FriendsRecommendView.swift` | Recommendations; recommending guide |
| Suggestions from your circle; anonymous friends-of-friends counts | `src/server/title-suggestions.ts`, `ios/ScreenrKit/Sources/ScreenrKit/Find/FindWording.swift` | Find a title |
| For you: the agent's recommendations, setup prompt, notes, Dismiss, and past ones | `src/server/for-you.ts`, `src/server/recommendations.ts`, `ios/Screenr/Find/ForYouView.swift`, `RecommendationFormSheet.swift` | Find a title; Friends & privacy; settings guide |
| Search, Where to watch, release status, TMDB score, Rotten Tomatoes link, trailer from the poster | `src/server/catalog.ts`, `ios/Screenr/TitlePage/AvailabilitySection.swift`, `TitleScoreLine.swift`, `TrailerPoster.swift`, `src/server/title-release.ts`, `src/server/title-score.ts` | Find a title |
| Cast and crew row and person pages | `src/server/title-credits.ts`, `src/server/filmography.ts`, `ios/Screenr/TitlePage/CreditsSection.swift`, `ios/Screenr/Screens/FilmographyView.swift` | Find a title |
| Streaming services, My services, Count free services | `ios/Screenr/Screens/Settings/StreamingServicesSection.swift`, `ios/Screenr/Shared/Titles/MyServicesSection.swift` | Find a title; settings and Watch together guides |
| Share extension, Siri and Shortcuts, Share links | `ios/ScreenrShare/`, `ios/Screenr/Shortcuts/ScreenrIntents.swift`, `ios/Screenr/Shell/ShareButton.swift`, `src/app/(site)/member-link/page.tsx` | Find a title |
| Conversations: posts, title comments, season and episode labels | `ios/Screenr/Conversation/StartConversationComposer.swift`, `ios/ScreenrKit/Sources/ScreenrKit/Conversation/ConversationStarter.swift` | Conversations; conversations guide |
| Replies, one level of nesting, Delete and Remove, Comment removed | `src/server/comments.ts`, `ios/Screenr/Conversation/ThreadView.swift`, `CommentView.swift` | Conversations; conversations guide |
| `@` friend and `#` title mentions | `src/server/mentions.ts`, `src/server/mention-cards.ts`, `ios/Screenr/Conversation/MentionField.swift` | Conversations; conversations guide |
| Spoiler covers and notification previews | `src/server/notifications.ts`, `ios/ScreenrKit/Sources/ScreenrKit/Push/PushContent.swift` | Conversations; conversations guide |
| Watch together: shared Want to watch, Ready to watch, In theaters | `src/server/watch-together.ts`, `ios/ScreenrKit/Sources/ScreenrKit/People/WatchTogether.swift` | Watch together; Watch together guide |
| Our picks: saving, who sees them, Watched together, and the notification | `src/server/picks.ts`, `ios/ScreenrKit/Sources/ScreenrKit/TitlePage/TitlePicks.swift`, `ios/Screenr/TitlePage/PickButton.swift`, `PicksSheet.swift`, `ios/Screenr/People/WatchTogetherList.swift` | Watch together; Friends & privacy; Watch together guide |
| Friend requests, People you may know, unfriending | `src/server/relationships.ts`, `ios/Screenr/People/FriendsList.swift` | Friends & privacy; friends guide |
| Who sees what | `db/001-domain.sql` (`screenr_can_read`), `src/server/screens.ts`, `src/app/(documents)/privacy/page.tsx` | Friends feed; Friends & privacy |
| Notifications, Activity notifications bell, push settings, activity emails | `src/server/notifications.ts`, `src/server/friend-activity.ts`, `ios/Screenr/Screens/Settings/PushSettingsSection.swift`, `ActivityEmailSection.swift` | Friends & privacy; friends and settings guides |
| Reports, blocking, and the owner's 24-hour review | `src/server/reports.ts`, `ios/ScreenrKit/Sources/ScreenrKit/Reports/ReportSubject.swift`, `ios/Screenr/Shared/ReportSheet.swift`, `src/app/(documents)/support/page.tsx` | Conversations; Friends & privacy; conversations and friends guides |
| Personal API key: generate, copy once, rotate, and revoke | `src/server/api-keys.ts`, `ios/Screenr/Screens/Settings/APIKeySection.swift`, `src/app/(documents)/docs/api/page.tsx` | Settings guide, which links the API reference |
| Settings sections, feedback, problem reports, sign out, and account deletion | `ios/Screenr/Screens/AccountView.swift`, `ios/Screenr/Screens/Settings/`, `src/server/account-deletion.ts` | Settings guide |

The pages leave out details that change often or that only the owner uses,
such as how the owner handles reports, the demo circle for App Review, and the
number of streaming services Screenr knows.

## Studio homepage philosophy

Checked 2026-12-19 against Screenr `main` at
`7f83ba031c4b30d064c00594608a41c74d6f500d`
(jubishop/artisanalsoftware.com#22), and the privacy page again on 2026-12-28,
at its current path. The studio homepage's Philosophy cards claim for Screenr
only what its source supports:

- Nothing members share is public, and only a member and their accepted
  friends see that member's watch activity, ratings, reviews,
  recommendations, and posts: `screenr_can_read` in `db/001-domain.sql` and
  `src/app/(documents)/privacy/page.tsx`. Any signed-in member can see a
  profile's top 10 and friends list, and a member's comments on a friend's
  entries reach that friend's other friends, so the cards name the kinds of
  activity that stay among friends rather than claiming all of it does.
  Friends of friends see a member's recommendations, Want to watch saves, and
  Watching or Caught up statuses only as anonymous counts in Find a title,
  which never name anyone (`src/server/title-suggestions.ts`).
- Sentry diagnostics and in-app feedback: the same privacy page and
  `ios/Screenr/Screens/Settings/FeedbackSection.swift`.
- No ads or paid features: `docs/product-brief.md` and the privacy page's
  No ads or selling section.

Screenr's recommendations, suggestions, and search run on its server, with
title and where-to-watch data from TMDB and JustWatch, so the homepage makes
no on-device claim for it.
