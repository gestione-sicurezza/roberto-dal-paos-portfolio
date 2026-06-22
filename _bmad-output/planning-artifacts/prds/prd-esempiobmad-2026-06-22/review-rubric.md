# PRD Quality Review — Portfolio Professionale Roberto Dal Paos

## Overall verdict

This is a solid, honest PRD for a straightforward portfolio site. Its thesis is clear (visits → qualified contacts), scope boundaries are explicit, and the UJ-driven structure fits the product shape well. The main risk is execution ambiguity: most FRs lack testable acceptance criteria, and key architectural decisions (CMS vs static, hosting, content sourcing) are deferred as assumptions rather than resolved — which shifts downstream risk onto implementation stories.

---

## Decision-readiness — adequate

Decisions are stated, not buried. The MVP scope is explicit in both §6.1 (in scope) and §6.2 (out of scope); Non-Goals in §5 are clean. Open Questions in §8 are genuinely open — they don't smuggle answers.

What's missing: trade-offs are never named. "We chose X and gave up Y" appears nowhere. For example, a responsive site is chosen but the implied decision against a native app is tucked into Non-Goals ("non è un'applicazione mobile nativa") without discussing the trade-off (reach vs. offline capability). The CMS choice is deferred as `[ASSUZIONE]` with neither a recommendation nor a decision framework. The `[NOTA PER PM]` in §6.2 marks "area riservata / login — non prevista" but adds no tension — it flags a non-decision as if it were a decision.

### Findings
- **medium** Trade-offs not surfaced (§6, §8) — The PRD chooses but never names what it gave up. *Fix:* After each MVP scope section, add a line like "Chose static delivery over dynamic CMS for v1; blog content quality will need separate authoring workflow." This forces the trade-off into the open.
- **medium** `[NOTA PER PM]` at safe checkpoints (§6.2) — The only `[NOTA PER PM]` marks "non prevista" for login — not a tension. The open questions in §8 are where real PM attention is needed. *Fix:* Either remove the stale tag or move it to a genuine unresolved tension (e.g., CMS vs static).

---

## Substance over theater — strong

The PRD earns its content. No persona theater — one named persona (Marco) in four variant UJs, each distinct and load-bearing. No innovation theater — this is a portfolio site, the PRD never claims it isn't. No NFR theater: the performance requirements are specific (Lighthouse ≥85/90), SEO requirements are specific (title, meta description, headings per page). The Vision statement in §1 is product-specific: "Roberto Dal Paos è un consulente in sicurezza sul lavoro" — could not be swapped into another PRD without rewriting.

Only minor quibble: the "Non-Utenti (v1)" section (§2.2) is redundant given the Non-Goals (§5). It doesn't hurt but adds no information the Non-Goals don't already carry.

### Findings
- **low** Redundant non-user enumeration (§2.2) — "Privati (non aziende)" and "Liberi professionisti di altri settori" restate what §5 already covers. Inoffensive but trimmed without loss. *Fix:* Remove §2.2 or merge a single line into §2.1.

---

## Strategic coherence — strong

The thesis is explicitly stated in §1: "trasformare visite in contatti qualificati." Every feature group (§4) serves this arc — Home page establishes credibility, Servizi explains value, Blog proves expertise, Contatti converts. Feature prioritization follows the thesis: content areas that build trust and drive contact come first; add-ons (chat, newsletter, multilingual) are correctly deferred to v2.

Success Metrics validate the thesis directly: SM-1 (≥5 leads/month) measures conversion, SM-3 (organic traffic growth) measures the top of funnel. Counter-metric SM-C1 is present and honest — "Meglio 3 contatti qualificati che 20 spam" — showing the author understands that raw volume is not the goal.

The MVP scope type (experience/productivity for a portfolio) fits the shape. No platform or revenue scope claims that would need a different structure.

### Findings
- *(none — strong dimension)*

---

## Done-ness clarity — thin

This is the weakest dimension. Of 21 FRs, only FR-1, FR-2, FR-17, FR-19, FR-20, and FR-21 have a `Conseguenze (testabili)` section with measurable conditions. The remaining 15 FRs have none. An engineer implementing FR-4 (Chi Sono) would not know whether "foto professionale, bio, elenco certificazioni" is sufficient or whether a specific certificate count, layout, or CTAs are required. FR-14 (Form di Contatto) specifies field names and mandatory flags but does not define what "done" looks like for validation, error states, or backend integration.

Non-functional requirements fare better: performance (FR-21) and responsive (FR-19) have bounds. But usability bounds are absent — FR-12 says "Condivisione social" without specifying which platforms or whether icons must be native or embedded.

Phrases like "breve blocco testuale" (FR-3) and "descrizione di medio livello" (FR-6) are unmeasurable without editorial input.

### Findings
- **critical** 15 of 21 FRs lack testable consequences (§4 passim) — FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-13, FR-14, FR-15, FR-16, FR-18 have no `Conseguenze (testabili)` section. Story creation downstream will need to invent acceptance criteria from scratch. *Fix:* Add at least one verifiable condition per FR. For example, FR-10: "Il CTA 'Richiedi informazioni' appare sia in alto (entro 800px dall'inizio pagina) sia in fondo (dopo l'ultimo paragrafo)."
- **high** Unmeasurable descriptors without editorial bounds (§4.2, §4.3) — "breve blocco testuale" (FR-3), "descrizione di medio livello" (FR-6), "elementi di credibilità" (FR-5) have no quantitative or structural bounds. *Fix:* Replace adjectives with constraints — e.g., "Elementi di credibilità: almeno 3 loghi di enti certificatori + 1 numero significativo (es. '300+ aziende seguite') in riga orizzontale."

---

## Scope honesty — adequate

Non-Goals (§5) and MVP scope (§6) are explicit with clear In/Out boundaries. `[ASSUZIONE]` tags are used consistently and indexed in §9 — full roundtrip. The 7 open questions in §8 are genuine unknowns (hosting, CMS type, lead email method, content sourcing cadence).

Two gaps: (1) there is no mention of ongoing maintenance or post-launch budget — an omission that could catch the client by surprise. (2) The content source for all non-blog pages is marked `[ASSUZIONE]` ("forniti da Roberto"), but there is no contingency if Roberto does not deliver on time — this is a 3-week blocker risk that the PRD does not flag.

Open-items density: 7 assumptions + 7 open questions is appropriate for a low-to-medium stakes portfolio MVP. Not a blocker.

### Findings
- **medium** No maintenance/budget assumption (§6) — The PRD stops at launch. No indication of who pays for hosting, domain renewal, or content updates post-v1. *Fix:* Add a section "Assunzioni operative" in §9 covering hosting cost, domain, and maintenance owner.
- **medium** No content-delivery contingency (§4.2, §4.3, §9) — Content is assumed delivered by Roberto; no fallback or threshold (e.g., "Se contenuti non pervenuti entro X, si procede con placeholder copy per il lancio v1"). *Fix:* Add a `[NOTA PER PM]` with a decision deadline for content delivery.

---

## Downstream usability — adequate

Glossary (§3) is present and domain terms are used consistently. FR, UJ, and SM IDs are contiguous, unique, and cross-reference each other without orphan references. Every UJ features the same protagonist (Marco) with contextual variants — consistent.

Issues:
- FR-21 header has a typo: "Requisizi Funzionali" instead of "Requisiti Funzionali" (before §4.7).
- FR-18 footer includes "Si valuterà l'aggiunta di LinkedIn e partita IVA" — this is a decision note embedded in a requirement, mixing scope decision with specification.
- Section 5 says "Non è un e-commerce" and §2.2 says "Privati (non aziende)" — glossary term "Azienda" appears as a form field in FR-14 but is never defined in glossary.

### Findings
- **low** Typo in section heading (§4.7) — "Requisizi Funzionali" instead of "Requisiti Funzionali." *Fix:* Correct to "Requisiti Funzionali."
- **low** Inline decision note in FR (§4.6, FR-18) — "Si valuterà l'aggiunta di LinkedIn e partita IVA" is a deferred decision, not a requirement. *Fix:* Move to §8 (Open Questions) or tag as `[ASSUZIONE]` and index in §9.
- **low** Glossary missing "Azienda" (FR-14) — The form field "Azienda" is used in a FR but never defined. Minor — downstream UX can infer — but a strict extraction would miss it. *Fix:* Add "Azienda — Nome dell'impresa del visitatore" to glossary.

---

## Shape fit — strong

Consumer portfolio site for a B2B consultant → UJs with a named protagonist carrying context inline is the correct shape. The PRD explicitly positions itself as a chain-top document feeding UX, architecture, and story creation (§0). The four UJs (discovery, evaluation, referral, return) cover the full prospect lifecycle.

No over- or under-formalization: UJs are load-bearing (not overhead), SM-1 through SM-5 are user-facing rather than operational, and the FR/UJ cross-references are meaningful.

### Findings
- *(none — strong dimension)*

---

## Mechanical notes

### Glossary drift
- "Azienda" used in FR-14 (form field) but never defined in §3 Glossary. Minor.
- "Lead" defined in §3 but only used once outside the Glossary (in §4.5 description — "punto di conversione principale del sito"). No drift.

### ID continuity
- FR-1 through FR-21 contiguous, no gaps, no duplicates.
- UJ-1 through UJ-4 contiguous.
- SM-1 through SM-5 + SM-C1 contiguous.
- All cross-references resolve (every FR references at least one UJ; every SM references at least one FR).

### Assumptions Index roundtrip
- §9 lists 7 indexed `[ASSUZIONE]` entries. All 7 appear inline in the body. Full roundtrip. No orphan assumptions.

### UJ protagonist naming
- All 4 UJs carry the same named protagonist (Marco) with explicit context per variant. Consistent.

### Required sections present
- All expected sections for a medium-stakes chain-top consumer PRD are present: Vision, Target User, Key User Journeys, Glossary, Features/Func. Reqs, Non-Objectives, MVP Scope, Success Metrics, Open Questions, Assumptions Index, Addendum.
- Missing: No "Rischi e Mitigazioni" section — acceptable for this stake level but worth noting if the team wants to formalize further.
