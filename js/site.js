'use strict';
(() => {
  const S = window.SITE, $ = id => document.getElementById(id), page = document.body.dataset.page;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safe = u => /^https:\/\//.test(u || '');
  document.querySelectorAll('.yr').forEach(e => e.textContent = new Date().getFullYear());

  // ---- Besuche mitzählen ----
  // Absichtlich anonym: kein Cookie, keine Kennung, keine IP. Nur: welche Seite, wann,
  // und welcher Bereich angeklickt wurde. Steht so auch in der Datenschutzerklärung.
  function track(kind, label) {
    const api = S.protocolApi; if (!api || !safe(api.url)) return;
    const path = (location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '') || '/').slice(0, 120);
    // Woher der Besucher kam, nur die Domain (z. B. "instagram.com"), nicht die ganze Adresse
    let ref = '';
    try { const r = document.referrer; if (r && new URL(r).host !== location.host) ref = new URL(r).host.replace(/^www\./, '').slice(0, 60); } catch (e) { }
    const body = JSON.stringify({ path, kind, label: String(label || '').slice(0, 80), ref });
    const url = `${api.url}/rest/v1/page_views`;
    try {
      fetch(url, { method: 'POST', keepalive: true, headers: { apikey: api.key, Authorization: 'Bearer ' + api.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body })
        .then(r => { if (!r.ok) r.text().then(t => console.warn('Zählung fehlgeschlagen', r.status, t)); })
        .catch(e => console.warn('Zählung fehlgeschlagen (Netzwerk)', e.message));
    } catch (e) { }
  }
  if (!/^(localhost|127\.)/.test(location.hostname) && location.protocol !== 'file:') {
    track('view', document.title.split(' – ')[0]);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^(#|mailto:|tel:)/.test(href)) return;
      let label = (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      if (a.classList.contains('social')) label = 'Social: ' + (a.querySelector('b') || a).textContent.trim();
      else if (a.classList.contains('co-tile') || /coaching/.test(href)) label = 'Coaching';
      else if (/^https:/.test(href)) { try { label = 'Shop: ' + new URL(href).host.replace(/^www\./, '') + (label ? ' (' + label + ')' : ''); } catch (err) { } }
      if (label) track('click', label);
    }, { capture: true });
  }

  // Protokoll-Daten (nur lesbar, wenn Luca es freigeschaltet hat)
  async function fetchLive(limit) {
    const api = S.protocolApi; if (!api || !safe(api.url)) return [];
    try {
      const r = await fetch(`${api.url}/rest/v1/protocol_log?select=day,substance,category,dose,unit,note&order=day.desc,id.desc&limit=${limit}`, { headers: { apikey: api.key, Authorization: 'Bearer ' + api.key } });
      if (!r.ok) return []; const j = await r.json(); return Array.isArray(j) ? j : [];
    } catch (e) { return []; }
  }
  // Fest eingebautes Protokoll (js/protocol-data.js) + Live-Einträge, doppelte zusammengeführt
  async function fetchProt(limit) {
    const live = await fetchLive(limit), seen = new Set(), out = [];
    [...live, ...(window.PROTOCOL || [])].forEach(e => {
      const k = [e.day, e.substance, e.dose == null ? '' : +e.dose, e.unit || ''].join('|');
      if (!seen.has(k)) { seen.add(k); out.push(e); }
    });
    return out.sort((a, b) => b.day.localeCompare(a.day)).slice(0, limit);
  }

  // Mikronährstoffe als HUD-Raster
  function microHTML(N) {
    return `<div class="hudhead"><span>Mikronährstoffe pro Tag</span><i></i></div><div class="micro">${N.micros.map(([n, v, u]) => `<div class="stat mstat"><b>ca. ${Number(v).toLocaleString('de-DE')} ${esc(u)}</b><span>${esc(n)}</span></div>`).join('')}</div>${N.microNote ? `<p class="muted small">${esc(N.microNote)}</p>` : ''}`;
  }

  // Zahlen zählen von 0 hoch, sobald die Kachel ins Bild scrollt
  function hud() {
    const els = [...document.querySelectorAll('.stat b')];
    if (!els.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const run = el => {
      const final = el.dataset.v, card = el.closest('.stat'); card.classList.add('hud-on');
      const m = final.match(/\d[\d.,]*/), t0 = performance.now(), dur = 1300 + Math.random() * 400;
      if (m) {
        const raw = m[0], dec = raw.includes(',') ? raw.split(',')[1].length : 0, val = parseFloat(raw.replace(/\./g, '').replace(',', '.'));
        const pre = final.slice(0, m.index), post = final.slice(m.index + raw.length), group = raw.includes('.');
        const step = now => {
          const p = Math.min(1, (now - t0) / dur), v = val * ease(p);
          el.textContent = pre + v.toLocaleString('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: group }) + post;
          if (p < 1) requestAnimationFrame(step); else { el.textContent = final; card.classList.add('hud-done'); }
        };
        requestAnimationFrame(step);
      } else { el.textContent = final; card.classList.add('hud-done'); }
    };
    // Die echte Zahl bleibt im Text, bis die Kachel fast im Bild ist (wichtig für Google und für alle, die nicht scrollen).
    // Kurz davor springt sie auf 0, und sobald sie sichtbar ist, zählt sie hoch.
    const zero = el => { if (el.dataset.z) return; el.dataset.z = 1; const t = el.dataset.v, m = t.match(/\d[\d.,]*/); if (m) el.textContent = t.slice(0, m.index) + m[0].replace(/\d/g, '0') + t.slice(m.index + m[0].length); };
    const pre = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pre.unobserve(e.target); zero(e.target); } }), { rootMargin: '0px 0px 250px 0px' });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); zero(e.target); setTimeout(() => run(e.target), (+e.target.dataset.i || 0) * 90); } }), { threshold: .6 });
    els.forEach(el => {
      el.dataset.v = el.textContent;
      const sib = [...el.closest('.stat').parentElement.children]; el.dataset.i = sib.indexOf(el.closest('.stat'));
      pre.observe(el); io.observe(el);
    });
  }

  const ICON = {
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M14 3c.5 3 2.5 4.8 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    Discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6.5C8 5.5 10 5 12 5s4 .5 6 1.5c1.6 2.6 2.4 5.4 2.2 9.2-1.7 1.3-3.3 2-4.9 2.3l-1-1.7M6 6.5c-1.6 2.6-2.4 5.4-2.2 9.2 1.7 1.3 3.3 2 4.9 2.3l1-1.7M7.5 15.5c3 1.4 6 1.4 9 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.3" cy="11.5" r="1.3" fill="currentColor"/><circle cx="14.7" cy="11.5" r="1.3" fill="currentColor"/></svg>'
  };

  if (page === 'home') {
    // Scroll-Effekt: Bild + Schrift verschwimmen beim Runterscrollen
    const hx = $('hx'), root = document.body;
    if (hx && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let tick = false;
      const upd = () => { tick = false; const range = innerHeight * 0.5; root.style.setProperty('--p', Math.min(1, Math.max(0, scrollY / range)).toFixed(3)); };
      addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
      addEventListener('resize', upd); upd();
    }
    $('claim').textContent = S.claim;
    $('socials').innerHTML = S.socials.map(s => safe(s.url)
      ? `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener">${ICON[s.name] || ''}<b>${esc(s.name)}</b><span>${esc(s.handle)}</span></a>`
      : s.copy ? `<button class="social" type="button" data-copy="${esc(s.copy)}">${ICON[s.name] || ''}<b>${esc(s.name)}</b><span><span class="cp">${esc(s.copy)}</span><small>Tippen zum Kopieren</small></span></button>` : '').join('');
    $('socials').addEventListener('click', async e => {
      const b = e.target.closest('[data-copy]'); if (!b) return;
      const sm = b.querySelector('small');
      try { await navigator.clipboard.writeText(b.dataset.copy); sm.textContent = 'Kopiert ✓ In Discord als Freund hinzufügen'; }
      catch (err) { sm.textContent = 'Name: ' + b.dataset.copy; }
      setTimeout(() => { sm.textContent = 'Tippen zum Kopieren'; }, 3500);
    });
    if (S.coaching && $('co-tile')) {
      const K = S.coaching;
      $('co-tile-t').textContent = `Ab ${Math.min(...K.packages.map(p => p.price)).toLocaleString('de-DE')} € ${K.per} · ${K.spots || ''}`.trim();
      $('co-home-text').textContent = K.homeText || K.intro;
      $('co-home-list').innerHTML = (K.homeList || []).map(x => `<li>${esc(x)}</li>`).join('');
      if (safe(K.bookUrl)) { const b = $('co-home-book'); b.textContent = K.book || 'Erstgespräch buchen'; b.href = K.bookUrl; b.hidden = false; }
      $('co-tile').hidden = false;
    }
    const SP = (S.sponsors || []).filter(x => x.name && safe(x.url));
    if (SP.length) {
      $('spons').innerHTML = SP.map((x, i) => { const code = x.code || (/GN/i.test(x.name) ? S.discountCode : '');
        return `<div class="spon"><div class="spon-t"><b>${esc(x.name)}</b>${x.text ? `<span>${esc(x.text)}</span>` : ''}</div>${code ? `<button type="button" class="spon-code" data-code="${esc(code)}">Code <b>${esc(code)}</b><small>Tippen zum Kopieren</small></button>` : ''}<div class="spon-b"><a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener sponsored">Zum Shop →</a>${x.more ? `<a class="btn sec" href="${esc(x.more[0])}">${esc(x.more[1])}</a>` : ''}</div></div>`; }).join('');
      $('spons').addEventListener('click', async e => { const b = e.target.closest('[data-code]'); if (!b) return; const sm = b.querySelector('small');
        try { await navigator.clipboard.writeText(b.dataset.code); sm.textContent = 'Kopiert ✓'; } catch (err) { sm.textContent = 'Code: ' + b.dataset.code; } setTimeout(() => { sm.textContent = 'Tippen zum Kopieren'; }, 3000); });
      $('sponsors').hidden = false;
    } else $('sponsors').remove();
    $('supp-count').textContent = `${S.supplements.length} Supplements`;
    $('supp-cats').textContent = new Set(S.supplements.map(p => p.cat)).size;
    $('about-text').textContent = S.about.text;
    if (S.phase) {
      $('phase-title').textContent = S.phase.title; $('phase-text').textContent = S.phase.text;
      const N = S.nutrition;
      $('phase-meta').innerHTML = [[N.kcal.toLocaleString('de-DE'), 'kcal am Tag'], [N.p + ' g', 'Protein'], [N.c + ' g', 'Kohlenhydrate'], [N.f + ' g', 'Fett'], N.fiber ? [N.fiber + ' g', 'Ballaststoffe'] : null, [S.training.days.map(d => d.name).join('/'), 'Split']].filter(Boolean).map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
      if (N.micros && N.micros.length) { $('phase-micro').innerHTML = microHTML(N); $('phase-micro').hidden = false; }
      if (S.phase.goals && S.phase.goals.length) { $('phase-goals').innerHTML = '<li class="gh">Meine Ziele in diesem Aufbau</li>' + S.phase.goals.map((g, i) => `<li><span class="gn">${i + 1}</span>${esc(g)}</li>`).join(''); $('phase-goals').hidden = false; }
      if (S.phase.bigGoal) { $('phase-big').innerHTML = `<span class="kicker">Langfristig</span><b>${esc(S.phase.bigGoal)}</b>`; $('phase-big').hidden = false; }
      $('phase').hidden = false;
    }
    $('stats').innerHTML = S.about.stats.map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
    const tw = (S.training.week || []).filter(d => d !== 'Rest').length;
    $('train-sum').textContent = `${S.training.days.map(d => d.name).join('/')}${tw ? ', ' + tw + '× pro Woche' : ''}`;
    $('food-sum').textContent = `${S.nutrition.meals.length} Mahlzeiten am Tag`;
    fetchProt(1).then(r => { if (r.length) $('tile-prot').hidden = false; });
  }

  if (page === 'train') {
    const T = S.training; $('tnote').textContent = T.note;
    if (T.week) {
      const WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], today = (new Date().getDay() + 6) % 7;
      $('tweek').innerHTML = `<h2 class="sec">Meine Trainingswoche</h2><div class="tweek">${T.week.map((d, i) => `<div class="twd ${d === 'Rest' ? 'rest' : 'on'}${i === today ? ' today' : ''}"><span>${WD[i]}</span><b>${esc(d)}</b></div>`).join('')}</div><p class="muted small">Feste Tage, jede Woche gleich.</p>`;
    }
    const A = window.EXANIM;
    $('tdays').innerHTML = (A ? `<p class="muted small exhint">▶ Tippe auf eine Übung, um zu sehen, wie sie ausgeführt wird.</p>` : '') + T.days.map(d => `<section class="card tday"><span class="kicker">${esc(d.sub)}</span><h2>${esc(d.name)}</h2><ol>${d.ex.map(([n, s, r]) => A && A.has(n)
      ? `<li><button type="button" class="exbtn" data-ex="${esc(n)}" data-sr="${s} × ${esc(r)}"><span>${esc(n)}</span><i aria-hidden="true">▶</i></button><b>${s} × ${esc(r)}</b></li>`
      : `<li><span>${esc(n)}</span><b>${s} × ${esc(r)}</b></li>`).join('')}</ol><p class="muted">${d.ex.reduce((n, e) => n + e[1], 0)} Arbeitssätze</p></section>`).join('');
    if (A) {
      // Fenster mit der Animation
      document.body.insertAdjacentHTML('beforeend', `<div class="exm" id="exm" hidden role="dialog" aria-modal="true" aria-labelledby="exm-t"><div class="exm-box"><button type="button" class="exm-x" id="exm-x" aria-label="Schließen">×</button><span class="kicker" id="exm-k"></span><h2 id="exm-t"></h2><svg viewBox="0 0 200 200" class="exsvg" id="exm-svg" role="img"></svg><p class="muted small" id="exm-n"></p><ul class="extips" id="exm-tips"></ul></div></div>`);
      let stop = null, lastBtn = null;
      const close = () => { if (stop) stop(); stop = null; $('exm').hidden = true; document.body.style.overflow = ''; if (lastBtn) lastBtn.focus(); };
      const open = btn => {
        const n = btn.dataset.ex, x = A.info(n); lastBtn = btn;
        $('exm-t').textContent = n; $('exm-k').textContent = btn.dataset.sr + ' · ' + btn.closest('.tday').querySelector('h2').textContent;
        $('exm-n').textContent = x.note || ''; $('exm-n').hidden = !x.note;
        $('exm-svg').setAttribute('aria-label', 'Animation: ' + n);
        $('exm-tips').innerHTML = x.tip.map(t => `<li>${esc(t)}</li>`).join('');
        $('exm').hidden = false; document.body.style.overflow = 'hidden'; $('exm-x').focus();
        stop = A.play($('exm-svg'), n);
      };
      $('tdays').addEventListener('click', e => { const b = e.target.closest('.exbtn'); if (b) open(b); });
      $('exm').addEventListener('click', e => { if (e.target.id === 'exm' || e.target.id === 'exm-x') close(); });
      addEventListener('keydown', e => { if (e.key === 'Escape' && !$('exm').hidden) close(); });
    }
  }

  if (page === 'food') {
    const N = S.nutrition;
    $('macros').innerHTML = [[N.kcal.toLocaleString('de-DE'), 'kcal'], [N.p + ' g', 'Protein'], [N.c + ' g', 'Kohlenhydrate'], [N.f + ' g', 'Fett'], N.fiber ? [N.fiber + ' g', 'Ballaststoffe'] : null, [N.water, 'Wasser']].filter(Boolean).map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
    if (N.micros && N.micros.length && $('micros')) { $('micros').innerHTML = microHTML(N); $('micros').hidden = false; }
    $('meals').innerHTML = N.meals.map(m => `<section class="card meal">${m.time ? `<span class="mtime">ca. ${esc(m.time)} Uhr</span>` : ''}<h2>${esc(m.name)}</h2><ul>${m.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>${m.note ? `<p class="muted">${esc(m.note)}</p>` : ''}</section>`).join('');
  }

  if (page === 'coaching' && S.coaching) {
    const K = S.coaching, money = n => Number(n).toLocaleString('de-DE', { minimumFractionDigits: Number(n) % 1 ? 2 : 0 }) + ' €';
    $('co-claim').textContent = K.claim || '';
    $('co-intro').textContent = K.intro;
    $('co-wt').textContent = K.whyTitle || 'Warum mit mir';
    $('co-why').innerHTML = (K.why || []).map(([t, d]) => `<div class="co-w"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');
    $('co-at').textContent = K.appTitle; $('co-atext').textContent = K.appText;
    $('co-app').innerHTML = K.app.map(([t, d]) => `<div class="co-a"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');
    if (K.appNote) { $('co-anote').textContent = K.appNote; $('co-anote').hidden = false; }
    $('co-packs').innerHTML = K.packages.map(p => `<div class="co-pack${p.best ? ' best' : ''}">${p.best ? '<span class="co-badge">Beliebt</span>' : ''}<span class="co-len">${p.months} Monate</span><div class="co-amount"><b>${money(p.price)}</b><span>${esc(K.per)}</span></div><span class="muted small">Mindestlaufzeit ${p.months} Monate</span></div>`).join('');
    $('co-terms').textContent = K.terms; $('co-spots').textContent = K.spots || '';
    ['co-cta', 'co-cta2'].forEach(id => { $(id).textContent = K.cta + ' →'; if (safe(K.ctaUrl)) $(id).href = K.ctaUrl; });
    if (safe(K.bookUrl)) { ['co-book', 'co-book2'].forEach(id => { $(id).textContent = K.book || 'Erstgespräch buchen'; $(id).href = K.bookUrl; $(id).hidden = false; });
      if (K.bookNote) { $('co-booknote').textContent = K.bookNote; $('co-booknote').hidden = false; } }
    $('co-incl').innerHTML = K.included.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('');
    $('co-steps').innerHTML = K.steps.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('');
    $('co-week').innerHTML = K.week.map(([t, d]) => `<div class="co-day"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');
    $('co-faq').innerHTML = K.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  }

  if (page === 'supps') {
    if (S.discountCode) $('code').innerHTML = `Mit meinem Code sparst du bei GN: <b>${esc(S.discountCode)}</b>`; else $('code').remove();
    const cats = S.supplementCategories.filter(c => S.supplements.some(p => p.cat === c));
    let cur = 'Alle';
    const draw = () => {
      $('chips').innerHTML = ['Alle', ...cats].map(c => `<button class="chip" aria-pressed="${c === cur}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
      $('supps').innerHTML = cats.filter(c => cur === 'Alle' || c === cur).map(c => `<h2 class="sec">${esc(c)}</h2><div class="pgrid">${S.supplements.filter(p => p.cat === c).map(p => `<a class="card prod" href="${esc(p.url)}" target="_blank" rel="noopener"><div class="pimg"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></div><b>${esc(p.name)}</b>${p.dose ? `<span class="dose">${esc(p.dose)}</span>` : ''}${p.note ? `<span class="pnote">${esc(p.note)}</span>` : ''}<span class="go">Ansehen ↗</span></a>`).join('')}</div>`).join('');
    };
    $('chips').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; cur = b.dataset.c; draw(); });
    draw();
  }

  if (page === 'prot') loadProtocols();
  // (Zahlen werden nicht mehr animiert hochgezählt, sie stehen sofort da.)

  // ---------- Protokoll ----------
  async function loadProtocols() {
    const rows = await fetchProt(5000);
    if (!Array.isArray(rows) || !rows.length) return;      // gesperrt oder leer -> Bereich bleibt unsichtbar
    if ($('prot-off')) $('prot-off').remove();
    const fmt = (n, d) => (+n).toLocaleString('de-DE', { maximumFractionDigits: d == null ? 3 : d });
    const dmy = d => new Date(d + 'T12:00').toLocaleDateString('de-DE');
    const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const dose = e => e.dose == null ? '' : fmt(e.dose) + (e.unit ? ' ' + e.unit : '');
    const isoD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const ago = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return isoD(d); };
    // Aktuell
    const since = ago(13), cur = {};
    rows.filter(e => e.day >= since).forEach(e => { const c = cur[e.substance] = cur[e.substance] || { last: e, days: new Set() }; c.days.add(e.day); });
    const first = {}; rows.forEach(e => { first[e.substance] = e.day; });
    // Mein Stack: jede Substanz mit Zeitraum, Dosis-Spanne und Anzahl, getrennt nach Steroiden und Peptiden
    const stack = {};
    rows.forEach(e => {
      const s = stack[e.substance] = stack[e.substance] || { cat: e.category || 'Sonstiges', first: e.day, last: e.day, n: 0, doses: [], unit: e.unit, cur: e };
      s.first = e.day < s.first ? e.day : s.first; s.n++; if (s.cur.dose == null && e.dose != null) s.cur = e;
      if (e.dose != null && e.unit === s.unit) s.doses.push(+e.dose);
    });
    const order = ['Steroid', 'Peptid'], cats = [...new Set(Object.values(stack).map(s => s.cat))].sort((a, b) => (order.indexOf(a) + 1 || 9) - (order.indexOf(b) + 1 || 9));
    const plural = { Steroid: 'Steroide', Peptid: 'Peptide' };
    $('pr-stack').innerHTML = cats.map(c => `<h3 class="h3">${esc(plural[c] || c)}</h3><div class="stack">${Object.entries(stack).filter(([, s]) => s.cat === c).sort((a, b) => b[1].last.localeCompare(a[1].last)).map(([n, s]) => {
      const lo = Math.min(...s.doses), hi = Math.max(...s.doses), active = s.last >= since;
      const range = s.doses.length ? (lo === hi ? fmt(lo) : `${fmt(lo)}–${fmt(hi)}`) + ' ' + s.unit : '–';
      return `<button type="button" class="card srow" data-sub="${esc(n)}"><div class="stop"><b>${esc(n)}</b><span class="badge${active ? ' on' : ''}">${active ? 'Aktuell' : 'Abgeschlossen'}</span></div><dl><div><dt>Zeitraum</dt><dd>${dmy(s.first)} – ${active ? 'heute' : dmy(s.last)}</dd></div><div><dt>Dosis</dt><dd>${esc(range)}</dd></div><div><dt>Letzte</dt><dd>${esc(dose(s.cur) || '–')}</dd></div><div><dt>Einträge</dt><dd>${s.n}</dd></div></dl><span class="more">Alle Einträge & Infos ansehen →</span></button>`;
    }).join('')}</div>`).join('');
    // Fenster: alle Einträge einer Substanz + Kurzinfo zu Wirkung und Nebenwirkungen
    if (!$('sm')) document.body.insertAdjacentHTML('beforeend', `<div class="exm" id="sm" hidden role="dialog" aria-modal="true" aria-labelledby="sm-t"><div class="exm-box sm-box"><button type="button" class="exm-x" id="sm-x" aria-label="Schließen">×</button><span class="kicker" id="sm-k"></span><h2 id="sm-t"></h2><div id="sm-body"></div></div></div>`);
    let smLast = null;
    const smClose = () => { $('sm').hidden = true; document.body.style.overflow = ''; if (smLast) smLast.focus(); };
    const smOpen = btn => {
      const n = btn.dataset.sub, st = stack[n], info = (window.PROTOCOL_INFO || {})[n], list = rows.filter(e => e.substance === n); smLast = btn;
      $('sm-t').textContent = n; $('sm-k').textContent = `${st.cat} · ${list.length} Einträge · ${dmy(st.first)} – ${dmy(st.last)}`;
      const li = a => `<ul class="extips">${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
      const infoHTML = info ? `<div class="sminfo"><p>${esc(info.what)}</p><h3 class="h4">Hauptwirkung</h3>${li(info.main)}<h3 class="h4">Mögliche Nebenwirkungen</h3>${li(info.side)}<p class="muted small"><b>Rechtlich:</b> ${esc(info.legal)}</p><p class="muted small">Allgemeine Infos, keine Empfehlung und kein Ersatz für einen Arzt.</p></div>` : '';
      const byCycle = list.reduce((m, e) => { const k = e.note || ''; (m[k] = m[k] || []).push(e); return m; }, {});
      const logHTML = Object.entries(byCycle).map(([k, es]) => `${k ? `<h3 class="h4">${esc(k)}</h3>` : ''}<ul class="smlog">${es.map(e => `<li><span>${DAYS[new Date(e.day + 'T12:00').getDay()]} ${dmy(e.day)}</span><b>${esc(dose(e) || '–')}</b></li>`).join('')}</ul>`).join('');
      $('sm-body').innerHTML = infoHTML + `<h3 class="h4" style="margin-top:16px">Alle Einträge meines Hamsters</h3>` + logHTML;
      $('sm').hidden = false; document.body.style.overflow = 'hidden'; $('sm-x').focus(); $('sm').querySelector('.exm-box').scrollTop = 0;
    };
    $('pr-stack').addEventListener('click', e => { const b = e.target.closest('[data-sub]'); if (b) smOpen(b); });
    $('sm').addEventListener('click', e => { if (e.target.id === 'sm' || e.target.id === 'sm-x') smClose(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sm').hidden) smClose(); });
    $('pr-cur').innerHTML = Object.entries(cur).map(([n, c]) => `<div class="card mini"><span class="cat">${esc(c.last.category || '')}</span><b>${esc(n)}</b><span class="big">${esc(dose(c.last))}</span><span class="muted">${c.days.size} von 14 Tagen · seit ${dmy(first[n])}</span></div>`).join('') || '<p class="sub">In den letzten 14 Tagen nichts eingetragen.</p>';
    // Diagramm je Substanz (Tagesdosis der letzten 90 Tage)
    const subs = [...new Set(rows.map(e => e.substance))].sort((a, b) => a.localeCompare(b, 'de'));
    const sel = $('pr-sel'); sel.innerHTML = subs.map(s => `<option>${esc(s)}</option>`).join('');
    if (Object.keys(cur).length) sel.value = Object.keys(cur)[0];
    const chart = () => {
      const n = sel.value, perDay = {}, mine = rows.filter(e => e.substance === n && e.dose != null);
      const unit = mine.length ? mine[0].unit : '';           // Einheit des neuesten Eintrags; andere Einheiten nicht mischen
      mine.filter(e => e.unit === unit).forEach(e => { perDay[e.day] = (perDay[e.day] || 0) + +e.dose; });
      const days = Array.from({ length: 90 }, (_, i) => ago(89 - i)), vals = days.map(d => perDay[d] || 0), max = Math.max(...vals, 0);
      const W = 360, H = 140, bw = W / days.length;
      $('pr-chart').innerHTML = max ? `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Tagesdosis ${esc(n)} der letzten 90 Tage"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a1f"/><stop offset="1" stop-color="#e8500e"/></linearGradient></defs><line x1="0" y1="${H - .5}" x2="${W}" y2="${H - .5}" stroke="#26262a"/>${vals.map((v, i) => v ? `<rect x="${(i * bw + .3).toFixed(2)}" y="${(H - Math.max(3, v / max * H)).toFixed(1)}" width="${Math.max(1, bw - .6).toFixed(2)}" height="${Math.max(3, v / max * H).toFixed(1)}" fill="url(#g)"><title>${dmy(days[i])}: ${fmt(v)} ${esc(unit)}</title></rect>` : '').join('')}</svg><div class="axis"><span>${dmy(days[0])}</span><span>heute</span></div>` : '<p class="sub">Keine Dosis in den letzten 90 Tagen.</p>';
      const active = vals.filter(Boolean).length;
      $('pr-chart-sub').textContent = max ? `Tagesdosis der letzten 90 Tage · an ${active} Tagen genommen · höchste Tagesdosis ${fmt(max)} ${unit}` : '';
    };
    sel.addEventListener('change', chart); chart();
    // Tagebuch
    const groups = []; rows.forEach(e => { const g = groups[groups.length - 1]; if (g && g.day === e.day) g.items.push(e); else groups.push({ day: e.day, items: [e] }); });
    let shown = 0;
    const more = () => {
      const next = groups.slice(shown, shown + 14); shown += next.length;
      $('pr-log').insertAdjacentHTML('beforeend', next.map(g => `<div class="card day"><b>${DAYS[new Date(g.day + 'T12:00').getDay()]} ${dmy(g.day)}</b><ul>${g.items.map(e => `<li><span>${esc(e.substance)}</span><span>${esc(dose(e))}</span>${e.note ? `<small>${esc(e.note)}</small>` : ''}</li>`).join('')}</ul></div>`).join(''));
      $('pr-more').hidden = shown >= groups.length;
    };
    $('pr-more').addEventListener('click', more); more();
    $('protocols').hidden = false;
  }
})();
