'use strict';
// Versteckte Seite: zeigt, wie oft lucagetsshredded.pages.dev besucht wurde.
// Login mit dem Coach-Account, genau wie bei /eintragen.
(() => {
  const CFG = window.SITE.protocolApi;
  const sb = supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true } });
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const td = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dmy = s => new Date(s + 'T12:00').toLocaleDateString('de-DE');

  let ROWS = [], range = 7;
  const NAMES = {
    '/': 'Startseite', '/training': 'Training', '/ernaehrung': 'Ernährung',
    '/supplement-stack': 'Supplement-Stack', '/protokoll': 'Protokoll (Hamster-Stack)',
    '/coaching': 'Coaching', '/impressum': 'Impressum', '/datenschutz': 'Datenschutz', '/404': 'Nicht gefunden'
  };

  async function load() {
    const since = iso(addDays(td(), -89));
    const r = await sb.from('page_views').select('at,path,kind,label,ref,city,region,country').gte('at', since).order('at', { ascending: false }).limit(20000);
    ROWS = r.error ? null : r.data;
    if (r.error) console.error(r.error);
  }

  function render() {
    if (ROWS === null) { $('body').innerHTML = `<div class="card"><b>Noch nicht eingerichtet</b><p class="muted">Führe das SQL für die Statistik in Supabase aus, danach wird gezählt.</p></div>`; return; }
    const since = iso(addDays(td(), -range + 1));
    const inR = ROWS.filter(x => x.at.slice(0, 10) >= since);
    const views = inR.filter(x => x.kind === 'view'), clicks = inR.filter(x => x.kind === 'click');
    const today = iso(td()), vToday = ROWS.filter(x => x.kind === 'view' && x.at.slice(0, 10) === today).length;
    const prevFrom = iso(addDays(td(), -2 * range + 1));
    const vPrev = ROWS.filter(x => x.kind === 'view' && x.at.slice(0, 10) >= prevFrom && x.at.slice(0, 10) < since).length;
    const diff = vPrev ? Math.round((views.length - vPrev) / vPrev * 100) : null;
    const btns = [[7, '7 Tage'], [30, '30 Tage'], [90, '90 Tage']].map(([v, l]) => `<button class="chip${range === v ? ' on' : ''}" data-r="${v}">${l}</button>`).join('');
    const days = []; for (let k = range - 1; k >= 0; k--) days.push(iso(addDays(td(), -k)));
    const per = days.map(d => views.filter(x => x.at.slice(0, 10) === d).length), mx = Math.max(1, ...per);
    const avg = Math.round(views.length / range * 10) / 10;
    const bars = days.map((d, i) => `<div class="sbar" title="${dmy(d)}: ${per[i]}"><b style="height:${Math.round(per[i] / mx * 100)}%"></b><span>${per[i] || ''}</span></div>`).join('');
    // Stadt + Bundesland zu einer Zeile zusammenziehen, z. B. "Düren (Nordrhein-Westfalen)"
    const ort = x => ({ ort: !x.city ? '' : x.city + (x.region && x.region !== x.city ? ' (' + x.region + ')' : '') });
    const top = (arr, key, n) => { const m = {}; arr.forEach(x => { const k = (x[key] || '').trim(); if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n); };
    const list = (rows, empty) => { const max = Math.max(1, ...rows.map(r => r[1]));
      return rows.length ? `<ul class="slist">${rows.map(([k, n]) => `<li><i style="width:${Math.round(n / max * 100)}%"></i><span>${esc(NAMES[k] || k)}</span><b>${n}</b></li>`).join('')}</ul>` : `<p class="muted">${empty}</p>`; };

    $('body').innerHTML = `
    <div class="card">
      <div class="sctop"><div>
        <div class="snow"><b>${views.length.toLocaleString('de-DE')}</b>${diff === null ? '' : `<span class="sdiff ${diff > 0 ? 'up' : diff < 0 ? 'down' : ''}">${diff > 0 ? '▲ +' : diff < 0 ? '▼ ' : '● '}${diff}&nbsp;%</span>`}</div>
        <span class="muted">Seitenaufrufe in ${range} Tagen · Ø ${avg.toLocaleString('de-DE')} pro Tag</span>
        <p class="muted small" style="margin:6px 0 0">Heute: <b>${vToday}</b> · Klicks insgesamt: <b>${clicks.length}</b></p>
      </div><nav class="chips" id="rg">${btns}</nav></div>
      <div class="sbars">${bars}</div>
      <p class="muted small" style="margin:6px 0 0">${dmy(days[0])} bis ${dmy(days[days.length - 1])}</p>
    </div>
    <h2 class="sec">Welche Bereiche</h2>
    <div class="card">${list(top(views, 'path', 12), 'Noch keine Aufrufe.')}</div>
    <h2 class="sec">Woher die Besucher kommen</h2>
    <div class="card">${list(top(views.map(ort), 'ort', 15), 'Noch keine Orte erfasst. Wird ab jetzt mitgezählt.')}
    <p class="muted small" style="margin:10px 0 0">Stadt und Bundesland kommen von Cloudflare. IP-Adressen werden nicht abgefragt und nicht gespeichert.</p></div>
    <h2 class="sec">Was angeklickt wurde</h2>
    <div class="card">${list(top(clicks, 'label', 14), 'Noch keine Klicks.')}</div>
    <h2 class="sec">Woher die Leute kommen</h2>
    <div class="card">${list(top(views.filter(x => x.ref), 'ref', 10), 'Bisher nur Direktaufrufe (Link getippt, Lesezeichen oder Instagram-App).')}</div>
    <p class="muted small">Anonym gezählt: kein Cookie, keine IP, keine Kennung. „Aufrufe“ sind Seitenaufrufe, nicht einzelne Personen.</p>`;
  }

  async function start() {
    const { data: { user } } = await sb.auth.getUser();
    if (!user) { $('login').hidden = false; return; }
    const { data: p } = await sb.from('profiles').select('role').eq('id', user.id).single();
    if (!p || p.role !== 'coach') { await sb.auth.signOut(); $('lerr').textContent = 'Dieser Bereich ist nur für Luca.'; $('login').hidden = false; return; }
    $('login').hidden = true; $('app').hidden = false;
    await load(); render();
  }

  $('lf').addEventListener('submit', async e => {
    e.preventDefault(); $('lerr').textContent = '';
    const b = e.target.querySelector('button'); b.disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email: $('le').value.trim(), password: $('lp').value });
    b.disabled = false;
    if (error) { $('lerr').textContent = 'E-Mail oder Passwort ist falsch.'; return; }
    await start();
  });
  $('out').addEventListener('click', async () => { await sb.auth.signOut(); location.reload(); });
  document.addEventListener('click', e => { const t = e.target.closest('[data-r]'); if (!t) return; range = +t.dataset.r; render(); });
  $('login').hidden = true;
  start();
})();
