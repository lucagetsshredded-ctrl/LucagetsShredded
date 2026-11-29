// =====================================================================
//  HIER TRÄGST DU ALLES EIN. Leere Links ('') werden einfach nicht angezeigt.
// =====================================================================
window.SITE = {
  name: 'Luca Gets Shredded',
  claim: 'Bodybuilding ohne Bullshit. Mein Weg, mein Protokoll, meine Supplements.',

  // Social Media (komplette Adresse mit https://)
  socials: [
    { name: 'Instagram', handle: '@luca.gets.shredded', url: 'https://www.instagram.com/luca.gets.shredded' },
    { name: 'YouTube',   handle: '@luca.gets.shredded', url: 'https://www.youtube.com/@luca.gets.shredded' },
    { name: 'TikTok',    handle: '@luca.gets.shredded2', url: 'https://www.tiktok.com/@luca.gets.shredded2' },
    // Discord: ohne Link wird der Name zum Kopieren angezeigt. Mit Server-Einladung (https://discord.gg/…) wird es ein normaler Link.
    { name: 'Discord',   handle: 'luca.gets.shredded', url: '', copy: 'luca.gets.shredded' }
  ],

  // Supplements (GN Laboratories)
  discountCode: '',     // z. B. 'LUCA10', sobald du einen hast
  supplementCategories: ['Protein & Carbs', 'Leistung', 'Organe & Gesundheit', 'Vitamine & Mineralien', 'Schlaf & Stress', 'Sonstiges'],
  supplements: [
    { cat: 'Protein & Carbs',       name: '100% Dairy Whey',         img: 'img/products/whey.webp',             url: 'https://www.gnlaboratories.com/products/100-dairy-whey-1000g-gn' },
    { cat: 'Protein & Carbs',       name: 'Maltodextrin DE6',        img: 'img/products/maltodextrin.webp',     url: 'https://www.gnlaboratories.com/products/maltodextrin-de6' },
    { cat: 'Leistung',              name: 'Pure Creatine Creapure®', img: 'img/products/kreatin.webp',          url: 'https://www.gnlaboratories.com/products/pure-creatine-creapure-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'TUDCA',                   img: 'img/products/tudca.webp',            url: 'https://www.gnlaboratories.com/products/tudca-60-kapseln' },
    { cat: 'Organe & Gesundheit',   name: 'Liver Support Complex',   img: 'img/products/liver.webp',            url: 'https://www.gnlaboratories.com/products/liver-support-complex-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Heart Support Complex',   img: 'img/products/heart.webp',            url: 'https://www.gnlaboratories.com/products/heart-support-complex-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Kidney Support Complex',  img: 'img/products/kidney.webp',           url: 'https://www.gnlaboratories.com/products/kidney-support-complex-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Q10',                     img: 'img/products/q10.webp',              url: 'https://www.gnlaboratories.com/products/q10-health-line-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'NAC (N-Acetyl L-Cystein)', img: 'img/products/nac.webp',             url: 'https://www.gnlaboratories.com/products/n-acetyl-l-cystein-gn-laboratories' },
    { cat: 'Vitamine & Mineralien', name: 'Vitamins Sport Complex',  img: 'img/products/vitamin-sport.webp',    url: 'https://www.gnlaboratories.com/products/vitamins-sport-complex-gn-laboratories' },
    { cat: 'Vitamine & Mineralien', name: 'Vitamin D3+K2',           img: 'img/products/d3k2.webp',             url: 'https://www.gnlaboratories.com/products/vitamin-d3-k2-90-liquid-caps' },
    { cat: 'Vitamine & Mineralien', name: 'Magnesium Citrate',       img: 'img/products/magnesium-citrat.webp', url: 'https://www.gnlaboratories.com/products/magnesium-citrat-tabletten-gn-laboratories' },
    { cat: 'Vitamine & Mineralien', name: 'Zinc Bisglycinate',       img: 'img/products/zink.webp',             url: 'https://www.gnlaboratories.com/products/zinc-bisglycinate-health-line-gn-laboratories' },
    { cat: 'Schlaf & Stress',       name: 'Ashwagandha Shoden®',     img: 'img/products/ashwagandha.webp',      url: 'https://www.gnlaboratories.com/products/ashwagandha-shoden%C2%AE-60-kapseln' },
    { cat: 'Schlaf & Stress',       name: 'Melatonin',               img: 'img/products/melatonin.webp',        url: 'https://www.gnlaboratories.com/products/melatonin-health-line-gn-laboratories' },
    { cat: 'Sonstiges',             name: 'Base Powder',             img: 'img/products/base.webp',             url: 'https://www.gnlaboratories.com/products/base-powder-gn-laboratories' },
    { cat: 'Sonstiges',             name: 'Methylenblau 1 %',        img: 'img/products/methylenblau.webp',     url: 'https://www.gnlaboratories.com/products/methylenblau-1-pharma-qualitat-100-ml' }
  ],

  // Über mich
  about: {
    text: 'Ich bin Luca, 18, und trainiere seit knapp zwei Jahren. Hier dokumentiere ich alles, was ich mache: Training, Ernährung, Supplements und mein Protokoll. Ehrlich und transparent.',
    stats: [['18', 'Jahre'], ['1,89 m', 'Größe'], ['85 kg', 'Gewicht'], ['~2 Jahre', 'Training']]
  },

  // Mein Training (Push/Pull) – Übung, Sätze, Wiederholungen
  training: {
    note: 'Mein aktueller Push/Pull-Split mit allen Übungen, Sätzen und Wiederholungen.',
    days: [
      { name: 'Push', sub: 'Brust · Schultern · Trizeps · Quads', ex: [
        ['Seitheben Kabel einarmig', 2, '5–10'], ['Butterfly', 2, '5–10'], ['Trizeps Pushdown', 2, '5–10'], ['Dips', 1, '5–10'],
        ['Smith Bankdrücken', 2, '5–10'], ['Smith Schulterdrücken', 1, '5–10'], ['Beinstrecker', 2, '5–8'], ['Smith Kniebeugen', 1, '5–8'], ['Adduktoren', 1, '5–10']] },
      { name: 'Pull', sub: 'Rücken · Bizeps · Bauch · Beinbeuger · Waden', ex: [
        ['Breites Rudern brustgestützt', 3, '5–10'], ['Iliac Pulldown Kabel einarmig', 2, '5–10'], ['Latzug breiter Griff', 2, '5–10'], ['Preacher Curl Maschine', 2, '5–10'],
        ['Ab Crunches', 2, '5–10'], ['Hammer Curls', 1, '5–10'], ['Beinbeuger sitzend', 3, '5–10'], ['Wadenpresse (Beinpresse)', 2, '5–10']] }
    ]
  },

  // Meine Ernährung
  nutrition: {
    kcal: 2664, p: 176, c: 374, f: 48, water: '6 Liter',
    meals: [
      { name: 'Meal 1', items: ['30 g GN 100% Dairy Whey', '150 g Beerenmix (TK-Obst nach Wahl)'] },
      { name: 'Meal 2', items: ['215 g Basmati-Reis (roh)', '150 g Hähnchenbrust (roh)', '200 g Gemüsemix (TK)', '10 g Olivenöl, kalt drüber', '2 Eier (M)'], note: 'Rest Days: 200 g Kartoffeln dazu' },
      { name: 'Meal 3 · Pre-Workout', items: ['50 g GN Rice Pudding', '30 g GN 100% Dairy Whey', '10 g Mandelmus', '1 Banane'], note: 'ca. 90 Minuten vor dem Training' },
      { name: 'Intra-Shake', items: ['20 g GN Maltodextrin'], note: 'nach dem ersten Satz anfangen, bis 2/3 der Einheit austrinken' },
      { name: 'Meal 4 · vor dem Schlafen', items: ['40 g GN 100% Dairy Whey', '130 g Cornflakes', '400 ml Mandeldrink ungesüßt'] }
    ]
  },

  // Protokoll: kommt live aus deiner Eintrage-Seite (/eintragen).
  // Sichtbar erst, wenn du dort "Öffentlich schalten" tippst – hier musst du nichts ändern.
  protocolApi: {
    url: 'https://hkyzquyclywfrplvtxmr.supabase.co',
    key: 'sb_publishable_PHFYreWYih3VQqfcA8j1ug_8gTB5sQA'
  }
};
