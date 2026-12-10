// The tutor's own landing page (polyngual.app/spanish/tutor and /spanish/<lang>/tutor; Eric, 2026-12-10): the
// Polyngual Tutor, the Spain-Spanish video tutor sold on its own as the €9.99 Tutor plan. One file per language, like
// the Spanish page's words (../<lang>.ts), which this page also reuses: the tutor's points and example card, the Tutor
// plan's name, perks, allowance and minute packs, the button, three of the questions and the footer.
//
// What the copy may promise, as the app has it (exitohire-ai apps/web/src/lib/polyngual/tutor-plan.ts and
// lib/polyngual/memory): the free week has the voice tutor, not the video one; the Tutor plan has 10 minutes a month
// with the video tutor, in 5-minute conversations, and minute packs after that; the tutor remembers what the learner
// slipped on and what they tell it, asks the day after an appointment how it went, and the learner can see, delete
// or pause all of it. The 90-day guarantee is not on the Tutor plan, so this page does not mention it.
export type TutorPageContent = {
  meta: { title: string; description: string };
  nav: { how: string; memory: string; price: string };
  hero: {
    eyebrow: string;
    title: string;
    sub: string;
    /** Under the button: the free week (voice tutor) and the plan's price. */
    note: (price: string) => string;
  };
  /** The scenes, with the Spanish page's first three tutor points under them. */
  people: { eyebrow: string; title: string; body: string };
  how: { eyebrow: string; title: string; body: string; steps: { title: string; body: string }[] };
  memory: {
    eyebrow: string;
    title: string;
    body: string;
    points: { title: string; body: string }[];
    /** The example of the app's "What your tutor remembers" page. */
    card: { title: string; comingUp: string; book: string; when: string; control: string };
  };
  price: { eyebrow: string; title: string; intro: string; allPlans: string };
  faq: {
    realQ: string;
    realA: string;
    freeQ: string;
    freeA: string;
    minutesQ: string;
    /** After the minute packs' sentence (the Spanish page's `pricing.tutorPacks`). */
    minutesA: (minutes: number) => string;
    moreQ: string;
    moreA: string;
  };
  final: { title: string };
};
