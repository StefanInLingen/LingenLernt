# LingenLernt

**KI-gestützte Klausurvorbereitung** – Übungsaufgaben zu den Lernzielen der Lehrveranstaltungen am Campus Lingen der Hochschule Osnabrück.

👉 **App:** https://stefaninlingen.github.io/LingenLernt/

## Was ist das?

LingenLernt ist eine statische Web-App zum Üben. Pro Kurs und Thema gibt es Aufgaben, die die Lernziele exemplarisch abfragen:

- Multiple Choice, Zahlenaufgaben, Lückentexte und Freitext mit Bewertungsschema
- Beispiellösungen und Erklärungen zu jedem Aufgabenteil
- Buttons, die die Aufgabe an Claude oder ChatGPT übergeben (Erklärung oder Feedback)
- Lernfortschritt, XP, Level und Erfolge – alles nur lokal im Browser
- Für das Smartphone optimiert

> **Hinweis:** Aufgaben und Beispiellösungen sind KI-gestützt erstellt und ohne Gewähr für Korrektheit. Sie sind nicht repräsentativ für Umfang, Auswahl oder Aufgaben der Klausur.

## Kurse

| Fach | Jahrgang |
|---|---|
| Grundlagen Data Science | WiSe 2026, Block 2 |

## Technik

- Single-Page-App ohne Build-Schritt: `index.html`, `app.js`, `spiel.js`, `recht.js`, `style.css`
- Formeln mit KaTeX, Markdown mit marked
- Kein Backend, kein Login; Fortschritt im `localStorage`
- Google Analytics nur nach freiwilliger Einwilligung (siehe Datenschutzhinweise in der App)

### Lokal starten

```bash
python3 -m http.server 8000
```

Dann http://localhost:8000 öffnen (nicht per `file://`).

### Aufbau der Inhalte

```
faecher/
  index.json                  Kursregister
  <fach>/
    fach.json
    <jahrgang>/
      kurs.json               Themen, Freischaltung
      <thema>.json            Lernziele und Aufgaben
      abbildungen/, logos/    SVG-Abbildungen
```

Ein neues Thema = eine JSON-Datei anlegen und in `kurs.json` eintragen. Vor jedem Commit prüft `scripts/pruefe.py` die Inhalte (aktiv über `git config core.hooksPath scripts/hooks`).

## Lizenz

- **Code** (`index.html`, `*.js`, `style.css`, `scripts/`): [MIT](LICENSE)
- **Inhalte** (Aufgaben, Beispiellösungen, Abbildungen unter `faecher/`): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de) – Namensnennung „LingenLernt, Stefan Guericke, Hochschule Osnabrück“, nicht kommerziell, Weitergabe unter gleichen Bedingungen

## Kontakt

Stefan Guericke, Hochschule Osnabrück, Campus Lingen – s.guericke@hs-osnabrueck.de
