import Image from 'next/image';
import Link from 'next/link';
import { CHAT } from '@/content/spanish/examples';
import type { SpanishPageContent } from '@/content/spanish/types';
import type { TutorPageContent } from '@/content/spanish/tutor/types';
import { euro, PRICES, spanishPath, spanishSignupHref, TUTOR_PACKS, TUTOR_PLAN, tutorPath } from '@/lib/spanish';
import { RevealObserver } from '@/components/RevealObserver';
import { spanishDisplay, spanishText } from '@/lib/spanish-fonts';
import { SpanishCta } from './SpanishCta';
import { Arrow, Check, List, Points, RisingTitle, SpanishFooter, TutorChat } from './SpanishPage';
import '@/app/spanish.css';

// The Polyngual Tutor's own landing page (polyngual.app/spanish/tutor and /spanish/<lang>/tutor; Eric, 2026-12-10): the
// Spain-Spanish video tutor on its own, the €9.99 Tutor plan. Same paper, ink and flag as the Spanish page, whose words
// it reuses where they already say the right thing (`s`); the tutor's own words are `t`. The hero puts the promise
// beside the example conversation, then: the scenes, how a conversation goes, the memory, the one plan, questions.
// Every button goes to the app's sign-up (the free week, with the voice tutor); the Tutor plan is chosen in the app.

/** The Spanish example on the memory card: what a learner told the tutor, as the app's memory page lists it. */
const REMEMBERED = { appointment: 'Cita con la Dra. Ruiz', book: 'La sombra del viento' };

function Lock() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden focusable="false" className="t-lock">
      <rect x="3" y="7" width="10" height="7" rx="1.8" fill="currentColor" />
      <path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TutorPage({ s, t }: { s: SpanishPageContent; t: TutorPageContent }) {
  const { lang } = s;
  const href = (placement: string) => spanishSignupHref(lang, `tutor-${placement}`);
  const price = euro(PRICES.tutor[1] ?? 0, lang);
  const plan = s.pricing.tiers.tutor;
  const packs = s.pricing.tutorPacks(TUTOR_PACKS.map((pack) => ({ minutes: pack.minutes, price: euro(pack.cents, lang) })));
  // The tutor's questions first, then three of the Spanish page's that hold for the tutor as they are (the same order
  // in every language: Spain or Latin America, cancelling, installing).
  const faq = [
    { q: t.faq.realQ, a: t.faq.realA },
    { q: t.faq.freeQ, a: t.faq.freeA },
    { q: t.faq.minutesQ, a: `${packs} ${t.faq.minutesA(TUTOR_PLAN.minutes)}` },
    s.faq.items[1],
    { q: t.faq.moreQ, a: t.faq.moreA },
    s.faq.items[4],
    s.faq.items[6],
  ].filter((item): item is { q: string; a: string } => Boolean(item));

  return (
    <div className={`s-page ${spanishDisplay.variable} ${spanishText.variable}`}>
      <RevealObserver />

      <header className="s-top shell">
        <Link href={tutorPath(lang)} className="s-logo" aria-label="Polyngual">
          <Image src="/polyngual-wordmark-dark.png" alt="Polyngual" width={900} height={204} sizes="124px" priority />
        </Link>
        <nav className="s-nav" aria-label="Polyngual Tutor">
          <a href="#how">{t.nav.how}</a>
          <a href="#memory">{t.nav.memory}</a>
          <a href="#price">{t.nav.price}</a>
        </nav>
        <SpanishCta href={href('header')} label={s.nav.cta} lang={lang} placement="tutor-header" className="btn s-btn-quiet" />
      </header>

      <main>
        {/* The promise beside the example conversation: the left column of type is never beside an empty half. */}
        <section className="t-hero shell" aria-labelledby="hero-title">
          <div className="t-hero-copy">
            <p className="s-eyebrow t-hero-eyebrow">{t.hero.eyebrow}</p>
            <h1 id="hero-title" className="s-hero-title t-hero-title" aria-label={t.hero.title}>
              <span aria-hidden>
                <RisingTitle text={t.hero.title} />
              </span>
            </h1>
            <p className="s-lede s-hero-sub">{t.hero.sub}</p>
            <div className="s-hero-actions t-hero-actions">
              <SpanishCta href={href('hero')} label={s.pricing.cta} lang={lang} placement="tutor-hero" className="btn s-btn" arrow />
            </div>
            <p className="s-hero-note t-hero-note">{t.hero.note(price)}</p>
          </div>
          <div className="t-hero-card">
            <TutorChat t={s} />
          </div>
        </section>

        {/* The scenes: what the tutor plays, with the Spanish page's first three tutor points. */}
        <section className="s-section shell" aria-labelledby="people-title">
          <div className="s-head" data-reveal>
            <p className="s-eyebrow">{t.people.eyebrow}</p>
            <h2 id="people-title">{t.people.title}</h2>
            <p className="s-lede">{t.people.body}</p>
          </div>
          <List items={s.tutor.points.slice(0, 3)} label={t.people.title} numbered={false} />
        </section>

        <section className="s-section shell" id="how" aria-labelledby="how-title">
          <div className="s-head" data-reveal>
            <p className="s-eyebrow">{t.how.eyebrow}</p>
            <h2 id="how-title">{t.how.title}</h2>
            <p className="s-lede">{t.how.body}</p>
          </div>
          <Points items={t.how.steps} label={t.how.title} />
        </section>

        {/* The memory: what it keeps and that the learner decides, beside the app's memory page. */}
        <section className="s-section shell" id="memory" aria-labelledby="memory-title">
          <div className="s-tutor">
            <div className="s-tutor-copy">
              <div className="s-head" data-reveal>
                <p className="s-eyebrow">{t.memory.eyebrow}</p>
                <h2 id="memory-title">{t.memory.title}</h2>
                <p className="s-lede">{t.memory.body}</p>
              </div>
              <List items={t.memory.points} label={t.memory.title} numbered={false} />
            </div>
            <figure className="t-memory" data-reveal>
              <figcaption className="t-memory-title">{t.memory.card.title}</figcaption>
              <ul className="t-memory-list">
                <li>
                  <span className="t-kind">{t.memory.card.comingUp}</span>
                  <strong lang="es">{REMEMBERED.appointment}</strong>
                  <small>{t.memory.card.when}</small>
                </li>
                <li>
                  <span className="t-kind">{t.memory.card.book}</span>
                  <strong lang="es">{REMEMBERED.book}</strong>
                </li>
                <li>
                  <span className="t-kind">{s.tutor.card.memory}</span>
                  <ul className="t-chips" lang="es">
                    {CHAT.remembered.map((word) => (
                      <li key={word}>{word}</li>
                    ))}
                  </ul>
                </li>
              </ul>
              <p className="t-memory-foot">
                <Lock />
                {t.memory.card.control}
              </p>
            </figure>
          </div>
        </section>

        {/* One plan: the Tutor plan's card as the Spanish page shows it, and the way to the other plans. */}
        <section className="s-section shell" id="price" aria-labelledby="price-title">
          <div className="s-tutor t-price">
            <div className="s-tutor-copy">
              <div className="s-head" data-reveal>
                <p className="s-eyebrow">{t.price.eyebrow}</p>
                <h2 id="price-title">{t.price.title}</h2>
                <p className="s-lede">{t.price.intro}</p>
              </div>
              <a href={`${spanishPath(lang)}#plans`} className="s-textlink">
                {t.price.allPlans}
                <Arrow />
              </a>
            </div>
            <div className="s-plan t-plan" data-reveal>
              <div className="s-plan-top">
                <h3>{plan.name}</h3>
              </div>
              <p className="s-plan-tagline">{plan.tagline}</p>
              <p className="s-plan-price">
                <strong>{price}</strong> <span>{s.pricing.perMonth}</span>
              </p>
              <div className="s-plan-allowance">
                <p>{s.pricing.tutorAllowance(TUTOR_PLAN.minutes, TUTOR_PLAN.conversationMinutes)}</p>
                <p className="s-plan-packs">{packs}</p>
              </div>
              <ul className="s-plan-perks">
                {plan.perks.map((perk) => (
                  <li key={perk}>
                    <Check />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <SpanishCta href={href('plan')} label={s.pricing.cta} lang={lang} placement="tutor-plan" className="btn s-btn s-plan-cta" />
            </div>
          </div>
          <p className="s-fine">
            {s.pricing.trialNote} {s.pricing.vat}
          </p>
          {s.appLanguageNote ? <p className="s-fine">{s.appLanguageNote}</p> : null}
        </section>

        <section className="s-section shell s-faq" aria-labelledby="faq-title">
          <div className="s-head" data-reveal>
            <h2 id="faq-title">{s.faq.title}</h2>
          </div>
          <div className="s-faq-list">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <span className="s-plus" aria-hidden />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="s-final shell" aria-labelledby="final-title">
          <div className="s-final-inner" data-reveal>
            <h2 id="final-title">{t.final.title}</h2>
            <p className="s-lede">{s.final.sub}</p>
            <SpanishCta href={href('final')} label={s.final.cta} lang={lang} placement="tutor-final" className="btn s-btn" arrow />
          </div>
        </section>
      </main>

      <SpanishFooter t={s} pathFor={tutorPath} />
    </div>
  );
}
