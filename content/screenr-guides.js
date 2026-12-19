module.exports = {
  'getting-started': {
    label: 'Getting started', title: 'From an invitation to your first good watch.',
    description: 'Join Screenr from a friend’s invitation, set up your profile, add a few titles, and bring in the people you know.',
    intro: 'Screenr is invite-only. All you need is an invitation link from someone who’s already there.',
    sections: [
      {
        id: 'invitation', title: '1. Open your invitation.',
        body: `<p>Tap the invitation link a friend sent you. On an iPhone without Screenr, the link remembers your invitation and opens the <a href="https://apps.apple.com/app/id6822501070">App Store</a> so you can install the app, which needs iOS 27 or later. Anyone can install Screenr, but joining takes an invitation.</p><p>When you first sign in, the app picks up your invitation from Safari; when iOS asks whether Screenr may use screenr.club to sign in, allow it. If the app can’t find your invitation, as when the link opened in another app’s browser, tap the link again to open it in Screenr.</p><p>On other devices, the link opens Screenr on the web at <a href="https://screenr.club">screenr.club</a>.</p>`,
        screenshots: []
      },
      {
        id: 'sign-in', title: '2. Sign in.',
        body: `<p>In the iPhone app, sign in with Apple, continue with Google, or use an email code. On the web, continue with Google or use an email code. There’s no Screenr password: enter the six-digit code Screenr emails you within 10 minutes.</p>`,
        screenshots: []
      },
      {
        id: 'setup', title: '3. Agree and set up your profile.',
        body: `<p>Agree to the Terms of Use and confirm you’re 18 or older. Then choose a <strong>Display name</strong> and a <strong>Username</strong> of 3–24 letters, numbers, or underscores, and tap <strong>Join Screenr</strong>. A profile photo is optional.</p><p>Joining makes you friends with the person who invited you, so your Circle has someone in it from the start. In the iPhone app, allow notifications when asked, to hear about friend requests, comments, and replies.</p>`,
        screenshots: []
      },
      {
        id: 'titles', title: '4. Add a few titles.',
        body: `<p>Open <strong>Find a title</strong> and search for something you love. On its page, tap <strong>Recommend to friends</strong>, <strong>Add to top 10</strong>, or the status button to mark it Watching or Want to watch. <a href="/screenr/guides/tracking">Tracking what you watch</a> explains each status.</p><p>Save your streaming services in Settings so Screenr can mark what you can watch right now.</p>`,
        screenshots: ['title']
      },
      {
        id: 'friends', title: '5. Bring your people.',
        body: `<p>On the <strong>Friends</strong> tab, find friends by exact username, look through <strong>People you may know</strong>, or tap <strong>Invite friends</strong> to create your own invitation link. The <a href="/screenr/guides/friends">friends guide</a> covers invitations and requests.</p>`,
        screenshots: ['feed']
      }
    ]
  },
  tracking: {
    label: 'Tracking', title: 'Track what you watch.',
    description: 'Set and change watch statuses, use Caught up and Not interested, keep the date you finished, and browse your lists.',
    intro: 'A status takes one tap, and you can change it whenever your plans do.',
    sections: [
      {
        id: 'set', title: 'Set a status.',
        body: `<ol><li>Open a title from Find a title, a profile, or any feed entry.</li><li>Tap the status button. It reads <strong>Want to watch</strong> until you choose a status.</li><li>Choose Want to watch, Watching, Caught up, Finished, Stopped watching, or Not interested.</li></ol><p>In Circle, the bookmark on any entry opens the same choices. To remove a status, choose <strong>Clear status</strong>.</p>`,
        screenshots: ['title']
      },
      {
        id: 'rules', title: 'How statuses fit together.',
        body: `<ul><li>Choosing <strong>Want to watch</strong> withdraws your recommendation and any progress status.</li><li>Choosing Watching, Caught up, Finished, or Stopped watching removes Want to watch but keeps your recommendation, so you can finish a title and recommend it.</li><li><strong>Caught up</strong> is only for TV shows, which Screenr tracks as a whole show.</li><li><strong>Not interested</strong> withdraws Want to watch, your progress, and your recommendation. If the title is in your top 10, Screenr asks first.</li></ul>`,
        screenshots: []
      },
      {
        id: 'finished', title: 'Keep the date you finished.',
        body: `<p>Choosing Finished records today’s date as <strong>Last finished</strong>. While a title is Watching, Caught up, Finished, or Stopped watching, you can change or clear that date from its status choices. Clearing the status clears the date, and feeds never show it.</p>`,
        screenshots: []
      },
      {
        id: 'lists', title: 'Browse your lists.',
        body: `<p>On the <strong>You</strong> tab, open <strong>Want to watch</strong>, <strong>Watching</strong>, or <strong>Recommends</strong>. Your friends’ profiles have the same lists. Choose All, Movies, or TV to narrow a list, and turn on <strong>My services</strong> to see what you can stream now.</p><p>On Want to watch, switch to <strong>In theaters</strong> for the movies in US theaters now. Movies whose release dates couldn’t be loaded appear under Availability unknown.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'feed', title: 'What friends see.',
        body: `<p>Friends see your status changes in Circle, except Not interested. Changing a status again updates the same entry and moves it up instead of adding another. Clearing a status removes its entry, unless friends have already replied to it.</p>`,
        screenshots: []
      }
    ]
  },
  recommending: {
    label: 'Recommending & reviewing', title: 'Recommend, rate, and review.',
    description: 'Recommend a title, write and edit a review, cover spoilers, build and reorder your top 10, and see what your friends recommend.',
    intro: 'Your friends find their next favorite through you. Here’s how to share yours.',
    sections: [
      {
        id: 'recommend', title: 'Recommend a title.',
        body: `<ol><li>Open the title’s page.</li><li>Tap <strong>Recommend to friends</strong>. It changes to <strong>Recommended</strong>.</li></ol><p>Tap <strong>Recommended</strong> again to withdraw it; if the title is in your top 10, Screenr asks first, since it leaves your top 10 too. In Circle, the thumbs-up <strong>Recommend</strong> button on an entry does the same.</p>`,
        screenshots: ['title']
      },
      {
        id: 'review', title: 'Write a review.',
        body: `<ol><li>Tap <strong>Rate or review</strong> on the title page, or the star on a feed entry.</li><li>Choose one to five stars, write a few words under <strong>Your review</strong>, or both.</li><li>Turn on <strong>Contains spoilers</strong> if your review gives anything away.</li><li>Tap <strong>Save review</strong>.</li></ol><p>To change it later, tap <strong>Edit your review</strong>. <strong>Clear rating</strong> removes only the stars, and <strong>Remove review</strong> erases the rating and the text.</p>`,
        screenshots: []
      },
      {
        id: 'top-ten', title: 'Build your top 10.',
        body: `<ol><li>On a title page, tap <strong>Add to top 10</strong>. Screenr adds the title to your list and recommends it.</li><li>When your list is full, choose a title to replace. The new title joins at #10, and the one you remove stays recommended.</li><li>To reorder, tap <strong>Edit</strong> beside your top 10 on the You tab. Drag a title by its handle to change its rank, or swipe left to remove it.</li></ol><p>On the web, Edit offers Move up, Move down, and Remove, and you can drag posters with a mouse or trackpad. To take a title off your list but keep recommending it, tap its <strong>#N in your top 10</strong> button on the title page.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'friends-recommend', title: 'See what your friends recommend.',
        body: `<p>Open <strong>Find a title</strong> and choose <strong>Friends recommend</strong>. Titles more friends recommend come first, with top 10 picks weighted by rank. Turn on <strong>Show finished</strong> to include titles you’ve finished, and tap <strong>Want to watch</strong> on a title to save it.</p>`,
        screenshots: []
      }
    ]
  },
  conversations: {
    label: 'Conversations', title: 'Join the conversation.',
    description: 'Reply to entries, start conversations about titles and episodes, mention friends and titles, react, read spoilers, and tidy up.',
    intro: 'Every recommendation, review, and post can start a conversation among your friends.',
    sections: [
      {
        id: 'reply', title: 'Reply to an entry.',
        body: `<ol><li>Tap <strong>Comment</strong> on any entry in Circle, on a profile, or on a title page.</li><li>Write your reply, up to 2,000 characters.</li><li>Turn on <strong>Contains spoilers</strong> if needed, then tap <strong>Post reply</strong>.</li></ol><p>To answer one comment, tap <strong>Reply</strong> beneath it. Your reply joins that comment’s group and shows who you’re replying to.</p>`,
        screenshots: ['feed']
      },
      {
        id: 'start', title: 'Start a conversation.',
        body: `<p>On a title page, go to <strong>Around this title</strong> and tap <strong>Start a conversation</strong>. For a TV show, choose a <strong>Season</strong> and <strong>Episode</strong> if your comment is about one. Then tap <strong>Post comment</strong>.</p><p>To talk about anything else, tap <strong>Start a conversation</strong> at the top of Circle, write your post, and tap <strong>Post</strong>.</p>`,
        screenshots: []
      },
      {
        id: 'mentions', title: 'Mention a friend or a title.',
        body: `<p>Type <strong>@</strong> and choose a friend from the list. Only friends who can read the conversation appear. They’re notified, and their name links to their profile.</p><p>Type <strong>#</strong> and choose a movie or show. Its title page then links back to what you wrote.</p>`,
        screenshots: []
      },
      {
        id: 'react', title: 'React.',
        body: `<p>Tap <strong>React</strong>, the smiley, on an entry or a reply, and choose 👍, ❤️, 🥰, 😆, 😮, 😢, or 😡. Choose your reaction again to remove it.</p>`,
        screenshots: []
      },
      {
        id: 'spoilers', title: 'Read spoilers when you’re ready.',
        body: `<p>Covered entries read <strong>Contains spoilers · Reveal discussion</strong>, and covered replies read <strong>Contains spoilers · Reveal comment</strong>. Tap to reveal one. It’s covered again the next time you open the page.</p>`,
        screenshots: []
      },
      {
        id: 'tidy', title: 'Delete, remove, or report.',
        body: `<p>Posts and comments can’t be edited, but you can <strong>Delete</strong> your own. On entries you own, <strong>Remove</strong> takes someone else’s comment out of the conversation. A comment that has replies stays as “Comment removed,” so its replies still make sense.</p><p>To report a post, comment, review, or reply, tap its flag, choose a reason, and send it. It disappears for you right away, and Screenr offers to block its author.</p>`,
        screenshots: []
      }
    ]
  },
  friends: {
    label: 'Friends & invitations', title: 'Invite and find your friends.',
    description: 'Create and share invitation links, send and answer friend requests, follow a friend’s activity, and unfriend or block when you need to.',
    intro: 'Screenr is better with the people whose taste you trust. Here’s how to bring them in.',
    sections: [
      {
        id: 'invite', title: 'Invite someone new.',
        body: `<ol><li>On the <strong>Friends</strong> tab, tap <strong>Invite friends</strong>. It’s also in Settings, under Invitations.</li><li>Set <strong>Maximum signups</strong>, from 1 to 12. One link can serve a whole group chat.</li><li>Tap <strong>Create invitation</strong>, then <strong>Share invitation link</strong>.</li></ol><p>A link works for 30 days or until it’s used up. Each active link shows how many signups it has had and who joined. <strong>Revoke invitation</strong> stops a link at any time. Only invite people 18 or older.</p><p>On the web, open <strong>Friends</strong>, choose <strong>Invite friends</strong>, and use <strong>Copy link</strong> or <strong>Share</strong>.</p>`,
        screenshots: []
      },
      {
        id: 'requests', title: 'Send and answer friend requests.',
        body: `<p>On the <strong>Friends</strong> tab, enter an exact username and tap <strong>Find</strong>, or look through <strong>People you may know</strong>, where Screenr suggests friends of friends and names the mutual friends you share. Tap <strong>Send friend request</strong> on a suggestion or a profile.</p><p>Requests you receive appear under <strong>Requests</strong> and in your notifications, with <strong>Accept</strong> and <strong>Decline</strong>. Cancel a request you sent under <strong>Sent requests</strong>.</p>`,
        screenshots: []
      },
      {
        id: 'follow', title: 'Follow a friend closely.',
        body: `<p>On a friend’s profile, tap the bell beside <strong>Watch together</strong> to turn on <strong>Activity notifications</strong>. You’ll be notified when that friend sets a status, rates or reviews, recommends, saves to Want to watch, adds to or reorders their top 10, or posts. Only you can see which friends you follow this way.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'unfriend', title: 'Unfriend, block, or report.',
        body: `<p>Open a profile’s <strong>More actions</strong> menu to <strong>Unfriend</strong>, <strong>Block</strong>, or <strong>Report</strong>. Unfriending ends your access to each other’s posts and conversations. Blocking also hides each person’s profile and comments from the other everywhere, and stops friend requests until you unblock them under <strong>Blocked people</strong> on the Friends tab.</p>`,
        screenshots: []
      }
    ]
  },
  'watch-together': {
    label: 'Watch together', title: 'Choose what to watch with a friend.',
    description: 'Open Watch together from a friend’s profile, find shared picks on your services, switch to In theaters, and narrow by movies or TV.',
    intro: 'Watch together works best when you both keep Want to watch up to date.',
    sections: [
      {
        id: 'open', title: 'Open Watch together.',
        body: `<ol><li>Open a friend’s profile from the Friends tab, Circle, or anywhere their name appears.</li><li>Tap <strong>Watch together</strong>.</li></ol><p>You’ll see every title you both want to watch, newest shared match first.</p>`,
        screenshots: ['profile']
      },
      {
        id: 'services', title: 'Save your services first.',
        body: `<p>Watch together puts titles on a streaming service either of you saved, or free, under <strong>Ready to watch</strong>. Save yours in Settings under <strong>Streaming services</strong>; until you do, Watch together reminds you. Turn off <strong>Count free services</strong> if you want only saved services to count.</p><p>Your other shared picks are under <strong>Not on your services</strong>, and titles whose availability couldn’t be checked are under <strong>Availability unknown</strong>.</p>`,
        screenshots: []
      },
      {
        id: 'theaters', title: 'Going out instead?',
        body: `<p>Switch to <strong>In theaters</strong> for the movies you both want to watch that are in US theaters now, then check your local theaters for showtimes.</p>`,
        screenshots: []
      },
      {
        id: 'pick', title: 'Pick one and keep it current.',
        body: `<p>Filter by All, Movies, or TV, and tap a title to open its page. When you start watching, set your status to Watching. That removes the title from your Want to watch, so it leaves Watch together too.</p>`,
        screenshots: []
      }
    ]
  },
  settings: {
    label: 'Settings', title: 'Every setting, in one place.',
    description: 'Edit your profile and photo, invite friends, choose notifications and activity emails, save streaming services, manage sign-in methods, send feedback, and delete your account.',
    intro: 'In the iPhone app, open the You tab and tap the Settings gear. On the web, open Account, which has many of the same settings.',
    sections: [
      {
        id: 'profile', title: 'Your profile and photo.',
        body: `<p><strong>Edit profile</strong> changes your display name and username. Changing your username changes your profile link, so old links stop leading to your profile.</p><p>Under <strong>Profile photo</strong>, add or replace a photo, use your Google photo if you’ve connected Google, or remove it. Your initial shows until you add one, and members who can see your profile see your photo.</p>`,
        screenshots: []
      },
      {
        id: 'invitations', title: 'Invitations.',
        body: `<p><strong>Invite friends</strong> creates and lists your invitation links. On the web, it’s on the Friends page. The <a href="/screenr/guides/friends#invite">friends guide</a> walks through it.</p>`,
        screenshots: []
      },
      {
        id: 'notifications', title: 'Notifications and emails.',
        body: `<p>In the iPhone app, <strong>Push notifications</strong> has a switch for each kind: Friend requests, Accepted friend requests, Comments on your posts, Replies to your comments, Friend activity, and Mentions. All start on. If notifications are off for Screenr in iOS, <strong>Open iOS Settings</strong> takes you there.</p><p><strong>Activity emails</strong> are off until you turn on <strong>Email me about new activity</strong>. Screenr then emails you when notifications have gone unread for 10 minutes, grouped into one message.</p><p>For your notifications themselves, tap the bell at the top of any tab. Filter by <strong>All</strong> or <strong>Unread</strong>, accept or decline friend requests there, and choose <strong>Mark all as read</strong> when you’re done.</p>`,
        screenshots: []
      },
      {
        id: 'services', title: 'Streaming services.',
        body: `<p>Tap <strong>Your services</strong>, search with <strong>Find a service</strong>, select the ones you have, and save. A service’s plans, such as Netflix with ads, count as one choice. <strong>Count free services</strong>, on by default, also counts free options, which usually show ads, in My services and Watch together.</p>`,
        screenshots: []
      },
      {
        id: 'sign-in', title: 'Sign-in methods.',
        body: `<p>Your profile and friendships stay the same whichever way you sign in. Email codes always reach your account at the address you joined with. Connect Google, or Apple in the iPhone app, with that same address to sign in that way too. On the web, Account offers <strong>Connect Google</strong>.</p>`,
        screenshots: []
      },
      {
        id: 'feedback', title: 'Feedback and help.',
        body: `<p><strong>Send feedback</strong>, in the iPhone app, sends a message with up to three screenshots. Recent app logs go with it; they show what the app did, never what anyone wrote. <strong>About</strong> links to the <a href="https://screenr.club/privacy">privacy policy</a>, <a href="https://screenr.club/terms">Terms of Use</a>, <a href="https://screenr.club/support">support</a>, and catalog credits on screenr.club.</p>`,
        screenshots: []
      },
      {
        id: 'account', title: 'Sign out or delete your account.',
        body: `<p><strong>Sign out</strong> is near the bottom of Settings; on the web, it’s under Sign-in methods. <strong>Delete account</strong> first confirms it’s you with a fresh sign-in or an email code, then asks once more.</p><p>Deletion is immediate and permanent. It erases your profile, photo, friendships, invitations, recommendations, watch statuses, reviews, top 10, reactions, and notifications. Your posts and title comments are removed with their conversations, and a comment of yours with replies in someone else’s conversation becomes “Comment removed.”</p>`,
        screenshots: []
      }
    ]
  }
}
