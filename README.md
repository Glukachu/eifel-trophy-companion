# Eifel Trophy – Renntag-Begleiter

Mobile-first PWA, die Zuschauern den Renntag bei der **1. ADAC Eifel Trophy**
(NLS, Nürburgring, Sa 20. Juni 2026) konkret leichter macht: Karte mit Spots,
Zeitplan mit „Jetzt / Als Nächstes", Starterfeld, Live-Links und Wetter.

> Inoffizieller Begleiter. Keine Verbindung zum Nürburgring oder zur NLS.
> Alle Angaben ohne Gewähr.

## Stack
- Vite + React + TypeScript
- Tailwind CSS
- Leaflet + OpenStreetMap (kein API-Key)
- lucide-react (Linien-Icons)
- vite-plugin-pwa (installierbar, statische Inhalte offline)
- Wetter: Open-Meteo (kein API-Key)

## Starten
```bash
npm install
npm run dev      # Entwicklungsserver (http://localhost:5173)
npm run build    # Produktions-Build nach dist/
npm run preview  # Build lokal anschauen (inkl. PWA/Service-Worker)
```
> Dieses Repo wurde mit Node 22 getestet.

## Inhalte ändern
Alle Texte, Spots, Zeitplan, Links und Klassen liegen in einem einzigen Objekt:

```
src/data/event.ts
```

Dort editieren – nichts ist im JSX hart verdrahtet. Wichtige Felder:
- `schedule` – Sessions als `{ start: 'HH:MM', end: 'HH:MM', title, kind }`.
  Das „Jetzt / Als Nächstes"-Banner rechnet live mit der lokalen Uhrzeit.
- `pois` – Karten-Punkte. **Wichtig:** `approx` ist nur die grobe Marker-Position
  für die Karte; die Navigation läuft über `navQuery` (Google-Maps-Suche nach
  Name), damit nichts falsch-präzise wirkt.
- `entries.availableFromISO` – ab wann die Teilnehmerliste als „online" gilt.
- `links` – Live-Timing, Stream, Webcam, Event-Seite usw.

## Header-Bild tauschen
Das Foto liegt unter `public/hero.jpg`. Einfach durch ein eigenes JPG gleichen
Namens ersetzen. Aktuell verwendet:

- Neuwieser, „1. VLN Race 2012", **CC BY-SA 2.0**, via Wikimedia Commons
  (https://commons.wikimedia.org/wiki/File:1._VLN_Race_2012_(6889420002).jpg)

Wenn du das Bild tauschst, passe die Attribution in `src/data/event.ts`
(`heroImage.attribution` und der Info-Block `attribution`) an.

## Deployen
Statischer Build – läuft auf jedem Static-Host (Netlify, Vercel, Cloudflare
Pages, GitHub Pages):

```bash
npm run build      # erzeugt dist/
```
`dist/` hochladen bzw. das Repo mit Build-Command `npm run build` und
Output-Verzeichnis `dist` verbinden. Für GitHub Pages in `vite.config.ts` ggf.
`base: '/<repo-name>/'` setzen.

## Designentscheidungen (warum es NICHT nach Template aussieht)
- **Redaktioneller Motorsport-Look statt Dashboard:** heller Papier-/Greige-Grund,
  Off-Black-Typo, **eine** Signalfarbe (sattes Rot). Kein Dark-Navy, kein Neon,
  keine Radial-Glows, kein Glassmorphism.
- **Voll-bleed Foto-Hero** mit dunklem Verlaufs-Scrim, linksbündige, kräftige
  Display-Typo (Barlow Semi Condensed) gegen eine ruhige Body-Schrift (Barlow).
  Bewusst kein „Inter-für-alles".
- **Hierarchie & Asymmetrie** statt 8× derselben Kachel: Timeline beim Zeitplan,
  gruppierte Listen bei den Spots, horizontale Wetter-Leiste.
- **Die Karte ist das dominante Element** (≈ halbe Bildhöhe), kein Beiwerk.
- **App-Haptik:** feste untere Tab-Bar (Karte / Zeitplan / Starter / Live / Info),
  Touch-Targets ≥ 44 px, dezente, schnelle Interaktionen – kein Dauer-Glow.
- **Ehrlich statt falsch-präzise:** Marker grob + klar als „ungefähr" markiert,
  echte Navigation über Google-Maps-Namenssuche.
