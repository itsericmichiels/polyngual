import type { Months, SpanishLang, Tier } from '@/lib/spanish';

// The Spanish landing page's words, one file per language (en.ts is the original). The Spanish in the examples is the
// same in every language and lives in SpanishPage.tsx (the news story) and examples.ts (the tutor conversation); these
// files hold only what is said in the visitor's own language.
export type SpanishPageContent = {
  lang: SpanishLang;
  /** The <html lang> value. */
  htmlLang: string;
  /**
   * The language the app shows word meanings and the tutor's hints in, where it is not the page's own: the app has no
   * Dutch or Norwegian yet, so those visitors get English, and the examples' tapMeaning and tutor.card.stall say so.
   */
  meaningsLang?: string;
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
    /** "ayuntamiento" as the app shows it to this visitor: in meaningsLang where that is set. */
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
      /** "puesto" as the tutor's hint gives it to this visitor: in meaningsLang where that is set. */
      stall: string;
      /** The strip of words the tutor brought back from earlier conversations. */
      memory: string;
    };
    /** The link down to the Tutor plan. */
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
    /** The Tutor plan's monthly allowance, in place of the longer lengths the other plans have:
     *  "10 minutes a month with the video tutor, in 5-minute conversations". Numbers: TUTOR_PLAN in lib/spanish.ts. */
    tutorAllowance: (minutes: number, conversationMinutes: number) => string;
    /** The minute packs, under the allowance: "More minutes when you want them: 10 for €6.99, …". `packs` is
     *  TUTOR_PACKS in lib/spanish.ts, with each price formatted. */
    tutorPacks: (packs: { minutes: number; price: string }[]) => string;
    cta: string;
    trialNote: string;
    vat: string;
  };
  /**
   * The New Year price (NEW_YEAR_OFFER in lib/spanish.ts), shown until it ends: a line in the hero, a panel above the
   * plans and the discounted monthly price on the Essential and Couples cards. Prices come formatted.
   */
  offer: {
    /** The hero's line, a link down to the panel. */
    pill: (percent: number) => string;
    badge: string;
    title: (percent: number) => string;
    body: (essential: string, couple: string, places: number) => string;
    codeLabel: string;
    /** Under the price on Essential and Couples: "€30 a month with HOLA2027". */
    card: (price: string, code: string) => string;
    terms: (places: number) => string;
  };
  /** The 90-day guarantee, in the app's exact conditions; `plans` says which plans carry it (not the Tutor plan). */
  guarantee: { title: string; body: string; plans: string };
  /** Shown where the app does not speak the page's language yet. */
  appLanguageNote?: string;
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; sub: string; cta: string };
  footer: { privacy: string; terms: string; rights: string };
};
