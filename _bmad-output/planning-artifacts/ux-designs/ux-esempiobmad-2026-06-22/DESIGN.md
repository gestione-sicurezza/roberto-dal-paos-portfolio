---
name: Portfolio Roberto Dal Paos
status: draft
created: 2026-06-22
updated: 2026-06-22
tokens:
  colors:
    primary: '#1B5E20'
    primary-hover: '#2E7D32'
    primary-light: '#E8F5E9'
    secondary: '#FF8F00'
    secondary-hover: '#FFA726'
    neutral-50: '#FAFAFA'
    neutral-100: '#F5F5F5'
    neutral-200: '#EEEEEE'
    neutral-300: '#E0E0E0'
    neutral-500: '#9E9E9E'
    neutral-700: '#616161'
    neutral-900: '#212121'
    dark-bg: '#121212'
    dark-surface: '#1E1E1E'
    dark-border: '#333333'
    white: '#FFFFFF'
    text-primary: '#212121'
    text-secondary: '#616161'
    text-on-primary: '#FFFFFF'
    text-dark: '#E0E0E0'
    text-dark-secondary: '#9E9E9E'
    success: '#2E7D32'
    error: '#C62828'
  typography:
    font-family: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    font-heading: "'Inter', sans-serif"
    font-body: "'Inter', sans-serif"
    font-mono: "'JetBrains Mono', 'Fira Code', monospace"
    sizes:
      h1: '2.5rem'
      h2: '2rem'
      h3: '1.5rem'
      h4: '1.25rem'
      body: '1rem'
      small: '0.875rem'
      caption: '0.75rem'
    weights:
      regular: 400
      medium: 500
      semibold: 600
      bold: 700
    line-height:
      tight: 1.2
      normal: 1.5
      relaxed: 1.75
  rounded:
    none: 0
    sm: 4px
    md: 8px
    lg: 12px
    xl: 16px
    full: 9999px
  spacing:
    xs: 4px
    sm: 8px
    md: 16px
    lg: 24px
    xl: 32px
    2xl: 48px
    3xl: 64px
    4xl: 96px
  components:
    button:
      padding: '{spacing.sm} {spacing.lg}'
      border-radius: '{rounded.md}'
      font-weight: 600
      transition: 'all 0.2s ease'
    card:
      border-radius: '{rounded.lg}'
      padding: '{spacing.lg}'
      shadow: '0 2px 8px rgba(0,0,0,0.08)'
      shadow-hover: '0 4px 16px rgba(0,0,0,0.12)'
    container:
      max-width: '1200px'
      padding: '0 {spacing.lg}'
---

# DESIGN.md

## Brand & Style

Il brand è Roberto Dal Paos stesso — professionista della sicurezza sul lavoro. Nessun logo aziendale; il nome, il titolo e la foto professionale costituiscono l'identità visiva primaria. Il tono è **professionale, affidabile, rassicurante** — comunica competenza tecnica senza essere freddo.

## Colors

| Token | Value | Usage |
|---|---|---|
| `primary` | `#1B5E20` | Verde scuro — header, footer, bottoni primari, titoli |
| `primary-hover` | `#2E7D32` | Hover bottoni e link |
| `primary-light` | `#E8F5E9` | Sfondi sezioni alternate, badge |
| `secondary` | `#FF8F00` | Ambra — accent CTA secondari, icone evidenziate |
| `secondary-hover` | `#FFA726` | Hover accent |
| `neutral-900` | `#212121` | Testi principali |
| `neutral-700` | `#616161` | Testi secondari |
| `dark-bg` | `#121212` | Sfondo dark mode |
| `dark-surface` | `#1E1E1E` | Card/superfici dark mode |
| `text-dark` | `#E0E0E0` | Testo su sfondo scuro |
| `text-dark-secondary` | `#9E9E9E` | Testo secondario dark mode |

**Dark mode:** taglio netto — sfondo `#121212`, superfici `#1E1E1E`, verde primario mantenuto ma desaturato al 70% per accessibilità.

## Typography

**Font:** Inter (system fallback). Scaricabile da Google Fonts, già disponibile su Vercel.

| Elemento | Size | Weight | Line Height |
|---|---|---|---|
| H1 | 2.5rem | 700 (bold) | 1.2 |
| H2 | 2rem | 700 (bold) | 1.2 |
| H3 | 1.5rem | 600 (semibold) | 1.3 |
| Body | 1rem | 400 (regular) | 1.6 |
| Small | 0.875rem | 400 | 1.5 |
| Caption | 0.75rem | 400 | 1.4 |

## Layout & Spacing

- **Max-width container:** 1200px, centrato.
- **Grid:** 12-col layout flessibile. Card servizi in griglia 3-col (desktop), 2-col (tablet), 1-col (mobile).
- **Sezioni alternate:** sfondo bianco ↔ verde chiaro `primary-light` per separare visivamente le sezioni.
- **Gap tra sezioni:** `spacing.3xl` (64px).

## Elevation & Depth

| Livello | Shadow | Uso |
|---|---|---|
| Card default | `0 2px 8px rgba(0,0,0,0.08)` | Card servizi, articoli blog |
| Card hover | `0 4px 16px rgba(0,0,0,0.12)` | Al passaggio mouse |
| Nav/Header | `0 2px 4px rgba(0,0,0,0.06)` | Barra navigazione |
| Modal/Dialog | `0 8px 32px rgba(0,0,0,0.16)` | — |

## Shapes

| Elemento | Radius |
|---|---|
| Bottoni | 8px (rounded.md) |
| Card | 12px (rounded.lg) |
| Input form | 8px (rounded.md) |
| Immagini profilo | 50% (rounded.full) |

## Components

### Bottoni

- **Primario:** bg `primary`, text `white`, border-radius 8px, padding 8px 24px, hover `primary-hover`.
- **Secondario:** bg `white`, text `primary`, border 2px solid `primary`, hover bg `primary-light`.
- **Ghost:** no bg, text `primary`, hover underline.

### Card Servizio

- Sfondo bianco, border-radius 12px, shadow leggera, padding 24px.
- Hover: shadow più pronunciata, translateY(-2px) opzionale.
- Icona/titolo/descrizione breve/link.

### Form di Contatto

- Layout colonna singola.
- Label in alto, input con bordo 1px `neutral-300`, focus border `primary`.
- Messaggio di errore sotto il campo in rosso `error`.
- Bottone full-width su mobile.

## Do's and Don'ts

| Do | Don't |
|---|---|
| Usare il verde come colore di fiducia e autorevolezza | Usare il verde per decorazione (ogni elemento verde ha un significato) |
| Mantenere molto spazio bianco | Riempire ogni pixel |
| Foto professionale come elemento chiave | Clip art o illustrazioni generiche |
| Testi chiari e scansionabili (bold/lista) | Blocchi di testo fitti senza gerarchia |
| Dark mode come toggle esplicito | Dark mode attivata senza controllo utente |
