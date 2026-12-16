# Pop-Art-Studio – Lernwelt Pop Art (Kunst 9, Mittelschule Bayern)

Eine selbstständige HTML-Lernwelt mit 8 Stunden à 45 Minuten, ohne Kurzprobe in der Sequenz. Sie folgt dem Churer Modell ohne Inputkreis, alle Schüler haben denselben Lernweg, Unterstützung gibt es über eine freiwillige HELP BOX, und der QUALI HUB ist immer erreichbar.

## Auf GitHub Pages veröffentlichen
1. Lege auf GitHub ein neues Repository an, z. B. `popart-studio`.
2. Lade den **gesamten Inhalt dieses Ordners** hoch: `index.html`, `.nojekyll`, `assets/`, `druck/` und die `.md`-Dateien. Dazu z. B. „Add file → Upload files“ wählen und alles hineinziehen.
3. Gehe zu **Settings → Pages → Source: „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save**.
4. Nach 1–2 Minuten ist die Seite erreichbar. Im Repository `katjawil/schule` liegt sie unter `Kunst/9_Jahrgangsstufe/PopArt/`.

Alle Pfade sind relativ. Es gibt keinen Build-Schritt und keine externen Bibliotheken. Die Schriften liegen in `assets/fonts/`, es wird also kein Google-Fonts-Server angefragt. Zum Testen kannst du `index.html` auch direkt doppelklicken.

## Besonderheiten für die Schüler
- 🔊 Vorlese-Knopf an allen Texten (am besten mit Kopfhörern)
- Unterstrichene Fachwörter antippen: Erklärung + Englisch + Vorlesen
- 📸 Pop-Art-Sofortbild in Stunde 1 (Foto bleibt auf dem Gerät)
- 🎖️ Rang im Studio und 🏅 Abzeichen
- 📖 Startanleitung mit Bildern, „Ich komme nicht weiter“ in der HELP BOX, „Nicht fertig geworden?“ in jeder Stunde
- ✅ „Erledigt“ und „Stunde abschließen“ sind an Ergebnisse und Selbstkontrolle gebunden. Der Nachweis bleibt der Pop-Pass auf Papier.

## KI-Hinweis
Oben auf jeder Seite steht derselbe Hinweis wie in den anderen Lernwelten: „Die Inhalte dieser Seite wurden mit KI erstellt und von zwei unabhängigen KI-Systemen gegengeprüft. Wenn dir trotzdem etwas komisch vorkommt, sprich mich an. Gemeinsam finden wir es heraus.“

## Wichtig
- **Lehrkraftbereich:** Er ist über den Link „Lehrkraft“ ganz unten auf der Seite erreichbar, das Zugangswort ist `POPSTUDIO`. Das ist nur eine Hürde für Schüler und kein Schutz, denn die Musterlösungen stehen auch im Quelltext. Sie sind ohnehin Teil der Selbstkontrolle.
- **Speicherung:** Fortschritt, Pop-Pass-Stempel, Farblabor und Gestaltungsplan werden nur im Browser des jeweiligen Geräts gespeichert (localStorage). Es werden keine Daten an einen Server geschickt. Auf geteilten iPads sehen andere Schüler den Stand, deshalb bitte nach der Stunde im Lehrkraftbereich „Daten löschen“ wählen oder jedem Schüler ein festes Gerät geben. Im privaten Modus speichert Safari eventuell nicht. Der Nachweis ist immer der Pop-Pass auf Papier.
- **Drucken:** Der Gestaltungsplan, die Urkunde und die Bewertung haben eigene Druckknöpfe. Alle Druckmaterialien liegen als PDF und als Word-Datei in `druck/`.

## Aufbau
| Datei/Ordner | Inhalt |
|---|---|
| `index.html` | Startseite und Rahmen |
| `assets/data.js` | **alle Inhalte** (Texte, Stunden, Quiz, Lösungen). Hier kannst du Texte ändern. |
| `assets/app.js` | Programmlogik |
| `assets/motifs.js` | selbst gezeichnete Motive (SVG) |
| `assets/style.css` | Gestaltung |
| `assets/fonts/` | Schriften (SIL Open Font License) |
| `druck/` | Druckmaterialien 10–14 (PDF + Word) |
| `STUNDENPLANUNG.md` | alle 8 Stunden als Text, automatisch aus `data.js` erzeugt |

## Getestet
In Chrome (Desktop, headless) mit den Fenstergrößen iPad hochkant 820 × 1180, iPad quer 1180 × 820 und Smartphone 390 × 844. Siehe `UNSICHERHEITEN.md` für das, was **nicht** getestet werden konnte, z. B. echtes iPad/Safari und GitHub Pages online.
