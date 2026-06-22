---
name: Portfolio Roberto Dal Paos — Architecture Spine
type: architecture-spine
purpose: build-substrate
altitude: feature
paradigm: Islands Architecture
scope: Sito portfolio statico — Roberto Dal Paos, consulente sicurezza sul lavoro
status: final
created: 2026-06-22
updated: 2026-06-22
binds: [PRD: Portfolio Professionale - Roberto Dal Paos]
sources: [_bmad-output/planning-artifacts/prds/prd-esempiobmad-2026-06-22/prd.md]
companions: []
---

# Architecture Spine — Portfolio Roberto Dal Paos

## Design Paradigm

**Islands Architecture** (Astro nativo). Pagine statiche generate al build. Componenti interattivi (form validation) idratati su richiesta via `client:load`. Nessun JS lato server. Ogni pagina è HTML pre-renderizzato + zero JS by default; solo le isole interattive caricano JS.

```
┌─────────────────────────────────────┐
│          Static HTML pages          │
│  (generated at build, served CDN)   │
├─────────────────────────────────────┤
│  Islands (client JS, hydrated on    │
│  demand)                            │
│  ┌──────────┐  ┌─────────────────┐  │
│  │ Form      │  │ Nav hamburger   │  │
│  │ validation│  │ (mobile toggle) │  │
│  └──────────┘  └─────────────────┘  │
└─────────────────────────────────────┘
```

## Invariants & Rules

### AD-1 — Stack: Astro (static site generator)

- **Binds:** all
- **Prevents:** framework lock-in to SPA (Next.js, SvelteKit, Remix); server-side rendering complexity
- **Rule:** The site uses Astro as its sole framework. No React, Vue, Svelte, or other UI framework unless wrapped as an Astro island. No SSR runtime.

### AD-2 — Hosting: Vercel

- **Binds:** deployment, CDN, preview deploys
- **Prevents:** manual server management; vendor lock-in to non-serverless platform
- **Rule:** The site deploys to Vercel via Git integration (GitHub → auto-deploy on push). Preview URLs for PR branches. Custom domain when available; `.vercel.app` default until then.

### AD-3 — Contact Form: Formspree

- **Binds:** FR-14 (Form di Contatto), FR-16 (Notifica Lead)
- **Prevents:** building/maintaining a form backend; exposing SMTP credentials in static site
- **Rule:** The form POSTs to Formspree endpoint. Honeypot spam protection enabled. Monthly cap: 50 submissions (free tier). If exceeded, upgrade or switch provider.

### AD-4 — Paradigm: Islands Architecture

- **Binds:** all interactive components (form validation, nav toggle)
- **Prevents:** full-page JS hydration; client-side routing; global JS bundle
- **Rule:** Every interactive component uses `client:load` directive. Zero JS on pages without interactive elements. No client-side framework runtime loaded by default.

### AD-5 — CSS: Tailwind CSS v4

- **Binds:** all presentational styles
- **Prevents:** CSS-in-JS runtime; separate CSS framework; hand-rolled utility classes
- **Rule:** All styling uses Tailwind utility classes. Custom design tokens (colors, fonts, spacing) defined in `tailwind.config`. Purged at build — no unused CSS in production.

### AD-6 — Content: Markdown + Astro Content Collections

- **Binds:** FR-11 (Blog), FR-12 (Articolo Singolo), FR-4 (Chi Sono), FR-6/7/8/9 (Servizi)
- **Prevents:** database dependency; CMS runtime in production; mutable content storage
- **Rule:** All content lives as `.md` files in `src/content/`. Content Collections with Zod schema for type safety. Git-tracked. Blog content: 1-2 articles/month authored as markdown in repo. No headless CMS in v1.

## Consistency Conventions

| Concern | Convention |
| --- | --- |
| Naming (pages) | Kebab-case: `/chi-sono`, `/servizi/formazione` |
| Naming (components) | PascalCase: `ContactForm.astro`, `ServiceCard.astro` |
| Naming (content files) | Slug-based: `articolo-titolo.md` |
| Naming (collections) | Plural kebab: `blog/`, `servizi/` |
| Data & formats | Zod schema per ogni Content Collection; frontmatter YAML in .md |
| State & cross-cutting | No client state (static site). Form state handled by Formspree. |
| Routing | File-based (Astro pages router) |

## Stack

| Name | Version |
| --- | --- |
| Astro | 5.18.x |
| Tailwind CSS | 4.3.x |
| Formspree API | REST (v2) |

## Structural Seed

```
portfolio/
  src/
    pages/           # File-based routing: index.astro, chi-sono.astro, contatti.astro, blog/[...slug].astro
      blog/
        [...slug].astro   # Blog articolo dinamico
    components/      # Astro components (.astro) + interattivi (.astro with client:*)
      ContactForm.astro
      ServiceCard.astro
      NavBar.astro
      Footer.astro
    layouts/         # Layout wrapper: BaseLayout.astro, BlogLayout.astro
    content/         # Content Collections (markdown files)
      blog/
        articolo-1.md
        articolo-2.md
      servizi/
        formazione.md
        gestione-scadenze.md
        piani-finanziati.md
      chi-sono.md
    styles/          # Global CSS (Tailwind entry point)
      global.css
  public/            # Static assets (images, favicon, CV PDF)
    images/
  astro.config.mjs
  tailwind.config.js (v4: tailwind.config.mjs)
  package.json
```

## System Context

```mermaid
graph LR
    A[Visitatore<br/>Browser] -->|HTTP/HTTPS| B[Vercel CDN]
    B -->|Serve static HTML/CSS/JS| A
    A -->|POST /contact| C[Formspree API]
    C -->|Email notification| D[Roberto<br/>Email]

    B -->|Auto-deploy on git push| E[GitHub Repo]
    E -->|Astro build| B
```

## Capability → Architecture Map

| Capability / Area | Lives in | Governed by |
| --- | --- | --- |
| Home Page | `src/pages/index.astro` | AD-1, AD-4, AD-5 |
| Chi Sono | `src/content/chi-sono.md` + `src/pages/chi-sono.astro` | AD-6 |
| Servizi — Panoramica | `src/pages/servizi/index.astro` | AD-6 |
| Servizi — Dettaglio | `src/content/servizi/*.md` + `src/pages/servizi/[slug].astro` | AD-6 |
| Blog — Elenco | `src/content/blog/` + `src/pages/blog/index.astro` | AD-6 |
| Blog — Articolo | `src/pages/blog/[...slug].astro` | AD-6 |
| Contatti — Form | `src/components/ContactForm.astro` | AD-3, AD-4 |
| Contatti — Dati diretti | `src/components/Footer.astro` | AD-5 |
| Navigazione | `src/components/NavBar.astro` | AD-4, AD-5 |
| Footer | `src/components/Footer.astro` | AD-5 |
| SEO | Every `src/pages/*.astro` | AD-4 (static), FR-20 |

## Deferred

| Decision | Reason |
| --- | --- |
| Dominio personalizzato (robertodalpaos.it) | Non urgente; Vercel fornisce `.vercel.app` al lancio. Da acquistare quando disponibile. |
| CMS headless per blog | Non necessario in v1. Valutare Decap CMS o TinaCMS se Roberto vuole un editor web senza toccare file .md. |
| Newsletter / mailing list | Out of scope per MVP (PRD §6.2). Richiederebbe integrazione con servizio esterno (Mailchimp, Buttondown). |
| Multi-lingua | Non richiesto (PRD §6.2). |
| Chat in tempo reale | Valutare per v2 (PRD §6.2). |
