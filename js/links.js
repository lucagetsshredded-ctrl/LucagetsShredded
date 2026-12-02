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
    // Discord: Link zum Profil (Freund hinzufügen). Server-Einladung kommt im Februar dazu.
    { name: 'Discord',   handle: 'luca.gets.shredded', url: 'https://discord.com/users/1529605837809520890' }
  ],

  // Sponsoren & Partner: stehen auf der Startseite direkt unter den Socials.
  // name, text (ein Satz), url (Shop-Link), code (Rabattcode, leer = wird nicht angezeigt), more (optional: Link zu einer Unterseite)
  // Aktuell keine Sponsoren: Liste leer = Bereich wird nicht angezeigt.
  // Beispiel für später: { name: 'Firma', text: 'Ein Satz dazu.', url: 'https://...', code: 'LUCA10' }
  sponsors: [],

  // 1:1 Coaching (Seite /coaching + Kachel auf der Startseite)
  coaching: {
    claim: 'Ein klares System statt Zettelwirtschaft.',
    intro: 'Andere Coaches schicken dir eine Excel-Tabelle oder ein Google-Dokument. Ich habe mir meine eigene Coaching-App gebaut: die Get Shredded Academy. Dein Plan, dein Fortschritt und mein Feedback laufen komplett darüber, direkt auf deinem Handy. Du siehst jede Woche schwarz auf weiß, ob es vorangeht.',
    // Pakete: Mindestlaufzeit in Monaten + Preis pro Monat. best = als Empfehlung markiert
    packages: [
      { months: 3,  price: 55 },
      { months: 6,  price: 50, best: true },
      { months: 12, price: 45 }
    ],
    per: 'pro Monat',
    terms: 'Bei allen Paketen ist alles drin. Je länger die Laufzeit, desto günstiger der Monat. Bezahlt wird monatlich. Nach der Mindestlaufzeit verlängert es sich immer um einen Monat und ist monatlich kündbar.',
    spots: 'Begrenzte Plätze für höchste Coaching-Qualität.',
    // Warum mit mir
    whyTitle: 'Warum mit mir',
    why: [
      ['Eine eigene App statt Excel', 'Die meisten Coaches arbeiten mit Excel-Tabellen, Google-Dokumenten oder PDFs. Ich habe mir meine eigene App gebaut und entwickle sie ständig weiter. Das gibt es bei kaum einem anderen Coach in dieser Preisklasse.'],
      ['Ich mache es selbst und zeige es offen', 'Auf dieser Seite findest du meinen eigenen Trainingsplan, meine Ernährung, meine Supplemente und mein Protokoll. Ich verlange von dir nichts, was ich nicht selbst durchziehe.'],
      ['Technik wird wirklich geprüft', 'Jede Woche schaue ich mir deine Videos an, Übung für Übung. Du siehst deine alte und deine neue Aufnahme nebeneinander und dazu, was du konkret ändern sollst.'],
      ['Ehrlich statt Versprechen', 'Ich sage dir vorher, wenn ich glaube, dass das Coaching nicht zu dir passt. Und ich sage dir im Coaching, wenn etwas nicht läuft, statt dich bei Laune zu halten.']
    ],
    cta: 'Jetzt anfragen',
    ctaUrl: 'https://forms.gle/GHdhdBWjUTKJTkr97',   // Anfrage-Formular (Google Forms)
    // Erstgespräch: Link zu deinem Terminplan (Google Kalender Terminplan, Calendly, cal.com …).
    // Leer lassen = der Knopf wird nicht angezeigt.
    bookUrl: '',
    book: 'Erstgespräch buchen',
    bookNote: 'Kostenlos und unverbindlich, etwa 15 Minuten.',
    // Kurzfassung für den Block oben auf der Startseite
    homeText: 'Ich habe das selbst durchgezogen und zeige dir genau, wie es geht. Ernährung, Training und Fortschritt laufen über meine eigene Coaching-App, nicht über Excel-Tabellen wie bei den meisten anderen.',
    homeList: [
      'Ernährungs- und Trainingsplan nach Maß',
      'Jede Woche Check-in mit persönlichem Feedback',
      'Eigener Trainingstracker: jeder Satz, jede Steigerung',
      'Ich korrigiere deine Ausführung, bis sie sitzt',
      'Übungsdatenbank mit Erklärvideos zu jeder Übung',
      'Blutwerte eintragen und den Verlauf sehen',
      'Meine eigene Coaching-App, direkt auf deinem Handy'
    ],
    included: [
      ['Ernährungsplan nach Maß', 'Kalorien, Makros und feste Mahlzeiten mit Grammangaben. Aufgebaut aus dem, was du wirklich gerne isst. Sag mir, was bei dir auf den Tisch kommt, und der Plan wird darum herum gebaut.'],
      ['Trainingsplan nach Maß', 'Dein Split mit jeder Übung, Sätzen und Wiederholungen. Passend zu deinen Trainingstagen und deinem Studio.'],
      ['Wöchentlicher Check-in', 'Formbilder in 8 Posen, 11 Werte von Schlaf bis Motivation und deine Fragen. Du bekommst persönliches Feedback und dein Plan wird angepasst.'],
      ['Wir korrigieren deine Ausführung, bis sie sitzt', 'Du schickst mir jede Woche Videos von deinem Training. Ich schaue mir jede Übung an und sage dir genau, an welcher Stelle du was verbessern musst. So lange, bis die Technik wirklich sitzt.'],
      ['Eigener Trainingstracker', 'Du trägst jeden Satz mit Gewicht und Wiederholungen direkt im Studio ein. Die App rechnet dir sofort vor, bei wie vielen Sätzen du dich gegenüber dem letzten Mal gesteigert hast. Kein Notizbuch, kein Raten, du siehst schwarz auf weiß, ob du stärker wirst oder stehen bleibst.'],
      ['Supplemente mit Sinn', 'Was bei dir wirklich etwas bringt, mit Menge und Einnahmezeit. Kein Regal voll unnötiger Dosen.'],
      ['Blutwerte im Blick', 'Du trägst deine Blutbilder ein, über 80 Werte von Leber und Nieren über Blutfette und Hormone bis zum Blutbild. Jeder Wert hat seinen Referenzbereich, Abweichungen sind rot markiert, und du siehst den Verlauf über alle Abnahmen hinweg. Wir schauen gemeinsam drauf, medizinische Entscheidungen bleiben bei deinem Arzt.'],
      ['Übungsdatenbank mit Erklärvideos', 'Zu jeder Übung siehst du die Bewegung, dazu Ausgangsposition, Griff, Ablauf Schritt für Schritt, Tempo, Bewegungsumfang, Atmung, die häufigsten Fehler und meine Tipps. Du musst nie wieder im Studio raten, wie etwas geht.'],
      ['Kurzer Draht', 'Fragen zwischendurch einfach per WhatsApp. Größere Themen klären wir beim Check-in in Ruhe.']
    ],
    // Die Bereiche der App (Get Shredded Academy)
    appTitle: 'Meine eigene App: die Get Shredded Academy',
    appText: 'Keine Excel-Tabelle, kein Google-Dokument, kein PDF, das du nach zwei Wochen nicht mehr findest. Ich habe die Academy selbst programmiert, genau für die Art, wie ich coache, und entwickle sie ständig weiter. Als Coaching-Klient bekommst du deinen eigenen Zugang. Sie läuft direkt auf deinem Handy, du musst nichts installieren und nichts extra bezahlen.',
    app: [
      ['Dein Plan', 'Ernährung und Training, immer aktuell und immer in der Tasche. Kein Suchen, kein altes PDF.'],
      ['Dein Trainingstracker', 'Jeden Satz direkt im Studio eintragen. Die App zeigt dir sofort, wo du dich gesteigert hast.'],
      ['Dein Fortschritt', 'Gewicht, Schritte, Schlaf und Wasser. Du siehst sofort, ob es vorangeht oder ob du stehen bleibst.'],
      ['Dein Check-in', 'Einmal pro Woche Formbilder, Werte und deine Fragen. Ich antworte persönlich und passe deinen Plan an.'],
      ['Deine Ausführung', 'Technik-Videos hochladen und meine Korrektur direkt daneben sehen.'],
      ['Deine Werte', 'Blutbilder eintragen und den Verlauf über alle Abnahmen verfolgen.']
    ],
    appNote: 'Was im Detail alles drinsteckt, siehst du, wenn du dabei bist.',
    steps: [
      ['Anfrage', 'Du füllst das kurze Anfrage-Formular aus (2 Minuten).'],
      ['Kurzes Gespräch', 'Wir klären, ob das Coaching zu dir passt. Wenn nicht, sage ich das ehrlich.'],
      ['Fragebogen', 'Du bekommst deinen Zugang zur App und füllst einmal 38 Fragen aus: Ziele, Training, Gesundheit, Ernährung.'],
      ['Dein Plan', 'Innerhalb weniger Tage stehen dein Ernährungs- und Trainingsplan in der App.'],
      ['Jede Woche besser', 'Check-in, Feedback, Anpassungen. Bis du da bist, wo du hinwillst.']
    ],
    week: [
      ['Jeden Tag', 'Tagesprotokoll ausfüllen (2 Minuten) und dein Training eintragen.'],
      ['Mittwoch', 'Ausführungs-Check: Technik-Videos hochladen, ich schaue sie mir an.'],
      ['Dein Check-in-Tag', 'Formbilder, Werte und Fragen. Ich antworte und passe deinen Plan an.']
    ],
    faq: [
      ['Für wen ist das Coaching?', 'Für alle, die ernsthaft Muskeln aufbauen oder Fett verlieren wollen, egal ob Anfänger oder schon länger dabei. Du brauchst Zugang zu einem Fitnessstudio.'],
      ['Welches Paket soll ich nehmen?', 'Alle Pakete haben denselben Inhalt. Für echte Veränderung brauchst du ein paar Monate, deshalb ist 6 oder 12 Monate am sinnvollsten und auch günstiger.'],
      ['Wie lange muss ich mindestens dabei sein?', 'Je nach Paket 3, 6 oder 12 Monate. Danach läuft es monatlich weiter und verlängert sich immer nur um einen Monat, solange du nicht kündigst. Du musst dich also nie wieder für mehrere Monate festlegen.'],
      ['Wie läuft die Bezahlung?', 'Monatlich per Überweisung. Die Rechnung findest du direkt in der App.'],
      ['Muss ich Kalorien zählen?', 'Du bekommst einen Plan mit Grammangaben. Du musst nicht selbst rechnen, nur abwiegen.'],
      ['Muss ich jeden Tag etwas eintragen?', 'Das Tagesprotokoll dauert zwei Minuten und speichert von allein. Je mehr du einträgst, desto genauer kann ich deinen Plan steuern.'],
      ['Brauche ich die App auf dem Handy?', 'Sie läuft im Browser und lässt sich auf den Startbildschirm legen, dann fühlt es sich an wie eine normale App. Du musst nichts installieren.'],
      ['Was passiert mit meinen Daten?', 'Deine Daten, Fotos und Videos sind privat. Nur du und ich sehen sie. Beendest du das Coaching, wird alles gelöscht.']
    ]
  },

  // Supplements (GN Laboratories) – dose = Dosierung, note = kleiner Hinweis darunter (optional)
  discountCode: '',     // z. B. 'LUCA10', sobald du einen hast
  supplementCategories: ['Protein & Carbs', 'Leistung', 'Organe & Gesundheit', 'Vitamine & Mineralien', 'Schlaf & Stress', 'Sonstiges'],
  supplements: [
    { cat: 'Protein & Carbs',       name: '100% Dairy Whey',         img: 'img/products/whey.webp',             dose: '100 g täglich', note: '30 g in Meal 1, 30 g in Meal 3, 40 g in Meal 4', url: 'https://www.gnlaboratories.com/products/100-dairy-whey-1000g-gn' },
    { cat: 'Protein & Carbs',       name: 'Maltodextrin DE6',        img: 'img/products/maltodextrin.webp',     dose: '20 g an Trainingstagen', note: 'Nur im Intra-Shake', url: 'https://www.gnlaboratories.com/products/maltodextrin-de6' },
    { cat: 'Leistung',              name: 'Pure Creatine Creapure®', img: 'img/products/kreatin.webp',          dose: '10 g täglich', url: 'https://www.gnlaboratories.com/products/pure-creatine-creapure-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'TUDCA',                   img: 'img/products/tudca.webp',            dose: '2 Kapseln täglich', note: 'Auf leeren Magen', url: 'https://www.gnlaboratories.com/products/tudca-60-kapseln' },
    { cat: 'Organe & Gesundheit',   name: 'Liver Support Complex',   img: 'img/products/liver.webp',            dose: '3 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/liver-support-complex-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Heart Support Complex',   img: 'img/products/heart.webp',            dose: '4 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/heart-support-complex-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Kidney Support Complex',  img: 'img/products/kidney.webp',           dose: '6 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/kidney-support-complex-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Q10',                     img: 'img/products/q10.webp',              dose: '2 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/q10-health-line-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'NAC (N-Acetyl L-Cystein)', img: 'img/products/nac.webp',             dose: '2 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/n-acetyl-l-cystein-gn-laboratories' },
    { cat: 'Organe & Gesundheit',   name: 'Triglyceride Omega 3',    img: 'img/products/omega3.webp',           dose: '3 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/triglyceride-omega-3-gn-laboratories' },
    { cat: 'Vitamine & Mineralien', name: 'Vitamins Sport Complex',  img: 'img/products/vitamin-sport.webp',    dose: '2 Kapseln täglich', url: 'https://www.gnlaboratories.com/products/vitamins-sport-complex-gn-laboratories' },
    { cat: 'Vitamine & Mineralien', name: 'Vitamin D3+K2',           img: 'img/products/d3k2.webp',             dose: '1 Kapsel täglich', url: 'https://www.gnlaboratories.com/products/vitamin-d3-k2-90-liquid-caps' },
    { cat: 'Vitamine & Mineralien', name: 'Magnesium Citrate',       img: 'img/products/magnesium-citrat.webp', dose: '1 Tablette täglich', url: 'https://www.gnlaboratories.com/products/magnesium-citrat-tabletten-gn-laboratories' },
    { cat: 'Vitamine & Mineralien', name: 'Zinc Bisglycinate',       img: 'img/products/zink.webp',             dose: '25 mg alle 2 Tage', note: 'Nur aktuell, solange ich GHK-Cu nehme (Kupfer drückt den Zinkspiegel)', url: 'https://www.gnlaboratories.com/products/zinc-bisglycinate-health-line-gn-laboratories' },
    { cat: 'Schlaf & Stress',       name: 'Ashwagandha Shoden®',     img: 'img/products/ashwagandha.webp',      dose: '1 Kapsel vor dem Schlafen', url: 'https://www.gnlaboratories.com/products/ashwagandha-shoden%C2%AE-60-kapseln' },
    { cat: 'Schlaf & Stress',       name: 'Melatonin',               img: 'img/products/melatonin.webp',        dose: '1–4 Tabletten vor dem Schlafen', note: 'Je nach Bedarf', url: 'https://www.gnlaboratories.com/products/melatonin-health-line-gn-laboratories' },
    { cat: 'Sonstiges',             name: 'Base Powder',             img: 'img/products/base.webp',             dose: '2,5 g vor dem Training + 2,5 g im Intra-Shake', url: 'https://www.gnlaboratories.com/products/base-powder-gn-laboratories' },
    { cat: 'Sonstiges',             name: 'Methylenblau 1 %',        img: 'img/products/methylenblau.webp',     dose: '20 Tropfen (~1 ml) jeden Morgen', note: 'Nüchtern direkt nach dem Aufstehen', url: 'https://www.gnlaboratories.com/products/methylenblau-1-pharma-qualitat-100-ml' }
  ],

  // Über mich
  about: {
    text: 'Ich bin Luca, 18, zukünftiger NPC Classic Physique Athlet, und trainiere seit knapp zwei Jahren. Hier dokumentiere ich alles, was ich mache: Training, Ernährung, Supplements und mein Protokoll. Ehrlich und transparent.',
    stats: [['18', 'Jahre'], ['1,89 m', 'Größe'], ['85 kg', 'Gewicht'], ['~2 Jahre', 'Training']]
  },

  // Was ich gerade mache + meine Ziele (goals leer = wird nicht angezeigt)
  phase: {
    title: 'Aufbau: Reverse-Diät',
    text: 'Ich bin im Aufbau, gerade am Anfang davon: in der Reverse-Diät. Nach meiner Diät fahre ich die Kalorien Schritt für Schritt wieder hoch, damit ich Muskeln aufbaue und dabei so wenig Fett wie möglich zulege.',
    goals: ['In diesem Aufbau die 95 kg knacken', 'Danach auf 8 % Körperfett runterdiäten'],
    // Großes Ziel: nicht direkt nach diesem Aufbau, sondern langfristig
    bigGoal: 'Auf die Bühne als NPC Classic Physique Athlet'
  },

  // Mein Training (Push/Pull) – Übung, Sätze, Wiederholungen
  training: {
    note: 'Mein aktueller Push/Pull-Split mit allen Übungen, Sätzen und Wiederholungen.',
    // Feste Trainingswoche: Mo bis So
    week: ['Push', 'Pull', 'Rest', 'Push', 'Pull', 'Rest', 'Rest'],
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
    kcal: 2664, p: 176, c: 374, f: 48, fiber: 24, water: '6 Liter',
    // Mikronährstoffe pro Tag (Richtwerte, aus dem Plan berechnet, Trainingstag, ohne Supplements).
    // Hast du genaue Werte aus deiner Tracking-App? Einfach hier die Zahlen ersetzen.
    micros: [['Calcium', 730, 'mg'], ['Magnesium', 350, 'mg'], ['Kalium', 2850, 'mg'], ['Eisen', 11, 'mg'], ['Zink', 10, 'mg'], ['Vitamin C', 80, 'mg']],
    microNote: 'Richtwerte pro Tag, aus meinem Plan berechnet (Trainingstag, ohne Supplements).',
    meals: [
      { name: 'Meal 1', time: '10:00', items: ['30 g GN 100% Dairy Whey', '150 g Beerenmix (TK-Obst nach Wahl)'] },
      { name: 'Meal 2', time: '14:00', items: ['215 g Basmati-Reis (roh)', '150 g Hähnchenbrust (roh)', '200 g Gemüsemix (TK)', '10 g Olivenöl, kalt drüber', '2 Eier (M)'], note: 'Rest Days: 200 g Kartoffeln dazu' },
      { name: 'Meal 3 · Pre-Workout', time: '18:00', items: ['50 g GN Rice Pudding', '30 g GN 100% Dairy Whey', '10 g Mandelmus', '1 Banane'], note: 'ca. 90 Minuten vor dem Training' },
      { name: 'Intra-Shake', items: ['20 g GN Maltodextrin'], note: 'nach dem ersten Satz anfangen, bis 2/3 der Einheit austrinken' },
      { name: 'Meal 4 · vor dem Schlafen', time: '22:00', items: ['40 g GN 100% Dairy Whey', '130 g Cornflakes', '400 ml Mandeldrink ungesüßt'] }
    ]
  },

  // Protokoll: kommt live aus deiner Eintrage-Seite (/eintragen).
  // Sichtbar erst, wenn du dort "Öffentlich schalten" tippst – hier musst du nichts ändern.
  protocolApi: {
    url: 'https://hkyzquyclywfrplvtxmr.supabase.co',
    key: 'sb_publishable_PHFYreWYih3VQqfcA8j1ug_8gTB5sQA'
  }
};
