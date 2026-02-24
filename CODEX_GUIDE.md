# Alessia & Matteo — Wedding Site (Vite + Vanilla) — SPEC per Codex

> Obiettivo: far generare a Codex un sito matrimonio **custom** (NO WordPress) con **deploy via upload file** su Hostinger.
> Target: look elegante/soffice, richiami botanici, home “masonry” con tile foto che aprono pagine dedicate.

---

## 0) Vincoli e scelte tecniche (non negoziabili)

- Stack: **Vite + HTML/CSS/JS vanilla** (NO React/Vue/Svelte, NO build CSS framework).
- Output: **sito statico multipagina** (index + 5 pagine) compilato in `dist/`.
- Deploy: si carica su Hostinger **solo il contenuto di `dist/`** (file statici).
- Assets immagini: **locali** in `public/assets/img/` (niente hotlink Unsplash nel deliverable finale).
- Accessibilità base: click + tastiera su busta (Enter/Space).
- Responsive: mobile-first, con attenzione a iPhone e safe-area (niente “vuoto” in alto).

---

## 1) Requisiti UX/UI (accettazione)

### 1.1 Landing (home: stato iniziale)
- Quando atterro su `/`:
  - vedo **solo la busta** centrata verticalmente e orizzontalmente.
  - nessun contenuto della home visibile dietro/sotto.
  - niente “spazio vuoto” sopra (gestire safe-area iOS).
- La busta **NON deve navigare** da nessuna parte al primo tap.
- Al click/tap sulla busta:
  - la busta esegue un’animazione di apertura (flap) + un micro effetto (opzionale: comparsa di 3-5 “card” decorative).
  - dopo ~500–700ms: la busta svanisce / si riduce e si rivela la home.

### 1.2 Home (dopo apertura)
- Hero elegante con:
  - pill data: **29 agosto 2026**
  - nomi: **Alessia & Matteo** in serif (Playfair Display), testo morbido
  - countdown (target: 29/08/2026 ore 16:30 local time, placeholder)
- Sotto l’hero:
  - griglia **masonry** (colonne CSS) con 5 tiles:
    - Dettagli
    - Location
    - Timeline
    - RSVP
    - FAQ
  - ogni tile ha: immagine (da assets), kicker, titolo, descrizione breve, CTA “Apri”.
  - stile “paper / stationery”: bordi leggeri, ombre soft, palette salvia/avorio/rosa cipria, micro decorazioni botaniche (SVG o pseudo-elementi).

### 1.3 Pagine dedicate
Pagine: `details.html`, `venue.html`, `timeline.html`, `rsvp.html`, `faq.html`

Layout comune:
- topbar con bottone “‹ Home”
- card contenitore con titolo + sottotitolo + hero image
- contenuto (placeholder coerente)
- footer semplice.

### 1.4 RSVP (prima versione “zero setup”)
- Pagina `rsvp.html` con form:
  - Nome e cognome (required)
  - Email (required)
  - Parteciperai? (select)
  - Numero persone (select)
  - Note (textarea)
- Submit: apre `mailto:` precompilata verso `rsvp@example.com` (placeholder).
- (Non implementare backend ora.)

---

## 2) Struttura file richiesta (generata da Codex)

Codex deve generare questa struttura:

wedding-site/
  package.json
  vite.config.js
  index.html
  details.html
  venue.html
  timeline.html
  rsvp.html
  faq.html
  /src
    site.js
    styles.css
    /lib
      dom.js
    /components
      envelope.js
      countdown.js
      pageShell.js
    /pages
      home.js
      details.js
      venue.js
      timeline.js
      rsvp.js
      faq.js
  /public
    /assets
      /img
        hero-1.jpg
        hero-2.jpg
        tile-details.jpg
        tile-venue.jpg
        tile-timeline.jpg
        tile-rsvp.jpg
        tile-faq.jpg
      /svg
        monogram.svg

**Nota:** se le immagini non esistono ancora, il codice deve degradare con fallback (background gradiente, niente crash).

---

## 3) Setup locale (istruzioni che Codex deve rispettare)

- Install:
  - `npm install`
- Dev server:
  - `npm run dev`
  - apre `http://localhost:5173`
- Build:
  - `npm run build`
  - output in `dist/`
- Preview:
  - `npm run preview` (porta 4173)

---

## 4) Config Vite (multipagina)

Codex deve usare Vite multipage: `vite.config.js` con `rollupOptions.input` puntato a:
- index.html
- details.html
- venue.html
- timeline.html
- rsvp.html
- faq.html

Obiettivo: in `dist/` avere questi file accessibili direttamente.

---

## 5) Implementazione (linee guida codice)

### 5.1 HTML entrypoint
Ogni pagina HTML deve avere:
- `<body data-page="home|details|venue|timeline|rsvp|faq">`
- `<div id="app"></div>`
- `<script type="module" src="/src/site.js"></script>`

### 5.2 Router (senza SPA)
In `src/site.js`:
- leggi `document.body.dataset.page`
- renderizza la funzione corretta (no routing client side).

### 5.3 DOM helper
In `src/lib/dom.js`:
- helper `el(tag, attrs, children)` e `clear(node)` (semplici).

### 5.4 Envelope: prevenire navigazioni accidentali
Se dentro la busta ci sono link o elementi cliccabili:
- in CSS, durante landing (`body.pre`) impostare:
  - `pointer-events: none` sui link overlay
- la busta deve consumare il primo click per aprire (one-shot).

### 5.5 Safe-area / “vuoto in alto”
In CSS:
- usa `100svh` per l’altezza in landing
- azzera padding del wrapper in landing
- aggiungi safe-area con `env(safe-area-inset-top)` e `env(safe-area-inset-bottom)`.

---

## 6) Palette & look (brief creativo)

Palette suggerita:
- Blush: `#F7E9E2`
- Ivory: `#FFF8F3`
- Deep sage: `#2F5B4B`
- Gold accent: `#C8A86B`
- Ink: `#1F2328`

Font:
- Headings: Playfair Display
- Body: Inter

Mood:
- “Stationery / invitation”
- botanico leggero, non invadente
- animazioni morbide, no effetti aggressivi

---

## 7) Done definition (checklist finale)

Codex deve verificare:
- `npm install` OK
- `npm run dev` apre home
- landing mostra solo busta
- click busta → reveal home (senza jump verso altre pagine)
- tiles aprono le pagine dedicate
- `npm run build` produce `dist/`
- le pagine in `dist/` sono navigabili: `/details.html`, `/venue.html`, etc.
- nessun errore in console in dev.

---

## 8) Cosa NON fare
- No WordPress
- No framework JS
- No dipendenze esterne non necessarie
- No immagini remote nel deliverable finale (solo placeholder fallback se immagini mancanti)
- No backend RSVP
