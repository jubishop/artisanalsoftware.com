module.exports = {
  feed: {
    label: 'Friends feed',
    title: 'Everything your friends are watching, in one place.',
    description: 'Circle brings together your friends’ watch progress, recommendations, ratings, reviews, top 10 picks, and posts, with replies right where they posted.',
    intro: 'Open Screenr and see what the people you know are watching, what they recommend, and what they thought. Reply, react, or save a title without leaving the feed.',
    guide: 'conversations',
    sections: [
      {
        id: 'circle', title: 'Your circle, as it happens.',
        body: `<p>The <strong>Circle</strong> tab shows your entries and your friends’: what they want to watch, are watching, are caught up on, finished, or stopped watching; what they recommend, rated, or reviewed; titles they added to or moved in their top 10; and their posts and comments.</p><p>Entries are ordered by their newest activity, so a fresh reply brings a conversation back to the top. When friends add something while you’re reading, a <strong>New activity</strong> button holds it until you’re ready, so the feed doesn’t jump. Your own activity shows at once.</p>`,
        screenshots: ['feed']
      },
      {
        id: 'cards', title: 'One card for one evening of watching.',
        body: `<p>When a friend finishes a show, reviews it, and recommends it within a day, Screenr combines it all into one card, such as “finished, reviewed, and recommends.” The card shows their stars and review, with one conversation and one set of reactions.</p><p>Each card shows the title’s poster, whether it’s a movie or a TV show, and its year. Tap the title to open its page.</p>`,
        screenshots: []
      },
      {
        id: 'actions', title: 'Act on a good idea right away.',
        body: `<p>Every entry about a title has three buttons beneath it: your watch status, which reads <strong>Watch</strong> until you choose one, <strong>React</strong>, and <strong>Comment</strong>. Save a friend’s pick to Want to watch, or say you’re watching too, without opening the title.</p><p>The entry’s <strong>⋯</strong> menu has <strong>Recommend</strong>, <strong>Rate or review</strong>, and <strong>Share</strong>. It also has <strong>Report</strong> on someone else’s post, comment, or review, and <strong>Delete</strong> on your own post or comment.</p><p>Reactions offer seven choices: 👍 Like, ❤️ Love, 🥰 Care, 😆 Haha, 😮 Wow, 😢 Sad, and 😡 Angry. Each person has one reaction per entry or reply, and reactions never send notifications.</p>`,
        screenshots: []
      },
      {
        id: 'audience', title: 'Shared with friends, not the world.',
        body: `<p>Your entries and their conversations are visible to you and your accepted friends, and only that group can reply. There is no public feed. A friend of a friend can appear in a conversation on your mutual friend’s entry, but that doesn’t open their own activity to you.</p><p>Not interested is private and never appears in anyone’s feed. <a href="/screenr/friends#privacy">See who sees what</a>.</p>`,
        screenshots: []
      }
    ]
  },
  tracking: {
    label: 'Watch statuses',
    title: 'Keep track of every show and movie.',
    description: 'Mark titles Want to watch, Watching, Caught up, Finished, or Stopped watching, keep Not interested to yourself, and browse your friends’ lists.',
    intro: 'Each title has one current status. Your friends see what you start and finish, and your profile lists what you want to watch, what you’re watching, and what you recommend.',
    guide: 'tracking',
    sections: [
      {
        id: 'statuses', title: 'A status for every stage.',
        body: `<dl><dt>Want to watch</dt><dd>A title you’d like to see. It goes on your Want to watch list and into Watch together.</dd><dt>Watching</dt><dd>You’ve started.</dd><dt>Caught up</dt><dd>For TV shows: you’re up to date and waiting for more.</dd><dt>Finished</dt><dd>You saw it through. Screenr records the date you finished.</dd><dt>Stopped watching</dt><dd>You’ve set it aside.</dd><dt>Not interested</dt><dd>Private to you. It keeps the title out of your suggestions.</dd></dl><p>Tap <strong>Watch</strong> on a title page, or on any feed entry about a title, to choose a status. The button then shows your status; tap it again to change it, or choose <strong>Clear status</strong> to remove it. TV shows are tracked as a whole show, not episode by episode.</p>`,
        screenshots: ['title']
      },
      {
        id: 'friends', title: 'Your friends follow along.',
        body: `<p>Status changes appear in your friends’ feeds: “wants to watch,” “is watching,” “is caught up,” “finished,” or “stopped watching.” A change updates one entry for the title and moves it up, so a show you watch for weeks doesn’t fill the feed.</p><p>Friends who turn on <strong>Activity notifications</strong> on your profile are notified when you start or finish something. Not interested never appears anywhere but your own screens.</p>`,
        screenshots: ['feed']
      },
      {
        id: 'lists', title: 'Lists worth browsing.',
        body: `<p>Your profile and each friend’s profile link to <strong>Want to watch</strong>, <strong>Watching</strong>, and <strong>Recommends</strong>, newest first. Watching includes shows marked Caught up.</p><p>Filter a list by All, Movies, or TV. Turn on <strong>My services</strong> to see only titles on the streaming services you saved and free options. On a friend’s list, your own services decide what matches.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'theaters', title: 'At home, or out at the movies.',
        body: `<p>Want to watch lists switch between <strong>At home</strong> and <strong>In theaters</strong>. In theaters shows the movies on the list that are in US theaters now, based on US release dates, and At home leaves out the ones you can’t watch at home yet. Screenr doesn’t list showtimes, so check your local theaters before you go.</p>`,
        screenshots: []
      },
      {
        id: 'not-interested', title: 'Not interested, quietly.',
        body: `<p>Mark a title Not interested, and it leaves your Find a title suggestions and Friends recommend. It also withdraws your Want to watch, your progress, and your recommendation. If the title is in your top 10, Screenr asks first.</p><p>No one else sees it: it creates no feed entry, no notification, and nothing on your profile. Your friends’ entries about the title stay. Choose another status whenever you change your mind.</p>`,
        screenshots: []
      }
    ]
  },
  recommendations: {
    label: 'Recommendations & reviews',
    title: 'Tell your friends what’s worth watching.',
    description: 'Recommend titles to friends, rate them with one to five stars, write reviews, and rank a top 10 on your profile.',
    intro: 'Screenr is built on recommendations from people you know. Share what you loved, say what you thought, and keep a ranked top 10 on your profile.',
    guide: 'recommending',
    sections: [
      {
        id: 'recommend', title: 'Recommend to friends.',
        body: `<p>Tap <strong>Recommend</strong> on a title page, or choose it from a feed entry’s <strong>⋯</strong> menu. Your recommendation appears in your friends’ feeds, on your Recommends list, and in your friends’ suggestions and Friends recommend.</p><p>Recommend and Want to watch can’t both be on for one title: choosing one removes the other. You can recommend a title you’ve finished. Tap again to withdraw a recommendation; recommending it later brings back the same entry, replies and all.</p>`,
        screenshots: ['title']
      },
      {
        id: 'reviews', title: 'Rate it, review it, or both.',
        body: `<p><strong>Rate or review</strong> takes a rating of one to five whole stars, a written review of up to 2,000 characters, or both. Each person has one review per title. Edit it whenever your opinion changes; it moves up in your friends’ feeds, marked Edited.</p><p>Turn on <strong>Contains spoilers</strong> to keep your review’s text and its conversation covered until each reader chooses to reveal them. Your stars stay visible.</p>`,
        screenshots: []
      },
      {
        id: 'top-ten', title: 'A top 10 that says who you are.',
        body: `<p>Tap <strong>Top 10</strong> on a title page to rank up to ten titles on your profile. Adding a title also recommends it. When your list is full, Screenr asks which title to replace; the one you remove stays recommended.</p><p>Reorder your list from <strong>Edit</strong> on your profile: drag titles by their handles, and swipe left to remove one. Adding or moving a title shows in your friends’ feeds, as in “added it to their top 10 at #3.”</p><p>Any signed-in member you haven’t blocked can see your top 10, along with your name, photo, and friends. The recommendations behind it, and their conversations, stay with your friends.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'friends-recommend', title: 'Everything your friends recommend.',
        body: `<p>In <strong>Find a title</strong>, tap <strong>Friends</strong> for Friends recommend: every title your friends recommend and who recommends it, as in “Recommended by Maya (#1) and Sam.” Titles more friends recommend come first, and a top 10 pick counts for more the higher it ranks.</p><p>Filter by All, Movies, or TV. Titles you’ve finished stay hidden until you turn on <strong>Show finished</strong>. Tap <strong>Want to watch</strong> on any of them to save it in one step.</p>`,
        screenshots: []
      }
    ]
  },
  conversations: {
    label: 'Conversations',
    title: 'Talk it over with the people who watched it.',
    description: 'Talk about a title, a single episode, or anything at all, with replies, mentions, reactions, and spoiler warnings.',
    intro: 'Every entry can become a conversation among friends. Reply where your friend posted, mention someone who should see it, and keep surprises covered until each reader is ready.',
    guide: 'conversations',
    sections: [
      {
        id: 'start', title: 'Start a conversation.',
        body: `<p>On a title page, <strong>Start a conversation</strong> posts a comment about that movie or show. For a TV show, you can label it with a season or an episode. The label stays visible even when the comment is covered as a spoiler.</p><p>In Circle, <strong>Start a conversation</strong>, the pencil at the top, posts without choosing a title, for anything else on your mind. Either way, only you and your friends can see it.</p>`,
        screenshots: []
      },
      {
        id: 'replies', title: 'Replies that stay easy to follow.',
        body: `<p>Tap <strong>Comment</strong>, the speech bubble, to reply to an entry, or <strong>Reply</strong>, the arrow, to answer a comment. Replies to a comment gather beneath it, one level deep, and each shows who it’s replying to. The latest comments show, with earlier ones a tap away.</p><p>Whoever posted the entry is notified of each comment, and the person you reply to is notified of your reply.</p>`,
        screenshots: ['feed']
      },
      {
        id: 'mentions', title: 'Bring someone into it.',
        body: `<p>Type <strong>@</strong> to mention a friend. Screenr suggests friends who can read the conversation, shows the name you pick in bold with a link to their profile, and notifies them.</p><p>Type <strong>#</strong> to mention a movie or show. That title’s page then links back to what you wrote, for friends who can see it.</p>`,
        screenshots: []
      },
      {
        id: 'spoilers', title: 'Spoilers stay covered.',
        body: `<p>Turn on <strong>Contains spoilers</strong> for a post, comment, reply, or review. Its text, reactions, and conversation stay behind <strong>Contains spoilers · Reveal discussion</strong> until a reader taps to reveal them. A season or episode label and a review’s stars stay visible, so friends know what it covers.</p><p>Notifications leave spoiler text out, too.</p>`,
        screenshots: []
      },
      {
        id: 'hosting', title: 'Your conversation, your call.',
        body: `<p>Delete your own posts and comments whenever you like. On entries you own, such as your posts, reviews, and recommendations, you can also <strong>Remove</strong> other people’s comments. A removed comment that has replies becomes a “Comment removed” placeholder, so the replies still make sense.</p><p>Report a post, comment, review, or reply that crosses a line. Screenr’s owner reviews every report within 24 hours.</p>`,
        screenshots: []
      }
    ]
  },
  find: {
    label: 'Find a title',
    title: 'Find something to watch, and where to watch it.',
    description: 'Get suggestions from your circle and your own AI agent, search movies and TV shows, see where they stream in the US with your services marked, and look up their cast and crew.',
    intro: 'Find a title starts with what your friends love. Search any movie or show, see where it streams, and open its page for everything your circle has said about it.',
    sections: [
      {
        id: 'suggestions', title: 'Suggestions from your circle.',
        body: `<p><strong>Suggestions</strong> gathers titles <strong>From your circle</strong>: what your friends recommend, want to watch, or are watching, each with its reason, such as “Maya (#1) recommends this.” Titles you already recommend or have a status for are left out.</p><p>Friends of friends count only anonymously, as in “3 friends of friends recommend this,” and only when at least three of them agree. Screenr never names them or links to their activity.</p>`,
        screenshots: ['find']
      },
      {
        id: 'for-you', title: 'For you, from your own AI agent.',
        body: `<p><strong>For you</strong> lists the movies and shows that your own AI agent recommends to you, each with its reason. Until the first one arrives, it shows a prompt that sets your agent up, which also needs your <a href="/screenr/guides/settings#api-key">API key</a>. The agent learns what you like from you, and from what you and your friends share in Screenr. Only you and your agent see what it recommends.</p><p>Tap a poster marked with a play button to watch the trailer, or choose a watch status right on the card. Its <strong>⋯</strong> menu has <strong>Recommend</strong>, <strong>Rate or review</strong>, <strong>Share</strong>, and <strong>Add a note</strong>, for telling your agent what you thought. A recommendation stays until you <strong>Dismiss</strong> it or your agent withdraws it, then moves to <strong>Past recommendations</strong>.</p>`,
        screenshots: []
      },
      {
        id: 'search', title: 'Search every movie and show.',
        body: `<p>Search movies and TV shows from The Movie Database (TMDB). Each result shows where it streams in the US, from JustWatch, such as “On Netflix” or “Free on Tubi TV,” with your own services marked.</p>`,
        screenshots: []
      },
      {
        id: 'title-pages', title: 'A page for every title.',
        body: `<p>A title page brings together its overview, your watch status, <strong>Recommend</strong>, <strong>Rate or review</strong>, and <strong>Top 10</strong>. A button <a href="/screenr/watch-together#our-picks">saves it to watch with a friend</a>, and a line names the friends who recommend it or want to watch it.</p><p><strong>Where to watch</strong> lists US subscription and free options under <strong>Subs</strong> and <strong>Free</strong>. The page also shows whether a movie is in theaters, its upcoming theatrical, digital, or premiere dates, TMDB’s user score once at least 20 people have rated it there, and a link to its Rotten Tomatoes page. If the poster has a play button, tap it for the trailer, which loads only then.</p><p>Your entries and your friends’, with their conversations about the title, follow at the bottom.</p>`,
        screenshots: ['title']
      },
      {
        id: 'cast-and-crew', title: 'Follow the cast and crew.',
        body: `<p><strong>Cast and crew</strong> on a title page shows a movie’s directors or a show’s creators, then its top-billed cast, each with their role. Tap anyone to open their page, with a photo, a short bio, and the titles they’re <strong>Known for</strong>.</p><p><strong>All titles</strong> on that page lists the movies and shows they acted in, directed, or created, newest first. Filter it by All, Movies, or TV, and tap any title to open it.</p>`,
        screenshots: []
      },
      {
        id: 'services', title: 'Your services, marked.',
        body: `<p>Save the streaming services you have, and Screenr marks them in search results, Suggestions, Friends recommend, and For you. Turn on <strong>My services</strong> to see only titles on your services and free options. Free options count unless you turn off <strong>Count free services</strong>.</p><p>Your saved services are private.</p>`,
        screenshots: []
      },
      {
        id: 'sharing', title: 'From another app, straight to Screenr.',
        body: `<p>Share a TMDB, IMDb, or JustWatch link to Screenr from another app to open that title, then recommend it or save it to Want to watch. Siri and Shortcuts can add a title to Want to watch or tell you what your friends recommend.</p><p><strong>Share</strong>, on a title, a profile, or a cast member’s page and in a feed entry’s <strong>⋯</strong> menu, shares a screenr.club link. It opens in the app. Without Screenr, it opens a page that says so and links to the App Store.</p>`,
        screenshots: []
      }
    ]
  },
  'watch-together': {
    label: 'Watch together',
    title: 'Pick something you both want to watch.',
    description: 'Save titles to watch with a friend, compare your Want to watch lists, see what’s on a service either of you has, and find movies you both want to see in theaters.',
    intro: 'Deciding what to watch with someone shouldn’t take longer than the movie. Watch together starts from the titles you’ve saved for the two of you and what you both already want to see.',
    guide: 'watch-together',
    sections: [
      {
        id: 'shared', title: 'Start from what you both want.',
        body: `<p>Open a friend’s profile and tap <strong>Watch together</strong>. After <a href="#our-picks">Our picks</a>, Screenr lists the other titles you both have in Want to watch, newest shared match first. A title becomes shared when the second of you adds it.</p><p>Watch together is for friends: the button appears only on the profiles of people you’re friends with.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'our-picks', title: 'Save one for the two of you.',
        body: `<p>Found something for you and one friend? Tap <strong>Watch together</strong> on its title page and pick the friend, even if you’ve both seen it before. From then on, the button offers the last friend you picked, as in <strong>Watch with Maya</strong>, and the arrow beside it leads to the others. A feed entry’s watch status choices start with the same offer.</p><p>Your friend is notified, and the title goes to the top of your Watch together page, under <strong>Our picks</strong>, with who added it. Only the two of you can see a pick. You can save a title with several friends, and each sees only the list they share with you.</p><p>A pick stays until one of you chooses <strong>Watched together</strong>, which also marks the title Finished for whoever tapped it, or <strong>Remove from our list</strong>. The <a href="/screenr/guides/watch-together#picks">guide</a> walks through it.</p>`,
        screenshots: []
      },
      {
        id: 'ready', title: 'Ready to watch tonight.',
        body: `<p>Among the titles you both want to watch, those on a streaming service either of you saved come first, under <strong>Ready to watch</strong>. One of you having the service is enough. Free options count too, unless you turned off <strong>Count free services</strong>. Your other shared titles follow under <strong>Not on your services</strong>.</p><p>Watch together shows only which service carries each title, never either person’s full list of services. If you haven’t saved yours yet, it reminds you.</p>`,
        screenshots: []
      },
      {
        id: 'theaters', title: 'Or make a night of it.',
        body: `<p>Switch from <strong>At home</strong> to <strong>In theaters</strong> to see your picks and the movies you both want to watch that are in US theaters now. Screenr doesn’t list showtimes or theaters, so check locally before you go.</p>`,
        screenshots: []
      },
      {
        id: 'narrow', title: 'Narrow it down.',
        body: `<p>Filter At home by All, Movies, or TV. Tap any title to open its page, where each of you sets your own status. Once either of you marks it Watching or Finished, it leaves that person’s Want to watch, and your shared titles with it. Our picks stay put.</p>`,
        screenshots: []
      }
    ]
  },
  friends: {
    label: 'Friends & privacy',
    title: 'A private circle of people you know.',
    description: 'Join by invitation, add friends by request, meet friends of friends, and keep your activity among the people you’ve accepted.',
    intro: 'Screenr is invite-only, and what you share goes to your accepted friends, not strangers. Every profile and post requires signing in, and there are no ads.',
    guide: 'friends',
    sections: [
      {
        id: 'invitations', title: 'Join with an invitation.',
        body: `<p>Members invite the people they know with an invitation link. A link works for 30 days and for up to 12 signups, so one link can serve a group chat. Joining through a link makes you friends with the person who invited you.</p><p>Screenr is for people 18 or older. New members agree to the <a href="https://screenr.club/terms">Terms of Use</a> and confirm their age when they join.</p>`,
        screenshots: []
      },
      {
        id: 'requests', title: 'Friends, by request.',
        body: `<p>Friendships take a request and an acceptance; there’s no one-way following. Find friends by exact username, through a friend’s friends list, from a shared profile link, or under <strong>People you may know</strong>, which suggests friends of friends and names the mutual friends you share.</p><p>You can unfriend someone at any time. You both lose access to each other’s posts and conversations, and your comments on each other’s entries are hidden until you become friends again.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'privacy', title: 'Who sees what.',
        body: `<p>Your watch activity, ratings, reviews, recommendations, and posts are visible to you and your current friends, and only that group can reply. Any signed-in member can see your display name, username, photo, friends, and top 10. Friends of friends appear only as fellow commenters on a mutual friend’s entries, and as anonymous counts in Find a title.</p><p>A title in <a href="/screenr/watch-together#our-picks">Our picks</a> is visible only to you and the friend you share it with. What your AI agent recommends in <a href="/screenr/find#for-you">For you</a>, its reasons, and your notes are visible only to you and your agent. A friend’s own scripts and AI agents can read what that friend can see of yours in the app.</p><p>Not interested and your saved streaming services stay private. Read the full <a href="https://screenr.club/privacy">privacy policy</a> on screenr.club.</p>`,
        screenshots: []
      },
      {
        id: 'notifications', title: 'Hear about what matters.',
        body: `<p>Screenr notifies you of friend requests, new friendships, comments on your entries, replies to your comments, mentions, titles friends save to watch with you, and new recommendations from your AI agent. Turn on <strong>Activity notifications</strong>, the bell on a friend’s profile, to hear when that friend sets a status, rates, reviews, recommends, or posts; actions close together arrive as one notification.</p><p>Notifications reach your iPhone as they happen, and you can accept a friend request or reply to a comment right from the notification. Activity emails, which you can turn on in Settings, gather your unread notifications into one message.</p>`,
        screenshots: []
      },
      {
        id: 'safety', title: 'Report and block.',
        body: `<p>Report any post, comment, review, reply, or profile. A post, comment, review, or reply you report disappears for you right away, and Screenr offers to block its author. Screenr’s owner reviews every report within 24 hours.</p><p>Blocking ends any friendship, stops friend requests between you, and hides each person’s profile and content from the other, including comments in mutual friends’ conversations. Unblock someone under <strong>Blocked people</strong> on the Friends tab.</p>`,
        screenshots: []
      }
    ]
  }
}
