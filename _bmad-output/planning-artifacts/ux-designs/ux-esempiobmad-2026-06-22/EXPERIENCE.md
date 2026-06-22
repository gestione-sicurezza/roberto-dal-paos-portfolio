---
name: Portfolio Roberto Dal Paos
status: draft
created: 2026-06-22
updated: 2026-06-22
design-tokens: DESIGN.md
---

# EXPERIENCE.md

## Foundation

**Form-factor:** Web responsive (desktop + tablet + mobile; breakpoints 768px, 1024px). Nessuna app nativa.

**UI System:** Astro + Tailwind CSS. DESIGN.md definisce i token visivi (colori, typography, spacing, rounded). Questo documento specifica il comportamento, l'architettura informativa e le interazioni.

**Browser target:** Moderni (Chrome 111+, Firefox 128+, Safari 16.4+) — coerente con Tailwind CSS v4.

## Information Architecture

```
Home
├── Hero (nome, titolo, CTA primario)
├── Servizi in breve (3 card)
├── Perché scegliermi (credibilità)
└── CTA secondario
│
Chi Sono
├── Foto profilo
├── Bio
├── Certificazioni
└── Elementi credibilità
│
Servizi (panoramica)
├── Formazione → /servizi/formazione
├── Gestione Scadenze → /servizi/gestione-scadenze
└── Piani Finanziati → /servizi/piani-finanziati
│
Blog
├── Elenco articoli (cronologico, filtrato per categoria)
└── Articolo singolo
│
Contatti
├── Form di contatto
└── Dati diretti (telefono, email)
│
Footer
├── Nome + titolo
├── Recapiti (tel, email)
├── Link servizi
├── Link blog
└── Copyright
```

**Navigazione:** Header sticky su tutte le pagine. Desktop: menu orizzontale. Mobile: hamburger menu con overlay.

## Voice and Tone

- **Professionale** — non colloquiale, non burocratico. Linguaggio tecnico ma accessibile.
- **Rassicurante** — il visitatore deve sentirsi in buone mani.
- **Azione** — ogni pagina spinge al contatto senza essere aggressiva.
- **Esempi:**
  - "Ogni azienda ha esigenze diverse. Per questo offro un supporto completo che copre tutti gli aspetti della sicurezza sul lavoro."
  - "Non lasciare che le scadenze ti sorprendano. Ti aiuto a gestire la conformità della tua azienda."
  - "Hai bisogno di aiuto? Contattami per un primo colloquio conoscitivo senza impegno."

## Component Patterns

### NavBar

- Sticky sopra la viewport.
- Sfondo: `white` / `dark-surface` in dark mode con ombra leggera.
- Logo/testo: nome "Roberto Dal Paos" a sinistra.
- Voci menu: Home, Chi Sono, Servizi (dropdown: Formazione, Gestione Scadenze, Piani Finanziati), Blog, Contatti.
- CTA "Contattami" nel menu (destra) = bottone primario.
- **Mobile:** hamburger icon `☰` → overlay menu full-screen con voci verticali e bottone CTA in fondo.

### Footer

- Sfondo: `primary` (`#1B5E20`), testo bianco.
- Tre colonne: (1) Nome + titolo + bio breve, (2) Link servizi, (3) Recapiti + link blog.
- Copyright in fondo: "© 2026 Roberto Dal Paos — Consulente in Sicurezza sul Lavoro"

### Card Servizio

- Layout: icona (o emoji seminominale) + titolo + descrizione 2-3 righe + link "Scopri di più".
- Hover: shadow più pronunciata, leggero translateY(-2px).
- Clicca l'intera card → naviga al dettaglio servizio.

### Articolo Blog (elenco)

- Griglia 2-col (desktop), 1-col (mobile).
- Ogni card: immagine copertina (16:9), data, titolo, estratto (max 150 caratteri), categoria badge.
- Categoria cliccabile → filtra articoli.

### Articolo Blog (singolo)

- Layout centrato, max-width 720px.
- Intestazione: categoria, titolo, data.
- Corpo: testo fluido, immagini full-width.
- Condivisione social (LinkedIn, Facebook, X/Twitter) con icone.
- CTA finale in fondo all'articolo.

### Form di Contatto

- Campi: Nome (obbligatorio), Azienda (opzionale), Email (obbligatorio, validazione formato), Telefono (obbligatorio), Messaggio (libero, textarea).
- Validazione lato client con messaggi di errore inline sotto ogni campo.
- Bottone invio: "Richiedi contatto" (full-width su mobile).
- Stato loading: bottone disabilitato + spinner.
- Successo: messaggio di conferma "Grazie! Ti ricontatterò entro 48 ore."
- Errore: messaggio "Si è verificato un errore. Riprova o chiamami direttamente al [numero]."

## State Patterns

| Component | Empty | Loading | Error | Success |
|---|---|---|---|---|
| Blog (elenco) | "Nessun articolo ancora." + CTA contatti | Scheletro/spinner | "Errore caricamento." + riprova | — |
| Blog (articolo) | — | Scheletro testo | 404 pagina articolo non trovato | — |
| Form contatto | Campi vuoti | Bottone disabled + spinner | Messaggio errore inline + generale | "Grazie! Ti ricontatterò." |
| Navigazione | — | — | — | — |
| Pagina servizio | Placeholder copy se contenuti non ancora inseriti | Scheletro | — | — |

**404:** Pagina personalizzata: "Pagina non trovata" + link Home + CTA Contatti.

## Interaction Primitives

| Azione | Feedback |
|---|---|
| Clicca card servizio | Naviga a dettaglio; hover: shadow + translateY |
| Invia form | Validazione lato client immediata; bottone loading; feedback post-invio |
| Toggle dark mode | Transizione fluida 0.3s; preferenza salvata in localStorage |
| Hamburger menu (mobile) | Overlay slide-in da destra; sfondo semitrasparente |
| Dropdown Servizi (desktop) | Apertura hover; chiusura al click fuori |
| Condivisione social | Nuova tab; nessuna navigazione dalla pagina corrente |

## Accessibility Floor

- Contrasto colore: WCAG 2.1 AA minimo (4.5:1 testi normali, 3:1 testi grandi).
- Focus visibile su tutti gli elementi interattivi (outline 2px `primary`).
- Navigazione da tastiera: tab order logico, skip-to-content link.
- Label associate a tutti i campi form (`for` / `id`).
- Messaggi di errore form annunciati da screen reader (`aria-live="polite"`).
- Immagini: `alt` text descrittivo su tutte (foto profilo, immagini articoli, icone).
- Dark mode: contrasto verificato su sfondo `#121212` con testo `#E0E0E0`.

## Key Flows

### UJ-1: Marco scopre Roberto

1. Marco arriva da Google sulla Home Page.
2. Hero section: nome, titolo, foto — Marco capisce subito chi sei.
3. Scorre le 3 card servizio — identifica "Formazione" come ciò che cerca.
4. Clicca la card → naviga a /servizi/formazione.
5. Legge la descrizione, vede i dettagli, decide che è ciò che serve.
6. Clicca CTA "Contattami" → scroll/blocco al form.
7. Compila Nome, Email, Telefono, scrive "Vorrei un preventivo per formazione RSPP".
8. Clicca "Richiedi contatto" → vede messaggio di conferma.
9. **Climax:** Roberto riceve email e chiama Marco entro 48h.

### UJ-2: Marco valuta la competenza

1. Marco arriva sulla Home Page, scorre velocemente.
2. Va su "Chi Sono" — legge bio, vede certificazioni, anni di esperienza.
3. Apre il Blog — clicca un articolo su "Scadenze formazione 2026".
4. Legge l'articolo, lo trova competente e aggiornato.
5. **Climax:** In fondo all'articolo vede CTA "Hai bisogno di aiuto? Contattami."
6. Clicca → form di contatto precompilato con la sua email.

### UJ-3: Marco dalla referenza

1. Marco apre link diretto da un collega (es. /chi-sono).
2. Vede subito foto, nome, titolo — riconosce Roberto.
3. Scorre servizi velocemente per conferma.
4. Vede numero telefono nel footer — chiama direttamente.
5. **Climax:** Roberto risponde (o riceve segreteria e richiama).

### UJ-4: Upsell piani finanziati

1. Marco (già cliente) torna sul sito.
2. Digita nella barra indirizzi "robertodalpaos.it/piani-finanziati" o cerca nel blog.
3. Legge la pagina dettaglio — capisce il valore aggiunto.
4. **Climax:** Compila il form con "Già tuo cliente per formazione, interessato a piani finanziati."

## Responsive & Platform

| Breakpoint | Layout |
|---|---|
| ≤767px (mobile) | Singola colonna; hamburger menu; form full-width; card verticali |
| 768-1023px (tablet) | Griglia 2-col per card e blog; menu orizzontale ridotto |
| ≥1024px (desktop) | Griglia 3-col per card servizi; menu completo; hero a schermo intero |

- **Mobile-first:** il layout è progettato per mobile come baseline.
- **Touch:** tutti gli elementi cliccabili hanno hit target ≥44px.
- **Dark mode:** toggle nell'header (icona luna/sole); rispetta `prefers-color-scheme` all'avvio.

## Inspiration & Anti-patterns

**Ispirazioni dalla ricerca:**
- Sebastiano Saria (`sariaconsulenza.it`) — layout pulito, hero con valore chiaro, palette verde/grigio professionale.
- Foursafety (chiancheweb.it case study) — design moderno, navigazione chiara, servizi ben categorizzati.
- SSI Consulting (viralideaproject.com) — struttura istituzionale pulita, focus su servizi e contatto.

**Anti-pattern (da evitare):**
- Testi lunghi senza gerarchia visiva — nessun muro di testo.
- Verde utilizzato senza contrasto sufficiente — verificare sempre WCAG AA.
- Card troppe decorative che distraggono dal contenuto — ogni elemento deve servire la conversione.
- Popup intrusivi all'arrivo — niente newsletter popup in v1.
