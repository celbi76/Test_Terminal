# Kernwissen Anästhesie

Lernsystem für Anästhesiologie als statische Web-App. Kein Build-Schritt, keine Abhängigkeiten.

## Aufbau

- 30 Lernkarten in 6 Etappen entlang des Patientenwegs
- 6 Krisenkarten
- Medikamententabelle mit Suche und Gruppenfilter
- Quiz mit Wiederholung in Abständen (5 Fächer: 1, 3, 7, 14, 30 Tage)
- Quellenverzeichnis mit Link zur Originalarbeit und Prüfstatus pro Karte

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Seitengerüst |
| `stil.css` | Gestaltung, heller und dunkler Modus |
| `app.js` | Logik: Ansichten, Quiz, Lernstand |
| `inhalte.js` | Alle Fachinhalte und Quellen |

Wer Inhalte pflegt, ändert allein `inhalte.js`.

## Starten

`index.html` im Browser öffnen oder den Ordner über einen beliebigen Webserver ausliefern.

## Status

Stand der Quellen: 26.12.2026. Die fachliche Freigabe durch eine Fachärztin oder einen Facharzt
für Anästhesiologie steht aus. Jede Karte trägt einen Prüfstatus im Feld `pruef`:

- `text`: Kernzahlen am Originaltext der Quelle geprüft
- `abstract`: Aussagen am Abstract oder an einer Zusammenfassung geprüft
- `offen`: Lehrwissen, Zahlen noch nicht am Original geprüft

Dosierungen sind Richtwerte für Erwachsene. Fachinformation und Klinikstandard gehen vor.
Der Lernstand liegt im Browser (localStorage) und wandert nicht auf andere Geräte.
