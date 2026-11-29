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
  $('protocols').hidden = !S.showProtocols;
  $('yr').textContent = new Date().getFullYear();
})();
