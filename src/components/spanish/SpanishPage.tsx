import Image from 'next/image';
import Link from 'next/link';
import { CHAT } from '@/content/spanish/examples';
import type { SpanishPageContent } from '@/content/spanish/types';
import { CONTACT_EMAIL, SOCIAL_LINKS, SPANISH_YOUTUBE } from '@/lib/site';
import { SPANISH_LANGS, SPANISH_LANG_NAMES, euro, monthsOf, NEW_YEAR_OFFER, newYearOfferOn, offerCents, perMonthCents, PRICES, savingPercent, spanishPath, spanishSignupHref, TUTOR_PACKS, TUTOR_PLAN, tutorPath, type SpanishLang, type Tier } from '@/lib/spanish';
import { RevealObserver } from '@/components/RevealObserver';
import { spanishDisplay, spanishText } from '@/lib/spanish-fonts';
import { SpanishCta } from './SpanishCta';
import '@/app/spanish.css';

// Polyngual Spanish's landing page (polyngual.app/spanish and /spanish/<lang>), for Northern Europeans who live in
// Spain: first the Costa del Sol (Eric, 2026-11-15), Spain-wide since 2026-12-16. A premium, minimal design (Eric, 2026-11-17, after Emil Kowalski's
// design-engineering notes): paper and ink, hairlines instead of boxes, one dark object (the news card) and one dark
// plan (Essential, the recommended one), the Spanish flag as the accent, one entrance for the hero and one per section, and a news
// card that shows how the highlights work (spanish.css has the motion). Server-rendered; the only client code is the
// tracked CTA and the reveals.
// 2026-12-08 (Eric): the news and the tutor lead the page, right after the hero, each with an example of what the
// learner sees in the app. The plans are the app's three (Eric, 2026-12-08: no €100 Tutor Intensive): the €9.99 Tutor
// plan, the voice tutor on its own, beside Essential and Couples.

/** Tutor, then Essential (recommended) in the middle, then Couples. */
const TIERS: Tier[] = ['tutor', 'essential', 'couple'];
const FEATURED: Tier = 'essential';

export const pad = (n: number) => String(n).padStart(2, '0');

/** The hero title, word by word, each word rising out of its own mask. The delays shrink as the line goes on
 *  (an ease-out over 300ms), so the words arrive as one wave rather than a metronome. */
export function RisingTitle({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  const last = Math.max(words.length - 1, 1);
  return (
    <>
      {words.map((word, i) => {
        const delay = Math.round(300 * (1 - (1 - i / last) ** 2));
        return (
          <span key={`${word}-${i}`}>
            <span className="s-word">
              <span style={{ '--wd': `${delay}ms` } as React.CSSProperties}>{word}</span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        );
      })}
    </>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden focusable="false" className="s-check">
      <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Shield() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden focusable="false" className="s-shield">
      <path d="M12 2.5l7.5 2.8v5.9c0 4.7-3.2 8.8-7.5 10.3-4.3-1.5-7.5-5.6-7.5-10.3V5.3z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.6 12.2l2.4 2.4 4.6-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The examples' Spanish, the same on every language's page. The news story is written the way the app writes its
// stories (A1, the Spanish of Spain, from a town hall's news); the conversation is the tutor's way of helping: a hint
// in the learner's language, then the right word said back in a question.
const STORY = {
  town: 'Fuengirola',
  level: 'A1',
  title: 'El mercadillo de Fuengirola abre este martes con nuevos puestos de fruta y verdura.',
  body: 'El ayuntamiento dice que hay más sitio para aparcar. El mercadillo abre a las nueve y cierra a las dos.',
  tapped: 'ayuntamiento',
};
const TOWNS = ['Barcelona', 'Valencia', 'Sevilla', 'Málaga', 'Marbella', 'Fuengirola'];

type Mark = 'learning' | 'review' | 'tapped';

/** Spanish text with some of its words marked, as the app marks a learner's words in a story. */
function Marked({ text, marks, titles }: { text: string; marks: Map<string, Mark>; titles: Partial<Record<Mark, string>> }) {
  const parts = text.split(new RegExp(`(${[...marks.keys()].join('|')})`));
  return (
    <>
      {parts.map((part, i) => {
        const mark = marks.get(part);
        return mark ? (
          <mark key={i} className={`s-m s-m-${mark}`} title={titles[mark]}>
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

function Play() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden focusable="false">
      <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" fill="currentColor" />
    </svg>
  );
}

function Speaker() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden focusable="false" className="s-speaker">
      <path d="M3.5 7.5h3l4-3.2v11.4l-4-3.2h-3z" fill="currentColor" />
      <path d="M13.4 7.2a4 4 0 0 1 0 5.6M15.6 5a7 7 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Mic() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden focusable="false">
      <rect x="7.2" y="2.5" width="5.6" height="9.5" rx="2.8" fill="currentColor" />
      <path d="M4.8 9.6a5.2 5.2 0 0 0 10.4 0M10 14.8v2.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Bulb() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden focusable="false" className="s-bulb">
      <path d="M10 2.6a5.4 5.4 0 0 0-3.3 9.7c.6.5 1 1.1 1 1.9h4.6c0-.8.4-1.4 1-1.9A5.4 5.4 0 0 0 10 2.6z" fill="currentColor" />
      <path d="M8 16.3h4M8.6 18h2.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="s-arrow" viewBox="0 0 16 16" width="15" height="15" aria-hidden focusable="false">
      <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A list with a hairline above each item: a quiet number (or none), a title and a line. */
export function List({ items, label, numbered = true }: { items: { title: string; body: string }[]; label: string; numbered?: boolean }) {
  return (
    <ol className={`s-list${numbered ? '' : ' s-list-plain'}`} aria-label={label} data-reveal>
      {items.map((item, i) => (
        <li key={item.title}>
          {numbered ? (
            <span className="s-num" aria-hidden>
              {pad(i + 1)}
            </span>
          ) : null}
          <div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Numbered points (the 2027 reasons, the three steps): a hairline, a quiet number, a title and a line. */
export function Points({ items, label }: { items: { title: string; body: string }[]; label: string }) {
  return (
    <ol className="s-points" aria-label={label} data-reveal>
      {items.map((item, i) => (
        <li key={item.title}>
          <span className="s-num" aria-hidden>
            {pad(i + 1)}
          </span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** The example conversation with Lucía (the light card): on the Spanish page beside the tutor's points, on the tutor's
 *  own page in its hero. */
export function TutorChat({ t }: { t: SpanishPageContent }) {
  return (
    <figure className="s-chat" data-reveal>
      <div className="s-chat-top">
        <span className="s-avatar" aria-hidden>
          L
        </span>
        <span className="s-chat-who">
          <strong>{CHAT.name}</strong>
          <small>
            <span lang="es">{CHAT.role}</span> · {t.tutor.card.role}
          </small>
        </span>
        <span className="s-chat-time" aria-hidden>
          <span className="s-live" />
          4:12
        </span>
      </div>
      <ol className="s-chat-lines">
        <li className="s-bubble s-bubble-tutor">
          <span className="sr-only">{CHAT.name}: </span>
          <span lang="es">{CHAT.opening}</span>
        </li>
        <li className="s-bubble s-bubble-you">
          <span className="sr-only">{t.tutor.card.you}: </span>
          <span lang="es">{CHAT.reply}</span>
        </li>
        <li className="s-hint">
          <Bulb />
          <strong>{t.tutor.card.hint}</strong>
          <span>
            <span lang="es">{CHAT.word}</span> = <span lang={t.meaningsLang}>{t.tutor.card.stall}</span>
          </span>
        </li>
        <li className="s-bubble s-bubble-tutor">
          <span className="sr-only">{CHAT.name}: </span>
          <span lang="es">{CHAT.recast}</span>
        </li>
      </ol>
      <div className="s-memory">
        <p>{t.tutor.card.memory}</p>
        <ul lang="es">
          {CHAT.remembered.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
      </div>
      <figcaption className="s-chat-cap">{t.news.label}</figcaption>
    </figure>
  );
}

/** The footer: contact, the page in every language (`pathFor` gives each language's address), the legal pages. */
export function SpanishFooter({ t, pathFor }: { t: SpanishPageContent; pathFor: (lang: SpanishLang) => string }) {
  const { lang } = t;
  return (
    <footer className="s-footer shell">
      <div className="s-footer-brand">
        <Image src="/polyngual-wordmark-dark.png" alt="Polyngual" width={900} height={204} sizes="104px" className="s-footer-logo" />
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </div>
      <nav aria-label={t.nav.languages}>
        <ul className="s-footer-langs">
          {SPANISH_LANGS.map((other) => (
            <li key={other}>
              <Link href={pathFor(other)} hrefLang={other === 'no' ? 'nb' : other} aria-current={other === lang ? 'page' : undefined}>
                {SPANISH_LANG_NAMES[other]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="s-footer-links">
        <li>
          <Link href="/en/privacy">{t.footer.privacy}</Link>
        </li>
        <li>
          <Link href="/en/terms">{t.footer.terms}</Link>
        </li>
        {SOCIAL_LINKS.map((social) => (
          <li key={social.label}>
            <a href={social.label === 'YouTube' ? SPANISH_YOUTUBE : social.href} rel="noopener">
              {social.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="s-footer-fine">
        © {new Date().getFullYear()} {t.footer.rights}
      </p>
    </footer>
  );
}

export function SpanishPage({ t }: { t: SpanishPageContent }) {
  const { lang } = t;
  const href = (placement: string) => spanishSignupHref(lang, placement);
  const markTitles = { learning: t.news.learningLabel, review: t.news.reviewLabel, tapped: t.news.tapLabel };
  // The New Year price (lib/spanish.ts): read when the page renders, and the routes revalidate hourly.
  const offerOn = newYearOfferOn();

  return (
    <div className={`s-page ${spanishDisplay.variable} ${spanishText.variable}`}>
      <RevealObserver />

      <header className="s-top shell">
        <Link href={spanishPath(lang)} className="s-logo" aria-label="Polyngual">
          <Image src="/polyngual-wordmark-dark.png" alt="Polyngual" width={900} height={204} sizes="124px" priority />
        </Link>
        <nav className="s-nav" aria-label="Polyngual">
          <a href="#news">{t.nav.news}</a>
          <a href="#tutor">{t.nav.tutor}</a>
          <a href="#plans">{t.nav.plans}</a>
        </nav>
        <SpanishCta href={href('header')} label={t.nav.cta} lang={lang} placement="header" className="btn s-btn-quiet" />
      </header>

      <main>
        <section className="s-hero shell" aria-labelledby="hero-title">
          {/* The flag stands in for the eyebrow line (Eric, 2026-11-17); its words stay for screen readers. */}
          <p className="s-hero-flag">
            <span className="sr-only">{t.hero.eyebrow}</span>
          </p>
          <h1 id="hero-title" className="s-hero-title" aria-label={t.hero.title}>
            <span aria-hidden>
              <RisingTitle text={t.hero.title} />
            </span>
          </h1>
          <p className="s-lede s-hero-sub">{t.hero.sub}</p>
          <div className="s-hero-actions">
            <SpanishCta href={href('hero')} label={t.hero.cta} lang={lang} placement="hero" className="btn s-btn" arrow />
            <p className="s-hero-note">{t.hero.note}</p>
          </div>
          {offerOn ? (
            <a href="#offer" className="s-offer-pill">
              <span className="s-offer-dot" aria-hidden />
              {t.offer.pill(NEW_YEAR_OFFER.percentOff)}
            </a>
          ) : null}
          <aside className="s-hero-guarantee" aria-label={t.guarantee.title}>
            <Shield />
            <p>
              <strong>{t.guarantee.title}.</strong> {t.guarantee.body}
            </p>
          </aside>
        </section>

        {/* The news: an example story as the app shows it (the dark object), beside what happens with it. */}
        <section className="s-section shell" id="news" aria-labelledby="news-title">
          <div className="s-head" data-reveal>
            <p className="s-eyebrow">{t.news.eyebrow}</p>
            <h2 id="news-title">{t.news.title}</h2>
            <p className="s-lede">{t.news.body}</p>
          </div>
          <div className="s-news">
            <figure className="s-story" data-reveal>
              <div className="s-story-top">
                <figcaption>
                  {t.news.label} · {t.news.today}
                </figcaption>
                <span className="s-level">{STORY.level}</span>
              </div>
              <ul className="s-towns" aria-label={t.news.towns}>
                {TOWNS.map((town) => (
                  <li key={town} aria-current={town === STORY.town ? 'true' : undefined}>
                    {town}
                  </li>
                ))}
              </ul>
              <p lang="es" className="s-story-title">
                <Marked text={STORY.title} marks={new Map<string, Mark>([['mercadillo', 'learning'], ['puestos', 'review']])} titles={markTitles} />
              </p>
              <p lang="es" className="s-story-body">
                <Marked text={STORY.body} marks={new Map<string, Mark>([[STORY.tapped, 'tapped'], ['mercadillo', 'learning']])} titles={markTitles} />
              </p>
              <div className="s-tap">
                <span className="s-tap-label">{t.news.tapLabel}</span>
                <span className="s-tap-word">
                  <span lang="es">{STORY.tapped}</span>
                  <span className="s-tap-sep" aria-hidden>
                    →
                  </span>
                  <span lang={t.meaningsLang}>{t.news.tapMeaning}</span>
                </span>
                <Speaker />
              </div>
              <div className="s-listen">
                <span className="s-play">
                  <Play />
                </span>
                <span className="s-listen-text">
                  <strong>{t.news.listen}</strong>
                  <small>{t.news.readBy}</small>
                </span>
                <span className="s-track" aria-hidden>
                  <span />
                </span>
                <span className="s-speed" aria-hidden>
                  0.8×
                </span>
              </div>
              <div className="s-story-foot">
                <div className="s-legend">
                  <span>
                    <i className="s-swatch s-swatch-learning" aria-hidden /> {t.news.learningLabel}
                  </span>
                  <span>
                    <i className="s-swatch s-swatch-review" aria-hidden /> {t.news.reviewLabel}
                  </span>
                </div>
                <div className="s-story-next">
                  <span className="s-chip">{t.news.questions}</span>
                  <a href="#tutor" className="s-chip s-chip-talk">
                    <Mic /> {t.news.talk}
                  </a>
                </div>
              </div>
            </figure>
            <List items={t.news.points} label={t.news.title} />
          </div>
        </section>

        {/* The tutor: what it does, beside an example conversation with the words it brought back. */}
        <section className="s-section shell" id="tutor" aria-labelledby="tutor-title">
          <div className="s-tutor">
            <div className="s-tutor-copy">
              <div className="s-head" data-reveal>
                <p className="s-eyebrow">{t.tutor.eyebrow}</p>
                <h2 id="tutor-title">{t.tutor.title}</h2>
                <p className="s-lede">{t.tutor.body}</p>
              </div>
              <List items={t.tutor.points} label={t.tutor.title} numbered={false} />
              <a href={tutorPath(lang)} className="s-textlink">
                {t.tutor.onlyLink}
                <Arrow />
              </a>
            </div>
            <TutorChat t={t} />
          </div>
        </section>

        <section className="s-section shell" aria-labelledby="features-title">
          <div className="s-head" data-reveal>
            <p className="s-eyebrow">{t.features.eyebrow}</p>
            <h2 id="features-title">{t.features.title}</h2>
            <p className="s-lede">{t.features.intro}</p>
          </div>
          <ul className="s-features" data-reveal>
            {t.features.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="s-section shell" aria-labelledby="year-title">
          <div className="s-head" data-reveal>
            <p className="s-eyebrow">{t.year.eyebrow}</p>
            <h2 id="year-title">{t.year.title}</h2>
            <p className="s-lede">{t.year.body}</p>
          </div>
          <Points items={t.year.points} label={t.year.title} />
        </section>

        <section className="s-section shell" aria-labelledby="steps-title">
          <div className="s-head" data-reveal>
            <h2 id="steps-title">{t.steps.title}</h2>
          </div>
          <Points items={t.steps.items} label={t.steps.title} />
        </section>

        <section className="s-section shell" id="plans" aria-labelledby="plans-title">
          <div className="s-head" data-reveal>
            <p className="s-eyebrow">{t.pricing.eyebrow}</p>
            <h2 id="plans-title">{t.pricing.title}</h2>
            <p className="s-lede">{t.pricing.intro}</p>
          </div>
          {offerOn ? (
            <div className="s-offer" id="offer" data-reveal>
              <div className="s-offer-text">
                <p className="s-offer-badge">{t.offer.badge}</p>
                <h3 className="s-offer-title">{t.offer.title(NEW_YEAR_OFFER.percentOff)}</h3>
                <p className="s-offer-body">
                  {t.offer.body(euro(offerCents(PRICES.essential[1] ?? 0), lang), euro(offerCents(PRICES.couple[1] ?? 0), lang), NEW_YEAR_OFFER.places)}
                </p>
              </div>
              <p className="s-offer-code">
                <span>{t.offer.codeLabel}</span>
                <strong>{NEW_YEAR_OFFER.code}</strong>
              </p>
              <p className="s-offer-terms">{t.offer.terms(NEW_YEAR_OFFER.places)}</p>
            </div>
          ) : null}
          <ul className="s-plans" data-reveal>
            {TIERS.map((tier) => {
              const text = t.pricing.tiers[tier];
              const featured = tier === FEATURED;
              const longer = monthsOf(tier).filter((months) => months > 1);
              return (
                <li key={tier} id={`plan-${tier}`} className={`s-plan${featured ? ' s-plan-featured' : ''}`} data-tier={tier}>
                  <div className="s-plan-top">
                    <h3>{text.name}</h3>
                    {featured ? <p className="s-plan-badge">{t.pricing.recommended}</p> : null}
                  </div>
                  <p className="s-plan-tagline">{text.tagline}</p>
                  <p className="s-plan-price">
                    <strong>{euro(PRICES[tier][1] ?? 0, lang)}</strong> <span>{t.pricing.perMonth}</span>
                  </p>
                  {offerOn && NEW_YEAR_OFFER.tiers.includes(tier) ? (
                    <p className="s-plan-offer">{t.offer.card(euro(offerCents(PRICES[tier][1] ?? 0), lang), NEW_YEAR_OFFER.code)}</p>
                  ) : null}
                  {/* The Tutor plan is monthly only: its allowance and the minute packs take the place of the longer lengths. */}
                  {tier === 'tutor' ? (
                    <div className="s-plan-allowance">
                      <p>{t.pricing.tutorAllowance(TUTOR_PLAN.minutes, TUTOR_PLAN.conversationMinutes)}</p>
                      <p className="s-plan-packs">
                        {t.pricing.tutorPacks(TUTOR_PACKS.map((pack) => ({ minutes: pack.minutes, price: euro(pack.cents, lang) })))}
                      </p>
                    </div>
                  ) : (
                  <ul className="s-plan-longer">
                    {longer.map((months) => (
                      <li key={months}>
                        <span className="s-plan-length">{t.pricing.durations[months]}</span>
                        <span className="s-plan-monthly">
                          {euro(perMonthCents(tier, months), lang)} <small>{t.pricing.perMonth}</small>
                        </span>
                        <span className="s-save">{t.pricing.save(savingPercent(tier, months))}</span>
                        <small className="s-billed">{t.pricing.billed(euro(PRICES[tier][months] ?? 0, lang), months)}</small>
                      </li>
                    ))}
                  </ul>
                  )}
                  <ul className="s-plan-perks">
                    {text.perks.map((perk) => (
                      <li key={perk}>
                        <Check />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <SpanishCta
                    href={href(`plan-${tier}`)}
                    label={t.pricing.cta}
                    lang={lang}
                    placement={`plan-${tier}`}
                    className={`btn s-btn s-plan-cta${featured ? ' s-btn-light' : ''}`}
                  />
                </li>
              );
            })}
          </ul>

          <div className="s-guarantee" data-reveal>
            <Shield />
            <div>
              <h3>{t.guarantee.title}</h3>
              <p>{t.guarantee.body}</p>
              <p className="s-guarantee-plans">{t.guarantee.plans}</p>
            </div>
          </div>
          <p className="s-fine">
            {t.pricing.trialNote} {t.pricing.vat}
          </p>
          {t.appLanguageNote ? <p className="s-fine">{t.appLanguageNote}</p> : null}
        </section>

        <section className="s-section shell s-faq" aria-labelledby="faq-title">
          <div className="s-head" data-reveal>
            <h2 id="faq-title">{t.faq.title}</h2>
          </div>
          <div className="s-faq-list">
            {t.faq.items.map((item) => (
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
            <p className="s-lede">{t.final.sub}</p>
            <SpanishCta href={href('final')} label={t.final.cta} lang={lang} placement="final" className="btn s-btn" arrow />
          </div>
        </section>
      </main>

      <SpanishFooter t={t} pathFor={spanishPath} />
    </div>
  );
}
