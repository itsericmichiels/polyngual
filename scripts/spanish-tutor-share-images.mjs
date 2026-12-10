// The tutor page's share images (Eric, 2026-12-10): one 1200x630 card per visitor language, the preview Facebook,
// WhatsApp and LinkedIn show when someone posts /spanish/<lang>/tutor. Same look as the Spanish page's cards
// (scripts/spanish-share-images.mjs): paper, the Spanish flag, the hero title in Fraunces, the note in Inter; beside the
// title, the example conversation with Lucía that the page's hero shows. Writes public/og-spanish-tutor-<lang>.png.
//
// Run after changing the tutor page's hero, the example chat or the Tutor plan's price:
//   node --experimental-strip-types scripts/spanish-tutor-share-images.mjs
// Needs Playwright with Chromium (npx playwright install chromium) and network access to Google Fonts.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { SPANISH_LANGS, PRICES, euro } = await import(join(root, 'src/lib/spanish.ts'));
const { CHAT } = await import(join(root, 'src/content/spanish/examples.ts'));
const wordmark = `data:image/png;base64,${readFileSync(join(root, 'public/polyngual-wordmark-dark.png')).toString('base64')}`;
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const flag = 'linear-gradient(to bottom, #c60b1e 0 25%, #ffc400 25% 75%, #c60b1e 75% 100%)';
const bulb = `<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M10 2.6a5.4 5.4 0 0 0-3.3 9.7c.6.5 1 1.1 1 1.9h4.6c0-.8.4-1.4 1-1.9A5.4 5.4 0 0 0 10 2.6z" fill="currentColor"/><path d="M8 16.3h4M8.6 18h2.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

/** s: the Spanish page's words (the chat card's labels), t: the tutor page's words, price: the Tutor plan a month. */
function card(s, t, price) {
  const c = s.tutor.card;
  return `<!doctype html><html lang="${s.htmlLang}"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,100..900,0..100&family=Inter:wght@400..700&display=block" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body { background: #fbf8f3; color: #021940; font-family: Inter, sans-serif; position: relative; overflow: hidden;
         padding: 62px 72px 54px; display: grid; grid-template-columns: minmax(0, 1fr) 440px; grid-template-rows: minmax(0, 1fr) auto;
         column-gap: 56px; row-gap: 34px; }
  .band { position: absolute; inset: 0 0 auto 0; height: 10px; background: ${flag}; }
  .glow { position: absolute; right: -120px; top: -160px; width: 720px; height: 720px; border-radius: 50%;
          background: radial-gradient(closest-side, rgba(255, 196, 0, 0.2), rgba(255, 196, 0, 0)); }
  .copy { position: relative; display: flex; flex-direction: column; min-height: 0; }
  .eyebrow { display: flex; align-items: center; gap: 14px; font-size: 19px; font-weight: 650; letter-spacing: 0.16em;
             text-transform: uppercase; color: rgba(2, 25, 64, 0.64); }
  .flag { width: 42px; height: 28px; border-radius: 6px; flex: none; background: ${flag};
          box-shadow: inset 0 0 0 0.5px rgba(2, 25, 64, 0.14), 0 10px 22px -10px rgba(198, 11, 30, 0.55); }
  h1 { font-family: Fraunces, Georgia, serif; font-weight: 560; font-variation-settings: 'SOFT' 50, 'opsz' 144;
       font-size: 80px; line-height: 1.02; letter-spacing: -0.03em; margin-top: 30px; text-wrap: balance; }
  .chat { position: relative; align-self: start; background: #fff; border-radius: 26px; padding: 26px 28px 24px;
          box-shadow: 0 0 0 1px rgba(2, 25, 64, 0.07), 0 34px 60px -28px rgba(2, 25, 64, 0.35), 0 8px 18px -12px rgba(2, 25, 64, 0.2); }
  .top { display: flex; align-items: center; gap: 14px; padding-bottom: 18px; border-bottom: 1px solid rgba(2, 25, 64, 0.1); }
  .avatar { width: 54px; height: 54px; border-radius: 50%; flex: none; display: grid; place-items: center; color: #fff;
            background: linear-gradient(140deg, #ffc400, #ff8a3d 60%, #c60b1e); font: 600 25px/1 Fraunces, Georgia, serif; }
  .who strong { display: block; font-size: 23px; font-weight: 650; }
  .who small { display: block; margin-top: 3px; font-size: 17px; color: rgba(2, 25, 64, 0.46); }
  .live { margin-left: auto; width: 12px; height: 12px; border-radius: 50%; background: #c60b1e;
          box-shadow: 0 0 0 5px rgba(198, 11, 30, 0.14); }
  .lines { list-style: none; display: grid; gap: 12px; padding: 20px 0 18px; }
  .bubble { max-width: 90%; padding: 13px 18px; border-radius: 22px; font-size: 20px; line-height: 1.3; }
  .tutor { justify-self: start; border-bottom-left-radius: 7px; background: rgba(2, 25, 64, 0.05); }
  .you { justify-self: end; border-bottom-right-radius: 7px; background: #021940; color: #fbf8f3; }
  .hint { justify-self: end; display: flex; align-items: center; gap: 9px; padding: 9px 15px; border-radius: 14px;
          background: rgba(255, 196, 0, 0.2); color: #5c4000; font-size: 18px; }
  .hint svg { color: #c98a00; flex: none; }
  .hint [lang='es'] { font-weight: 700; }
  .memory { padding-top: 16px; border-top: 1px solid rgba(2, 25, 64, 0.1); }
  .memory p { font-size: 13px; font-weight: 650; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(2, 25, 64, 0.46); }
  .memory ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 11px; }
  .memory li { padding: 7px 14px; border-radius: 999px; background: rgba(255, 105, 140, 0.16); color: #8a1238; font-size: 17px; font-weight: 650; }
  .foot { position: relative; grid-column: 1 / -1; display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
  .note { font-size: 24px; color: rgba(2, 25, 64, 0.64); line-height: 1.32; }
  .note span { display: block; }
  .mark { height: 40px; width: auto; flex: none; }
</style></head><body>
<div class="band"></div><div class="glow"></div>
<div class="copy">
  <p class="eyebrow"><span class="flag"></span>${escape(t.hero.eyebrow)}</p>
  <h1>${escape(t.hero.title)}</h1>
</div>
<div class="chat">
  <div class="top">
    <span class="avatar">${escape(CHAT.name[0])}</span>
    <span class="who"><strong>${escape(CHAT.name)}</strong><small><span lang="es">${escape(CHAT.role)}</span> · ${escape(c.role)}</small></span>
    <span class="live"></span>
  </div>
  <ol class="lines">
    <li class="bubble tutor" lang="es">${escape(CHAT.opening)}</li>
    <li class="bubble you" lang="es">${escape(CHAT.reply)}</li>
    <li class="hint">${bulb}<strong>${escape(c.hint)}</strong><span><span lang="es">${escape(CHAT.word)}</span> = <span${s.meaningsLang ? ` lang="${s.meaningsLang}"` : ''}>${escape(c.stall)}</span></span></li>
  </ol>
  <div class="memory"><p>${escape(c.memory)}</p><ul lang="es">${CHAT.remembered.map((word) => `<li>${escape(word)}</li>`).join('')}</ul></div>
</div>
<div class="foot"><p class="note">${t.hero.note(price).split(/(?<=[.!?])\s+/).map((sentence) => `<span>${escape(sentence)}</span>`).join('')}</p><img class="mark" src="${wordmark}" alt=""></div>
</body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const lang of SPANISH_LANGS) {
  const s = (await import(join(root, `src/content/spanish/${lang}.ts`)))[lang];
  const t = (await import(join(root, `src/content/spanish/tutor/${lang}.ts`)))[lang];
  await page.setContent(card(s, t, euro(PRICES.tutor[1], lang)), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // A long title steps down in size until it fits above the footer; the chat card must fit too.
  const fit = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const room = () => document.querySelector('.foot').getBoundingClientRect().top - 24;
    let size = 80;
    while (h1.getBoundingClientRect().bottom > room() && size > 56) h1.style.fontSize = `${(size -= 2)}px`;
    const chat = document.querySelector('.chat').getBoundingClientRect().bottom <= room() + 8;
    return { size, title: h1.getBoundingClientRect().bottom <= room(), chat };
  });
  if (!fit.title) throw new Error(`${lang}: the title runs into the footer`);
  if (!fit.chat) throw new Error(`${lang}: the chat card runs into the footer`);
  await page.screenshot({ path: join(root, `public/og-spanish-tutor-${lang}.png`) });
  console.log(`public/og-spanish-tutor-${lang}.png (title ${fit.size}px)`);
}
await browser.close();
