import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { en } from '../content/spanish/en.ts';
import { de } from '../content/spanish/de.ts';
import { da } from '../content/spanish/da.ts';
import { sv } from '../content/spanish/sv.ts';
import { no } from '../content/spanish/no.ts';
import { nl } from '../content/spanish/nl.ts';
import { fi } from '../content/spanish/fi.ts';
import { euro, monthsOf, NEW_YEAR_OFFER, newYearOfferOn, offerCents, perMonthCents, PRICES, savingPercent, SPANISH_LANGS, spanishAlternates, spanishPath, spanishSignupHref, TUTOR_PACKS, TUTOR_PLAN } from './spanish.ts';

test('prices match the app: Tutor €9.99 (monthly only), Essential from €50, Couples from €80, no €100 plan', () => {
  assert.deepEqual(monthsOf('tutor'), [1]);
  assert.equal(perMonthCents('tutor', 1), 999);
  assert.equal(euro(999, 'en'), '€9.99');
  assert.match(euro(999, 'de'), /^9,99\s€$/);
  assert.deepEqual(monthsOf('essential').map((m) => perMonthCents('essential', m)), [5000, 4500, 4250]);
  assert.deepEqual(monthsOf('couple').map((m) => perMonthCents('couple', m)), [8000, 7000, 6650]);
  // Savings are rounded down, never overstated: 12.5% → 12, 16.9% → 16.
  assert.deepEqual(monthsOf('essential').map((m) => savingPercent('essential', m)), [0, 10, 15]);
  assert.deepEqual(monthsOf('couple').map((m) => savingPercent('couple', m)), [0, 12, 16]);
  assert.deepEqual(Object.keys(PRICES).sort(), ['couple', 'essential', 'tutor']);
});

test('the Tutor plan matches the app: 10 video-tutor minutes a month, then packs of 10, 20 or 30 minutes', () => {
  assert.deepEqual(TUTOR_PLAN, { minutes: 10, conversationMinutes: 5 });
  assert.deepEqual(TUTOR_PACKS.map((pack) => [pack.minutes, euro(pack.cents, 'en')]), [[10, '€6.99'], [20, '€11.99'], [30, '€16.99']]);
});

test('formats euros per language', () => {
  assert.equal(euro(4250, 'en'), '€42.50');
  assert.match(euro(5000, 'de'), /^50\s€$/);
  assert.match(euro(10000, 'sv'), /^100\s€$/);
  assert.match(euro(4250, 'fi'), /^42,50\s€$/);
});

test('paths, hreflang and app links', () => {
  assert.equal(spanishPath('en'), '/spanish');
  assert.equal(spanishPath('da'), '/spanish/da');
  assert.equal(spanishAlternates().nb, '/spanish/no');
  assert.equal(spanishAlternates().fi, '/spanish/fi');
  const de = new URL(spanishSignupHref('de', 'hero'));
  assert.equal(de.searchParams.get('lang'), 'de');
  assert.equal(de.searchParams.get('course'), 'es');
  assert.equal(new URL(spanishSignupHref('sv', 'hero')).searchParams.get('lang'), 'sv');
  assert.equal(new URL(spanishSignupHref('fi', 'hero')).searchParams.get('lang'), 'fi');
  assert.equal(new URL(spanishSignupHref('nl', 'hero')).searchParams.get('lang'), 'en');
});

test('every language has its share cards (/spanish and the tutor page)', () => {
  for (const lang of SPANISH_LANGS) assert.ok(existsSync(new URL(`../../public/og-spanish-${lang}.png`, import.meta.url)), lang);
  for (const lang of SPANISH_LANGS) assert.ok(existsSync(new URL(`../../public/og-spanish-tutor-${lang}.png`, import.meta.url)), `tutor ${lang}`);
});

test('the examples show meanings and hints in the language the app gives that visitor', () => {
  // The app has no Dutch or Norwegian yet: those visitors see English meanings, so the page must not show theirs.
  for (const t of [en, de, da, sv, no, nl, fi]) {
    const appLang = new URL(spanishSignupHref(t.lang, 'hero')).searchParams.get('lang');
    if (appLang === t.lang) {
      assert.equal(t.meaningsLang, undefined, t.lang);
      continue;
    }
    assert.equal(t.meaningsLang, appLang, t.lang);
    assert.equal(t.news.tapMeaning, en.news.tapMeaning, t.lang);
    assert.equal(t.tutor.card.stall, en.tutor.card.stall, t.lang);
  }
});

test('the Finnish pages call the voice tutor one thing: puhetuutori, as the app does', () => {
  for (const file of ['../content/spanish/fi.ts', '../content/spanish/tutor/fi.ts']) {
    assert.doesNotMatch(readFileSync(new URL(file, import.meta.url), 'utf8'), /[Ää]änituutor/, file);
  }
});

test('the New Year price matches the live Stripe coupon NEWYEAR2027 and its code HOLA2027', () => {
  assert.equal(NEW_YEAR_OFFER.code, 'HOLA2027');
  assert.equal(NEW_YEAR_OFFER.percentOff, 40);
  assert.equal(NEW_YEAR_OFFER.places, 50);
  // 31 January 2027 at 23:59:59 in Madrid (CET, UTC+1): Stripe's redeem_by 1801436399.
  assert.equal(Date.parse(NEW_YEAR_OFFER.endsAt) / 1000, 1801436399);
  assert.deepEqual([...NEW_YEAR_OFFER.tiers], ['essential', 'couple']);
  assert.equal(offerCents(PRICES.essential[1] ?? 0), 3000);
  assert.equal(offerCents(PRICES.couple[1] ?? 0), 4800);
  assert.equal(newYearOfferOn(new Date('2026-12-15T12:00:00Z')), true);
  assert.equal(newYearOfferOn(new Date('2027-01-31T22:59:59Z')), true);
  assert.equal(newYearOfferOn(new Date('2027-01-31T23:00:00Z')), false);
});

test('every language tells the New Year price the same way: the percent, both prices, the code, 50 places, 31 January 2027', () => {
  for (const t of [en, de, da, sv, no, nl, fi]) {
    const essential = euro(offerCents(PRICES.essential[1] ?? 0), t.lang);
    const couple = euro(offerCents(PRICES.couple[1] ?? 0), t.lang);
    assert.match(t.offer.pill(40), /40/, t.lang);
    assert.match(t.offer.pill(40), /31/, t.lang);
    assert.match(t.offer.title(40), /40/, t.lang);
    const body = t.offer.body(essential, couple, 50);
    assert.ok(body.includes(essential) && body.includes(couple) && body.includes('50') && body.includes('31'), t.lang);
    assert.ok(t.offer.card(essential, 'HOLA2027').includes('HOLA2027'), t.lang);
    assert.ok(t.offer.terms(50).includes('50') && t.offer.terms(50).includes('2027'), t.lang);
    // The offer is for Essential and Couples only, by the names each page gives them.
    assert.ok(body.includes(t.pricing.tiers.essential.name) && body.includes(t.pricing.tiers.couple.name), t.lang);
    assert.ok(!body.includes(t.pricing.tiers.tutor.name), t.lang);
  }
});
