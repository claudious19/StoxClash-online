# Stox Clash Online

Das digitale Börsenspiel mit Game-PIN. Es läuft ohne eigenen Server:

- **Frontend:** Next.js als statischer Export, gehostet auf GitHub Pages
  (`https://claudious19.github.io/StoxClash-online/`).
- **Daten:** Firebase Realtime Database im Projekt `stoxclash`.
- **Anmeldung:** Firebase Authentication, immer anonym (keine Konten nötig).
- **Spiellogik:** `lib/game.ts`, läuft im Browser.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `lib/game.ts` | Spielregeln, Typen, `fresh()`, `act()`, `publicGame()` |
| `lib/local-api.ts` | Ersatz für die frühere Server-API `/api/game`. `apiFetch()` liefert dieselben Antworten wie früher, schreibt aber per Transaktion in die Realtime Database. |
| `lib/firebase.ts` | Firebase-Start, anonyme Anmeldung und Serverzeit für `Date.now()` |
| `lib/firebase-config.ts` | Öffentliche Web-Konfiguration des Firebase-Projekts |
| `lib/obfuscate.ts` | Komprimiert und verschleiert den Spielstand |
| `lib/presence.ts` | Eine Sitzung pro Spieler (neuester Tab gewinnt) |
| `database.rules.json` | Security Rules der Realtime Database |

### Datenmodell

```
/games/{pin}
    meta:    { revision, updatedAt, started, finished, players }
    members: { <uid>: true }
    state:   "<verschleierter Spielstand>"
/presence/{pin}/{uid}: { conn, at }
```

## Lokal entwickeln

```powershell
pnpm install
pnpm dev
```

Danach `http://localhost:3000` öffnen. Lokal wird gegen die echte Datenbank gespielt.

## Einrichtung (einmalig)

1. **Firebase-Konsole → Authentication → Sign-in method:** „Anonym“ aktivieren.
2. **Rules veröffentlichen:**
   ```powershell
   npx -y firebase-tools@latest deploy --only database --project stoxclash
   ```
3. **GitHub → Settings → Pages → Source:** „GitHub Actions“ wählen. Jeder Push auf `main` oder
   `firebase-github-pages` veröffentlicht die Seite neu (`.github/workflows/deploy-pages.yml`).

## Grenzen des Schummelschutzes

Ohne eigenen Server gibt es keinen vollständigen Schutz. Das ist bewusst so entschieden
(80/20-Prinzip, lockeres Spiel unter Bekannten).

**Geschützt:**

- Nur angemeldete Spieler, die die PIN kennen, können eine Partie lesen. Eine Liste aller Partien
  gibt es nicht.
- Beitreten geht nur in der Lobby. Eine gestartete oder beendete Partie lässt sich nicht in die
  Lobby zurücksetzen.
- Jeder Schreibvorgang muss die Revision um genau 1 erhöhen. Damit wird nur per Transaktion
  geschrieben, und alte Stände lassen sich nicht zurückspielen.
- Jeder Spieler kann nur sich selbst als Mitglied eintragen und nur seinen eigenen
  Presence-Eintrag schreiben.
- Pro Spieler ist nur ein Tab aktiv.
- Der Spielstand ist komprimiert und verschleiert. Im Netzwerk-Tab oder in der Firebase-Konsole
  sind Handkarten und Kontostände nicht im Klartext lesbar.

**Weiterhin möglich:** Ein Spieler mit Entwicklerkenntnissen kann den Code analysieren, den
Spielstand entschlüsseln, ihn verändern und als gültige Transaktion zurückschreiben.

## Datenverbrauch

Ein Spielstand ist komprimiert etwa 5–10 KB gross. Während einer Partie wird ungefähr alle
2 Sekunden geschrieben, und jeder Spieler erhält jede Änderung. Bei 4 Spielern sind das etwa
4 × 1800 × 7 KB ≈ 50 MB pro Spielstunde. Der Spark-Tarif mit 10 GB Download pro Monat reicht
damit für rund 200 Spielstunden im Monat. Das Limit von 100 gleichzeitigen Verbindungen erlaubt
etwa 25 parallele Partien zu viert.
