# Anweisungen für Codex

## Wie dieses Projekt entwickelt wird

Der Code wird lokal entwickelt (mit Codex oder Claude), getestet, committet und auf
GitHub gepusht. Es gibt zwei getrennte Branches:

- `main` (dieser Branch): Version für GitHub Pages (Firebase). Jeder Push veröffentlicht sie.
- `sites`: Version für ChatGPT Sites (Cloudflare Worker + D1). Nur von dort auf Sites veröffentlichen.

Die Branches nie ineinander mergen. Änderungen per Cherry-Pick oder einzeln übertragen.

- Vor jeder Arbeit: `git pull --ff-only origin main`.
- Nach abgeschlossener Arbeit: committen und pushen, bevor ein anderes Werkzeug
  weiterarbeitet. Nie gleichzeitig mit einem anderen Werkzeug im selben Ordner arbeiten.

## Veröffentlichen auf ChatGPT Sites

Nur auf dem Branch `sites`. Auf `main` anhalten und melden.

Wenn ich sage „lade hoch“, „veröffentliche“, „deploy“, „bring es auf Sites“ oder
„nimm die lokalen Änderungen“: **immer den Skill `deploy-stox-clash` verwenden**
(persönlicher Codex-Skill unter `~/.codex/skills/deploy-stox-clash/SKILL.md`;
im Projekt selbst ist `.agents/` von der Sites-Vorlage ausgeschlossen). Das ist **keine** Programmieraufgabe:

- Beim Veröffentlichen keinen Code ändern, nichts nachbauen, keine Fehler selbst beheben.
- Eigene, von mir bestellte Änderungen aus diesem Gespräch erst nach meinem OK
  committen, dann veröffentlichen.
- Bei unklaren Änderungen, Build-Fehlern oder abweichender Git-Historie: anhalten und fragen.

## Code-Änderungen

Code nur ändern, wenn ich ausdrücklich darum bitte (z. B. „ändere“, „baue ein“,
„repariere“). Zuerst kurz sagen, welche Dateien du ändern willst.

## Was nicht ins Git gehört

`node_modules/`, `dist/`, `.sites-runtime/`, `.sites-checkout*`, `.wrangler/`, `.vinext/`,
`.claude/` sind lokale Ordner. Legacy-Kartenbilder in `public/extra-cards/Legacy_*` nicht löschen.
