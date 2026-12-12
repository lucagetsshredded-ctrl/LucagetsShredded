// Kurzinfos zu den Wirkstoffen im Stack (allgemeine Fachinformationen, keine Empfehlung).
// Neuer Wirkstoff? Einfach einen Block mit genau demselben Namen wie im Protokoll ergänzen.
window.PROTOCOL_INFO = {
  'Isotretinoin': {
    what: 'Abkömmling von Vitamin A (Retinoid), als Kapsel gegen schwere Akne. Verkleinert die Talgdrüsen dauerhaft, dadurch produziert die Haut deutlich weniger Fett.',
    main: ['Sehr wirksam gegen schwere und hartnäckige Akne', 'Weniger fettige Haut und kleinere Poren', 'Wirkt oft auch nach dem Absetzen weiter'],
    side: ['Trockene Lippen, trockene Haut, trockene Augen und Nase, oft Nasenbluten', 'Leberwerte und Blutfette können steigen, beides gehört ins Blutbild', 'Gelenk- und Muskelschmerzen, Kraftwerte können zeitweise einbrechen', 'Lichtempfindliche Haut, schlechtere Wundheilung', 'Stimmungstiefs und depressive Verstimmungen sind beschrieben', 'Schwere Fehlbildungen beim ungeborenen Kind, deshalb strenge Vorgaben zur Verhütung'],
    legal: 'Verschreibungspflichtiges Arzneimittel. Gehört ärztlich begleitet, inklusive regelmäßiger Blutkontrollen.'
  },
  'Testosteron Enantat': {
    what: 'Lang wirksame Form (Ester) des männlichen Sexualhormons Testosteron. Gehört zu den anabolen Steroiden. Wird wegen der langen Wirkdauer meist nur ein- bis zweimal pro Woche gespritzt.',
    main: ['Mehr Muskelaufbau und Kraft', 'Schnellere Regeneration', 'Gleichmäßigerer Blutspiegel als bei Propionat, weniger Einstiche'],
    side: ['Unterdrückt die körpereigene Testosteronproduktion, kann die Fruchtbarkeit senken', 'Akne, fettige Haut, bei Veranlagung Haarausfall', 'Wassereinlagerungen, steigender Blutdruck', 'Brustdrüsenwachstum (Gynäkomastie) über Umwandlung in Östrogen', 'Höherer Hämatokrit (dickeres Blut) und schlechtere Blutfette (HDL sinkt)', 'Wirkt lange nach, Nebenwirkungen lassen sich nicht schnell abstellen'],
    legal: 'Verschreibungspflichtiges Arzneimittel. Ohne Rezept fällt es unter das Anti-Doping-Gesetz.'
  },
  'Testosteron Propionat': {
    what: 'Kurz wirksame Form (Ester) des männlichen Sexualhormons Testosteron. Gehört zu den anabolen Steroiden. Wegen der kurzen Wirkdauer wird es meist täglich oder jeden zweiten Tag gespritzt.',
    main: ['Mehr Muskelaufbau und Kraft', 'Schnellere Regeneration', 'Mehr Libido und Antrieb'],
    side: ['Unterdrückt die körpereigene Testosteronproduktion, kann die Fruchtbarkeit senken', 'Akne, fettige Haut, bei Veranlagung Haarausfall', 'Wassereinlagerungen, steigender Blutdruck', 'Brustdrüsenwachstum (Gynäkomastie) über Umwandlung in Östrogen', 'Höherer Hämatokrit (dickeres Blut) und schlechtere Blutfette (HDL sinkt)', 'Propionat ist für schmerzhafte Einstichstellen bekannt'],
    legal: 'Verschreibungspflichtiges Arzneimittel. Ohne Rezept fällt es unter das Anti-Doping-Gesetz.'
  },
  'GHK-Cu': {
    what: 'Kupferpeptid aus den drei Aminosäuren Glycin, Histidin und Lysin, gebunden an Kupfer. Kommt natürlich im Blut vor und wird vor allem in der Kosmetik eingesetzt.',
    main: ['Unterstützt Wundheilung und Kollagenbildung (vor allem in Labor- und Hautstudien belegt)', 'Wird für Haut, Haare und Regeneration genutzt'],
    side: ['Rötung, Jucken oder Schmerz an der Einstichstelle', 'Bei längerer Anwendung zu viel Kupfer möglich, das drückt den Zinkspiegel (deshalb nimmt mein Hamster Zink dazu)', 'Zur Injektion beim Menschen gibt es kaum Studien'],
    legal: 'Nicht als Arzneimittel zugelassen. Als Kosmetik-Wirkstoff erhältlich.'
  },
  'Retatrutide': {
    what: 'Experimenteller Abnehm-Wirkstoff (Dreifach-Agonist an den Rezeptoren für GLP-1, GIP und Glukagon). Befindet sich noch in klinischen Studien.',
    main: ['Starke Senkung von Hunger und Appetit', 'Deutlicher Gewichts- und Fettverlust in den Studien', 'Bessere Blutzuckerwerte'],
    side: ['Übelkeit, Erbrechen, Durchfall oder Verstopfung (vor allem bei Dosissteigerung)', 'Erhöhter Ruhepuls', 'Muskelverlust bei zu großem Kaloriendefizit', 'Außerhalb von Studien unklare Reinheit und Dosierung der Ware'],
    legal: 'Nicht zugelassen. Nur in klinischen Studien erlaubt.'
  },
  'Tirzepatid': {
    what: 'Wirkstoff gegen Typ-2-Diabetes und starkes Übergewicht (Doppel-Agonist an GIP- und GLP-1-Rezeptoren). In der EU als Mounjaro zugelassen.',
    main: ['Senkt Hunger und Appetit', 'Gewichtsverlust', 'Bessere Blutzuckerwerte'],
    side: ['Übelkeit, Durchfall, Verstopfung, Erbrechen', 'Völlegefühl, Sodbrennen', 'Selten Bauchspeicheldrüsenentzündung oder Gallenprobleme'],
    legal: 'Verschreibungspflichtiges Arzneimittel.'
  },
  'Melanotan II': {
    what: 'Künstlicher Nachbau des körpereigenen Hormons α-MSH, das die Hautbräunung steuert.',
    main: ['Bräunung der Haut, auch mit wenig Sonne', 'Weniger Appetit', 'Mehr Libido'],
    side: ['Übelkeit und Gesichtsrötung direkt nach dem Spritzen', 'Ungewollte Erektionen', 'Neue oder dunkler werdende Muttermale, das Hautkrebsrisiko wird diskutiert', 'Behörden warnen ausdrücklich vor nicht zugelassener Ware'],
    legal: 'Nicht zugelassen. Das BfArM warnt vor der Anwendung.'
  }
};
