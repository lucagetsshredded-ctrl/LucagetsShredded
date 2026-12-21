// Test der Website + Eintrage-Seite gegen den Supabase-Nachbau aus dem Academy-Repo.
// Start: (im Academy-Repo) tests/reset-db.sh && node tests/fake-supabase.mjs &
//        dann hier: node tests/e2e.mjs
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const API = process.env.API || 'http://localhost:8787';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((req, res) => {
  let u = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (u === '/') u = '/index.html';
  let f = path.join(ROOT, u);
  if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html';   // wie Cloudflare: /seite -> seite.html
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(f);
  if (u === '/js/links.js') body = Buffer.from(body.toString().replace(/url: 'https:\/\/[^']+supabase\.co'/, `url: '${API}'`));
  if (u === '/js/site.js') body = Buffer.from(body.toString().replace("/^https:\\/\\//.test(u || '')", "/^https?:\\/\\//.test(u || '')"));
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(body);
}).listen(8790);
const BASE = 'http://localhost:8790';
let fails = 0; const errors = [];
const check = (c, w) => { console.log((c ? '  ✓ ' : '  ✗ ') + w); if (!c) fails++; };
const b = await chromium.launch();
try {
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage(); p.on('pageerror', e => errors.push(e.message));
  p.on('dialog', d => d.accept());
  const site = await ctx.newPage(); site.on('pageerror', e => errors.push(e.message));
  await site.goto(BASE); await site.waitForTimeout(800);
  check(await site.isVisible('#tile-prot') && (await site.textContent('#tile-prot')).includes('Hamsters'), 'Startseite: Stack-Kachel (Steroide & Peptide) sichtbar');
  check(!(await site.textContent('body')).includes('Coaching'), 'Startseite: kein Coaching erwähnt');
  check(await site.$eval('.hx-img', i => i.naturalWidth > 0) && (await site.textContent('.hx-title')).includes('SHREDDED'), 'Hero-Foto und Titel geladen');
  check((await site.$$('.ba img')).length === 0 && !(await site.textContent('body')).includes('Vorher'), 'Startseite: keine Vorher/Heute-Bilder mehr');
  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Startseite passt aufs Handy');
  await site.screenshot({ path: (process.env.SHOT || '/tmp/x.png').replace('.png', '-start.png'), fullPage: true });
  check((await site.$$('.prod, .sp, .pimg')).length === 0, 'Startseite: keine Produktbilder');
  check((await site.textContent('a.m-supp')).includes('18 Supplements in 6 Kategorien'), 'Startseite: Stack-Link');
  check(!(await site.isVisible('#sponsors')) && !(await site.textContent('body')).includes('Sponsor'), 'Startseite: kein Sponsoren-Bereich (aktuell keine Sponsoren)');
  check(await site.evaluate(() => { const s = document.getElementById('socials'), m = document.querySelector('.more'); return !!(s.compareDocumentPosition(m) & 4) && s.getBoundingClientRect().top < innerHeight; }), 'Startseite: Socials im ersten Bild, Über mich/Ziele weiter unten');
  check(await site.evaluate(() => document.querySelector('#stats .stat b').textContent === '18'), 'Startseite: Zahlen stehen sofort da (kein Hochzählen)');
  check(await site.isVisible('#phase') && (await site.textContent('#phase')).includes('Reverse-Diät') && (await site.textContent('#phase')).includes('kcal am Tag') && (await site.textContent('#phase-meta')).includes('Kohlenhydrate') && (await site.textContent('#phase-micro')).includes('Magnesium') && (await site.textContent('#phase-goals')).includes('95 kg') && (await site.textContent('#phase-big')).includes('Classic Physique') && !(await site.textContent('#phase-goals')).includes('Classic'), 'Startseite: Ziele im Aufbau + großes Ziel getrennt');
  check((await site.textContent('#stats')).includes('1,89 m') && (await site.textContent('#stats')).includes('85 kg'), 'Über mich mit Zahlen');
  check(!(await site.$('.mlinks a[href="training"]')) && !(await site.$('.mlinks a[href="ernaehrung"]')), 'Startseite: keine Trainings- und Ernährungskachel mehr');
  // --- Shop: Plaene + Fragebogen ---
  await site.goto(BASE + '/plaene.html'); await site.waitForSelector('.shopcard');
  check((await site.$$('.shopcard')).length === 3 && (await site.textContent('#shop')).includes('15,00'), 'Pläne: drei Pakete mit Preis');
  check((await site.textContent('body')).includes('§ 19 UStG') && (await site.textContent('body')).includes('3 Werktagen'), 'Pläne: Kleinunternehmer-Hinweis und Lieferzeit');
  check((await site.$$('.btn.buy:disabled')).length === 3 && (await site.textContent('.soon')).includes('Kürze'), 'Pläne: Kaufen noch gesperrt, solange Stripe fehlt');
  check(!!(await site.$('a[href="agb.html"]')) && !!(await site.$('a[href="widerruf.html"]')), 'Pläne: AGB und Widerruf verlinkt');
  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Pläne passen aufs Handy');
  await site.goto(BASE + '/widerruf.html');
  check((await site.textContent('body')).includes('Muster-Widerrufsformular') && (await site.textContent('body')).includes('erlischt vorzeitig'), 'Widerrufsbelehrung vollständig');
  await site.goto(BASE + '/fragebogen.html?p=beides'); await site.waitForSelector('#fb');
  check((await site.textContent('#fb-prod')) === 'Beides zusammen', 'Fragebogen kennt das gekaufte Paket');
  check((await site.$$('#fb input, #fb select, #fb textarea')).length >= 25, 'Fragebogen: alle Felder da');
  check(await site.evaluate(() => [...document.querySelectorAll('#fb input, #fb select, #fb textarea')].every(e => parseFloat(getComputedStyle(e).fontSize) >= 16)), 'Fragebogen: Felder zoomen nicht beim Antippen');
  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Fragebogen passt aufs Handy');
  await site.click('#fb-send'); await site.waitForTimeout(200);
  check(!(await site.isHidden('#fb')), 'Fragebogen: leeres Formular wird nicht abgeschickt');
  await site.goto(BASE); await site.waitForTimeout(400);
  check(!!(await site.$('.mlinks a[href="plaene"]')), 'Startseite: Kachel zu den Plänen');
  for (const alt of ['training', 'ernaehrung']) { await site.goto(BASE + '/' + alt + '.html'); check(!(await site.textContent('body')).includes('Mahlzeit') && !(await site.$('.tday')), 'Alte Seite ' + alt + ' ist weg'); }
  await site.goto(BASE); await site.waitForTimeout(400);
  await site.click('a.m-supp'); await site.waitForSelector('.prod');
  check(site.url().endsWith('/supplement-stack'), 'Adresse /supplement-stack');
  check((await site.$$('.prod')).length === 18, 'Supplements: alle 18 Produkte');
  check((await site.$$('.prod .dose')).length === 18 && (await site.textContent('#supps')).includes('20 Tropfen'), 'Dosierung auf allen Karten');
  check(await site.isVisible('#to-prot') && !(await site.$('#peps')), 'Supplement-Seite verlinkt eigenen Stack-Bereich');
  await site.click('[data-c="Organe & Gesundheit"]'); await site.waitForTimeout(200);
  check((await site.$$('.prod')).length === 7 && (await site.textContent('#supps')).includes('Omega 3'), 'Kategorie-Filter Organe & Gesundheit');
  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Supplements-Seite passt aufs Handy');
  await site.screenshot({ path: (process.env.SHOT || '/tmp/x.png').replace('.png', '-supps.png'), fullPage: true });
  await site.goto(BASE + '/protokoll.html'); await site.waitForTimeout(800);
  await site.waitForSelector('#protocols:not([hidden])', { timeout: 5000 }); const ps = await site.textContent('#pr-stack');
  check(ps.includes('Steroide') && ps.includes('Peptide') && ps.includes('Testosteron Propionat') && ps.includes('Retatrutide') && ps.includes('GHK-Cu') && ps.includes('10.5.2026'), 'Stack-Seite zeigt Steroide + Peptide mit Daten');
  await site.click('[data-sub="Testosteron Propionat"]'); await site.waitForSelector('#sm:not([hidden])');
  const smt = await site.textContent('#sm');
  check(smt.includes('Hauptwirkung') && smt.includes('Nebenwirkungen') && smt.includes('21.11.2026') && smt.includes('40 mg'), 'Wirkstoff antippen: alle Einträge mit Datum + Wirkung/Nebenwirkungen');
  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Wirkstoff-Fenster passt aufs Handy');
  await site.waitForTimeout(500); await site.screenshot({ path: (process.env.SHOT || '/tmp/x.png').replace('.png', '-wirkstoff.png') });
  await site.keyboard.press('Escape'); await site.waitForTimeout(200);
  check(await site.isHidden('#sm'), 'Wirkstoff-Fenster schließt');
  check(await site.$eval('.hamhead img', i => i.naturalWidth > 0) && (await site.textContent('h1')).includes('Hamsters'), 'Hamster-Bild + Titel');
  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Stack-Seite passt aufs Handy');
  await site.screenshot({ path: '/tmp/claude-0/-home-user-get-shredded-academy/de869c92-b101-5da4-8e67-beb8250df021/scratchpad/stack.png', fullPage: true });
  await p.goto(BASE + '/eintragen.html'); await p.waitForSelector('#lf', { state: 'visible' });
  await p.fill('#le', 'anna@test.de'); await p.fill('#lp', 'annapass123'); await p.click('#lf button'); await p.waitForTimeout(800);
  check(await p.isVisible('#lf'), 'Klient kommt nicht in die Eintrage-Seite');
  await p.fill('#le', 'coach@test.de'); await p.fill('#lp', 'coachpass123'); await p.click('#lf button'); await p.waitForSelector('#pr-sub');
  check((await p.textContent('body')).includes('verborgen'), 'Coach eingeloggt, Protokoll verborgen');
  await p.fill('#pr-sub', 'BPC-157'); await p.fill('#pr-dose', '250'); await p.fill('#pr-unit', 'mcg'); await p.fill('#pr-cat', 'Peptid');
  await p.click('[data-act=prot-add]'); await p.waitForTimeout(400);
  check((await p.textContent('body')).includes('BPC-157 · 250 mcg'), 'Eintrag gespeichert');
  await p.click('summary'); await p.fill('#pr-imp', '01.11.2026; Testo E; 125; mg; Steroid; Montag\n02.11.2026; BPC-157; 2,5; mg\nkaputt');
  await p.click('[data-act=prot-imp]'); await p.waitForTimeout(300);
  check((await p.textContent('#toast')).includes('Zeile 3'), 'Import meldet kaputte Zeile');
  await p.fill('#pr-imp', '01.11.2026; Testo E; 125; mg; Steroid; Montag\n02.11.2026; BPC-157; 2,5; mg');
  await p.click('[data-act=prot-imp]'); await p.waitForTimeout(500);
  check((await p.textContent('body')).includes('Verlauf (3 Einträge)'), 'Import 2 Zeilen');
  await p.fill('#pr-sub', 'Testo E'); await p.dispatchEvent('#pr-sub', 'change');
  check(await p.inputValue('#pr-dose') === '125', 'Letzte Dosis vorgeschlagen');
  await p.click('[data-act=prot-pub]'); await p.waitForTimeout(400);
  check((await p.textContent('body')).includes('öffentlich sichtbar'), 'Öffentlich geschaltet');
  check(Math.abs(await p.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Eintrage-Seite passt aufs Handy');
  await site.reload(); await site.waitForSelector('#protocols:not([hidden])', { timeout: 5000 });
  const t = await site.textContent('#protocols');
  check(t.includes('BPC-157') && t.includes('Testo E') && t.includes('250 mcg'), 'Website zeigt Protokoll nach Freischalten');
  check(!(await site.textContent('body')).includes('nicht öffentlich'), 'Hinweis nicht öffentlich verschwindet');




  check(Math.abs(await site.evaluate(() => window.innerWidth - document.documentElement.clientWidth)) === 0, 'Protokoll-Seite passt aufs Handy');
  const home = await ctx.newPage(); await home.goto(BASE); await home.waitForSelector('#tile-prot:not([hidden])', { timeout: 5000 });
  check(true, 'Startseite: Protokoll-Kachel erscheint nach Freischalten'); await home.close();
  await p.click('[data-act=prot-pub]'); await p.waitForTimeout(400);
  await site.reload(); await site.waitForTimeout(800);
  check(!(await site.textContent('#protocols')).includes('BPC-157') && (await site.textContent('#protocols')).includes('Retatrutide'), 'Nach Verbergen: Live-Einträge weg, fester Stack bleibt');
  await site.goto(BASE); await site.waitForTimeout(800);
  check(await site.isVisible('#tile-prot'), 'Startseite: Stack-Kachel bleibt');
  await p.screenshot({ path: process.env.SHOT || '/tmp/eintragen.png', fullPage: true });
} finally { await b.close(); srv.close(); }
if (errors.length) console.log('JS-Fehler:', errors);
console.log(fails || errors.length ? `\n${fails} fehlgeschlagen` : '\nALLE WEBSITE-TESTS BESTANDEN');
process.exit(fails || errors.length ? 1 : 0);
