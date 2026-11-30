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
    intro: 'Du bekommst nicht nur einen Plan, sondern Zugang zur Get Shredded Academy: meiner eigenen App. Dort steht alles an einem Ort, dein Plan, dein Fortschritt und mein Feedback. Du siehst jede Woche schwarz auf weiß, ob es vorangeht.',
    // Pakete: Mindestlaufzeit in Monaten + Preis pro Monat. best = als Empfehlung markiert
    packages: [
      { months: 3,  price: 55 },
      { months: 6,  price: 50, best: true },
      { months: 12, price: 45 }
    ],
    per: 'pro Monat',
    terms: 'Bei allen Paketen ist alles drin. Je länger die Laufzeit, desto günstiger der Monat. Bezahlt wird monatlich. Nach der Mindestlaufzeit verlängert es sich immer um einen Monat und ist monatlich kündbar.',
    spots: 'Begrenzte Plätze für höchste Coaching-Qualität.',
    cta: 'Jetzt anfragen',
    ctaUrl: 'https://forms.gle/GHdhdBWjUTKJTkr97',   // Anfrage-Formular (Google Forms)
    // Erstgespräch: Link zu deinem Terminplan (Google Kalender Terminplan, Calendly, cal.com …).
    // Leer lassen = der Knopf wird nicht angezeigt.
    bookUrl: '',
    book: 'Erstgespräch buchen',
    bookNote: 'Kostenlos und unverbindlich, etwa 15 Minuten.',
    // Kurzfassung für den Block oben auf der Startseite
    homeText: 'Ich habe das selbst durchgezogen und zeige dir genau, wie es geht. Ernährung, Training und Fortschritt, alles in meiner eigenen App statt auf Zetteln.',
    homeList: [
      'Ernährungs- und Trainingsplan nach Maß',
      'Jede Woche Check-in mit persönlichem Feedback',
      'Technikanalyse: ich schaue mir deine Videos an',
      'Übungsdatenbank, in der du jede Übung nachschlagen kannst',
      'Alles in deiner eigenen App, auch am Handy'
    ],
    included: [
      ['Ernährungsplan nach Maß', 'Kalorien, Makros und feste Mahlzeiten mit Grammangaben. Aufgebaut aus einer Datenbank mit über 140 Lebensmitteln, abgestimmt auf das, was du wirklich gerne isst.'],
      ['Trainingsplan nach Maß', 'Dein Split mit jeder Übung, Sätzen und Wiederholungen. Passend zu deinen Trainingstagen und deinem Studio.'],
      ['Wöchentlicher Check-in', 'Formbilder in 8 Posen, 11 Werte von Schlaf bis Motivation und deine Fragen. Du bekommst persönliches Feedback und dein Plan wird angepasst.'],
      ['Technikanalyse', 'Jeden Mittwoch schaue ich mir deine Videos an und sage dir konkret, was du ändern sollst. Damit du sauber und verletzungsfrei trainierst.'],
      ['Alles dokumentiert', 'Gewicht, Schritte, Schlaf, Wasser, jeder einzelne Satz. Du siehst sofort, ob du stärker wirst oder stehen bleibst.'],
      ['Supplemente mit Sinn', 'Was bei dir wirklich etwas bringt, mit Menge und Einnahmezeit. Kein Regal voll unnötiger Dosen.'],
      ['Blutwerte im Blick', 'Du trägst deine Blutbilder ein und siehst den Verlauf. Medizinische Entscheidungen bleiben bei deinem Arzt.'],
      ['Kurzer Draht', 'Fragen zwischendurch einfach per WhatsApp. Größere Themen klären wir beim Check-in in Ruhe.']
    ],
    // Die Bereiche der App (Get Shredded Academy)
    appTitle: 'Deine App: die Get Shredded Academy',
    appText: 'Kein Papierkram, keine PDF, die du nie wiederfindest. Du bekommst einen eigenen Zugang, läuft im Browser und lässt sich wie eine App auf den Startbildschirm legen.',
    app: [
      ['Übersicht', 'Deine Woche auf einen Blick, Gewichtsverlauf als Kurve und mein Feedback zuletzt.'],
      ['Tagesprotokoll', 'Gewicht, Schritte, Schlaf, Laune, Hunger, Stress, Wasser und Cardio. Speichert von allein.'],
      ['Wochen-Check-in', 'Fotos in 8 Posen, 11 Werte, deine Fragen an mich. Öffnet an deinem festen Check-in-Tag.'],
      ['Ernährungsplan', 'Deine Mahlzeiten mit Grammangaben und Makros, zum Abhaken.'],
      ['Supplemente & Medikamente', 'Was du nimmst, wie viel und wann. Plus meine Produktempfehlungen.'],
      ['Trainingsplan', 'Deine Trainingstage mit allen Übungen, Sätzen, Wiederholungen, RIR und Satzpausen.'],
      ['Trainingstagebuch', 'Jeder Satz mit Gewicht und Wiederholungen. Zeigt dir, wie viele Sätze du gesteigert hast.'],
      ['Übungsdatenbank', 'Jede Übung zum Nachschlagen: Griff, Ablauf, häufige Fehler und meine Tipps.'],
      ['Ausführung', 'Pro Übung ein Video hochladen. Du siehst alte und neue Aufnahmen nebeneinander und dazu mein Feedback.'],
      ['Blutbild', 'Über 80 Werte mit Referenzbereich und Verlauf, Abweichungen sind rot markiert.'],
      ['Zahlungen', 'Deine Rechnungen, offen oder bezahlt, alles nachvollziehbar.']
    ],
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
