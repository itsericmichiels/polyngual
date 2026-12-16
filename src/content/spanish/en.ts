import type { SpanishPageContent } from './types';

export const en: SpanishPageContent = {
  lang: 'en',
  htmlLang: 'en',
  meta: {
    title: 'Polyngual Spanish | Speak Spanish for your life in Spain',
    description:
      'Spanish from Spain for people who live in Spain, from the Costa del Sol to Madrid, Barcelona, Sevilla and Valencia: a course built around the market, the doctor and the town hall, an AI voice tutor, and local news every morning. 7 days free.',
  },
  nav: { cta: 'Start free', languages: 'Language', news: 'News', tutor: 'Tutor', plans: 'Plans' },
  hero: {
    eyebrow: 'Spanish from Spain, for everyone who lives here',
    title: 'You live in Spain. Now live it in Spanish.',
    sub: 'Local news every morning, at your level. A tutor you can talk to any time, who remembers what you got wrong. And a course built around your life here.',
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
        body: 'The town hall, your builder, the pharmacy, the people next door. Life in Spain opens up when you can talk to it.',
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
    body: 'Every morning Polyngual turns what is happening where you live into short Spanish you can read, with your own words marked. You read about your own street, not about strangers in a textbook.',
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
      { title: 'New every morning', body: 'From the city and town halls of Barcelona, Valencia, Sevilla, Málaga, Marbella and more, in our own words, with a link to the original. Your town not there yet? Tell us when you sign up.' },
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
      { title: 'Help in your own language', body: 'Stuck for a word? You get a hint in your language. Corrections come one at a time, so you keep talking.' },
      { title: 'On every plan', body: 'Up to 15 minutes a day on Essential and Couples. Only want to talk? The Tutor plan is the tutor on its own.' },
    ],
    card: { role: 'your neighbour', you: 'You', hint: 'Hint', stall: 'stall', memory: 'Brought back from last time' },
    onlyLink: 'Only want the tutor? See the Tutor plan',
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
    intro: 'Start with a free week of everything, then choose. Pay monthly, or save with a longer plan. Only want to talk? Take the tutor on its own.',
    recommended: 'Recommended',
    perMonth: 'a month',
    durations: { 1: 'Monthly', 3: '3 months', 6: '6 months' },
    billed: (total, months) => `${total} every ${months} months`,
    save: (percent) => `save ${percent}%`,
    tiers: {
      tutor: {
        name: 'Tutor',
        tagline: 'Just the AI video tutor, for speaking practice.',
        perks: ['The Spain-Spanish video tutor', 'Real scenes: the café, the market, the doctor, the town hall', 'One correction at a time, and words to practise after each talk', 'No course or local news: upgrade to Essential any time'],
      },
      essential: {
        name: 'Essential',
        tagline: 'The full course, the voice tutor and the local news.',
        perks: ['The full Spanish course', 'Voice tutor: up to 15 minutes a day', 'Your town’s news every morning', 'Stories, vocabulary and your progress map'],
      },
      couple: {
        name: 'Couples',
        tagline: 'Essential for two, with one payment.',
        perks: ['Two learners, each with their own course and progress', 'Each with their own voice tutor: up to 15 minutes a day'],
      },
    },
    tutorAllowance: (minutes, conversationMinutes) => `${minutes} minutes a month with the video tutor, in ${conversationMinutes}-minute conversations`,
    tutorPacks: (packs) => `More minutes when you want them: ${packs.map((pack) => `${pack.minutes} for ${pack.price}`).join(', ')}. One-off payments; they don’t expire.`,
    cta: 'Start your free week',
    trialNote: 'Choose your plan inside the app after your free week.',
    vat: 'Prices in euros, VAT included. Cancel at any time.',
  },
  offer: {
    pill: (percent) => `New Year price: ${percent}% off for as long as you stay, until 31 January`,
    badge: 'New Year price',
    title: (percent) => `${percent}% off, for as long as you stay.`,
    body: (essential, couple, places) =>
      `Essential for ${essential} a month and Couples for ${couple}, not just for the first month but for as long as your plan stays active. Choose your plan by 31 January (during your free week is fine) and enter the code at checkout. Only for the first ${places} people.`,
    codeLabel: 'Code',
    card: (price, code) => `${price} a month with ${code}`,
    terms: (places) =>
      `New Year price: on Essential and Couples, for new members. Ends on 31 January 2027 at 23:59, or sooner once ${places} people have used it. The discount stays for as long as your plan stays active.`,
  },
  guarantee: {
    title: 'Our 90-day guarantee',
    body: 'In 90 days you’ll handle the market, the doctor and your neighbours in Spanish. Practise 10 minutes on at least 60 of your first 90 paid days, then take our test: if you don’t pass, your next 90 days are free.',
    plans: 'On Essential and Couples.',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'I am a complete beginner. Is this for me?', a: 'Yes. The course starts from your very first words. If you already know the basics, a short check places you further along.' },
      { q: 'Is it Spanish from Spain or from Latin America?', a: 'Spain: vosotros, Spain’s own everyday words and voices from Spain. You also train your ear for the Andalusian accent you hear in the south.' },
      { q: 'Is there a real teacher?', a: 'No, the voice tutor is AI. That is why it is there whenever you are, day or night.' },
      { q: 'How does the free week work?', a: 'You get 7 days of everything, with no card. Choose a plan only if you want to keep going.' },
      { q: 'Can I cancel?', a: 'Yes, at any time from your plan page. You keep access until the end of the period you paid for, and you can withdraw within 14 days of your first payment for a full refund.' },
      { q: 'Can my partner and I learn together?', a: 'Yes. The couples plan gives you two learners with one payment, each with their own course and progress.' },
      { q: 'Do I need to install anything?', a: 'No. Polyngual works in the browser on your phone, tablet or computer.' },
      { q: 'Can I have just the tutor?', a: 'Yes. The Tutor plan is the video tutor on its own, without the course or the local news. You get minutes every month, and can buy more whenever you want. Start with your free week, then choose it on your plan page. You can move up to Essential at any time.' },
    ],
  },
  final: {
    title: 'Your neighbours are waiting to talk to you.',
    sub: 'Start today, free for 7 days.',
    cta: 'Start your free week',
  },
  footer: { privacy: 'Privacy', terms: 'Terms of use', rights: 'Polyngual. All rights reserved.' },
};
