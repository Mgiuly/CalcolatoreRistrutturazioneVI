# FONTI — Progetto 7 «Quanto costa ristrutturare?»

Sosta S1, dati e verifica aggiornamenti. Lavoro del 27 dicembre 2026. Niente calcoli, niente interfaccia.
Legenda: **[V]** verificato alla fonte · **[P]** proposta da approvare · **[!]** punto aperto che cambia il motore.

---

## 1. [V] Verifica dell'edizione del Prezzario (SPEC §3.2)

- Fonte regionale consultata il 27/12/2026: `https://www.regione.veneto.it/web/lavori-pubblici/prezzario-regionale`.
- La pagina presenta come corrente il «Prezzario regionale on-line 2026», approvato con **DGR n. 486 del 09/06/2026** (BUR n. 75 del 12/06/2026), **in vigore dal 1° luglio 2026**. Nell'archivio la voce più recente dopo il 2026 è il 2025; nessuna edizione 2027 e nessun aggiornamento infrannuale pubblicati.
- **Esito: l'edizione 2026 importata dal Progetto 6 è ancora l'ultima.** Si procede con quella.
- Prova d'identità del file: l'Elenco prezzi .ods scaricato il 27/12/2026 dal link regionale
  `https://sharing.regione.veneto.it/index.php/s/GtpzgicsGrM6YtT` (salvato in `fonti/prezzario/elenco-2026.ods`, 1.498.679 byte)
  ha SHA-256 `8460e94f125d2499b383162df816aff46272590d0086d00461a9b1ee2629a78e`, **identico** al file usato dal Progetto 6.
- Nota: dentro il .ods il foglio `content.xml` porta la data 25/08/2026, successiva alla DGR. Il file pubblicato oggi è comunque quello del Progetto 6, quindi l'esito non cambia. Non ho trovato in pagina una nota di rettifica che spieghi la data.

## 2. Voci e composizioni importate dal Progetto 6

### 2.1 [V] Come sono state importate

`tools/importa-da-p6.mjs` importa `VOCI`, `LAVORI`, `FACCIATA_PROPOSTA`, `IVA` e `ACCESSORI` dal modulo `06-vendere-dopo-lavori/src/dati.js`, senza ritrascrizione, e controlla ogni prezzo e unità sul file .ods regionale. Esito: 42 voci e 8 lavori, tutti corrispondenti. `tests/dati.test.mjs` verifica che le composizioni siano identiche al Progetto 6 (deep-equal) e che i prezzi coincidano con il .ods: 4 test su 4 superati.

### 2.2 Voci campione per il riscontro di Muse sul Prezzario (righe del .ods)

| Codice | Descrizione nel Prezzario | u.m. | € (IVA esclusa) |
|---|---|---|---|
| VEN26-01.05.26.a | Smontaggio di corpi sanitari | cad | 26,88 |
| VEN26-01.28.05.a | Tinteggiatura a due mani con idropitture lavabili di locali/alloggi | m² | 21,53 |
| VEN26-11.03.36.01 | Vaso water in vetrochina, a pavimento, 52x36 cm | cad | 271,85 |
| VEN26-12.02.84a.01 | Pompa di calore aria/acqua reversibile R290, 5,0 kW | cad | 5.663,32 |

Consultazione dinamica o .ods dal link del §1.

### 2.3 Composizioni (identiche al Progetto 6, FONTI.md P6 §5.1 e §5.3)

Bagno a corpo per bagno; cucina a corpo senza arredo; impianto elettrico 0,5 punti per m² più un centralino e due differenziali; impianto termico a pompa di calore 5–8 kW con radiatori 0,1 kW/m² e una valvola ogni 10 m²; serramenti con una finestra ogni 12 m² per eccesso e 1,8 m² a finestra; pavimenti sull'85%; tinteggiatura 2,6 × superficie; cappotto con facciata proposta 1,2 × superficie e ponteggio sulla stessa superficie. Dettaglio riga per riga in `src/dati.js`.

### 2.4 [!] Differenze tra SPEC del Progetto 7 e motore del Progetto 6 (nessuna applicata)

1. **Numero dei bagni.** Il Progetto 6 lo ricava dalla superficie (`numeroBagni`: 1 fino a 90 m², 2 oltre). La SPEC §4 lo vuole preimpostato a 1 e scelto dall'utente (1, 2, 3). È una modifica del motore: a 110 m² il Progetto 6 conta 2 bagni, il fork con il valore preimpostato 1. Serve anche per il confronto della S2 «a parità di input»: va deciso se il confronto usa il numero di bagni del Progetto 6.
2. **Elenco «resta fuori».** Il Progetto 6 pubblica: «[Il 10%] copre solo in parte discarica, assistenze murarie, pratiche edilizie e tecnico. Restano fuori: arredo e elettrodomestici della cucina, eventuali opere strutturali, parti comuni condominiali diverse dal cappotto, traslochi e affitto durante il cantiere, spese di vendita.» La SPEC §2.2 elenca altro: parcelle tecniche e direzione lavori fuori del tutto (nel P6 coperte «in parte»), oneri comunali, allacci, bonifiche, vincoli e accesso difficile (assenti nel P6). «Spese di vendita» non ha senso in questo fork. Serve il testo definitivo.
3. **Arrotondamento all'euro.** Nel Progetto 6 l'intestazione di `src/calcolo.js` dichiara solo l'arrotondamento al centesimo dei passaggi. L'arrotondamento all'euro avviene in `src/ui.js` con `Math.round`. Proposta: dichiararlo in testa al nuovo `calcolo.js` senza cambiare la regola.
4. **Sovrapposizione bagno/pavimenti**, già nota nel P6: i 5 m² di pavimento del bagno rientrano anche nell'85% dei pavimenti. Resta com'è salvo decisione.
5. **Ponteggio nel cappotto.** C'è nel P6 ma non è nominato nella SPEC. Nessun cambiamento, solo segnalazione.

## 3. [V] Formato reale del file di ingresso di `tools/aggiorna-prezzario.mjs`

- La Regione pubblica l'Elenco prezzi 2026 in **PDF** (13,5 MB) e, «in formato aperto» ai sensi dell'Allegato I.14 art. 1 c. 2 del Codice dei contratti, in **.ods** (1,42 MB) e **.xml** (7,68 MB), più l'Analisi prezzi negli stessi formati. I file aperti si scaricano da `sharing.regione.veneto.it`.
- **Formato scelto per lo strumento: il .ods dell'Elenco prezzi.** È un foglio unico. La prima riga è il titolo («Prezzario 2026»), segue l'intestazione `Codice | Descrizione | UMI | Prezzo | % Man.`. Le righe con codice sono capitoli, articoli o voci: solo le voci hanno u.m. e prezzo, numerico con punto decimale. La riga senza codice che segue un articolo ne contiene la descrizione estesa. I codici hanno prefisso d'edizione (`VEN26-`).
- Lettore: `tools/prezzario-ods.mjs`, solo Node e nessuna dipendenza esterna; legge il file fornito e non scarica nulla. Si ferma se l'intestazione cambia. Collaudo: sul .ods 2026 riproduce l'indice `idx-2026.json` del Progetto 6 su **26.268 codici, 0 differenze** di prezzo, u.m. o descrizione (`verifica/confronto-indice-p6.mjs`).
- **[!] Prefisso d'edizione.** Alla prossima edizione i codici cambieranno prefisso (per esempio `VEN27-`). Lo strumento dovrà confrontare le voci a parità di codice senza prefisso e trattare un cambio della parte restante come «codice cambiato». Da confermare quando la Regione pubblicherà un'edizione nuova.
- Il .xml non è stato analizzato: resta l'alternativa, se un'edizione futura uscisse senza .ods.

## 4. Regole fiscali (SPEC §2.3), verificate al 27/12/2026

### 4.1 [V] Spese 2026

Art. 16 c. 1 D.L. 63/2013, nel testo della L. 30/12/2025 n. 199, art. 1 c. 22 (GU n. 301 del 30/12/2025, S.O. n. 42): 50% per l'abitazione principale del proprietario o titolare di un diritto reale, 36% negli altri casi. Tetto di 96.000 € per unità immobiliare, 10 quote annuali. Verifica del Progetto 6 (FONTI.md P6 §3.1), confermata.

### 4.2 [V] Spese 2027: la proroga non è ancora legge

- Il ddl di bilancio 2027 (A.C. 3174-bis-A) proroga per il 2027 il 50% per l'abitazione principale e il 36% negli altri casi, con tetto di 96.000 € e 10 quote. La norma va nel nuovo TUIR, art. 360-quater D.Lgs. 117/2026. Fonti: [dossier Camera ID0016i](https://documenti.camera.it/leg19/dossier/pdf/ID0016i.pdf) e [MEF](https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/).
- Stato: approvato dalla Camera il 22/12/2026; esame del Senato in Aula dal 28/12, voto definitivo atteso entro il 31/12 ([PMI.it](https://www.pmi.it/economia/mercati/498637/manovra-2027.html), [Corriere](https://roma.corriere.it/notizie/politica/26_dicembre_27/manovra-2027-alfabeto-9c104a72-5b81-4312-9cc9-e41989e38xlk_amp.shtml)). **Oggi non è in Gazzetta Ufficiale.**
- **Si applicano quindi 36% (abitazione principale) e 30% (altri casi), con la nota «salvo proroga»**, come prevede la SPEC. Senza proroga le aliquote sarebbero queste ([Sky TG24](https://tg24.sky.it/economia/2026/12/24/bonus-casa-ristrutturazione-ecobonus-2027-novita)).
- **[!] Da rifare prima della S4:** la legge sarà probabilmente pubblicata in GU entro il 31/12. A quel punto si aggiorna solo il blocco `FISCALE` (2027 → 50/36) con gli estremi della GU, e nella S2 si ricalcola il caso campione che usa il 2027.
- **[P] Citazione della norma 2027:** dal 1/1/2027 si applica il nuovo TUIR (D.Lgs. 117/2026, art. 377). Non ho letto sul testo in GU l'articolo che fissa il 36/30 a regime. In `dati.js` la fonte è indicata come «disciplina vigente» e va precisata con l'articolo quando si aggiorna il blocco.

## 5. Bozza del blocco edizione (`src/dati.js`)

```js
EDIZIONE = { edizione: 2026, titoloFile: 'Prezzario 2026',
  dgr: 'DGR n. 486 del 09/06/2026 (BUR n. 75 del 12/06/2026)', inVigoreDal: '2026-07-01',
  fonte: 'Regione del Veneto, Prezzario regionale dei lavori pubblici, Elenco prezzi in formato aperto .ods',
  url: 'https://www.regione.veneto.it/web/lavori-pubblici/prezzario-regionale',
  file: 'fonti/prezzario/elenco-2026.ods', prefissoCodici: 'VEN26-', dataVerifica: '2026-12-27' }
```

Il blocco prezzi (`<PREZZI:inizio>`…`<PREZZI:fine>`) e quello fiscale (`<FISCALE:inizio>`…`<FISCALE:fine>`) sono delimitati da marcatori distinti: lo strumento di aggiornamento riscriverà solo il primo.

---

## 6. Decisioni di Muse del 27/12/2026 sulla S1 (applicate nella S2)

1. **Bagni:** regola automatica del Progetto 6 (1 fino a 90 m², 2 oltre), nel nuovo blocco `QUANTITA` di `dati.js`; selettore 1–3 con scelta manuale che prevale e non viene riscritta dalla superficie. «A parità di input» = selettore in automatico.
2. **«Resta fuori»:** testo della SPEC (`ESCLUSIONI` in `dati.js`): parcelle tecniche e direzione lavori, oneri e diritti comunali, allacci, arredi compreso quello della cucina, trasloco e sistemazioni temporanee, opere strutturali e adeguamento sismico, bonifiche, maggiorazioni per vincoli o accesso difficile. Il +10% copre «imprevisti e accessori minori di cantiere». **Divergenza di dicitura dal Progetto 6**: là il 10% «copre solo in parte discarica, assistenze murarie, pratiche edilizie e tecnico» e fra le esclusioni c'erano «parti comuni condominiali diverse dal cappotto» e «spese di vendita»; qui tecnico e pratiche sono interamente fuori e le spese di vendita non compaiono. Aritmetica invariata (10% sul costo lavori). `ACCESSORI.nota` importata dal Progetto 6 resta nel file ma non va mostrata: l'interfaccia (S3) userà `COPERTURA_ACCESSORI`.
3. **Arrotondamento:** dichiarato in testa a `src/calcolo.js`, regola del Progetto 6 invariata.

## 7. Sosta S2 — motore e verifica aggiornamenti

- **Regole di quantità** di `dati.js` confrontate con CASI-S2.md: coincidono (punti = m²/2; kW = m²/10; finestre ceil(m²/12) × 1,8; pavimenti 85%; tinteggiatura 2,6×; facciata 1,2×; voci fisse uguali). Precisazione: le valvole termostatiche sono ceil(m²/10) per eccesso, i kW dei radiatori m²/10 senza arrotondamento; CASI-S2 dice «elementi pari ai kW». Coincidono sui multipli di 10 m², quindi su tutti i casi F; differiscono solo per superfici non multiple di 10 (per esempio 115 m²: 11,5 kW e 12 valvole). È la regola del Progetto 6, non cambiata.
- **[!] Scarto di 1 centesimo su F2 e F5**: vedi CASI-S2-CLI.md. Il motore coincide con il Progetto 6; il calcolo a mano usa il prezzo composto dei pavimenti invece della somma di righe arrotondate.
- **`tools/aggiorna-prezzario.mjs --verifica`** sul lettore .ods: prefisso d'edizione riconosciuto dal file (prefisso prevalente dei codici, per esempio VEN26 o VEN27), confronto per codice senza prefisso, codici cambiati cercati per descrizione e u.m. nello stesso capitolo, voci nuove e scomparse sull'intero elenco, totali a corpo confrontati su un alloggio di riferimento di 100 m² con quantità automatiche. Sull'edizione corrente: 42 voci confrontate, 0 variazioni, unica segnalazione «non più recente della corrente». `--applica` non è attiva fino all'approvazione.
