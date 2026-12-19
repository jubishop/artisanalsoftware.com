---
status: current
---

# PodHaven website feature accounting

Audited 2026-09-04 against PodHaven `main` at `f1d6e2b2acb724a468876ef387dbb59daa03666b`. Website base: `80c8adc2827854891b576a1b6f38728428880197`.

Current app code is the authority for behavior. The ML and transcription initiative documents helped identify areas to inspect, but they contain old decisions and deferred work. The copy below reflects implemented user-facing behavior, rather than every proposal in those documents.

## Silence skipping and CarPlay update

Verified 2026-09-25 against PodHaven `main` at
`43d5491911b928600616aa398bb34f91f8f3fb00`. The user approved publishing these
feature descriptions before App Store 1.4 is live. This extends the earlier
audit only for the two features below; it does not re-audit unrelated claims.

- Silence skipping: `PodHaven/Play/Silence/SilenceMode.swift`,
  `QuietAudioProtection.swift`, `PodHaven/Environment/UserSettings.swift`,
  `PodHaven/Views/PlayBar/Components/SilenceModeMenu.swift`,
  `QuietAudioProtectionMenu.swift`, `PlayBarSheet.swift`, `SettingsView.swift`,
  `PodcastSettingsView.swift`, and `PodHaven/Play/PlayManager.swift` confirm the
  presets, defaults, download and analysis requirement, and independent global,
  podcast, and temporary playback settings.
- CarPlay: `PodHaven/CarPlay/CarPlayRootTemplate.swift`, `CarPlayPodcasts.swift`,
  and `CarPlayCoordinator.swift`, together with the current
  `docs/carplay-playback.md`, confirm Up Next, saved Smart Lists, subscribed
  podcasts, shared playback, and native Now Playing controls.

Both features appear on the studio and PodHaven homepages, the player feature
page, and the listening guide. Global and per-podcast settings guides explain
silence controls. Existing URLs and screenshot placements remain in use; the
new sections do not claim that older screenshots show these controls.

## Studio homepage philosophy check

Verified 2026-12-19 against PodHaven `main` at
`e5b2f941d5e6f2ec923bc1a1af1622c93ca59196`
(jubishop/artisanalsoftware.com#22), for the studio homepage's Philosophy
cards:

- The recommendation model and scoring run on device:
  `PodHaven/Recommendations/RecommendationEngine.swift` and
  `PodHaven/Recommendations/Extensions/NLContextualEmbedding.swift`.
- No account holds your library: the app has no sign-in, iCloud, or sync code
  or entitlement, as the privacy page, `content/podhaven-privacy.js`, says.
- No subscription fees or ads: the App Store lists PodHaven as free, StoreKit
  appears only in error filtering (`PodHaven/Errors/ErrorKit.swift`), and no
  package in `Package.resolved` serves ads.

Screenr's evidence for the same cards is in
[Screenr content](screenr-content.md#studio-homepage-philosophy).

## Editorial priorities

The homepage leads with recommendations powered entirely on device, Smart Lists and flexible filters, and extensive settings and customization. These areas lead the feature index, navigation, and featured guide links. Up Next and Smart Lists occupy the hero; settings have their own screenshot showcase. Transcription has a smaller, single-screenshot callout near the bottom of the homepage, after the everyday listening section. Its dedicated feature page and guide remain available.

## Coverage

Source paths are relative to `jubishop/podhaven`. Website routes below are
implemented in this checkout. The dated audit does not establish current
production deployment or current app behavior.

| User-facing area | Source evidence | Website coverage |
| --- | --- | --- |
| On-device semantic recommendations from episode and podcast text | `PodHaven/Recommendations/Embeddings/EmbeddingService.swift`, `RecommendationEngine.swift` | `/podhaven/recommendations`; recommendations guide |
| Love, Like, Dislike, Not Interested; clear/change ratings; batch ratings | `PodHaven/Views/Components/RatingMenuButtons.swift`, episode selection/context menu protocols | Recommendations; queue; recommendations and listening guides |
| Actual playback coverage, minimum signal thresholds, explicit rating precedence | `PodHaven/Recommendations/Models/PartialSignal.swift`, `RecommendationEngine.swift` | Recommendations; recommendations guide |
| Recommendation scores and reason chips | `RecommendationEngine.swift`, `PodHaven/Views/Episodes/EpisodeDetailView.swift` | Recommendations; recommendations guide |
| Focused / Exploratory and Podcast Affinity | `PodHaven/Views/Settings/SettingsView.swift` | Recommendations; settings reference |
| Recommendations in Up Next; count/hide; optional auto-play | `SettingsView.swift`, `PodHaven/Views/UpNext/UpNextView.swift` | Recommendations; queue; settings reference |
| Search and chart Top Picks, including unsubscribed shows | `PodHaven/Views/Search/SearchView.swift`, `SearchDiscoveryListView.swift`, `Models/SearchRecommendationCollector.swift` | Recommendations; library; getting started and recommendations guides |
| Recommendation sorting within supported episode lists | `PodHaven/Views/Episodes/Models/SmartListSortMethod+SortingMethod.swift`, `PodHaven/Views/Podcasts/Models/PodcastDetailViewModel.swift` | Recommendations; Smart Lists; recommendations guide |
| Automatic or manual per-show freshness cadence, including Evergreen | `PodHaven/Views/Podcasts/PodcastSettingsView.swift`, `PodHaven/Recommendations/Models/FreshnessSignal.swift` | Recommendations; per-podcast and settings guides |
| On-device transcription, English (US), device/model availability | `PodHaven/Transcriptions/TranscriptionAvailability.swift`, `Transcriber.swift` | Transcripts; transcript guide |
| Publisher timed transcript imports, source labels, local replacement | `PodHaven/Database/PublisherTranscriptImportStore.swift`, `PodHaven/Views/Episodes/Components/EpisodeDetailTranscriptView.swift`, transcription processor | Transcripts; transcript guide |
| Description / Transcription detail view | `EpisodeDetailView.swift`, `EpisodeDetailTranscriptView.swift` | Transcripts; transcript guide |
| Synchronized player transcript, current block highlighting, expand/collapse | `PodHaven/Views/PlayBar/PlayBarSheet.swift`, `Components/PlayBarTranscriptView.swift` | Transcripts; player; transcript guide |
| Episode, player, context menu, swipe, and batch transcription requests | `PodHaven/Views/Components/TranscriptionToolbarButton.swift`, episode context and selection protocols | Transcripts; queue; transcript/listening guides |
| Durable transcription queue, ordering, Transcribe Now, multi-select, 10–100 limit | `PodHaven/Views/Settings/TranscriptionQueue/TranscriptionQueueView.swift`, `SettingsView.swift` | Transcripts; transcript and settings guides |
| Transcription progress, pause/resume, discard confirmation, retries/checkpoints | `EpisodeDetailTranscriptView.swift`, `PodHaven/Transcriptions/TranscriptionProcessor.swift` | Transcripts; transcript guide |
| Per-show automatic transcription of newly discovered episodes | `PodcastSettingsView.swift`, feed refresh/transcription queue admission | Transcripts; per-podcast and transcript guides |
| Smart Lists with All/Any, condition groups, creation/edit/delete/reorder | `PodHaven/Views/Episodes/EpisodesView.swift`, `SmartListEditor/SmartListEditorView.swift`, `PodHaven/Database/Models/SmartListFilter.swift` | Smart Lists; Smart Lists guide |
| Text/phrase and transcript filters; listening, queue, storage, rating states; date and duration | `SmartListFilter.swift`, `PodHaven/Database/SmartListFilterEngine.swift` | Smart Lists; complete filter list and recipes in Smart Lists guide |
| Per-list sort, icons, podcast artwork preference, unread badges | `PodHaven/Database/Models/SmartList.swift`, `SmartListSortMethod.swift`, Smart List editor | Smart Lists; Smart Lists guide |
| Podcast and episode tags, icon choice, counts, rename/delete | `PodHaven/Views/Settings/Tags/`, `PodHaven/Views/Components/TagMenu.swift` | Smart Lists; library; Smart Lists and settings guides |
| Library grid/list, tags/untagged, sorting, show detail, episode text filtering | `PodHaven/Views/Podcasts/`, `Utility/EpisodeListFilter.swift` | Library; getting started guide |
| Directory search, charts, manual RSS entry | `PodHaven/Views/Search/` | Library; getting started guide |
| OPML import/export and progress/results | `PodHaven/Views/Settings/OPML/` | Library; getting started guide; settings reference |
| Share extension, OPML sharing, podcast and episode links, timed episode sharing, web episode player | `PodHavenShare/`, `PodHaven/Share/`, `ShareEpisodeButton.swift`; existing website RSS routes | Library; sharing guide; RSS routes retained |
| Play Bar, episode artwork link, expansion, shrink on scroll | `PodHaven/Views/PlayBar/` | Player; customization; listening/settings guides |
| Global, per-show, per-episode playback speed; independent skip intervals | `SettingsView.swift`, `PodcastSettingsView.swift`, Play Bar | Player; listening, per-podcast, and settings guides |
| Undo Seek, furthest position, chapters parsed from description timestamps, show-note timestamp links | `PlayBarSheet.swift`, `Models/PlayBarViewModel.swift`, `PodHaven/Views/Components/HTMLContent.swift` | Player; listening guide |
| AirPlay/Bluetooth and system Now Playing controls; configurable Next Track and scrubbing | `PodHaven/Play/`, `SettingsView.swift` | Player; listening/settings guides |
| Remote Like / Dislike actions for ratings, saving, or tags | `PodHaven/Views/Settings/Components/CommandCenterFeedbackMenu.swift` | Player; customization; listening/settings guides |
| Up Next top/bottom insertion, reorder, max queue, duration, optional Now Playing | `PodHaven/Views/UpNext/`, `PodHaven/Database/Queue.swift`, `SettingsView.swift` | Queue; listening/settings guides |
| Per-show auto-queue and keep-latest episode limits | `PodcastSettingsView.swift` | Queue; per-podcast guide |
| Multi-select/batch actions, context menus, fixed right swipes, custom left swipes | Episode and podcast selection protocols; `PodHaven/Views/Settings/SwipeActions/` | Queue; customization; listening guide |
| Cache/download progress, Save in Cache, eligible eviction, storage budget | `PodHaven/Cache/`, `SettingsView.swift` | Offline; offline/settings guides |
| Per-show automatic Cache / Save; background feed refresh | `PodcastSettingsView.swift`, feed refresh | Offline; offline/per-podcast guides |
| System/Light/Dark, Dynamic Type, VoiceOver, remaining time, artwork choices | `SettingsView.swift`, accessible SwiftUI controls and transcript views | Customization; settings reference |
| Home Screen Now Playing, Queue, combined widget | `PodHavenWidget/NowPlaying/`, `Queue/`, `NowPlayingQueue/` | Customization; sharing/widgets guide |
| Lock Screen Now Playing and Control Center play/pause/back/forward | `PodHavenWidget/LockScreenNowPlaying/`, `ControlCenter/` | Customization; sharing/widgets guide |
| Per-show new-episode notifications, permissions, artwork, episode links | `PodcastSettingsView.swift`, `PodHaven/Notification/` | Customization; per-podcast/sharing guides |
| In-app feedback and project/community links | `SettingsView.swift`, `FeedbackFormView.swift` | Customization; sharing/settings guides; footer |
| Diagnostic scope alongside local ML | `PodHaven/AppLauncher.swift` Sentry configuration and feedback attachments | Recommendations; corrected studio homepage summary |

## Corrections made to older website claims

- Not Interested hides a recommendation; it does not train the negative profile.
- A short listen is not a negative signal. Only qualifying actual coverage contributes implicit positive interest; explicit ratings take precedence.
- Scores are rescaled rankings, not probabilities of enjoyment or guaranteed matches.
- Freshness multiplies the base score by an age-dependent factor. It is not an additive boost that disappears after a fixed day.
- The skip interval choices are discrete: 5, 10, 15, 30, 45, 60, 75, 90 seconds, not all five-second increments.
- Saved audio can exceed the cache budget. The site does not promise an absolute app-storage ceiling.
- Search recommendations and Smart Lists are now represented; the old “six features” summary has been replaced.
- Removed “zero trackers,” “no analytics SDKs,” “nothing leaves your phone,” and cross-device-sync implications from PodHaven copy. The recommendation engine is local; the app has network services and Sentry diagnostics.
- Background refresh and transcription have no guaranteed completion or notification time.
- A feed import does not automatically transcribe its entire back catalog.
- The static transcript reader currently presents paragraphs; the website does not claim tap-to-seek words, speaker identification, or global transcript search.

## Not advertised as available

Generated summaries/chapters, clip creation, speaker diarization, cloud library sync, a dedicated Watch app, and transcript-based recommendation embeddings are not represented as current features. The implemented ML recipe uses episode and podcast metadata. Publisher transcripts can preserve languages other than the local English (US) speech model, but availability depends on what a publisher supplies.

The original September 4 audit retained “App Store coming soon.” The site now links to the published App Store listing. The September 25 update above records the approved timing for the new feature copy.

## Website implementation

- Eight feature pages and nine guide articles, plus the landing page and guide index.
- Existing public feature/guide URLs are retained. New routes: `/podhaven/transcripts`, `/podhaven/smart-lists`, and their guide counterparts.
- Static editorial content lives in `content/podhaven-features.js` and `content/podhaven-guides.js`; shared EJS renders the pages, navigation, contents links, and screenshot galleries.
- The site remains server-rendered with no client-side JavaScript.
- The PodHaven redesign used `public/css/podhaven.css`, and the studio homepage kept its own stylesheet; only its PodHaven summary/privacy claims changed. Since December 2026 every page uses the [shared studio design](architecture.md#shared-design).
- See [the screenshot inventory](podhaven-screenshots.md) for the complete set of 24 original captures: 13 new and 10 replacements, plus the supplementary lower podcast-settings capture. These use real app screenshots supplied by the user. Control Center, OPML import, transcription queue and pause controls, publisher transcripts, and transcript filters remain covered in the copy without dedicated screenshots.

## Validation

- The four new routes and homepage links were tested failing before implementation, then passing.
- Route checks cover all 19 PodHaven pages, one H1 per page, canonical URLs, local navigation and fragment targets, available image files, image alt attributes, and absence of client-side scripts.
- The existing test suite still covers RSS rendering, metadata, input validation, and deep links.
- Browser verification covers desktop and narrow layouts, guide navigation, screenshot links, keyboard access, and console errors. The screenshot inventory is complete; every gallery uses a supplied capture and no missing-capture spaces remain.

Browser readback: 76 page/width checks passed (all 19 pages at 320, 390, 768, and 1440 CSS pixels) with JavaScript disabled, no horizontal overflow, and no browser errors. Keyboard focus and the Skip to content link were verified. Standard full-suite attempts hit intermittent five-second timeouts in unchanged RSS episode tests on a heavily loaded host; all 103 tests passed in a temporary copy with 60-second test timeouts to verify assertions without changing repository test budgets. The pre-existing rate-limiter IPv6 configuration warning remains outside this website change.

Final homepage callout verification passed at 320, 390, 600, 768, and 1440 CSS pixels, including its placement after the primary feature sections. Desktop and phone screenshots were inspected. The final pre-commit test run passed 98 tests; five existing RSS/metadata tests timed out at their five-second limit and then all passed in a focused rerun with a 60-second limit. No repository test limits were changed.

The completed screenshot integration passed the full `npm test` suite: 103 tests at the standard timeouts. All 19 feature and guide routes passed browser checks at 390 and 1440 CSS pixels with JavaScript disabled. All 24 original PNGs loaded at 1206 × 2622 with no screenshot placeholders, broken images, horizontal overflow, or browser errors.
