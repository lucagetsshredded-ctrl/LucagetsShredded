'use strict';
// Shop: Verkaufsseite und Fragebogen.
(() => {
  const S = window.SITE, SH = S.shop || {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = document.body.dataset.page;
  const eur = n => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  const tage = SH.lieferTage || 3;
  document.querySelectorAll('.yr').forEach(e => { e.textContent = new Date().getFullYear(); });

  const bereit = p => !!(SH.live && p.payUrl);

  if (page === 'shop') {
    $('shop-sub').textContent = `Ich baue dir deinen Trainings- oder Ernährungsplan nach deinen Antworten – kein Baukasten, keine Vorlage. Fertig innerhalb von ${tage} Werktagen.`;
    $('step-liefer').textContent = `Innerhalb von ${tage} Werktagen schicke ich dir deinen fertigen Plan als PDF per E-Mail.`;
    $('shop-tax').innerHTML = SH.kleinunternehmer
      ? 'Alle Preise sind Endpreise. Kein Ausweis der Umsatzsteuer nach § 19 UStG (Kleinunternehmerregelung).'
      : 'Alle Preise verstehen sich inklusive 19 % Umsatzsteuer.';

    $('shop').innerHTML = (SH.produkte || []).map(p => `
      <article class="card shopcard${p.best ? ' best' : ''}">
        ${p.best ? '<span class="tag">Beliebt</span>' : ''}
        <h2>${esc(p.name)}</h2>
        <div class="price"><b>${eur(p.preis)}</b><span>einmalig</span></div>
        <ul class="ticks">${p.punkte.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        ${bereit(p)
          ? `<a class="btn buy" href="${esc(p.payUrl)}">Zahlungspflichtig bestellen</a>`
          : `<button class="btn buy" type="button" disabled>Bald verfügbar</button>`}
      </article>`).join('');

    if (!SH.live) {
      const n = document.createElement('p');
      n.className = 'muted small soon';
      n.textContent = 'Der Verkauf startet in Kürze. Die Zahlungsabwicklung wird gerade eingerichtet.';
      $('shop').after(n);
    }
  }

  if (page === 'fragebogen') {
    const q = new URLSearchParams(location.search);
    const prod = (SH.produkte || []).find(p => p.id === q.get('p'));
    $('fb-prod').textContent = prod ? prod.name : 'Dein Plan';
    $('fb-liefer').textContent = tage;

    const api = S.protocolApi;
    const form = $('fb');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = $('fb-send'); const stat = $('fb-stat');
      if (!form.reportValidity()) return;
      btn.disabled = true; stat.textContent = 'Wird gesendet …';
      const data = {};
      new FormData(form).forEach((v, k) => { data[k] = typeof v === 'string' ? v.slice(0, 2000) : v; });
      const body = JSON.stringify({
        produkt: prod ? prod.id : (q.get('p') || ''),
        name: String(data.name || '').slice(0, 120),
        email: String(data.email || '').slice(0, 160),
        zahlung_ref: q.get('session_id') || '',
        antworten: data
      });
      try {
        const r = await fetch(`${api.url}/rest/v1/plan_orders`, {
          method: 'POST',
          headers: { apikey: api.key, Authorization: 'Bearer ' + api.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body
        });
        if (!r.ok) throw new Error(await r.text());
        form.hidden = true;
        $('fb-done').hidden = false;
        window.scrollTo(0, 0);
      } catch (err) {
        btn.disabled = false;
        stat.innerHTML = `Das hat nicht geklappt. Bitte schick mir deine Antworten einfach per E-Mail an <a href="mailto:${esc(SH.kontakt || '')}">${esc(SH.kontakt || '')}</a>, dann geht nichts verloren.`;
        console.warn('Fragebogen', err.message);
      }
    });
  }
})();
