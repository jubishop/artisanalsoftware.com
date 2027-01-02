const source = { label: 'See the source on GitHub', href: 'https://github.com/jubishop/honeydo' }
const guide = { label: 'Read the guide', href: `${source.href}/blob/main/docs/run-your-own.md` }

// Honeydo's one page, rendered by views/one-page.ejs, and its homepage card.
// docs/honeydo-content.md has the evidence for each claim.
module.exports = {
  key: 'honeydo',
  name: 'Honeydo',
  action: source,
  card: {
    label: 'Honeydo · Private iPhone app',
    title: 'A shared to-do list for the two people of one household.',
    description: 'Each person keeps a list, sees the other’s, and can put a task on either one. Projects, checklists, repeating chores, and private tasks all work offline, and each task chooses its own notifications.'
  },
  landing: {
    label: 'A shared to-do list for two',
    description: 'Meet Honeydo: an iPhone app where the two people of one household keep their task lists and assign each other tasks, even offline. It’s a private app, with its source on GitHub.',
    hero: {
      title: 'Two people. Two lists.<br><em>One household.</em>',
      lead: 'Each of you keeps a list, sees the other’s, and can put a task on either one. Honeydo works without a signal, and interrupts someone only when a task says to.',
      links: [{ label: 'Explore Honeydo', href: '#features' }, { label: 'Run your own', href: '#your-own' }],
      note: 'A private app for iPhone, made for one household, so there’s no download. But anyone with an agent could repurpose it, and run their own copy on their own private server.',
      stageNote: 'What there is to do, and whose it is.',
      stageLabel: 'Two lists, both open to both of you.<br>Except the birthday present.',
      screenshots: ['my-list', 'project']
    },
    strip: ['Two people, two lists', 'Works without a signal', 'No accounts and no ads'],
    features: {
      eyebrow: 'A to-do list for a household',
      title: 'Small enough for two.<br>Ready for a whole house.',
      intro: 'From this morning’s chores to the trees that need trimming every three years, here’s how Honeydo works.'
    },
    nav: ['lists', 'repeating', 'offline', 'your-own'],
    sections: [
      {
        id: 'lists',
        label: 'Two lists',
        description: 'One each, and both of you can change anything on either.',
        title: 'Your list. Their list.<br><em>Open to you both.</em>',
        body: `<p>The app opens to your own list, and a tap on its title switches to the other person’s. Honeydo is built on trust, so either of you can do anything to any task you can see: edit it, complete it, put it back, delete it, or move it to the other list. When someone completes a task on the other person’s list, Completed says who did it.</p><p>Drag tasks into the order that suits you, and you both see it.</p>`,
        screenshots: ['my-list', 'other-list']
      },
      {
        id: 'assigning',
        label: 'Assigning & notifications',
        description: 'Hand over a task, and choose when it notifies, if it does at all.',
        title: 'Ask for something.<br><em>Interrupt only if you mean to.</em>',
        body: `<p>To assign a task, put it on the other person’s list. It’s there at once, marked as from you, with nothing to accept first. They can assign it right back.</p><p>Each task has its own switches for when it notifies. With all of them off, it just appears on the list. A reminder has buttons to mark the task done, or to come back in an hour or at 8:00 the next morning. The badge on the app’s icon counts the tasks on your own list that are due today or overdue.</p><ul class="as-marks"><li><strong>When it starts</strong> and <strong>When it’s due</strong> remind whoever’s list it’s on.</li><li><strong>Until it’s done</strong> keeps reminding them as often as the task says, such as every day, or every two hours with a pause overnight.</li><li><strong>Right now</strong> tells the other person that you’ve assigned it.</li><li><strong>When it’s done</strong> tells you that they’ve finished it.</li></ul>`,
        screenshots: ['notifications']
      },
      {
        id: 'dates',
        label: 'Dates & Upcoming',
        description: 'A start date keeps a task out of the way until you can act on it.',
        title: 'Not yet?<br><em>Not on the list.</em>',
        body: `<p>A task can have a start date and a due date, each with or without a time. Until it starts, it waits in a folded group named Upcoming. When its day comes, it goes on top of the list.</p><p>A task with no plan yet can wait in Someday, another folded group. It has no dates there, and stays until someone moves it onto the list.</p><p>Once its due date passes, a task shows as overdue. A date without a time never notifies anyone by itself, and a time is the same moment for both of you, even in different time zones.</p>`,
        screenshots: ['groups']
      },
      {
        id: 'repeating',
        label: 'Repeating tasks',
        description: 'On a schedule or a while after the last time, with your say in what a missed turn means.',
        title: 'Every Tuesday.<br><em>Or in three years.</em>',
        body: `<p>A task can repeat on a schedule, such as every Tuesday or the last day of each month. Or it can count from when it was last done, such as trimming the trees three years after the last time.</p><p>If a scheduled turn is missed, the task itself says what happens: <strong>Keep it overdue</strong>, <strong>Move to the new date</strong>, or <strong>Do every one</strong>.</p><p>Checking it off moves it to its next date and adds to its history, which lists each time it was done, and what was checked off its checklist that time. A turn that was started but not finished is there too. Not doing it this time? <strong>Skip</strong> goes on to the next date, and adds nothing to the history.</p><p>Checking off one task can also bring a different one, some days later. So two chores can take turns: the bathroom three days after the kitchen, then the kitchen three days after the bathroom.</p>`,
        screenshots: ['repeating', 'history']
      },
      {
        id: 'projects',
        label: 'Projects & checklists',
        description: 'Steps inside a task, or whole tasks inside a project.',
        title: 'Some things take<br><em>more than one step.</em>',
        body: `<p>A project holds tasks of its own, for a trip or a room to paint. It opens on its own screen, and each task in it can have a note, a photo, and a checklist. The project has the dates, and can repeat, with everything in it unchecked for the next turn.</p><p>A checklist keeps small steps inside any task. The list shows how many are done, and a tap unfolds them to check off right there.</p>`,
        screenshots: ['project', 'checklist']
      },
      {
        id: 'details',
        label: 'Notes, links & photos',
        description: 'What the job needs, kept with the task.',
        title: 'The right shade of paint,<br><em>right on the task.</em>',
        body: `<p>Tap a web or email address in a task’s note to open it. Tap anywhere else in the note to edit it.</p><p>Add a photo with the camera or from your library. It shows small on the list and whole inside the task, and a tap opens it full screen. The photo that Honeydo keeps leaves out details hidden in the original, such as where it was taken.</p>`,
        screenshots: ['task']
      },
      {
        id: 'trust',
        label: 'Private tasks & Recently Deleted',
        description: 'Room for a surprise, and for a slip of the thumb.',
        title: 'Keep a surprise.<br><em>Undo a slip.</em>',
        body: `<p>Mark a task on your own list private, such as a gift to buy, and the other person’s phone never hears of it, not even that it exists.</p><p>Deleting a task always asks first. It then waits 30 days in Recently Deleted, where either of you can put it back with everything it held. Either of you can also delete it from there for good, before its 30 days are up. That asks once more, since nobody can undo it. A private one shows there only to you.</p><p>There’s no account or password. The first time you open the app, you pick which of the two people you are, and Settings can change that later. So a private task relies on trust too: that nobody picks the other’s name.</p>`,
        screenshots: ['settings']
      },
      {
        id: 'offline',
        label: 'Offline & in step',
        description: 'Each phone has its own copy, and what you both change fits together.',
        title: 'No signal?<br>Go right ahead.',
        intro: 'Each phone keeps its own copy of the tasks, so you can see and change them offline, and it syncs once it can. Notifications do need a connection, since the server sends them.',
        cards: [
          { title: 'Your changes wait.', body: 'What you change shows on your phone at once. While you’re offline, a line at the bottom says how many edits are waiting to sync, and they go out when you’re back.' },
          { title: 'Different changes both count.', body: 'If one of you renames a task while the other moves its due date, the task gets both. Check off different items of a checklist on each phone, and both stay checked.' },
          { title: 'For the same thing, the later change stays.', body: 'If you both rename the same task, you both end up with the later name, whichever phone comes back online first. Nobody has to pick between two versions.' }
        ]
      },
      {
        id: 'made',
        label: 'How it’s made',
        description: 'What it’s built with, how it’s tested, and where its data goes.',
        title: 'Two phones, one server,<br>and a lot of tests.',
        intro: 'Honeydo is written in Swift from end to end, and all of it is on GitHub.',
        cards: [
          { title: 'Swift on both ends.', body: 'A SwiftUI app and a small sync server, each with an SQLite database. Both use the same code to decide how two changes merge.' },
          { title: 'Tested as a pair.', body: 'Tests run two phones against the real server code, take them offline, and check that both end up the same. Others tap through the app’s screens, and check contrast, large text, and VoiceOver.' },
          { title: 'The server is the household’s own.', body: 'Tasks and photos are kept on the two phones and that server, and in the backups of each. The server’s backups are encrypted, and stored somewhere else. Notifications go through Apple, which can read a task’s title in one.' },
          { title: 'Crash reports leave tasks out.', body: 'Crashes and errors go to Sentry without names or anything from a task. Feedback goes there only when someone sends it, with their message and any screenshots they add.' }
        ]
      },
      {
        id: 'your-own',
        label: 'Run your own',
        description: 'No download, but an agent could make the app yours.',
        title: 'Not a download.<br><em>Yours to repurpose.</em>',
        ink: true,
        paragraphs: [
          'Honeydo is a private app, made for one household. It isn’t on the App Store, and there’s no server to sign up for. But anyone with an agent could repurpose it to run for themselves: from the source on GitHub, on your own private server, for the two people of your own household.',
          'The guide lists what your agent has to create, change, and run, in order, and each place where this household’s own values are written into the code. It takes:'
        ],
        marks: [
          '<strong>An Apple developer account</strong>, for notifications and for TestFlight, which puts the app on both phones.',
          '<strong>A Mac with Xcode</strong>, to build the app, and two iPhones with iOS 27 or later.',
          '<strong>A private server</strong>: a small Linux machine with a domain name. Honeydo’s part of it is one program and one folder of data.',
          '<strong>A Sentry account</strong>, for crash reports and feedback, unless your agent takes them out.',
          '<strong>Your two names</strong>, which go in the server’s settings.'
        ],
        actions: [guide, source]
      }
    ]
  },
  footer: {
    note: 'A to-do list for the two people of one household. A private app: no download, but with an agent you could run your own.',
    columns: [
      { title: 'Run your own', links: [{ label: 'What it takes', href: '#your-own' }, { label: 'The guide', href: guide.href }, { label: 'Source on GitHub', href: source.href }] },
      { title: 'Made with care', links: [{ label: 'Artisanal Software', href: '/' }, { label: 'Private apps', href: '/#private-apps' }] }
    ],
    colophon: 'Made for the two people who use it.'
  },
  // Copied from jubishop/honeydo's docs/screenshots/; see docs/honeydo-content.md.
  screenshots: [
    { id: 'my-list', title: 'Your own list', alt: 'My List, with a task from Sam that has a photo and a checklist, a project with 2 of 6 tasks done, a chore that repeats, an overdue library book, and a birthday present with a lock for private.' },
    { id: 'other-list', title: 'The other person’s list', alt: 'Her List, the other person’s, with two tasks marked “From you”, a project, a repeating task, and a checklist.' },
    { id: 'notifications', title: 'When a task notifies', alt: 'A task’s form. Under Notify Sam are switches for when it starts, when it’s due, until it’s done, and right now, with reminders set for every 2 hours. Under Notify Me is one for when it’s done.' },
    { id: 'groups', title: 'Upcoming, Someday, Completed, and Recently Deleted', alt: 'Four groups below the list: Upcoming, whose two tasks say when they start; Someday, with three tasks that have no dates; and, both folded, Completed and Recently Deleted.' },
    { id: 'repeating', title: 'How a task repeats', alt: 'A task’s form, set to repeat on a schedule of every Saturday, and if one is missed, to move to the new date.' },
    { id: 'history', title: 'Each time it was done', alt: 'The history of a repeating task, done 4 times, with the checklist of each time and one turn marked “Not finished”.' },
    { id: 'project', title: 'A project and its tasks', alt: 'A project named Weekend at the cabin, with two of its six tasks done, one of them by Sam, and the checklist of another unfolded.' },
    { id: 'checklist', title: 'A checklist, unfolded on the list', alt: 'My List with a task’s checklist unfolded in place, one of its three items checked off.' },
    { id: 'task', title: 'A note, a link, and a photo', alt: 'A task’s form with a note that has a link, who it’s from, a checklist, and a photo of three paint colors.' },
    { id: 'settings', title: 'Settings', alt: 'Settings, which asks “Who Are You?” with Alex picked over Sam, and has Send Feedback below.' }
  ]
}
