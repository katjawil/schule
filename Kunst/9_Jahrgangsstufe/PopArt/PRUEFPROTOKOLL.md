# Prüfprotokoll – Pop-Art-Studio V3.4 (16.12.2026)

V3.4: Die Änderungen zur selbstständigen Bearbeitbarkeit (siehe AENDERUNGSPROTOKOLL) sind in Chrome getestet: Schülerablauf mit gesperrtem „Erledigt“, Bestätigung, Öffnen der Lösung, „Stunde abschließen“ nur bei allen Schritten, Hinweis auf die Vorstunde, Bild-Anleitungen. Kein seitlicher Überlauf bei 390, 820 und 1180 px.

## Vorheriger Stand V3.3

Grundlage: Browsertests in Chrome (headless) mit 820×1180 (iPad hochkant), 1180×820 (quer) und 390×844 (Handy), Prüfung der Daten per Skript, gezielte Quellenrecherche. **Hinweis:** Die Prüfung erfolgte durch dasselbe System, das die Lernwelt erstellt hat. Sie ist also keine unabhängige Prüfung.

## Befunde und Korrekturen
| Datei/Fundstelle | Problem | Korrektur |
|---|---|---|
| Stunde 1 / data.js | Konsumkultur und Abstrakter Expressionismus waren nach dem Verschieben der Lernkarten nur noch freiwillig gesichert | 5. Pflichtfrage in „Teste dich“ Kap. 1, Lernskript (Word/PDF) und Musterlösung ergänzt, 2 neue Fragen im Quali-Check |
| Quali-Check | halb vorhersehbare Lösungsfolge, feste Anzeige „von 10“ | 12 Fragen mit gemischten Lösungsstellen, Anzeige passt sich an |
| Vorlesen | Emojis wurden mitgelesen („roter Kreis“); beim schnellen Wechsel blieb der Status falsch stehen | Emojis und Pfeile werden gefiltert, Status-Fehler behoben |
| Fachwort-Erklärungen | ungenau: Ben-Day-Dots, Skulptur, Weichplastik, Grundfarben, Independent Group, Englisch für „Lautwort“ | präzisiert |
| Sofortbild | keine Abgrenzung zum Siebdruck, keine verständliche Meldung bei ungeeigneten Dateien | Hinweis „digitaler Effekt – kein echter Siebdruck“, verständliche Meldung, Bildspeicher wird freigegeben |
| Abzeichen „Punkte-Profi“ | gab es schon für das bloße Verschieben eines Reglers | gibt es jetzt nur für 2 richtig beantwortete Labor-Fragen (mit Rückmeldung) |
| Geteilte iPads | nur die Lehrkraft konnte Daten löschen | Knopf „Neue Person an diesem iPad“ auf der Startseite |
| Navigation | kein Zurück in den Stunden | „← vorherige Stunde“ am Ende jeder Stunde |
| AENDERUNGSPROTOKOLL.md | Angaben zur Kurzprobe waren nicht als überholt gekennzeichnet | Hinweis „überholt“ ergänzt |

## Getestet (bestanden)
- Alle 8 Stunden haben rechnerisch 45 Minuten.
- Navigation vor und zurück, „Erledigt“ (auch mehrfach angeklickt), „Stunde abschließen“ (auch doppelt angeklickt).
- Speicherung nach dem Neuladen, Löschen durch die Lehrkraft und „Neue Person“.
- HELP BOX, Timer, Fachwort-Fenster (öffnen, schließen, bleibt im sichtbaren Bereich), Vorlese-Knopf (wird ohne Sprachausgabe ausgeblendet).
- Sofortbild: mit Beispielbild, mit echter Bilddatei und mit einer kaputten Datei.
- Labor mit Fragen, Oldenburg-Experiment, Farblabor mit Kontrasten, Gestaltungsplaner mit Druck, Entwurf-Check.
- Meinungsbarometer mit Vorher-nachher-Vergleich, „Wer hat’s gemacht?“ (richtige und falsche Antworten), Quali-Check 12/12 und 11/12, Urkunde.
- Lehrkraftbereich: falsches und richtiges Zugangswort, Bewertungsrechner (29/35 nachgerechnet).
- Gesperrter Browserspeicher: Es erscheint ein Hinweis, die Lernwelt bleibt bedienbar.
- Kein seitlicher Überlauf auf dem Handy, alle 10 Druck-Links funktionieren, die Seite läuft auch direkt als Datei ohne Server.

## Nicht getestet
- Echtes iPad mit Safari, echte iPad-Kamera, HEIC-Fotos, deutsche Stimme auf den Schul-iPads.
- Upload auf GitHub Pages und Abruf online.
- Ausdruck auf Papier.
- Inhalt des studyflix-Videos (nur die Beschreibung ist bekannt). Externe Links wurden am 15./16.12.2026 recherchiert, aber nicht bei jedem Testlauf neu aufgerufen.
- Offizielle Quali-Vorgaben für Kunst (alle Prüfungsinhalte sind schulintern).
- Rechtliche Fragen zu einer kommerziellen Veröffentlichung (keine Rechtsberatung).

## Gesamturteil
| Bereich | Ergebnis |
|---|---|
| Fachliche Richtigkeit | GRÜN (eigene Prüfung, Detailfakten mit Museumsquellen belegt) |
| Quali-Vollständigkeit / Verbindlichkeit | GRÜN nach Korrektur (schulintern; offizielle Quali-Vorgaben NICHT GEPRÜFT) |
| Didaktik / Selbsterklärung | GELB – logisch und vollständig angeleitet, aber nicht mit echten Schülern erprobt |
| Stundenumfang | GELB – rechnerisch 45 Min., ohne echte Zeitreserve. Am knappsten sind Stunde 1 und 2 (Lesen) und Stunde 7 (Fertigstellen) |
| Bewertung (35 P.) | GRÜN |
| Technik | GRÜN in Chrome; Safari/iPad NICHT GEPRÜFT |
| Datenschutz / geteilte iPads | GELB – Daten nur lokal, nichts wird übertragen, Fotos werden nicht gespeichert; der Vorname bleibt bis zum Löschen auf dem Gerät |
| Kommerzielle Veröffentlichung | GELB – eigene Grafiken und freie Schriften sind unproblematisch; Mickey als Motivvorschlag und fremde Links sollten rechtlich geprüft werden |

**Freigabe:** Für den Unterricht kann die Lernwelt nach einem kurzen Test auf einem Schul-iPad (Vorlesen, Kamera, Speichern) freigegeben werden. Eine pauschale Freigabe für die nicht getesteten Bereiche erteile ich nicht.
