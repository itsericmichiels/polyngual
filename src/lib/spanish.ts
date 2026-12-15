// Polyngual Spanish (Spain): the landing page's languages, prices and app links.
// Prices mirror the app's plans (repo exitohire-ai, apps/web/src/lib/polyngual/billing.ts and tutor-plan.ts):
// change both together. Since 2026-12-08 (Eric): Essential €50, Couples €80, and the €9.99 Tutor plan, the voice
// tutor on its own; Tutor Intensive (€100) is gone. No 12-month plans (2026-11-16).

import { appUrl } from './site.ts';

export const SPANISH_LANGS = ['en', 'de', 'da', 'sv', 'no', 'nl', 'fi'] as const;
export type SpanishLang = (typeof SPANISH_LANGS)[number];

export const SPANISH_LANG_NAMES: Record<SpanishLang, string> = {
  en: 'English',
  de: 'Deutsch',
  da: 'Dansk',
  sv: 'Svenska',
  no: 'Norsk',
  nl: 'Nederlands',
  fi: 'Suomi',
};

/** The page's path: /spanish in English, /spanish/<lang> for the others. */
export const spanishPath = (lang: SpanishLang) => (lang === 'en' ? '/spanish' : `/spanish/${lang}`);

export const isSpanishLang = (value: string): value is SpanishLang => (SPANISH_LANGS as readonly string[]).includes(value);

/** The tutor's own page (Eric, 2026-12-10): /spanish/tutor in English, /spanish/<lang>/tutor for the others. */
export const tutorPath = (lang: SpanishLang) => `${spanishPath(lang)}/tutor`;

export function spanishAlternates(): Record<string, string> {
  return {
    ...Object.fromEntries(SPANISH_LANGS.map((lang) => [lang === 'no' ? 'nb' : lang, spanishPath(lang)])),
    'x-default': spanishPath('en'),
  };
}

export function tutorAlternates(): Record<string, string> {
  return {
    ...Object.fromEntries(SPANISH_LANGS.map((lang) => [lang === 'no' ? 'nb' : lang, tutorPath(lang)])),
    'x-default': tutorPath('en'),
  };
}

export type Months = 1 | 3 | 6;
/** In the order the plans page shows them: the Tutor plan, Essential (recommended) in the middle, then Couples. */
export type Tier = 'tutor' | 'essential' | 'couple';

/** Euro cents, VAT included, by tier and length. */
export const PRICES: Record<Tier, Partial<Record<Months, number>>> = {
  tutor: { 1: 999 },
  essential: { 1: 5000, 3: 13500, 6: 25500 },
  couple: { 1: 8000, 3: 21000, 6: 39900 },
};

/** What the €9.99 Tutor plan gives each billing month: this many minutes with the video tutor, in conversations of
 *  `conversationMinutes` (the app's TUTOR_PLAN_MONTHLY_MINUTES and TUTOR_PLAN_MINUTES, exitohire-ai
 *  apps/web/src/lib/polyngual/tutor-plan.ts). */
export const TUTOR_PLAN = { minutes: 10, conversationMinutes: 5 } as const;

/** The minute packs a Tutor plan learner can buy once the month's minutes are used: one-off payments, and the minutes
 *  do not expire (the app's TUTOR_PACKS, exitohire-ai apps/web/src/lib/polyngual/tutor-packs.ts). */
export const TUTOR_PACKS = [
  { minutes: 10, cents: 699 },
  { minutes: 20, cents: 1199 },
  { minutes: 30, cents: 1699 },
] as const;

/** The New Year price (Eric, 2026-12-15; he did not want it called a founding-member price): 40% off Essential and
 *  Couples for as long as the plan stays active, with the code HOLA2027, for the first 50 people, until 31 January 2027
 *  at 23:59 in Madrid. It mirrors the live Stripe coupon NEWYEAR2027 (percent_off 40, duration forever,
 *  max_redemptions 50, redeem_by 2027-01-31T22:59:59Z, on the Essential and Couples products) and its promotion code
 *  HOLA2027 (first-time buyers only): change both together. The page shows it only while `newYearOfferOn()`; its routes
 *  revalidate hourly, so it comes off by itself when it ends. */
export const NEW_YEAR_OFFER = {
  code: 'HOLA2027',
  percentOff: 40,
  places: 50,
  endsAt: '2027-01-31T22:59:59Z',
  tiers: ['essential', 'couple'] as readonly Tier[],
} as const;

export const newYearOfferOn = (now: Date = new Date()) => now.getTime() <= Date.parse(NEW_YEAR_OFFER.endsAt);

/** A price with the New Year discount, in euro cents, as Stripe charges it (rounded to the cent). */
export const offerCents = (cents: number) => Math.round((cents * (100 - NEW_YEAR_OFFER.percentOff)) / 100);

export const monthsOf = (tier: Tier) => (Object.keys(PRICES[tier]).map(Number) as Months[]).sort((a, b) => a - b);
export const perMonthCents = (tier: Tier, months: Months) => Math.round((PRICES[tier][months] ?? 0) / months);
/** The saving against the monthly price over as many months, in whole percent, rounded down so it is never
 *  overstated (€210 instead of 3 × €80 is 12.5%, shown as 12%). */
export const savingPercent = (tier: Tier, months: Months) =>
  Math.floor((1 - (PRICES[tier][months] ?? 0) / ((PRICES[tier][1] ?? 1) * months)) * 100 + 1e-9);

const NUMBER_LOCALE: Record<SpanishLang, string> = { en: 'en-IE', de: 'de-DE', da: 'da-DK', sv: 'sv-SE', no: 'nb-NO', nl: 'nl-NL', fi: 'fi-FI' };

/** "€42.50" / "42,50 €"; whole euros without decimals. */
export function euro(cents: number, lang: SpanishLang): string {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat(NUMBER_LOCALE[lang], {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(cents / 100);
}

// The app speaks English, Spanish, German, Danish, Swedish and Finnish (the last two since 2026-11-17); Norwegian and
// Dutch visitors start in English.
const APP_LANG: Record<SpanishLang, 'en' | 'de' | 'da' | 'sv' | 'fi'> = { en: 'en', de: 'de', da: 'da', sv: 'sv', no: 'en', nl: 'en', fi: 'fi' };

/** The app's sign-up, in the visitor's language where the app has it, tagged with where the click came from. */
export function spanishSignupHref(lang: SpanishLang, placement: string): string {
  const url = new URL(`${appUrl() ?? 'https://learn.polyngual.app'}/alumno`);
  url.searchParams.set('lang', APP_LANG[lang]);
  url.searchParams.set('course', 'es');
  url.searchParams.set('utm_source', 'polyngual');
  url.searchParams.set('utm_medium', 'spanish_page');
  url.searchParams.set('utm_campaign', `spanish-${placement}-${lang}`);
  return url.toString();
}
