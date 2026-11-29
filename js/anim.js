'use strict';
// =====================================================================
//  Übungs-Animationen: eine Figur (Seite, von vorne oder von oben),
//  Start- und Endposition je Übung, dazwischen läuft die Bewegung hin und her.
//  Arme und Beine werden automatisch so gebeugt, dass Hände/Füße am Ziel sind.
// =====================================================================
window.EXANIM = (() => {
  const L = { torso: 50, ua: 30, fa: 28, th: 38, sh: 36, toe: 13 };
  const rad = d => d * Math.PI / 180;
  const at = (p, a, l) => [p[0] + Math.cos(rad(a)) * l, p[1] + Math.sin(rad(a)) * l];
  const add = (p, d) => [p[0] + d[0], p[1] + d[1]];
  // Zwei Glieder (z. B. Oberarm + Unterarm) so beugen, dass das Ende am Ziel liegt. s = Beugerichtung
  function ik(b, t, l1, l2, s) {
    const dx = t[0] - b[0], dy = t[1] - b[1];
    let d = Math.hypot(dx, dy); d = Math.max(Math.abs(l1 - l2) + .01, Math.min(d, l1 + l2 - .01));
    const a = Math.atan2(dy, dx), off = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
    const j = [b[0] + Math.cos(a + s * off) * l1, b[1] + Math.sin(a + s * off) * l1];
    const a2 = Math.atan2(t[1] - j[1], t[0] - j[0]);
    return [j, [j[0] + Math.cos(a2) * l2, j[1] + Math.sin(a2) * l2]];
  }
  const lerp = (a, b, k) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : typeof a === 'number' ? a + (b - a) * k : a;
  const mix = (A, B, k) => { const o = {}; for (const key of Object.keys(A)) o[key] = key in B ? lerp(A[key], B[key], k) : A[key]; return o; };
  const f = n => n.toFixed(1);
  const ln = (a, b, c, w) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" class="${c}"${w ? ` stroke-width="${w}"` : ''}/>`;
  const pl = (pts, c) => `<polyline points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" class="${c}"/>`;
  const ci = (p, r, c) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" class="${c}"/>`;
  const rc = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${c}"/>`;

  // ---------- Figur von der Seite (Blick nach rechts) ----------
  function side(p) {
    const hip = p.hip, sh = at(hip, p.t, L.torso), head = at(sh, p.t + (p.hd || 0), 19);
    const hand = p.handRel ? add(sh, p.handRel) : p.hand;
    const [el, wr] = ik(sh, hand, L.ua, L.fa, p.eb || 1);
    const [kn, an] = ik(hip, p.foot, L.th, L.sh, p.kb || -1);
    const toe = at(an, p.toe == null ? 0 : p.toe, L.toe);
    const o = [-5, -3], back = q => add(q, o);
    const [el2, wr2] = ik(back(sh), p.hand2 || add(hand, o), L.ua, L.fa, p.eb || 1);
    const [kn2, an2] = ik(back(hip), p.foot2 || add(p.foot, o), L.th, L.sh, p.kb || -1);
    const svg = pl([back(hip), kn2, an2, at(an2, p.toe == null ? 0 : p.toe, L.toe)], 'lb') + pl([back(sh), el2, wr2], 'lb')
      + ln(hip, sh, 'tr') + pl([hip, kn, an, toe], 'lm') + ci(head, 10, 'hd') + pl([sh, el, wr], 'lm');
    return { svg, P: { hip, sh, head, el, wr, kn, an, toe } };
  }
  // ---------- Figur von vorne ----------
  function front(p) {
    const cx = 100, hy = p.hy || 116, sy = hy - 50, sR = [cx + 22, sy], sL = [cx - 22, sy], hR = [cx + 11, hy], hL = [cx - 11, hy];
    const handR = p.hR, handL = p.hL || [2 * cx - p.hR[0], p.hR[1]];
    const [eR, wR] = ik(sR, handR, L.ua, L.fa, p.eR || -1), [eL, wL] = ik(sL, handL, L.ua, L.fa, p.eL || 1);
    const fR = p.fR || [cx + 15, 189], fL = p.fL || [2 * cx - fR[0], fR[1]];
    const [kR, aR] = ik(hR, fR, L.th, L.sh, -1), [kL, aL] = ik(hL, fL, L.th, L.sh, 1);
    const svg = `<path d="M${f(sL[0])},${f(sL[1])} L${f(sR[0])},${f(sR[1])} L${f(hR[0])},${f(hR[1])} L${f(hL[0])},${f(hL[1])} Z" class="tf"/>`
      + pl([hR, kR, aR, add(aR, [7, 0])], 'lm') + pl([hL, kL, aL, add(aL, [-7, 0])], 'lm')
      + ci([cx, sy - 20], 11, 'hd') + ln([cx, sy - 10], [cx, sy], 'tr')
      + pl([sR, eR, wR], 'lm') + pl([sL, eL, wL], 'lm');
    return { svg, P: { sR, sL, eR, eL, wR, wL, kR, kL } };
  }
  // ---------- Figur von oben (für Butterfly) ----------
  function top(p) {
    const sR = [122, 112], sL = [78, 112];
    const [eR, wR] = ik(sR, p.hR, L.ua, L.fa, 1), [eL, wL] = ik(sL, p.hL, L.ua, L.fa, -1);
    const svg = `<ellipse cx="100" cy="114" rx="27" ry="11" class="tf"/>` + pl([sR, eR, wR], 'lm') + pl([sL, eL, wL], 'lm') + ci([100, 108], 12, 'hd') + ci([100, 95], 2.5, 'ac');
    return { svg, P: { wR, wL, eR, eL } };
  }
  const FIG = { side, front, top };
  const plate = q => ci(q, 13, 'pl') + ci(q, 3.5, 'pc');
  const db = (q, vert) => vert ? ln(add(q, [0, -9]), add(q, [0, 9]), 'eqm', 4) + ln(add(q, [-4, -9]), add(q, [4, -9]), 'eqm', 5) + ln(add(q, [-4, 9]), add(q, [4, 9]), 'eqm', 5)
    : ln(add(q, [-9, 0]), add(q, [9, 0]), 'eqm', 4) + ln(add(q, [-9, -4]), add(q, [-9, 4]), 'eqm', 5) + ln(add(q, [9, -4]), add(q, [9, 4]), 'eqm', 5);
  const floor = ln([8, 192], [192, 192], 'fl');

  // ---------- Die Übungen ----------
  const X = {
    'Seitheben Kabel einarmig': {
      view: 'front', tip: ['Leicht gebeugter Ellenbogen, der Arm bleibt fast gestreckt', 'Seitlich bis etwa Schulterhöhe heben, nicht höher', 'Langsam ablassen, Spannung halten'],
      A: { hR: [128, 126], hL: [52, 96] }, B: { hR: [170, 68], hL: [52, 96] },
      bg: () => floor + rc(36, 18, 10, 174, 'eq') + ci([41, 182], 6, 'eqm'),
      fg: P => ln([41, 182], P.wR, 'cab') + ci(P.wR, 4, 'eqm')
    },
    'Butterfly': {
      view: 'top', note: 'Ansicht von oben', tip: ['Brust raus, Schulterblätter nach hinten', 'Arme im leichten Bogen nach vorne zusammenführen', 'Kurz zusammendrücken, kontrolliert öffnen'],
      A: { hR: [170, 100], hL: [30, 100] }, B: { hR: [107, 46], hL: [93, 46] },
      bg: () => rc(66, 124, 68, 9, 'eq'),
      fg: P => rc(P.wR[0] - 5, P.wR[1] - 8, 10, 16, 'eqm') + rc(P.wL[0] - 5, P.wL[1] - 8, 10, 16, 'eqm')
    },
    'Trizeps Pushdown': {
      view: 'side', tip: ['Ellenbogen bleiben eng am Körper und bewegen sich nicht', 'Unten komplett durchstrecken', 'Langsam zurück bis etwa Brusthöhe'],
      A: { hip: [92, 116], t: -84, foot: [95, 188], hand: [118, 80], eb: 1 }, B: { hip: [92, 116], t: -84, foot: [95, 188], hand: [110, 124], eb: 1 },
      bg: () => floor + rc(142, 8, 10, 184, 'eq') + ci([136, 16], 6, 'eqm'),
      fg: P => ln([136, 16], P.wr, 'cab') + ln(add(P.wr, [-6, 0]), add(P.wr, [6, 0]), 'eqm', 4)
    },
    'Dips': {
      view: 'front', tip: ['Oberkörper leicht nach vorne für mehr Brust', 'Runter, bis die Oberarme etwa waagerecht sind', 'Kontrolliert hochdrücken, nicht ganz einrasten'],
      A: { hy: 112, hR: [134, 116], hL: [66, 116], fR: [107, 176], fL: [93, 176] }, B: { hy: 140, hR: [134, 116], hL: [66, 116], fR: [107, 196], fL: [93, 196] },
      bg: () => floor + rc(131, 116, 8, 76, 'eq') + rc(61, 116, 8, 76, 'eq'),
      fg: P => ci([135, 116], 6, 'eqm') + ci([65, 116], 6, 'eqm')
    },
    'Smith Bankdrücken': {
      view: 'side', tip: ['Schulterblätter zusammen, Füße fest am Boden', 'Stange kontrolliert bis zur Brust absenken', 'Explosiv hochdrücken'],
      A: { hip: [72, 140], t: 0, hand: [124, 86], foot: [46, 188], eb: 1, kb: -1 }, B: { hip: [72, 140], t: 0, hand: [124, 126], foot: [46, 188], eb: 1, kb: -1 },
      bg: () => floor + rc(48, 147, 102, 8, 'eq') + rc(60, 155, 6, 37, 'eq') + rc(132, 155, 6, 37, 'eq') + ln([124, 18], [124, 190], 'rail'),
      fg: P => plate(P.wr)
    },
    'Smith Schulterdrücken': {
      view: 'side', tip: ['Rücken an der Lehne, Bauch fest', 'Stange von Kinnhöhe nach oben drücken', 'Oben nicht ganz durchstrecken, langsam ablassen'],
      A: { hip: [86, 142], t: -90, hand: [101, 86], foot: [130, 188], eb: 1, kb: -1 }, B: { hip: [86, 142], t: -90, hand: [99, 30], foot: [130, 188], eb: 1, kb: -1 },
      bg: () => floor + rc(58, 145, 56, 8, 'eq') + rc(66, 70, 8, 76, 'eq') + rc(82, 153, 6, 39, 'eq') + ln([100, 12], [100, 190], 'rail'),
      fg: P => plate(P.wr)
    },
    'Beinstrecker': {
      view: 'side', tip: ['Rücken fest an die Lehne, an den Griffen festhalten', 'Beine oben komplett strecken und kurz halten', 'Langsam ablassen, unten nicht ablegen'],
      A: { hip: [78, 132], t: -100, hand: [90, 150], foot: [118, 178], eb: 1, kb: -1, toe: 0 }, B: { hip: [78, 132], t: -100, hand: [90, 150], foot: [152, 124], eb: 1, kb: -1, toe: -80 },
      bg: () => floor + rc(50, 137, 64, 8, 'eq') + rc(48, 72, 8, 66, 'eq') + rc(80, 145, 6, 47, 'eq'),
      fg: P => ci(add(P.an, [0, -2]), 7, 'eqm')
    },
    'Smith Kniebeugen': {
      view: 'side', tip: ['Stange auf dem oberen Rücken, Bauch fest', 'Hüfte nach hinten unten, Knie folgen den Zehen', 'Mindestens bis Oberschenkel waagerecht, dann hochdrücken'],
      A: { hip: [98, 116], t: -88, handRel: [8, 2], foot: [102, 188], eb: 1, kb: 1 }, B: { hip: [72, 150], t: -56, handRel: [8, 2], foot: [102, 188], eb: 1, kb: 1 },
      bg: () => floor + ln([99, 14], [99, 190], 'rail'),
      fg: P => plate(add(P.sh, [-9, 3]))
    },
    'Adduktoren': {
      view: 'front', note: 'Sitzend, Ansicht von vorne', tip: ['Aufrecht sitzen, an den Griffen festhalten', 'Beine kontrolliert zusammendrücken', 'Langsam öffnen, nicht zurückschnellen lassen'],
      A: { hy: 122, hR: [136, 126], hL: [64, 126], fR: [160, 184], fL: [40, 184] }, B: { hy: 122, hR: [136, 126], hL: [64, 126], fR: [111, 184], fL: [89, 184] },
      bg: () => floor + rc(66, 124, 68, 8, 'eq'),
      fg: P => ci(P.kR, 7, 'eqm') + ci(P.kL, 7, 'eqm')
    },
    'Breites Rudern brustgestützt': {
      view: 'side', tip: ['Brust fest auf dem Polster lassen', 'Ellenbogen weit nach hinten-außen ziehen', 'Schulterblätter zusammendrücken, langsam strecken'],
      A: { hip: [70, 140], t: -40, hand: [118, 162], foot: [62, 188], eb: -1, kb: 1 }, B: { hip: [70, 140], t: -40, hand: [86, 120], foot: [62, 188], eb: -1, kb: 1 },
      bg: () => floor + ln([86, 152], [126, 118], 'eqbar') + rc(100, 140, 6, 52, 'eq'),
      fg: P => ci(P.wr, 5, 'eqm')
    },
    'Iliac Pulldown Kabel einarmig': {
      view: 'front', tip: ['Arm oben lang machen, Lat dehnen', 'Ellenbogen im Bogen Richtung Hüfte ziehen', 'Unten kurz halten, langsam zurück nach oben'],
      A: { hR: [150, 22], hL: [80, 130] }, B: { hR: [128, 122], hL: [80, 130] },
      bg: () => floor + rc(170, 6, 10, 186, 'eq') + ci([164, 12], 6, 'eqm'),
      fg: P => ln([164, 12], P.wR, 'cab') + ci(P.wR, 4, 'eqm')
    },
    'Latzug breiter Griff': {
      view: 'front', note: 'Sitzend, Ansicht von vorne', tip: ['Breit greifen, Brust raus', 'Stange zur oberen Brust ziehen, Ellenbogen nach unten', 'Langsam nach oben lassen, Arme lang'],
      A: { hy: 132, hR: [158, 24], hL: [42, 24], fR: [118, 190], eR: 1, eL: -1 }, B: { hy: 132, hR: [142, 84], hL: [58, 84], fR: [118, 190], eR: 1, eL: -1 },
      bg: () => '',
      fg: P => ln(add(P.wL, [-10, 0]), add(P.wR, [10, 0]), 'eqbar') + ln([100, P.wR[1]], [100, 0], 'cab')
    },
    'Preacher Curl Maschine': {
      view: 'side', tip: ['Oberarme bleiben fest auf dem Polster', 'Unten fast komplett strecken', 'Hochcurlen, oben kurz anspannen'],
      A: { hip: [78, 150], t: -84, hand: [146, 150], foot: [124, 190], eb: 1, kb: -1 }, B: { hip: [78, 150], t: -84, hand: [104, 76], foot: [124, 190], eb: 1, kb: -1 },
      bg: () => floor + ln([94, 106], [128, 136], 'eqbar') + rc(116, 136, 6, 56, 'eq') + rc(54, 152, 50, 8, 'eq'),
      fg: P => ln(add(P.wr, [0, -7]), add(P.wr, [0, 7]), 'eqm', 4)
    },
    'Ab Crunches': {
      view: 'side', tip: ['Unterer Rücken bleibt am Boden', 'Oberkörper einrollen, Rippen Richtung Becken', 'Ausatmen beim Hochkommen, langsam zurück'],
      A: { hip: [106, 172], t: 180, handRel: [-14, -10], foot: [150, 186], eb: -1, kb: -1 }, B: { hip: [106, 172], t: 210, handRel: [-10, -16], foot: [150, 186], eb: -1, kb: -1 },
      bg: () => ln([8, 186], [192, 186], 'fl'),
      fg: () => ''
    },
    'Hammer Curls': {
      view: 'side', tip: ['Daumen zeigt nach oben (neutraler Griff)', 'Ellenbogen bleiben seitlich am Körper', 'Nicht schwingen, langsam ablassen'],
      A: { hip: [96, 116], t: -88, hand: [102, 122], foot: [98, 188], eb: 1 }, B: { hip: [96, 116], t: -88, hand: [114, 72], foot: [98, 188], eb: 1 },
      bg: () => floor,
      fg: P => db(P.wr, true)
    },
    'Beinbeuger sitzend': {
      view: 'side', tip: ['Oberschenkelpolster fest einstellen', 'Fersen kraftvoll nach unten-hinten ziehen', 'Langsam zurück, Beine fast strecken'],
      A: { hip: [76, 128], t: -96, hand: [92, 146], foot: [150, 128], eb: 1, kb: -1, toe: -80 }, B: { hip: [76, 128], t: -96, hand: [92, 146], foot: [106, 174], eb: 1, kb: -1, toe: -20 },
      bg: () => floor + rc(48, 133, 64, 8, 'eq') + rc(46, 70, 8, 64, 'eq') + rc(80, 141, 6, 51, 'eq') + ln([88, 116], [118, 116], 'eqbar'),
      fg: P => ci(add(P.an, [3, 4]), 7, 'eqm')
    },
    'Wadenpresse (Beinpresse)': {
      view: 'side', tip: ['Nur die Fußballen auf der Plattform', 'Beine fast gestreckt, nur die Füße bewegen', 'Unten tief dehnen, oben voll auf die Zehenspitzen'],
      A: { hip: [82, 150], t: -142, hand: [96, 160], foot: [150, 100], eb: 1, kb: 1, toe: -128 }, B: { hip: [82, 150], t: -142, hand: [96, 160], foot: [150, 100], eb: 1, kb: 1, toe: -70 },
      bg: () => floor + ln([42, 122], [84, 156], 'eqbar') + rc(72, 158, 14, 34, 'eq'),
      fg: P => { const d = [Math.cos(rad(-36.6 - 90)), Math.sin(rad(-36.6 - 90))], c = add(P.toe, [Math.cos(rad(-36.6)) * 3, Math.sin(rad(-36.6)) * 3]); return ln(add(c, [d[0] * -24, d[1] * -24]), add(c, [d[0] * 24, d[1] * 24]), 'eqbar') + ln(c, add(c, [Math.cos(rad(-36.6)) * 40, Math.sin(rad(-36.6)) * 40]), 'rail'); }
    }
  };

  // Ein Bild zu einem Zeitpunkt k (0 = Start, 1 = Ende)
  function frame(name, k) {
    const x = X[name]; if (!x) return '';
    const { svg, P } = FIG[x.view](mix(x.A, x.B, k));
    return x.bg() + svg + x.fg(P);
  }
  // Läuft endlos hin und her, bis stop() aufgerufen wird
  function play(svgEl, name) {
    let raf = 0; const t0 = performance.now(), dur = 1500;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = now => {
      const ph = ((now - t0) / dur) % 2, lin = ph < 1 ? ph : 2 - ph, k = still ? 1 : lin * lin * (3 - 2 * lin);
      svgEl.innerHTML = frame(name, k);
      if (!still) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }
  return { has: n => !!X[n], info: n => X[n], frame, play };
})();
