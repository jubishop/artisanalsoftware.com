const source = { label: 'See the source on GitHub', href: 'https://github.com/jubishop/groceries' }
const guide = { label: 'Read the steps', href: `${source.href}#run-your-own` }

// Groceries' one page, rendered by views/one-page.ejs, and its homepage card.
// docs/groceries-content.md has the evidence for each claim.
module.exports = {
  key: 'groceries',
  name: 'Groceries',
  action: source,
  card: {
    label: 'Groceries · Private iPhone app',
    title: 'One grocery list for the two people of one household.',
    description: 'Both phones share the list, even offline. It switches to the store you’re in, learns the order you walk it, and remembers what you bought and when.'
  },
  landing: {
    label: 'A shared grocery list for two',
    description: 'Meet Groceries: an iPhone app where the two people of one household share one grocery list, sorted for the store they’re in, even offline. It’s a private app, with its source on GitHub.',
    hero: {
      title: 'One list.<br><em>In the order you shop.</em>',
      lead: 'Either of you adds what’s needed. In the store, the list shows what that store carries, in the order you walk it, with or without a signal.',
      links: [{ label: 'Explore Groceries', href: '#features' }, { label: 'Run your own', href: '#your-own' }],
      note: 'A private app for iPhone, made for one household, so there’s no download. But anyone with an agent could repurpose it, and run their own copy on their own private server.',
      stageNote: 'What to get, and where to get it.',
      stageLabel: 'Bananas first, dish soap last.<br>It learned that from past trips.',
      screenshots: ['store', 'item']
    },
    strip: ['One list, two people', 'Works without a signal', 'No accounts and no ads'],
    features: {
      eyebrow: 'A grocery list for a household',
      title: 'It knows the store.<br>And what you usually buy.',
      intro: 'From adding milk to checking it off in the dairy aisle, here’s how Groceries works.'
    },
    nav: ['adding', 'stores', 'history', 'your-own'],
    sections: [
      {
        id: 'list',
        label: 'One shared list',
        description: 'The same list on both phones, and either of you can change anything.',
        title: 'Your list and theirs<br><em>are the same list.</em>',
        body: `<p>There’s one list for the household, and it’s on both phones. While the app is open, what the other person adds or checks off shows up as they do it. Each item says who added it and when, and has room for a note, such as which brand to get.</p>`,
        screenshots: ['all']
      },
      {
        id: 'adding',
        label: 'Adding items',
        description: 'Type a few letters, or ask Siri.',
        title: 'Two letters,<br><em>and it’s on the list.</em>',
        body: `<p>Groceries remembers the items you’ve added before. As you type, it suggests them, with the ones you buy most on top, and a tap adds one. Anything new goes on when you press Return. Remembered Items lists them all, on the list or not.</p><p>You can also ask Siri to add milk, eggs, and bread to Groceries, even from a locked phone. For now, that uses a developer preview from Apple, so it needs iOS 27.3 or later and Apple Intelligence, and works only in builds for internal testers. Siri adds items, and does nothing else to the list.</p>`,
        screenshots: ['suggestions', 'remembered']
      },
      {
        id: 'stores',
        label: 'Store views',
        description: 'Each store shows what it carries, and the list switches when you get there.',
        title: 'Walk in.<br><em>There’s the list for this store.</em>',
        body: `<p>See the Main List, or just what one store carries. Say which stores carry an item, and it shows in each of their views: milk can be at two stores, and the sourdough only at the bakery. An item with no store shows in every store’s view, except where you turn that off, such as for a warehouse club. What you get only at a store like that stays off the Main List, and shows in that store’s view.</p><p>Open the app at one of your stores, and the list switches to that store by itself. It checks where the phone is only while the app is open, never in the background.</p>`,
        screenshots: ['store-menu', 'other-store']
      },
      {
        id: 'order',
        label: 'An order that learns',
        description: 'It follows the order you check things off, and you can correct it.',
        title: 'Produce first?<br><em>It noticed.</em>',
        body: `<p>Every trip teaches Groceries a little about a store. It follows the order you both checked items off on past trips, so the list runs the way you walk the aisles, and you don’t set up any aisles or categories.</p><p>If something’s in the wrong place, drag it to the right one. Both phones take the correction, and later trips keep refining the order. Each visit you look back at lists what you got in the order you checked it off.</p>`,
        screenshots: ['visit']
      },
      {
        id: 'pictures',
        label: 'Clip art & photos',
        description: 'A picture on every row, from over 400 drawings or your camera.',
        title: 'Spot it<br><em>before you read it.</em>',
        body: `<p>Add avocados, and the phone picks a drawing of an avocado by itself, from more than 400 that come with the app. If you’d rather have another, search for it.</p><p>When only the exact bag will do, use a photo instead, from the camera or your library, and crop it to fit. It shows small on the list and larger with the item.</p>`,
        screenshots: ['clip-art', 'item']
      },
      {
        id: 'history',
        label: 'Purchases & visits',
        description: 'When you last bought it, how often you do, and what each trip brought home.',
        title: 'Did we just<br><em>buy eggs?</em>',
        body: `<p>Each item lists every time it was bought: who added it, who checked it off, and when. It also says about how often you buy it.</p><p>Each store lists your visits, with who went and what they bought there.</p>`,
        screenshots: ['history', 'visits']
      },
      {
        id: 'cart',
        label: 'The cart',
        description: 'Checked items get out of the way, and wait until you’ve paid.',
        title: 'Check it off.<br><em>Keep walking.</em>',
        body: `<p>A checked item stays for a moment, in case it was the wrong one, then moves to In Cart at the bottom of the list. Open In Cart to see what you have, or to put something back.</p><p>Once you’ve paid, Clear Cart takes those items off the list and records what you bought.</p>`,
        screenshots: ['cart', 'offline']
      },
      {
        id: 'offline',
        label: 'Offline & in step',
        description: 'Each phone has its own copy, and what you both change fits together.',
        title: 'No signal by the freezers?<br>Keep shopping.',
        intro: 'Each phone keeps its own copy of the whole list, so you can see and change all of it offline, and it syncs once it can.',
        cards: [
          { title: 'Your changes wait.', body: 'What you change shows on your phone at once. While you’re offline, a line at the bottom says how many edits are waiting to sync, and they go out when you’re back.' },
          { title: 'Different changes both count.', body: 'If one of you writes a note on an item while the other checks it off, both happen. Add different things on each phone, and the list gets them all.' },
          { title: 'For the same thing, the later change stays.', body: 'If you both change the same item’s note, you both end up with the later note, whichever phone comes back online first. Nobody has to pick between two versions.' }
        ]
      },
      {
        id: 'made',
        label: 'How it’s made',
        description: 'What it’s built with, how it’s tested, and what its server keeps.',
        title: 'Two phones, one server,<br>and a lot of tests.',
        intro: 'Groceries is written in Swift from end to end, and all of it is on GitHub.',
        cards: [
          { title: 'Swift on both ends.', body: 'A SwiftUI app and a small sync server, each with an SQLite database. Both use the same code to decide how two changes merge.' },
          { title: 'Tested as a pair.', body: 'Tests run two phones against the real server code, take them offline, and check that both end up the same. Others tap through the app’s screens.' },
          { title: 'The household’s server knows where it shops.', body: 'The app needs each phone’s precise location. The household’s own server keeps those locations for 400 days, in a record of how the app is used that the other person’s phone doesn’t get. It keeps the list, purchases, and photos too, and its backups are encrypted and stored somewhere else.' },
          { title: 'Crash reports leave the list out.', body: 'Crashes and errors go to Sentry without names, places, or anything from the list. Feedback goes there only when someone sends it, with their message and any screenshots they add.' }
        ]
      },
      {
        id: 'your-own',
        label: 'Run your own',
        description: 'No download, but an agent could make the app yours.',
        title: 'Not a download.<br><em>Yours to repurpose.</em>',
        ink: true,
        paragraphs: [
          'Groceries is a private app, made for one household. It isn’t on the App Store, there’s no server to sign up for, and it isn’t a single-click install. But anyone with an agent could repurpose it to run for themselves: from the source on GitHub, on your own private server, for the two people of your own household.',
          'The README lists the steps, and which of this household’s own values to replace. There’s no support, and a household is exactly two people. It takes:'
        ],
        marks: [
          '<strong>An Apple developer account</strong>, for TestFlight, which puts the app on both phones.',
          '<strong>A Mac with Xcode</strong>, to build the app, and two iPhones with iOS 27 or later.',
          '<strong>A private server</strong>: a small Linux machine with a domain name. Groceries’ part of it is one program and one folder of data.',
          '<strong>A Sentry account</strong>, for crash reports and feedback, unless your agent takes them out.',
          '<strong>Your two names</strong>, and a secret key that only your phones and server share.'
        ],
        actions: [guide, source]
      }
    ]
  },
  footer: {
    note: 'A grocery list for the two people of one household. A private app: no download, but with an agent you could run your own.',
    columns: [
      { title: 'Run your own', links: [{ label: 'What it takes', href: '#your-own' }, { label: 'The steps', href: guide.href }, { label: 'Source on GitHub', href: source.href }] },
      { title: 'Made with care', links: [{ label: 'Artisanal Software', href: '/' }, { label: 'Private apps', href: '/#private-apps' }] }
    ],
    colophon: 'Made for the two people who use it.'
  },
  // Copied from jubishop/groceries' ios/Screenshots/; see docs/groceries-content.md.
  screenshots: [
    { id: 'store', title: 'One store’s view', alt: 'The list at Valley Grocers, in the order the household walks that store: bananas, avocados, spinach, coffee, chicken breast, Greek yogurt, milk, and eggs, each with a picture and who added it.' },
    { id: 'item', title: 'An item, with a photo', alt: 'Coffee’s details: a photo of the bag, a note that says “The dark roast, whole beans”, switches for the three stores, and that it’s been bought 6 times, about every 2 weeks.' },
    { id: 'all', title: 'The Main List', alt: 'The Main List, under the title Groceries, with a field to add an item on top. Under each item is any note, who added it, and when.' },
    { id: 'suggestions', title: 'Suggestions as you type', alt: 'With “ch” typed, four items to add with a tap: cheddar, cherry tomatoes, chickpeas, and chocolate.' },
    { id: 'remembered', title: 'Remembered Items', alt: 'Remembered Items, in alphabetical order from avocados to chickpeas, each with a picture, when it was last bought, and by whom.' },
    { id: 'store-menu', title: 'The Main List, or one store', alt: 'The menu at the top of the list, with Main List, three stores, and Store Details. Valley Grocers is checked.' },
    { id: 'other-store', title: 'Another store’s view', alt: 'The list at Corner Market, with only what it carries: cat food, toothpaste, batteries, and milk.' },
    { id: 'visit', title: 'What one visit brought home', alt: 'A visit on October 3, with the eight items bought, from bananas to cheddar, each with who checked it off, Alex or Sam, and at what time.' },
    { id: 'clip-art', title: 'Choosing clip art', alt: 'Clip art to choose for bananas, with a search field, three suggested drawings, and the rest by category, starting with produce.' },
    { id: 'history', title: 'When it was bought', alt: 'Milk’s history: bought 13 times, about every 7 days, with who added it and who checked it off each time.' },
    { id: 'visits', title: 'Visits to a store', alt: 'A store’s visits: 13 of them, about every 7 days, each with the day and time it began, who went, and how many items they bought.' },
    { id: 'cart', title: 'In Cart', alt: 'In Cart, open below the rest of the list, with bananas, spinach, and avocados checked off under the heading Valley Grocers, and Clear Cart below them.' },
    { id: 'offline', title: 'Shopping without a signal', alt: 'Valley Grocers’ list with no signal: bananas and avocados are just checked off, and a line at the bottom says “Offline, 2 edits waiting to sync”.' }
  ]
}
