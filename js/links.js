// =====================================================================
//  HIER TRÄGST DU ALLES EIN. Leere Felder ('') werden einfach nicht angezeigt.
// =====================================================================
window.SITE = {
  name: 'Luca Gets Shredded',
  claim: 'Bodybuilding ohne Bullshit. Mein Weg, meine Protokolle, mein Coaching.',

  // Social-Media-Links (komplette Adresse, z. B. https://www.instagram.com/luca.gets.shredded)
  socials: [
    { name: 'Instagram', handle: '@luca.gets.shredded', url: 'https://www.instagram.com/luca.gets.shredded' },
    { name: 'TikTok',    handle: '', url: '' },
    { name: 'YouTube',   handle: '', url: '' }
  ],

  // Coaching
  coachingFormUrl: '',                                        // Link zu deinem Google-Formular
  academyUrl: 'https://get-shredded-academy.pages.dev',       // Klienten-Login

  // Supplements (GN Laboratories)
  discountCode: '',                                           // z. B. 'LUCA10', sobald du einen hast
  supplements: [
    { name: '100% Dairy Whey',          img: 'img/products/whey.webp',             url: 'https://www.gnlaboratories.com/products/100-dairy-whey-1000g-gn' },
    { name: 'Pure Creatine Creapure®',  img: 'img/products/kreatin.webp',          url: 'https://www.gnlaboratories.com/products/pure-creatine-creapure-gn-laboratories' },
    { name: 'Maltodextrin DE6',         img: 'img/products/maltodextrin.webp',     url: 'https://www.gnlaboratories.com/products/maltodextrin-de6' },
    { name: 'Vitamins Sport Complex',   img: 'img/products/vitamin-sport.webp',    url: 'https://www.gnlaboratories.com/products/vitamins-sport-complex-gn-laboratories' },
    { name: 'Vitamin D3+K2',            img: 'img/products/d3k2.webp',             url: 'https://www.gnlaboratories.com/products/vitamin-d3-k2-90-liquid-caps' },
    { name: 'Magnesium Citrate',        img: 'img/products/magnesium-citrat.webp', url: 'https://www.gnlaboratories.com/products/magnesium-citrat-tabletten-gn-laboratories' },
    { name: 'Ashwagandha Shoden®',      img: 'img/products/ashwagandha.webp',      url: 'https://www.gnlaboratories.com/products/ashwagandha-shoden%C2%AE-60-kapseln' },
    { name: 'Base Powder',              img: 'img/products/base.webp',             url: 'https://www.gnlaboratories.com/products/base-powder-gn-laboratories' }
  ],

  // Protokolle: kommen live aus deinem Coach-Dashboard (Bereich "Protokoll").
  // Ein- und ausschalten tust du dort mit "Öffentlich schalten" – hier musst du nichts ändern.
  protocolApi: {
    url: 'https://hkyzquyclywfrplvtxmr.supabase.co',
    key: 'sb_publishable_PHFYreWYih3VQqfcA8j1ug_8gTB5sQA'
  }
};
