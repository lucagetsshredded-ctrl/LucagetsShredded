# Coaching-Seite live schalten

Die fertige Coaching-Seite liegt auf dem Zweig **`coaching`**.
Auf `main` (= die öffentliche Website) ist sie **nicht** drauf.

Wenn du mit dem Coaching startest, musst du nur `coaching` nach `main` übernehmen.
Cloudflare baut danach von allein, nach etwa einer Minute ist alles online.

---

## Weg 1: Über GitHub im Browser (kein Programm nötig)

1. Diese Adresse öffnen:
   **https://github.com/lucagetsshredded-ctrl/LucagetsShredded/compare/main...coaching**
2. Auf **„Create pull request“** klicken
3. Auf der nächsten Seite nochmal **„Create pull request“**
4. Dann auf **„Merge pull request“** und **„Confirm merge“**

Fertig. Nach ungefähr einer Minute ist die Coaching-Seite unter
https://lucagetsshredded.pages.dev/coaching erreichbar, und auf der Startseite
erscheint die Coaching-Kachel direkt unter den Socials.

## Weg 2: Claude machen lassen

Einfach schreiben:
> Schalte die Coaching-Seite live: Zweig `coaching` in `main` übernehmen und hochladen.

---

## Was vorher stimmen sollte

- [ ] **Preise prüfen** in `js/links.js` unter `coaching.packages`
      (aktuell: 3 Monate 55 €, 6 Monate 50 €, 12 Monate 45 € pro Monat)
- [ ] **Anfrage-Formular** erreichbar und ohne Anmeldung ausfüllbar
      (aktuell: https://forms.gle/GHdhdBWjUTKJTkr97, steht in `coaching.ctaUrl`)
- [ ] **Mindestlaufzeit**: Was passiert danach? Automatisch verlängern oder enden?
      Gehört in die FAQ unter `coaching.faq`
- [ ] **Academy**: Standardpreis unter Einstellungen auf deinen echten Preis stellen
- [ ] **Impressum** aktuell (Steuernummer vom Gewerbe, nicht die private Steuer-ID)

## Texte ändern

Alle Inhalte der Coaching-Seite stehen in **`js/links.js`** im Block `coaching`:
Überschrift, Pakete, "Das ist drin", die App-Bereiche, Ablauf, FAQ.
Dort änderst du Text und Preise, ohne die Seite selbst anzufassen.

## Wieder offline nehmen

In `index.html` die Zeile mit `id="co-tile"` entfernen und `coaching.html` löschen.
Oder Claude bitten, es rückgängig zu machen.
