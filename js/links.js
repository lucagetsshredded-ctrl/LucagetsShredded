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

  // Protokoll: kommt live aus deiner Eintrage-Seite (/eintragen).
  // Sichtbar erst, wenn du dort "Öffentlich schalten" tippst – hier musst du nichts ändern.
  protocolApi: {
    url: 'https://hkyzquyclywfrplvtxmr.supabase.co',
    key: 'sb_publishable_PHFYreWYih3VQqfcA8j1ug_8gTB5sQA'
  }
};
