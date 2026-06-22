---
title: Portfolio Professionale - Roberto Dal Paos
status: final
created: 2026-06-22
updated: 2026-06-22
---

# PRD: Portfolio Professionale — Roberto Dal Paos

## 0. Scopo del Documento

Questo PRD definisce il sito portfolio professionale di **Roberto Dal Paos**, consulente in sicurezza sul lavoro. È destinato al team di sviluppo e ai successivi workflow (UX, architettura, epiche/storie). I requisiti funzionali (FR) sono numerati globalmente e organizzati per aree funzionali. Le assunzioni non verificate sono contrassegnate con `[ASSUZIONE]`. I journey utente sono identificati con codici UJ.

## 1. Visione

Roberto Dal Paos è un consulente in sicurezza sul lavoro che offre **formazione, gestione scadenze e piani finanziati** alle imprese. Il sito portfolio è la sua vetrina professionale verso l'esterno: il luogo dove imprenditori e responsabili aziendali scoprono chi è, cosa offre e perché fidarsi di lui.

L'obiettivo è trasformare visite in contatti qualificati — un imprenditore arriva, capisce che Roberto risolve i suoi problemi di sicurezza, e lo contatta. Ogni sezione del sito costruisce credibilità e spinge all'azione.

## 2. Utente Target

### 2.1 Job To Be Done

- **Scoprire** un consulente di fiducia per la sicurezza sul lavoro.
- **Valutare** se i servizi offerti (formazione, scadenze, piani finanziati) coprono le proprie esigenze.
- **Contattare** il consulente per un primo colloquio conoscitivo.
- **Rassicurarsi** che il consulente sia competente, aggiornato e professionale.

### 2.2 Key User Journeys

#### UJ-1: Marco scopre Roberto

- **Persona + contesto:** Marco, titolare di una PMI con 25 dipendenti, ha appena ricevuto una visita ispettiva e si rende conto di essere in ritardo sulle scadenze formative. Cerca su Google "consulente sicurezza sul lavoro formazione".
- **Stato iniziale:** Non conosce Roberto. Arriva da Google (ricerca organica), passaparola (link da un collega) o social (LinkedIn).
- **Percorso:**

  1. Atterra sulla home page e vede subito chi è Roberto e cosa fa.
  2. Scorre la sezione servizi: "Formazione", "Gestione Scadenze", "Piani Finanziati".
  3. Legge un paio di articoli del blog per valutare la competenza.
  4. Clicca "Contattami".
- **Climax:** Marco compila il form di contatto con nome, azienda, telefono e un breve messaggio.
- **Risoluzione:** Marco riceve una chiamata da Roberto entro 48 ore. Appuntamento fissato.
- **Edge case:** Se Marco non è pronto a contattare, trova un numero di telefono visibile e chiama direttamente. Oppure arriva via LinkedIn e trova link al sito nel profilo.

#### UJ-2: Marco valuta la competenza

- **Persona + contesto:** Stesso Marco, ma non è ancora convinto. Vuole capire se Roberto è davvero competente prima di contattarlo.
- **Stato iniziale:** Ha già visto la home e i servizi. Ora esplora.
- **Percorso:**

  1. Apre la sezione "Chi Sono" — legge la bio, le certificazioni, l'esperienza.
  2. Legge 2-3 articoli del blog su temi che lo toccano (es. "Scadenze formazione 2026: cosa fare").
  3. Vede che i contenuti sono aggiornati e pertinenti.
- **Climax:** Trova un articolo che risponde esattamente al suo problema.
- **Risoluzione:** Torna alla home e clicca "Contattami" (UJ-1). Ora è convinto.

#### UJ-3: Marco dalla referenza

- **Persona + contesto:** Un collega imprenditore ha girato a Marco il contatto di Roberto con un messaggio: "guarda che questo è bravo".
- **Stato iniziale:** Marco ha già un link diretto (es. `robertodalpaos.it/chi-sono`).
- **Percorso:**

  1. Apre il link, vede subito la foto di Roberto e la frase "Consulente in Sicurezza sul Lavoro".
  2. Scorre la sezione servizi per vedere se coprono ciò che gli serve.
  3. Cerca un numero di telefono — lo trova nel footer e in alto.
- **Climax:** Chiama direttamente.
- **Risoluzione:** Parlano, Marco spiega la sua situazione, Roberto propone un sopralluogo conoscitivo gratuito.

#### UJ-4: Marco torna per un servizio diverso

- **Persona + contesto:** Marco è già cliente per la formazione. Ora ha bisogno di supporto sui piani finanziati.
- **Stato iniziale:** Già conosce Roberto, ma non sa che offre anche questo servizio.
- **Percorso:**

  1. Torna sul sito, cerca "piani finanziati" nella navigazione o nel blog.
  2. Trova una pagina dedicata o un articolo che spiega il servizio.
  3. Compila il form o scrive una mail.
- **Climax:** Roberto lo richiama e attiva il nuovo servizio.
- **Risoluzione:** Upsell completato.

## 3. Glossario

- **Home page** — Prima pagina del sito, punto di atterraggio principale.
- **Chi Sono** — Sezione biografica con foto, certificazioni e storia professionale.
- **Servizi** — Sezione che elenca le tre offerte: Formazione, Gestione Scadenze, Piani Finanziati.
- **Blog** — Sezione di articoli/news su temi di sicurezza sul lavoro.
- **Contatti** — Sezione con form di contatto, telefono, email e eventualmente indirizzo.
- **Form di contatto** — Modulo con campi: Nome, Azienda, Email, Telefono, Messaggio.
- **Lead** — Contatto qualificato che ha compilato il form o chiamato.
- **Azienda** — Nome dell'impresa del visitatore, campo del form di contatto.
- **CTA** — Call to action (pulsante/link che spinge all'azione).

## 4. Funzionalità

### 4.1 Home Page

**Descrizione:** Pagina di atterraggio che comunica immediatamente chi è Roberto e cosa fa. Deve catturare l'attenzione in pochi secondi. Realizza UJ-1, UJ-3.

**Elementi chiave:**
- Hero section con foto professionale, nome, titolo ("Consulente in Sicurezza sul Lavoro") e CTA primaria ("Contattami").
- Breve introduzione sui servizi (3 card: Formazione, Gestione Scadenze, Piani Finanziati).
- Callout su "Perché scegliermi" (esperienza, certificazioni, approccio personalizzato).
- CTA secondaria nel footer e in fondo pagina.

**Requisiti Funzionali:**

#### FR-1: Hero Section

Il visitatore vede immediatamente il nome, titolo e CTA primaria al caricamento della home page. Realizza UJ-1, UJ-3.

**Conseguenze (testabili):**
- La hero section occupa almeno il 60% dell'above-the-fold.
- Il CTA "Contattami" è visibile senza scroll.
- La foto di Roberto è il primo elemento visivo.

#### FR-2: Card Servizi in Home

Il visitatore vede 3 card riassuntive (Formazione, Gestione Scadenze, Piani Finanziati) con icona, titolo e breve descrizione. Cliccando, si naviga alla pagina dedicata o a un anchor sulla pagina Servizi.

Realizza UJ-1, UJ-2, UJ-4.

**Conseguenze (testabili):**
- Le card sono visibili entro il primo scroll.
- Cliccando una card si arriva al dettaglio del servizio corrispondente.
- Le card sono cliccabili su mobile e desktop.

#### FR-3: Sezione "Perché Scegliermi"

Blocco testuale con almeno 3 elementi di credibilità (es. anni di esperienza, loghi enti certificatori, numeri significativi). Posizionato subito dopo le card servizi, prima del footer.

Realizza UJ-2.

**Conseguenze (testabili):**
- La sezione contiene almeno 3 elementi di credibilità distinti.
- La sezione è posizionata tra le card servizi e il footer.
- Almeno un numero significativo è visibile (es. "300+ aziende", "15+ anni").

### 4.2 Chi Sono

**Descrizione:** Pagina biografica che costruisce fiducia e credibilità professionale.

**Requisiti Funzionali:**

#### FR-4: Pagina Chi Sono

Il visitatore trova: foto professionale, bio (2-3 paragrafi), elenco certificazioni con enti, esperienze rilevanti. `[ASSUZIONE: Contenuti testuali forniti da Roberto.]`

Realizza UJ-2.

**Conseguenze (testabili):**
- La pagina contiene foto professionale, bio testuale e almeno 2 certificazioni elencate.
- La bio è strutturata in paragrafi (non un blocco unico).
- Le certificazioni includono ente di rilascio e anno.

#### FR-5: Elementi di Credibilità

La pagina mostra almeno 3 elementi di credibilità: loghi/enti di certificazione, anni di esperienza, numeri significativi (es. "300+ aziende seguite").

Realizza UJ-2.

**Conseguenze (testabili):**
- Almeno 3 elementi di credibilità distinti sono visibili sulla pagina.
- I loghi degli enti certificatori sono in formato immagine o icona.
- Ogni elemento è accompagnato da una breve didascalia.

### 4.3 Servizi

**Descrizione:** Sezione principale che descrive le tre aree di offerta. Accessibile dalla navigazione principale e dalle card in home.

**Requisiti Funzionali:**

#### FR-6: Pagina Servizi — Panoramica

Elenco dei tre servizi con descrizione di 3-5 righe ciascuno e link al dettaglio. `[ASSUZIONE: I testi descrittivi per ciascun servizio saranno forniti da Roberto.]`

Realizza UJ-1, UJ-2, UJ-4.

**Conseguenze (testabili):**
- La pagina elenca esattamente 3 servizi: Formazione, Gestione Scadenze, Piani Finanziati.
- Ogni servizio ha una descrizione di 3-5 righe e un link "Scopri di più" o equivalente.
- I link portano alle rispettive pagine di dettaglio (FR-7, FR-8, FR-9).

#### FR-7: Pagina Dettaglio — Formazione

Pagina dedicata alla formazione in sicurezza sul lavoro: tipologie di corsi, modalità (aula/online), durata, certificazioni rilasciate.

Realizza UJ-2.

**Conseguenze (testabili):**
- La pagina elenca almeno 3 tipologie di corso.
- Per ogni corso sono specificati modalità (aula/online) e durata.
- Le certificazioni rilasciate sono elencate con ente certificatore.

#### FR-8: Pagina Dettaglio — Gestione Scadenze

Pagina dedicata alla gestione scadenze: DVR, visite mediche, corsi obbligatori, aggiornamenti normativi. Spiega il valore del servizio (tranquillità, conformità).

Realizza UJ-2.

**Conseguenze (testabili):**
- La pagina copre almeno 4 aree: DVR, visite mediche, corsi obbligatori, aggiornamenti normativi.
- Un paragrafo spiega il valore del servizio (vantaggio per il cliente).
- CTA "Richiedi informazioni" presente.

#### FR-9: Pagina Dettaglio — Piani Finanziati

Pagina dedicata ai piani finanziati (Fondi Interprofessionali, ecc.): come funzionano, chi può accedervi, vantaggi per l'azienda.

Realizza UJ-4.

**Conseguenze (testabili):**
- La pagina spiega il funzionamento dei piani finanziati in almeno 2 paragrafi.
- Indica chi può accedervi (requisiti).
- Elenca almeno 3 vantaggi per l'azienda.
- CTA "Richiedi informazioni" presente.

#### FR-10: CTA per ogni servizio

Ogni pagina servizio ha un CTA "Richiedi informazioni" o "Contattami" posizionato sia in alto (entro i primi 800px) che in fondo (dopo l'ultimo paragrafo).

Realizza UJ-1, UJ-4.

**Conseguenze (testabili):**
- Ogni pagina servizio ha un CTA visibile senza scroll (entro 800px).
- Ogni pagina servizio ha un CTA in fondo alla pagina.
- Il CTA è cliccabile e porta al form di contatto o mostra i contatti.

### 4.4 Blog

**Descrizione:** Sezione contenuti che dimostra competenza, aggiorna i visitatori su novità normative e migliora la SEO.

**Requisiti Funzionali:**

#### FR-11: Elenco Articoli

Pagina con elenco cronologico di articoli. Ogni articolo mostra titolo, data, estratto (max 150 caratteri), categoria e immagine di copertina. Paginazione o infinite scroll.

Realizza UJ-2.

**Conseguenze (testabili):**
- Ogni articolo nell'elenco mostra titolo, data, estratto ≤150 caratteri, categoria e immagine.
- La pagina supporta paginazione (es. 10 articoli per pagina) o infinite scroll.
- Cliccando un articolo si apre la pagina di dettaglio (FR-12).

#### FR-12: Pagina Articolo Singolo

Articolo completo con titolo, data, corpo testo, immagini. Condivisione social (LinkedIn, Facebook, X/Twitter) e CTA finale "Hai bisogno di aiuto? Contattami".

Realizza UJ-2.

**Conseguenze (testabili):**
- La pagina mostra titolo, data e corpo testo completo.
- Almeno 3 pulsanti di condivisione social sono presenti (LinkedIn, Facebook, X/Twitter).
- Il CTA "Hai bisogno di aiuto? Contattami" è presente in fondo all'articolo.
- Il CTA è cliccabile e porta al form di contatto.

#### FR-13: Categorie Blog

Tag/categorie per filtrare gli articoli (es. "Normative", "Formazione", "Scadenze", "Piani Finanziati").

Realizza UJ-2.

**Conseguenze (testabili):**
- Almeno 4 categorie predefinite sono disponibili.
- Cliccando una categoria, vengono mostrati solo gli articoli di quella categoria.
- La categoria attiva è visivamente evidenziata.

`[ASSUZIONE: I contenuti del blog saranno scritti da Roberto con frequenza da definire (es. 1-2 articoli/mese). Se i contenuti non arrivano entro 2 settimane dal go-live, si procede con 3 articoli placeholder per il lancio v1.]`

### 4.5 Contatti e Conversione

**Descrizione:** Punto di conversione principale del sito.

**Requisiti Funzionali:**

#### FR-14: Form di Contatto

Form con campi: Nome (obbligatorio), Azienda (opzionale), Email (obbligatorio, validazione formato), Telefono (obbligatorio — per la chiamata di ritorno), Messaggio (libero). Dopo l'invio, conferma visiva a schermo e email di notifica a Roberto.

Realizza UJ-1, UJ-4.

**Conseguenze (testabili):**
- I campi obbligatori bloccano l'invio se vuoti con messaggio di errore.
- Il campo Email valida il formato (es. richiede @ e dominio).
- All'invio riuscito, il visitatore vede un messaggio di conferma.
- Il form invia una email di notifica a Roberto con tutti i dati.
- Il form non invia dati se la validazione lato client fallisce.

#### FR-15: Contatto Diretto

Numero di telefono visibile in header e footer, cliccabile su mobile (link tel:). Indirizzo email visibile cliccabile (link mailto:).

Realizza UJ-3.

**Conseguenze (testabili):**
- Il numero di telefono è visibile nell'header e nel footer su tutte le pagine.
- Su mobile, cliccando il numero si avvia la chiamata (link tel:).
- L'email è visibile almeno nel footer con link mailto:.

#### FR-16: Notifica Lead

All'invio del form, Roberto riceve una notifica email con i dati del lead entro 5 minuti dall'invio. `[ASSUZIONE: Metodo di notifica da definire — email SMTP (es. SendGrid, AWS SES) o servizio equivalente.]`

Realizza UJ-1.

**Conseguenze (testabili):**
- Una email viene recapitata a Roberto entro 5 minuti dall'invio del form.
- L'email contiene: Nome, Azienda, Email, Telefono, Messaggio del lead.
- L'email ha oggetto riconoscibile (es. "Nuovo lead dal sito — Nome Azienda").

### 4.6 Navigazione e Architettura

**Descrizione:** Struttura di navigazione del sito.

#### FR-17: Navigazione Principale

Menu orizzontale in header: Home | Chi Sono | Servizi (dropdown: Formazione, Gestione Scadenze, Piani Finanziati) | Blog | Contatti.

Realizza UJ-1, UJ-2, UJ-3, UJ-4.

**Conseguenze (testabili):**
- La navigazione è visibile su tutte le pagine.
- Su mobile si trasforma in hamburger menu.
- Voce "Servizi" con dropdown su desktop, espandibile su mobile.

#### FR-18: Footer

Footer con: nome e titolo, telefono, email, link ai servizi e al blog, copyright.

Realizza UJ-3.

**Conseguenze (testabili):**
- Il footer è presente su tutte le pagine del sito.
- Contiene: nome, titolo, telefono, email, link ai servizi, link al blog.
- Il footer ha un aspect ratio coerente su tutte le pagine.

#### FR-19: Responsive Design

Il sito si adatta a mobile, tablet e desktop. La navigazione e i contenuti sono fruibili su schermi da 320px in su.

Realizza tutti gli UJ.

### 4.7 SEO e Performance

**Requisiti Funzionali:**

#### FR-20: SEO On-Page

Ogni pagina ha title, meta description e heading strutturati (H1, H2, H3). URL puliti (es. /chi-sono, /servizi/formazione).

Realizza UJ-1 (trovabilità su Google).

#### FR-21: Performance

Il sito mantiene un Lighthouse score minimo di 85 su Performance e 90 su Accessibility.

Realizza tutti gli UJ.

## 5. Non-Obiettivi

- Non è un e-commerce (nessuna vendita diretta di prodotti).
- Non è una piattaforma di corsi online (nessun LMS o aula virtuale integrata).
- Non gestisce pagamenti o abbonamenti.
- Non ha un'area riservata / login per clienti.
- Non è un'applicazione mobile nativa (solo sito web responsive).

## 6. MVP Scope

### 6.1 In Scope (v1)

- Home Page
- Chi Sono
- Pagine Servizi (Formazione, Gestione Scadenze, Piani Finanziati) — pagine singole o sub-pagine
- Blog (elenco + pagina articolo)
- Contatti (form di contatto + dati diretti)
- Navigazione e footer completi
- SEO on-page base
- Design responsive
- Integrazione notifica lead (email)

### 6.2 Out of Scope per MVP

- Area riservata / login — non prevista, `[NOTA PER PM]`
- E-commerce — non previsto
- Newsletter / iscrizione mailing list — valutare per v2
- Chat in tempo reale / chatbot — valutare per v2
- Versione multilingua — non richiesta

## 7. Success Metrics

### Primari

- **SM-1:** Lead generati (form compilati) ≥ 5/mese entro il terzo mese dal lancio. Valida FR-14, FR-16.
- **SM-2:** Tasso di contatto diretto (chiamate) monitorato qualitativamente. Valida FR-15.
- **SM-3:** Traffico organico da Google in crescita mese su mese (+20% trimestrale). Valida FR-20.

### Secondari

- **SM-4:** Tempo medio sulla pagina blog > 2 minuti. Valida FR-11, FR-12.
- **SM-5:** Frequenza di rimbalzo (bounce rate) < 60% sulla home page.

### Contro-metriche

- **SM-C1:** Non ottimizzare per traffico a scapito della qualità dei lead. Meglio 3 contatti qualificati che 20 spam.

## 8. Domande Aperte

1. Provider di hosting e dominio — già definiti o da scegliere?
2. CMS/statico? `[ASSUZIONE: si propone un CMS come WordPress o statico con headless CMS.]`
3. Email per notifiche lead — da configurare.
4. Frequenza pubblicazione blog — definire cadenza minima.
5. Foto professionali e contenuti testuali — Roberto li fornisce o serve un copywriter/fotografo?
6. LinkedIn e social — vanno linkati? Profilo LinkedIn aggiornato?
7. Logo / identità visiva — esiste già o va creata?
8. **Manutenzione post-lancio** — chi gestisce hosting, dominio, aggiornamenti contenuti? Budget operativo?
9. **Scelta CMS vs statico** — trade-off da valutare: CMS (WordPress) offre autonomia a Roberto ma richiede manutenzione security; statico (Hugo/11ty) è più performante e sicuro ma richiede competenze tecniche per gli aggiornamenti. `[NOTA PER PM]`
10. **Contenuti da Roberto** — se non consegnati entro X dal go-live, procedere con placeholder copy per il lancio v1? Definire soglia.

## 9. Indice delle Assunzioni

- `[FR-4]` — Contenuti testuali di "Chi Sono" forniti da Roberto.
- `[FR-6]` — Testi descrittivi dei servizi forniti da Roberto.
- `[FR-13]` — Contenuti blog scritti da Roberto (cadenza 1-2/mese). Contingenza: se non pervenuti entro 2 settimane dal go-live, procedere con placeholder.
- `[FR-16]` — Metodo di notifica lead (email SMTP/SendGrid) da definire.
- `[§8.2]` — CMS o statico? Da definire. Trade-off: CMS (autonomia vs security) vs statico (performance vs competenze tecniche).
- `[§8.5]` — Servono foto professionali e copy.
- `[§8.8]` — Manutenzione post-lancio (hosting, dominio, aggiornamenti) da definire.

## Addendum

### Contenuti del Sito (bozze / appunti)

*(Sezione da popolare con i contenuti forniti da Roberto: testi servizi, bio, articoli blog, ecc.)*
