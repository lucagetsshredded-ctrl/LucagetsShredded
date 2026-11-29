'use strict';
// Versteckte Seite: Luca trägt hier sein Protokoll ein (Login mit dem Coach-Account der Academy).
const CFG = window.SITE.protocolApi;
const sb = supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true } });
const $ = id => document.getElementById(id);
const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const td = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
const dmy = d => new Date(d + 'T12:00').toLocaleDateString('de-DE');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d) => (+n || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const num = v => { const x = parseFloat(String(v).replace(',', '.')); return Number.isFinite(x) ? x : null; };
function toast(t) { const e = $('toast'); e.textContent = t; e.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(() => e.className = 'toast', 2600); }
function ok(res, msg) { if (res.error) { console.error(res.error); toast(msg || 'Fehler: ' + res.error.message); res.error.handled = true; throw res.error; } return res.data; }
const S = { prot: null, settings: {}, all: false };

async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return showLogin();
  const me = await sb.from('profiles').select('role').eq('id', session.user.id).single();
  if (me.error || !me.data || me.data.role !== 'coach') { await sb.auth.signOut(); return showLogin('Kein Zugriff. Nur Luca kann hier eintragen.'); }
  S.settings = ok(await sb.from('settings').select('protocols_public').eq('id', 1).single());
  await loadProt();
  $('login').hidden = true; $('app').hidden = false; render();
}
function showLogin(err) { $('app').hidden = true; $('login').hidden = false; $('lerr').textContent = err || ''; }
$('lf').addEventListener('submit', async e => {
  e.preventDefault(); const b = e.target.querySelector('button'); b.disabled = true; $('lerr').textContent = '';
  const { error } = await sb.auth.signInWithPassword({ email: $('le').value.trim(), password: $('lp').value });
  b.disabled = false; $('lp').value = '';
  if (error) { $('lerr').textContent = 'E-Mail oder Passwort falsch.'; return; }
  boot();
});
$('out').addEventListener('click', async () => { await sb.auth.signOut(); S.prot = null; showLogin(); });
function render() { $('main').innerHTML = protView(); }

const PCATS = ['Peptid', 'Steroid', 'Medikament', 'Supplement', 'Sonstiges'];
const PUNITS = ['mg', 'mcg', 'IE', 'ml', 'g', 'Tablette(n)', 'Kapsel(n)', 'Tropfen'];
async function loadProt() {
  const res = await sb.from('protocol_log').select('*').order('day', { ascending: false }).order('id', { ascending: false }).limit(5000);
  if (res.error) { toast(/protocol_log/.test(res.error.message) ? 'Protokoll ist noch nicht freigeschaltet (SQL-Update 005 fehlt)' : 'Protokoll konnte nicht geladen werden'); S.prot = []; return; }
  S.prot = res.data;
}
const doseTxt = e => e.dose == null ? '' : fmt(e.dose, e.dose % 1 ? (String(e.dose).split('.')[1] || '').length : 0) + (e.unit ? ' ' + e.unit : '');
function protView() {
  const P = S.prot || [], pub = !!S.settings.protocols_public, today = iso(td());
  const subs = [...new Set(P.map(e => e.substance))].sort((a, b) => a.localeCompare(b, 'de'));
  const lastDay = P.length ? P[0].day : null;
  const days = []; P.forEach(e => { const g = days[days.length - 1]; if (g && g.day === e.day) g.items.push(e); else days.push({ day: e.day, items: [e] }); });
  const shown = days.slice(0, S.all ? days.length : 30);
  return `<h2 class='sec'>Mein Protokoll</h2>
  <div class='card ${pub ? '' : 'alert'}' style='margin-bottom:14px'><h3>Auf lucagetsshredded: ${pub ? '<span style="color:var(--ok)">öffentlich sichtbar</span>' : 'verborgen'}</h3><p class='sub'>${pub ? 'Jeder Besucher deiner Website sieht dein Protokoll.' : 'Du kannst schon alles eintragen. Niemand außer dir sieht es, auch technisch nicht, bis du es freischaltest.'}</p><button class='btn ${pub ? 'sec' : ''}' data-act='prot-pub'>${pub ? 'Wieder verbergen' : 'Öffentlich schalten'}</button></div>
  <div class='card' style='margin-bottom:14px'><h3>Neuer Eintrag</h3>
    <div class='two'><label class='fl'>Datum<input type='date' id='pr-day' value='${today}' max='${today}'></label><label class='fl'>Substanz<input id='pr-sub' list='pr-subs' placeholder='z. B. BPC-157' autocomplete='off'></label>
    <label class='fl'>Dosis<input id='pr-dose' inputmode='decimal' placeholder='z. B. 250'></label><label class='fl'>Einheit<input id='pr-unit' list='pr-units' placeholder='mg, mcg, IE …'></label>
    <label class='fl'>Kategorie<input id='pr-cat' list='pr-cats' placeholder='Peptid, Medikament …'></label><label class='fl'>Notiz (optional)<input id='pr-note' maxlength='500' placeholder='z. B. subkutan, morgens'></label></div>
    <datalist id='pr-subs'>${subs.map(x => `<option value='${esc(x)}'>`).join('')}</datalist><datalist id='pr-units'>${PUNITS.map(x => `<option value='${x}'>`).join('')}</datalist><datalist id='pr-cats'>${PCATS.map(x => `<option value='${x}'>`).join('')}</datalist>
    <div class='inline'><button class='btn' data-act='prot-add'>Eintragen</button>${lastDay && lastDay !== today ? `<button class='btn sec' data-act='prot-copy'>Alles vom ${dmy(lastDay)} für heute übernehmen</button>` : ''}</div>
    <p class='sub' style='margin-top:8px'>Tipp: Tippst du eine Substanz an, die du schon mal hattest, werden Dosis, Einheit und Kategorie vom letzten Mal übernommen.</p></div>
  <details class='card' style='margin-bottom:14px'><summary style='cursor:pointer;font-weight:700'>Alte Notizen importieren</summary>
    <p class='sub' style='margin-top:8px'>Eine Zeile pro Dosis, Felder mit Semikolon getrennt:<br><code>Datum; Substanz; Dosis; Einheit; Kategorie; Notiz</code><br>Beispiel: <code>03.09.2026; BPC-157; 250; mcg; Peptid; morgens</code><br>Kategorie und Notiz sind optional.</p>
    <textarea id='pr-imp' rows='6' placeholder='03.09.2026; BPC-157; 250; mcg; Peptid'></textarea>
    <button class='btn' style='margin-top:10px' data-act='prot-imp'>Importieren</button></details>
  <div class='card'><h3>Verlauf (${P.length} Einträge)</h3>${shown.length ? shown.map(g => `<p style='margin:14px 0 6px'><b>${DAYS[new Date(g.day + 'T12:00').getDay()]} ${dmy(g.day)}</b></p><ul class='list'>${g.items.map(e => `<li><div><b>${esc(e.substance)}${e.dose != null ? ' · ' + esc(doseTxt(e)) : ''}</b><small>${esc([e.category, e.note].filter(Boolean).join(' · '))}</small></div><button class='x' data-act='prot-del' data-id='${e.id}' aria-label='Eintrag löschen'>×</button></li>`).join('')}</ul>`).join('') : `<p class='empty'>Noch keine Einträge.</p>`}
  ${days.length > shown.length ? `<button class='btn sec' style='margin-top:12px' data-act='prot-all'>Alle ${days.length} Tage anzeigen</button>` : ''}</div>`;
}
function parseDay(t) {
  t = t.trim(); let m;
  if ((m = t.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/))) { const y = +m[3] < 100 ? 2000 + +m[3] : +m[3]; return `${y}-${pad(+m[2])}-${pad(+m[1])}`; }
  if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
  return null;
}
async function protInsert(rows) {
  const out = [];
  for (let i = 0; i < rows.length; i += 500) out.push(...ok(await sb.from('protocol_log').insert(rows.slice(i, i + 500)).select(), 'Speichern fehlgeschlagen'));
  S.prot = [...out, ...S.prot].sort((a, b) => a.day < b.day ? 1 : a.day > b.day ? -1 : b.id - a.id);
  return out.length;
}


document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const d = t.dataset;
  try {
    switch (d.act) {
      case 'prot-pub': {
        const on = !S.settings.protocols_public;
        if (on && !confirm('Protokoll öffentlich auf deiner Website zeigen? Am besten vorher rechtlich prüfen lassen.')) return;
        ok(await sb.from('settings').update({ protocols_public: on }).eq('id', 1));
        S.settings.protocols_public = on; toast(on ? 'Protokoll ist jetzt öffentlich' : 'Protokoll ist verborgen'); return render();
      }
      case 'prot-add': {
        const sub = $('pr-sub').value.trim(), day = $('pr-day').value || iso(td()), dose = $('pr-dose').value.trim();
        if (!sub) return toast('Bitte Substanz eingeben');
        if (dose && num(dose) === null) return toast('Dosis bitte als Zahl, z. B. 2,5');
        t.disabled = true;
        try { await protInsert([{ day, substance: sub, dose: dose ? num(dose) : null, unit: $('pr-unit').value.trim(), category: $('pr-cat').value.trim(), note: $('pr-note').value.trim() }]); toast('Eingetragen'); }
        finally { t.disabled = false; }
        return render();
      }
      case 'prot-copy': {
        const last = S.prot[0].day, rows = S.prot.filter(e => e.day === last).map(e => ({ day: iso(td()), substance: e.substance, dose: e.dose, unit: e.unit, category: e.category, note: e.note }));
        if (!confirm(`${rows.length} Einträge vom ${dmy(last)} für heute übernehmen?`)) return;
        await protInsert(rows); toast(`${rows.length} Einträge übernommen`); return render();
      }
      case 'prot-imp': {
        const lines = $('pr-imp').value.split('\n').map(l => l.trim()).filter(Boolean), rows = [], bad = [];
        lines.forEach((l, i) => {
          const f = l.split(';').map(x => x.trim()), day = parseDay(f[0] || ''), dose = f[2] ? num(f[2]) : null;
          if (!day || !f[1] || (f[2] && dose === null)) bad.push(i + 1);
          else rows.push({ day, substance: f[1].slice(0, 80), dose, unit: (f[3] || '').slice(0, 20), category: (f[4] || '').slice(0, 40), note: (f[5] || '').slice(0, 500) });
        });
        if (bad.length) return toast(`Zeile ${bad.slice(0, 5).join(', ')} nicht lesbar. Format: Datum; Substanz; Dosis; Einheit`);
        if (!rows.length) return toast('Nichts zum Importieren');
        if (!confirm(`${rows.length} Einträge importieren?`)) return;
        const n = await protInsert(rows); toast(`${n} Einträge importiert`); return render();
      }
      case 'prot-del': {
        if (!confirm('Eintrag löschen?')) return;
        ok(await sb.from('protocol_log').delete().eq('id', +d.id));
        S.prot = S.prot.filter(e => e.id !== +d.id); return render();
      }
      case 'prot-all': S.all = true; return render();
    }
  } catch (err) { if (!err || !err.handled) console.error(err); }
});
document.addEventListener('change', e => {
  const t = e.target;
    if (t.id === 'pr-sub' && S.prot) {
      const last = S.prot.find(e => e.substance.toLowerCase() === t.value.trim().toLowerCase());
      if (last) { if (!$('pr-dose').value && last.dose != null) $('pr-dose').value = String(last.dose).replace('.', ','); if (!$('pr-unit').value) $('pr-unit').value = last.unit; if (!$('pr-cat').value) $('pr-cat').value = last.category; }
      return;
    }
});
boot();
