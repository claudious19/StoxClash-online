# Anweisungen für Codex

## Wie dieses Projekt entwickelt wird

Der Code wird **lokal entwickelt, getestet und auf GitHub gepusht** (`origin/main`).
GitHub `main` ist die einzige Quelle für den Code. Deine Aufgabe beim Veröffentlichen ist
nur: diesen Stand **unverändert** bauen und auf ChatGPT Sites hochladen.

Wenn ich sage „lade die Änderungen hoch“, „veröffentliche“, „bring es auf Sites“ oder
„nimm die lokalen Änderungen“, dann ist damit **immer** gemeint: den aktuellen Commit auf
`main` unverändert veröffentlichen. Es ist **keine** Programmieraufgabe.

## Regeln beim Veröffentlichen auf ChatGPT Sites

1. **Nichts am Code ändern.** Keine Datei ändern, anlegen, löschen oder umbenennen.
   Keine Skripte schreiben, die Code umbauen. Keine Features selbst nachbauen, auch nicht
   anhand von `public/extra-cards/Modern/Kartendaten.md` oder anderen Beschreibungen.
2. **Vorher den Stand holen und prüfen:**
   - `git pull origin main`
   - `git status` muss leer sein. Wenn nicht: abbrechen, mir die geänderten Dateien
     zeigen und fragen. Nichts verwerfen und nichts committen.
   - Den Commit-Hash merken: `git rev-parse HEAD`.
3. **Bauen und veröffentlichen** über das Sites-Plugin, genau diesen Commit.
   - Wenn der Build oder die Veröffentlichung fehlschlägt: **abbrechen und den Fehler
     melden.** Nichts selbst reparieren, sondern mir den Fehler und einen Vorschlag nennen.
   - Dateien, die nur durch den Build entstehen oder sich ändern (z. B.
     `tsconfig.tsbuildinfo`, `dist/`, `.sites-runtime/`, `.wrangler/`), dürfen nicht
     veröffentlicht oder committet werden. `tsconfig.tsbuildinfo` nach dem Build mit
     `git checkout -- tsconfig.tsbuildinfo` zurücksetzen.
4. **Danach prüfen und melden:**
   - Falls das Veröffentlichen einen Commit „Update Site source“ erzeugt, darf er keine
     Code-Änderungen enthalten: `git diff <gemerkter-Hash> HEAD --stat` muss leer sein.
   - `git status` muss leer sein.
   - Mir den veröffentlichten Commit-Hash und das Ergebnis dieser Prüfungen nennen.
5. **Nicht pushen**, ausser ich bitte ausdrücklich darum.

## Code-Änderungen

Code nur ändern, wenn ich **ausdrücklich** um eine Änderung am Code bitte
(z. B. „ändere“, „baue ein“, „repariere“). Dann zuerst kurz sagen, welche Dateien du
ändern willst, und nicht im selben Schritt veröffentlichen.

## Was nicht ins Git gehört

`node_modules/`, `dist/`, `.sites-runtime/`, `.wrangler/`, `.vinext/`, `.claude/` sind lokale
Ordner und werden ignoriert. Legacy-Kartenbilder in `public/extra-cards/Legacy_*` nicht löschen.
