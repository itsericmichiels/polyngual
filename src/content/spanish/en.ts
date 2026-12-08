import type { SpanishPageContent } from './types';

export const en: SpanishPageContent = {
  lang: 'en',
  htmlLang: 'en',
  meta: {
    title: 'Polyngual Spanish | Speak Spanish for your life on the Costa del Sol',
    description:
      'Spanish from Spain for people who live on the Costa del Sol: a course built around the market, the doctor and the town hall, an AI voice tutor, and your town’s news every morning. 7 days free.',
  },
  nav: { cta: 'Start free', languages: 'Language', news: 'News', tutor: 'Tutor', plans: 'Plans' },
  hero: {
    eyebrow: 'Spanish from Spain, made for the Costa del Sol',
    title: 'You live in Spain. Now live it in Spanish.',
    sub: 'The news from your own town every morning, at your level. A tutor you can talk to any time, who remembers what you got wrong. And a course built around your life here.',
    cta: 'Start your free week',
    note: '7 days free. No card needed.',
  },
  year: {
    eyebrow: 'Why now',
    title: 'Make 2027 the year you finally speak Spanish.',
    body: 'You already have the sun, the town and the neighbours. What is missing is the language. Start this winter and by spring you can order, ask and chat with confidence.',
    points: [
      {
        title: 'A New Year plan that lasts',
        body: 'Resolutions fail when there is no system. Polyngual gives you 10 to 20 minutes a day, a streak that forgives a missed day, and a plan that knows where you slip.',
      },
      {
        title: '90 days to everyday Spanish',
        body: 'Begin in January and by April you handle the market, the doctor and your neighbours. If you don’t pass our test after 90 days, the next 90 are free.',
      },
      {
        title: 'Everything is easier in Spanish',
        body: 'The town hall, your builder, the pharmacy, the people next door. Life on the coast opens up when you can talk to it.',
      },
    ],
  },
  features: {
    eyebrow: 'What you get',
    title: 'Everything you need to speak, nothing you don’t.',
    intro: 'No textbook chapters about airports you will never use. Every lesson is about the life you already have here.',
    items: [
      {
        title: 'A course built for life here',
        body: '12 modules on what you actually do in Spain: the flat, the market, the pharmacy, the doctor, weekend plans and the paperwork at the town hall.',
      },
      {
        title: 'Stories read aloud',
        body: 'Short stories at your level, read by a voice from Spain, so your ear gets used to the way people really speak here.',
      },
      {
        title: 'Words that stick',
        body: 'Vocabulary with Spain Spanish audio, brought back right where you slip until it sticks.',
      },
      {
        title: 'See your progress',
        body: 'A clear map of what you know and what you are missing, updated after every exercise.',
      },
    ],
  },
  news: {
    eyebrow: 'Every morning',
    title: 'The news from your town, at your level.',
    body: 'Every morning Polyngual turns what is happening on the coast into short Spanish you can read, with your own words marked. You read about your own street, not about strangers in a textbook.',
    label: 'Example',
    today: 'Today',
    towns: 'Towns',
    learningLabel: 'Learning',
    reviewLabel: 'To review',
    tapLabel: 'Tap any word',
    tapMeaning: 'town hall',
    listen: 'Listen',
    readBy: 'Read by a voice from Spain',
    questions: '3 questions',
    talk: 'Talk about it',
    points: [
      { title: 'New every morning', body: 'From the town halls of Estepona, Marbella, Fuengirola, Torremolinos, Málaga and Nerja, in our own words, with a link to the original.' },
      { title: 'Written at your level', body: 'Short sentences in the Spanish of Spain, using the words from your course.' },
      { title: 'Read aloud', body: 'A voice from Spain reads every story, and each word lights up as it is spoken. Slow it down whenever you need to.' },
      { title: 'Your words, marked', body: 'The words you are learning in yellow, the ones to review in pink. Tap any underlined word to see it in your language and hear it.' },
      { title: 'Then talk about it', body: 'Three quick questions, then a chat about the story with your tutor, who plays a neighbour from that town.' },
    ],
  },
  tutor: {
    eyebrow: 'Your tutor',
    title: 'A tutor who remembers what you got wrong.',
    body: 'Speak Spanish out loud whenever you like, at your own pace. Your tutor builds every conversation around the words you slipped on before, and brings them back until they stick.',
    points: [
      { title: 'It plays the people you meet', body: 'Lucía your neighbour, Paco the waiter, Dra. Ruiz at the health centre, or a neighbour who wants to chat about today’s news.' },
      { title: 'Rehearse your real week', body: 'Tell it “on Thursday I see the doctor about my knee” and it plays the doctor, so the real visit feels easy.' },
      { title: 'Help in your own language', body: 'Stuck for a word? You get a hint in your language, and every correction comes with a short reason why.' },
      { title: 'By voice or face to face', body: 'Talk by voice on every plan, or face to face with the video tutor on Tutor Intensive and Tutor only.' },
    ],
    card: { role: 'your neighbour', you: 'You', hint: 'Hint', stall: 'stall', memory: 'Brought back from last time' },
    onlyLink: 'Only want the tutor? See Tutor only',
  },
  steps: {
    title: 'How it works',
    items: [
      { title: 'Tell us your situation', body: 'Living here, here part of the year, or moving soon. Your plan starts from there.' },
      { title: 'Say your first sentence', body: 'Read one sentence aloud and get your first speaking score in under a minute.' },
      { title: 'Practise a little every day', body: 'Ten minutes is enough. Polyngual brings back what you got wrong until you get it right.' },
    ],
  },
  pricing: {
    eyebrow: 'Plans',
    title: 'Choose how fast you want to go.',
    intro: 'Every course plan starts with a free week. Pay monthly, or save with a longer plan. Only want to talk? Take the tutor on its own.',
    recommended: 'Recommended',
    perMonth: 'a month',
    durations: { 1: 'Monthly', 3: '3 months', 6: '6 months' },
    billed: (total, months) => `${total} every ${months} months`,
    save: (percent) => `save ${percent}%`,
    tiers: {
      essential: {
        name: 'Essential',
        tagline: 'The full course, the voice tutor and the local news.',
        perks: ['The full Spanish course', 'Voice tutor: up to 15 minutes a day', 'Your town’s news every morning', 'Stories, vocabulary and your progress map'],
      },
      intensive: {
        name: 'Tutor Intensive',
        tagline: 'For people who want to speak Spanish fast.',
        perks: ['Everything in Essential', 'Voice or video tutor: up to 30 minutes a day', 'A personal study plan, with check-ins from your coach', 'Priority support: answers the same day'],
      },
      couple: {
        name: 'Couples',
        tagline: 'Essential for two, with one payment.',
        perks: ['Two learners, each with their own course and progress', 'Learn together, practise together'],
      },
    },
    tutorOnly: {
      name: 'Tutor only',
      badge: 'New',
      tagline: 'Just the conversations: the video tutor, face to face, without the course.',
      lead: '10 minutes every weekday',
      tenHours: '10 hours a month',
      tenHoursNote: 'about 30 minutes every weekday',
      payg: 'Or pay as you go',
      minutes: (minutes) => `${minutes} min`,
      perks: ['Face-to-face video tutor', 'Gentle corrections, with a short reason in your language', 'Remembers your mistakes and brings them back', 'Call dropped? Carry on within 24 hours'],
      cta: 'Start with the tutor',
      note: 'Sign up free, then choose your tutor time in the app, on your plan page.',
    },
    cta: 'Start your free week',
    trialNote: 'Choose your plan inside the app after your free week.',
    vat: 'Prices in euros, VAT included. Cancel at any time.',
  },
  guarantee: {
    title: 'Our 90-day guarantee',
    body: 'In 90 days you’ll handle the market, the doctor and your neighbours in Spanish. After 90 days on a paid plan, take our test: if you don’t pass, your next 90 days are free.',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'I am a complete beginner. Is this for me?', a: 'Yes. The course starts from your very first words. If you already know the basics, a short check places you further along.' },
      { q: 'Is it Spanish from Spain or from Latin America?', a: 'Spain, with an Andalusian touch: the Spanish you hear every day on the Costa del Sol.' },
      { q: 'Is there a real teacher?', a: 'The voice tutor is AI and is there whenever you are. On Tutor Intensive you also get a personal study plan and regular check-ins from your coach.' },
      { q: 'How does the free week work?', a: 'You get 7 days of everything, with no card. Choose a plan only if you want to keep going.' },
      { q: 'Can I cancel?', a: 'Yes, at any time from your plan page. You keep access until the end of the period you paid for, and you can withdraw within 14 days of your first payment for a full refund.' },
      { q: 'Can my partner and I learn together?', a: 'Yes. The couples plan gives you two learners with one payment, each with their own course and progress.' },
      { q: 'Do I need to install anything?', a: 'No. Polyngual works in the browser on your phone, tablet or computer.' },
      { q: 'Can I have just the tutor?', a: 'Yes. Tutor only gives you the video tutor without the course: 10 minutes every weekday, 10 hours a month, or packs of minutes when you want them. Sign up free and choose it on your plan page.' },
    ],
  },
  final: {
    title: 'Your neighbours are waiting to talk to you.',
    sub: 'Start today, free for 7 days.',
    cta: 'Start your free week',
  },
  footer: { privacy: 'Privacy', terms: 'Terms of use', rights: 'Polyngual. All rights reserved.' },
};
