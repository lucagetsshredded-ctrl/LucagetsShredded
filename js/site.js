'use strict';
(() => {
  const S = window.SITE, $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safe = u => /^https:\/\//.test(u || '');
  $('claim').textContent = S.claim;
  $('socials').innerHTML = S.socials.filter(s => safe(s.url)).map(s => `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener"><b>${esc(s.name)}</b><span>${esc(s.handle)}</span></a>`).join('');
  if (safe(S.coachingFormUrl)) $('apply').href = S.coachingFormUrl; else $('apply').remove();
  $('login').href = S.academyUrl;
  if (S.discountCode) $('code').innerHTML = `Rabattcode bei GN: <b>${esc(S.discountCode)}</b>`; else $('code').remove();
  $('supps').innerHTML = S.supplements.map(p => `<a class="card prod" href="${esc(p.url)}" target="_blank" rel="noopener"><div class="pimg"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></div><b>${esc(p.name)}</b><span class="go">Ansehen ↗</span></a>`).join('');
  loadProtocols();

  // ---------- Protokoll ----------
  async function loadProtocols() {
    const api = S.protocolApi; if (!api || !safe(api.url)) return;
    let rows;
    try {
      const r = await fetch(`${api.url}/rest/v1/protocol_log?select=day,substance,category,dose,unit,note&order=day.desc,id.desc&limit=5000`, { headers: { apikey: api.key, Authorization: 'Bearer ' + api.key } });
      if (!r.ok) return; rows = await r.json();
    } catch (e) { return; }
    if (!Array.isArray(rows) || !rows.length) return;      // gesperrt oder leer -> Bereich bleibt unsichtbar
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
  $('yr').textContent = new Date().getFullYear();
})();
