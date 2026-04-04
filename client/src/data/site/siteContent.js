/**
 * GameOn Bar & Grill — Site Content
 *
 * Single source of truth for contact info, hours, reviews, story copy,
 * and promotional content used across multiple pages.
 *
 * Replace PLACEHOLDER sections with real content before launch.
 */

// ── Contact & Location ──────────────────────────────────────────────────────

export const CONTACT = {
  name: 'GameOn Bar & Grill',
  address: {
    street: '15609 Ronald W Reagan Blvd A-100',
    city: 'Leander',
    state: 'TX',
    zip: '78641',
    full: '15609 Ronald W Reagan Blvd A-100, Leander, TX 78641',
    googleMapsUrl:
      'https://maps.google.com/?q=15609+Ronald+W+Reagan+Blvd+A-100+Leander+TX+78641',
  },
  phone: {
    display: '(512) 986-4010',
    tel: '+15129864010',
  },
  email: 'info@thegameonbar.com',
  social: {
    instagram: 'https://www.instagram.com/thegameonbar/',
    facebook: 'https://www.facebook.com/thegameonbar/',
  },
}

// ── Operating Hours ─────────────────────────────────────────────────────────

export const HOURS = [
  { day: 'Monday',    open: null,     close: null,      closed: true  },
  { day: 'Tuesday',   open: '4:00 PM', close: '11:00 PM', closed: false },
  { day: 'Wednesday', open: '4:00 PM', close: '11:00 PM', closed: false },
  { day: 'Thursday',  open: '4:00 PM', close: '12:00 AM', closed: false },
  { day: 'Friday',    open: '4:00 PM', close: '12:00 AM', closed: false },
  { day: 'Saturday',  open: '4:00 PM', close: '12:00 AM', closed: false },
  { day: 'Sunday',    open: '4:00 PM', close: '11:00 PM', closed: false },
]

// Short summary used in footer
export const HOURS_SUMMARY =
  'Tue–Wed 4 PM–11 PM · Thu–Sat 4 PM–12 AM · Sun 4 PM–11 PM · Mon Closed'

// ── Happy Hour ──────────────────────────────────────────────────────────────

export const HAPPY_HOUR = {
  days: 'Tuesday – Friday',
  times: '4:00 PM – 7:00 PM',
  deals: [
    '$2 off all drafts & signature cocktails',
    '$2 off select appetizers',
  ],
}

// ── Customer Reviews — PLACEHOLDER (replace with real Google reviews) ────────

export const REVIEWS = [
  {
    id: 1,
    name: 'Alex R.',
    stars: 5,
    text: 'Best sports bar in Leander! Every game day feels like a party. The wings are unreal and the staff always makes you feel welcome.',
  },
  {
    id: 2,
    name: 'Maria T.',
    stars: 5,
    text: 'Game On has become our go-to Friday night spot. Great drink specials, tons of screens, and the nachos are absolutely loaded. Highly recommend!',
  },
  {
    id: 3,
    name: 'Jordan K.',
    stars: 5,
    text: 'Came in for the UFC fight and stayed for the food. Awesome atmosphere, cold drafts, and the burgers are legit. Will definitely be back.',
  },
]

// ── Our Story — PLACEHOLDER (replace with owner-written copy) ───────────────

export const STORY = {
  // Short version used on homepage
  short:
    "GameOn Bar & Grill is Leander's home for sports, great food, and good times. Whether you're here for game day, happy hour, or just a night out with friends, we've got the screens, the drinks, and the bites to make every visit memorable.",

  // Full version used on About page
  full: `GameOn Bar & Grill is Leander's home for sports, great food, and good times. Built on Texas pride and a love for the game, we set out to create the neighborhood sports bar that this community deserves.

Whether you're here for game day, happy hour, trivia night, or just a night out with friends, we've got the screens, the drinks, and the bites to make every visit memorable. From our game day wings to our loaded nachos and smash burgers, every item on our menu is made to fuel the celebration.

We're more than just a bar — we're a gathering place. Pull up a seat, order a round, and let the games begin.`,

  // "Our Space" blurb used on About page — PLACEHOLDER
  space: `With multiple HDTVs and the biggest screen in Leander, you'll never miss a play. Pull up a seat at the bar, grab a booth, or bring the whole crew — we've got room for everyone. Cold drafts, creative cocktails, and a full food menu mean there's always a reason to stay a little longer.`,
}

// ── Homepage Slideshow ───────────────────────────────────────────────────────

export const SLIDESHOW = [
  {
    id: 1,
    heading: 'Game Day Eats',
    subheading: 'Your New Favorite Bite',
    cta: { label: 'See the Menu', href: '/menu/food' },
  },
  {
    id: 2,
    heading: 'See What\'s on Tap',
    subheading: 'Crafted Cocktails & Cold Drafts',
    cta: { label: 'View Drinks', href: '/menu/drinks' },
  },
  {
    id: 3,
    heading: 'Never Miss a Game',
    subheading: 'Check Upcoming Events & Schedules',
    cta: { label: 'See Events', href: '/events' },
  },
]

// ── Employment — PLACEHOLDER ─────────────────────────────────────────────────

export const EMPLOYMENT = {
  heading: 'Join Our Team',
  body: "We're always looking for passionate, energetic people to join the GameOn family. Whether you're behind the bar, on the floor, or in the kitchen, if you love sports, good food, and great people — we want to hear from you.",
  cta: { label: 'Apply Now', href: 'mailto:info@thegameonbar.com' },
}
