import type { Months, SpanishLang, Tier } from '@/lib/spanish';

// The Spanish landing page's words, one file per language (en.ts is the original). The Spanish in the examples (the
// news story, the tutor conversation) is the same in every language and lives in SpanishPage.tsx; these files hold
// only what is said in the visitor's own language.
export type SpanishPageContent = {
  lang: SpanishLang;
  /** The <html lang> value. */
  htmlLang: string;
  meta: { title: string; description: string };
  /** The header: the call to action, the in-page links (desktop) and the language list's label. */
  nav: { cta: string; languages: string; news: string; tutor: string; plans: string };
  hero: { eyebrow: string; title: string; sub: string; cta: string; note: string };
  /** "2027 is the best time to learn Spanish" (Eric, 2026-11-15). */
  year: { eyebrow: string; title: string; body: string; points: { title: string; body: string }[] };
  features: { eyebrow: string; title: string; intro: string; items: { title: string; body: string }[] };
  /** The local news, the page's first feature (Eric, 2026-12-08): an example story as the app shows it, and how it works. */
  news: {
    eyebrow: string;
    title: string;
    body: string;
    /** "Example", on both example cards. */
    label: string;
    today: string;
    /** The town list's label, for screen readers. */
    towns: string;
    learningLabel: string;
    reviewLabel: string;
    /** "Tap any word", above the tapped word's meaning. */
    tapLabel: string;
    /** "ayuntamiento" in this language. */
    tapMeaning: string;
    listen: string;
    readBy: string;
    questions: string;
    talk: string;
    points: { title: string; body: string }[];
  };
  /** The tutor, the page's second feature (Eric, 2026-12-08): an example conversation and what the tutor does. */
  tutor: {
    eyebrow: string;
    title: string;
    body: string;
    points: { title: string; body: string }[];
    card: {
      /** "your neighbour", under Lucía's Spanish role. */
      role: string;
      /** "You", for screen readers on the learner's lines. */
      you: string;
      /** "Hint" */
      hint: string;
      /** "puesto" in this language. */
      stall: string;
      /** The strip of words the tutor brought back from earlier conversations. */
      memory: string;
    };
    /** The link down to the Tutor only plan. */
    onlyLink: string;
  };
  steps: { title: string; items: { title: string; body: string }[] };
  pricing: {
    eyebrow: string;
    title: string;
    intro: string;
    recommended: string;
    perMonth: string;
    durations: Record<Months, string>;
    /** "€135 every 3 months" */
    billed: (total: string, months: Months) => string;
    save: (percent: number) => string;
    tiers: Record<Tier, { name: string; tagline: string; perks: string[] }>;
    /** The video tutor on its own, without the course (Eric, 2026-12-08). Prices: TUTOR_ONLY in lib/spanish.ts. */
    tutorOnly: {
      name: string;
      badge: string;
      tagline: string;
      /** What the headline price buys: "10 minutes every weekday". */
      lead: string;
      tenHours: string;
      tenHoursNote: string;
      payg: string;
      /** "10 min" */
      minutes: (minutes: number) => string;
      perks: string[];
      cta: string;
      note: string;
    };
    cta: string;
    trialNote: string;
    vat: string;
  };
  guarantee: { title: string; body: string };
  /** Shown where the app does not speak the page's language yet. */
  appLanguageNote?: string;
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; sub: string; cta: string };
  footer: { privacy: string; terms: string; rights: string };
};
