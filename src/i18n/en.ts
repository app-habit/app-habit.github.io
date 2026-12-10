import type { Dict } from './vi';

const en: Dict = {
  meta: {
    title: 'Habit – Small habits, every single day',
    description: 'Habit is an Android app with reminders that ring like an alarm or stay silent, one-tap check-ins and streaks. No account needed.',
  },
  a11y: { skip: 'Skip to content', nav: 'Main navigation', legal: 'Legal', menu: 'Open menu' },
  nav: { features: 'Features', alarm: 'Alarm', privacy: 'Privacy', faq: 'FAQ', home: 'Home' },
  hero: {
    pill: 'AN ANDROID APP',
    title: [{ t: 'Small' }, { t: 'habits,' }, { t: 'every single', hl: true }, { t: 'day.' }],
    lead: "Set reminders that ring like an alarm or stay silent, check them off when you're done, and watch your streak grow.",
    cta: 'Get it on Google Play',
    ghost: 'See how Habit works',
    ticks: ['No account needed', 'Data stays on your phone', 'English & Tiếng Việt'],
    hint: 'Try tapping a habit',
  },
  phone: {
    label: "Try Habit's Today screen",
    date: 'Wednesday, Dec 2', greeting: 'Good morning', progress: "Today's progress", habits: 'habits',
    streak: '{n}-day streak', allDone: 'All done!', reset: 'Try again', missed: 'Missed at 08:00', mark: 'Check off', addOne: 'Add 1 cup',
    list: {
      water: ['Drink water', 'Every 2 hours · Silent', 'cups'], meditate: ['Meditate 10 min', '06:30 · Alarm'], run: ['Run 3 km', '06:45 · Alarm'],
      vitamin: ['Take vitamins', '08:00 · Alarm'], read: ['Read 20 pages', '21:00 · Silent'],
    },
  },
  marquee: ['Drink water', 'Meditate', 'Go for a run', 'Read', 'Wake up early', 'Sleep on time', 'Journal', 'Practice guitar', 'Water the plants', 'Call mom'],
  features: {
    title: "Remind, check off, track. That's it.",
    remind: { title: 'Reminders on time, your way', body: 'Set reminders at fixed times or at intervals. Pick an Alarm that rings, or Silent with no sound.' },
    check: { title: 'Done? Check it off in one tap', body: 'Check off habits in the app, right from a notification, or on a home-screen widget. Missed the time? Habit will remind you.' },
    track: { title: 'See how consistent you really are', body: 'The tracker shows which days you did it and which you missed. Every time you do it, your streak grows.', current: 'Current streak', best: 'Best', week: 'This week', days: 'days', less: 'Less', more: 'More' },
  },
  remindDemo: {
    group: 'Reminder type', alarm: 'Alarm', silent: 'Silent',
    alarmName: 'Meditate 10 min', alarmNote: 'Rings full screen until you stop it',
    silentName: 'Drink water · cup 6/8', silentNote: 'No sound, optional vibration',
  },
  checkDemo: { app: 'In the app', widget: 'On widgets', notif: 'In notifications', name: 'Run 3 km', done: 'Done', todo: 'Not yet', days: 'days', mark: 'Check off', unmark: 'Undo check-in' },
  alarm: {
    eyebrow: 'ALARM STYLE', title: 'Important habits get a real alarm.',
    lead: 'It rings and fills the screen until you slide to complete, snooze, or dismiss it. Change the background, layout and message for each habit.',
    checks: ['Counting habits (8 glasses of water) get a +1 button right on the alarm', '“Skip today” up to twice a week without breaking your streak', 'Pause everything while you travel or are sick, streaks stay intact', '4 kinds of home-screen widgets'],
    demo: {
      label: "Try Habit's alarm screen", date: 'Wednesday, Dec 2', name: 'Meditate 10 min', quote: '“Breathe deep and start the day gently.”', chip: '12-day streak · keep it going',
      slide: 'Slide to complete', complete: 'Complete', snooze: 'Snooze 10 min', dismiss: 'Dismiss', snoozed: 'Snoozed until 06:40', dismissed: 'Alarm dismissed',
      doneTitle: 'Done!', doneBody: 'Meditate 10 min · 06:30', doneChip: '13-day streak', again: 'Try again', color: 'Background color', colors: ['Purple', 'Coral', 'Teal', 'Indigo'],
    },
  },
  privacy: {
    title: 'Your habits stay on your phone.', more: 'Read the Privacy policy',
    cards: [
      ['user', 'No account', 'Open the app and start, no sign-up.'],
      ['phone', 'Stored on your phone', 'Habits, history and notes stay in Habit’s private storage.'],
      ['chat', 'Feedback is up to you', 'Only your rating, message and the app version are sent.'],
      ['trash', 'Delete anytime', 'Settings › About › Delete data.'],
    ],
  },
  faq: {
    title: 'FAQ',
    items: [
      ['Why are my reminders late?', 'Since Android 14, the Alarms & reminders permission is off by default. Without it, reminders can be up to 10 minutes late. Habit shows you how to turn it on the first time you open it, and in Settings › Reminder reliability.'],
      ['Reminders stop on Xiaomi, Oppo or Samsung after I close the app?', 'Some phone makers stop background apps to save battery. Allow Habit “Unrestricted battery” and “Autostart”; the app has step-by-step guides for each brand.'],
    ],
    dataQuestion: 'Where is my data kept?',
  },
  final: { title: 'Start with one small thing.', body: 'Two minutes a day still counts.' },
  footer: { contact: 'Contact' },
  legal: { toc: 'On this page', contactTitle: 'Need to reach us?', contactBody: 'Use About › Send feedback in the app, or email us.' },
  notFound: { body: "The page you're looking for isn't here.", home: 'Back to home' },
};
export default en;
