import type { TutorPageContent } from './types';

export const en: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: a Spanish tutor who remembers you',
    description:
      'Talk Spanish out loud with a Spain-Spanish video tutor. It plays the people you meet, helps when you are stuck and brings back what you got wrong. €9.99 a month after a free week.',
  },
  nav: { how: 'How it works', memory: 'Memory', price: 'Price' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Talk Spanish with a tutor who remembers you.',
    sub: 'A Spain-Spanish video tutor you can talk to whenever you like. It plays the people you meet here, helps in your own language when you are stuck, and brings back what you got wrong until it sticks.',
    note: (price) => `7 days free with the voice tutor, no card. Then the video tutor for ${price} a month.`,
  },
  people: {
    eyebrow: 'Real scenes',
    title: 'Practise the conversations of your week.',
    body: 'No dialogues about airports you will never use. The café, the market, the pharmacy, the town hall and the neighbour in the lift, in the Spanish you hear on the street.',
  },
  how: {
    eyebrow: 'How it works',
    title: 'Five minutes, face to face.',
    body: 'Each conversation lasts five minutes: long enough to get somewhere, short enough to fit into any day.',
    steps: [
      { title: 'Choose a scene, or tell it your plans', body: 'Pick the café, the doctor or the town hall, or say what is coming up this week. The tutor plays the other person.' },
      { title: 'Talk, and get help when you need it', body: 'Speak out loud with the video tutor. Stuck for a word? You get a hint in your language. Corrections come one at a time, so you keep talking.' },
      { title: 'Keep what you learned', body: 'After each talk you get the words to practise, and the tutor brings them back next time until they stick.' },
    ],
  },
  memory: {
    eyebrow: 'Memory',
    title: 'It remembers you.',
    body: 'Your tutor remembers the words you slipped on and what you tell it: the book you are reading, the visit on Thursday. Next time it brings them up, and the day after your appointment it asks how it went.',
    points: [
      { title: 'Your mistakes come back', body: 'The words you got wrong return in later conversations until you get them right.' },
      { title: 'Your life, not a textbook', body: 'Tell it what you like and what is coming up. It turns that into your next conversation.' },
      { title: 'You stay in control', body: 'See everything it remembers, delete anything, or pause its memory whenever you like.' },
    ],
    card: {
      title: 'What your tutor remembers',
      comingUp: 'Coming up',
      book: 'Book',
      when: 'Thursday · it will ask how it went',
      control: 'Only you and your tutor see this. Delete anything, any time.',
    },
  },
  price: {
    eyebrow: 'Price',
    title: 'One plan, one price.',
    intro: 'Start with a free week of everything, with the voice tutor. Then choose the Tutor plan for the video tutor. Monthly, and you can cancel any time.',
    allPlans: 'Want the course and the local news too? See all plans',
  },
  faq: {
    realQ: 'Is the tutor a real person?',
    realA: 'No. It is an AI video tutor that speaks the Spanish of Spain. That is why it is there whenever you are, day or night.',
    freeQ: 'Can I try the video tutor for free?',
    freeA: 'Your free week has everything in Polyngual with the voice tutor, and no card. The video tutor comes with the Tutor plan, which you choose on your plan page.',
    minutesQ: 'What happens when my minutes are used?',
    minutesA: (minutes) => `Your plan’s ${minutes} minutes start again every month.`,
    moreQ: 'Can I have the course and the local news too?',
    moreA: 'Yes. Move to Essential at any time from your plan page: the full course, the voice tutor for up to 15 minutes a day and your town’s news every morning.',
  },
  final: { title: 'Say it in Spanish this week.' },
};
