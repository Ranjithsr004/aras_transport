# ARAS Transport und Umzüge

Eine vollständige, responsive Unternehmenswebsite für **ARAS Transport und Umzüge** – mit premium-schwarzer Bildsprache, warmen Creme-Flächen und metallischen Gold-Akzenten.

## Inhalt

- Startseite mit Hero, Werten, sechs Leistungskarten, zwei Zusatzleistungen, Über uns, Warum ARAS, Vier-Schritte-Ablauf, Masonry-Galerie mit Lightbox, CTA-Banner und Kontaktformular
- Sticky Navigation mit aktivem Abschnitt, Gold-CTA und barrierearmem mobilen Menü
- Funktionierendes Anfrageformular mit Validierung, Pflichtfeldkennzeichnung, Lade-/Fehler-/Erfolgszustand, Honeypot, Zeit-Falle und optionalem Backend
- Separate Seiten für Impressum, Datenschutz und 404
- Deutsche Inhalte, semantisches HTML, Open Graph, Sitemap, robots.txt und vorbereitete strukturierte Daten
- Selbst gehostete Schriften, optimierte WebP-Bilder, reduzierte Bewegung und Tastaturbedienung

## Technik

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Motion
- Lucide React
- React Router
- Sharp (Build-Werkzeug für Bilder)

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Produktions-Build prüfen:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Vor der Veröffentlichung zwingend ersetzen

Alle geschäftlichen Angaben sind bewusst als Platzhalter in eckigen Klammern hinterlegt. Bitte vor dem Livegang vollständig ersetzen und rechtlich prüfen:

1. **`src/config/site.ts`**
   - `legalName`, `url`, `serviceArea`
   - Telefonnummer, E-Mail-Adresse, Anschrift, Geschäftszeiten
   - Instagram-/Facebook-Links
   - sämtliche Felder unter `legal` (Firmenname, Vertretung, Register, USt-ID, Verantwortliche:r, Hosting, Datenschutzbeauftragte:r, Stand)
2. **`index.html`**
   - Platzhalter-Domain in Canonical- und Open-Graph-URL
3. **`public/robots.txt`** und **`public/sitemap.xml`**
   - Platzhalter-Domain durch die echte Domain ersetzen
4. **`src/lib/structuredData.ts`**
   - `verified.businessData` bleibt so lange `false`, bis alle Angaben geprüft sind. Erst dann werden LocalBusiness-Daten ausgegeben.
5. **Rechtstexte**
   - `src/pages/ImpressumPage.tsx` und `src/pages/DatenschutzPage.tsx` enthalten Entwürfe mit Platzhaltern. Diese ersetzen keine Rechtsberatung.
6. **Formular-Endpunkt**
   - `VITE_CONTACT_ENDPOINT` in einer `.env`-Datei setzen (siehe `.env.example`).

## Kontaktformular anbinden

Das Formular sendet bei konfiguriertem Endpunkt eine `POST`-Anfrage mit `Content-Type: application/json` an `VITE_CONTACT_ENDPOINT`.

Beispiel-Payload:

```json
{
  "name": "Max Mustermann",
  "email": "max@example.de",
  "phone": "+49 123 456789",
  "service": "Privatumzüge",
  "pickup": "Musterstraße 1, 12345 Musterstadt",
  "destination": "Beispielweg 2, 54321 Beispielstadt",
  "date": "2026-12-01",
  "message": "3. Etage, Aufzug vorhanden.",
  "privacy": true,
  "source": "https://www.example.de/#kontakt"
}
```

Der Endpunkt muss mit einem `2xx`-Status antworten. Jede andere Antwort wird als Fehler angezeigt. Es wird bewusst kein Erfolg simuliert, wenn kein Endpunkt konfiguriert ist: In diesem Fall erscheint ein klarer Demo-Hinweis, und die Daten werden nicht versendet.

Empfohlene serverseitige Maßnahmen: Rate-Limiting, Spam-Prüfung, serverseitige Validierung, Protokollierung ohne unnötige personenbezogene Daten und eine datenschutzkonforme Aufbewahrung.

## Bilder

Die Produktionsbilder liegen in `public/images/`. Sie wurden mit `scripts/optimize-images.mjs` aus den bereitgestellten Originalfotos in `assets-src/` erzeugt:

```bash
node scripts/optimize-images.mjs
```

Das Skript erzeugt:

- responsive WebP-Varianten für Hero, Leistungen, Über uns, Warum ARAS, CTA und Galerie
- ein transparentes Logo (`aras-logo.webp` / `.png`)
- Favicons und Apple-Touch-Icon
- ein Open-Graph-Bild (`og-image.jpg`)

Das Logo wird unverändert verwendet; lediglich der schwarze Hintergrund wurde für die Verwendung auf dunklen Flächen entfernt. Das Motiv für „Möbelmontage“ ist ein klar ersetzbarer Demo-Ausschnitt aus dem bereitgestellten Fotomaterial und sollte durch ein passendes Montagefoto ersetzt werden.

## Deployment

Die Anwendung nutzt den BrowserRouter und benötigt eine SPA-Rewrite-Regel:

- **Netlify:** `public/_redirects` ist enthalten.
- **Vercel:** `vercel.json` ist enthalten.
- **Andere Server:** alle unbekannten Pfade auf `/index.html` umschreiben, aber `/images/*`, `/robots.txt` und `/sitemap.xml` statisch ausliefern.

## Barrierefreiheit und Performance

- Sichtbarer Skip-Link, Fokus-Ringe, Tastatursteuerung für Menü und Lightbox
- Fokus-Falle und `Escape`-Verhalten in Dialogen
- `prefers-reduced-motion` wird respektiert
- Hero-Bild wird vorgeladen, Bilder unterhalb des Folds lazy geladen
- Semantische Überschriftenhierarchie und aussagekräftige Alternativtexte
- Keine externen Tracking- oder Font-Dienste

## Hinweis

Dieses Projekt ist ein Website-Entwurf. Es enthält keine erfundenen Firmendaten, Bewertungen, Zertifikate, Garantien oder Referenzen. Alle geschäftlichen Angaben müssen vom Betreiber ergänzt und rechtlich geprüft werden.
