# Progetto 7 — «Quanto costa ristrutturare?»

Specifica per la CLI Perplexity, scritta da Muse il 27 dicembre 2026.
Studio approvato da Marco il 27 dicembre 2026 in questa chat.
Cartella di lavoro: `07-calcolatore-ristrutturazione`, nuova e separata.
Repository previsto: `Mgiuly/CalcolatoreRistrutturazioneVI` (pubblico, nome da
confermare da Marco alla sosta S4, prima della pubblicazione).
Lingua: solo italiano. Design: DESIGN-COMUNE.md v2 del pacchetto.
Origine: fork del Progetto 6 «Vendere ora o dopo i lavori?»
(`06-vendere-dopo-lavori`), del quale riusa motore, composizioni e design.
La costruzione avviene via CLI Perplexity sul Mac di Marco, come per gli
altri progetti. Pubblicazione solo con OK esplicito di Marco.

## 1. A chi serve e cosa risponde

Al cliente finale che deve mettere a budget i lavori di ristrutturazione di
un immobile e vuole un importo di massima, spiegato bene, prima di parlare
con una banca o con un'impresa. Tre profili, in ordine di importanza:

1. Chi sta comprando una casa da ristrutturare e deve sommare mentalmente
   prezzo di acquisto e costo dei lavori prima di fare un'offerta.
2. Chi vende una casa datata e vuole capire quanto costano i lavori che un
   compratore gli conteggerà in trattativa.
3. Chi resta nella propria casa e deve decidere dimensione e ordine degli
   interventi.

La pagina risponde in una schermata a una sola domanda: «Quanto devo mettere
a budget per questi lavori?». Risponde sempre con una forchetta
minimo–massimo, mai con un numero unico secco.

Non è il Progetto 6: niente confronto vendere ora o dopo i lavori, niente
quotazioni OMI, niente prezzo di vendita prima o dopo, niente plusvalenza,
niente avvisi su Superbonus o agevolazioni prima casa legati alla vendita.
Di quel progetto si riusa soltanto il motore di costo dei lavori, già
costruito e verificato con ricalcolo di Muse il 27 dicembre 2026 (sosta S2
chiusa). Se una regola del Progetto 6 riguarda la vendita o le quotazioni,
in questo fork non entra.

Dove vive, a pubblicazione avvenuta: nella pagina Utility di
giuliatobattistin.it; come link dalle schede immobile «costo vero»
(Progetto 3) degli annunci da ristrutturare; come strumento da aprire in
trattativa. Azione a valle del risultato, una sola: chiedere una
valutazione riservata dell'immobile, oppure un sopralluogo con un tecnico
partner per passare dalla stima di massima a un computo vero. I pulsanti di
contatto portano alle pagine e ai canali esistenti dell'agenzia; il
calcolatore da solo non raccoglie, non invia e non salva nessun dato.

## 2. Da riusare dal Progetto 6, senza modifiche silenziose

### 2.1 Voci e quantità del Prezzario

Fonte: Prezzario regionale del Veneto, aggiornamento 2026 (DGR 486/2026, in
vigore dal 1° luglio 2026). Composizioni «a corpo» per lavoro già approvate
nel Progetto 6, da importare dal suo `src/dati.js` e dalla sua FONTI.md con
codici voce, fonte e data, senza ritrascriverle a mano da zero:

- Bagno, a corpo: demolizioni, impianti idraulici ed elettrici, sanitari,
  rubinetterie e tubazioni.
- Cucina, a corpo: opere e impianti, senza arredo. L'esclusione dell'arredo
  va dichiarata in interfaccia accanto alla spunta, non solo nelle note.
- Impianto elettrico: a punti luce, con il numero di punti ricavato dalla
  superficie secondo la regola già approvata nel Progetto 6.
- Impianto termico: a pompa di calore, composizione già approvata.
- Serramenti: a m² di serramento, con quantità ricavata in automatico come
  1 finestra ogni 12 m² di superficie e 1,8 m² a finestra.
- Pavimenti: sull'85% della superficie dell'immobile.
- Tinteggiatura: 2,6 volte la superficie dell'immobile.
- Cappotto: sui m² di facciata, con quantità proposta in automatico pari a
  1,2 volte la superficie dell'immobile.

Ogni scostamento da queste composizioni o da queste quantità, anche se
sembra un miglioramento, è una modifica del motore verificato: va segnalato
come punto aperto alla sosta in cui emerge e approvato prima di entrare nel
codice, mai applicato in silenzio.

### 2.2 Catena di calcolo verificata

Per ogni lavoro spuntato e per il totale, nell'ordine:

1. Costo lavori: somma delle composizioni, ciascuna come forchetta
   minimo–massimo.
2. Costi accessori e imprevisti: +10% sul costo lavori, ipotesi dichiarata
   in pagina, con l'elenco di che cosa l'ipotesi copre e di che cosa resta
   fuori (parcelle tecniche e direzione lavori, oneri e diritti comunali,
   allacci, arredi, trasloco e sistemazioni temporanee, opere strutturali e
   adeguamento sismico, bonifiche, maggiorazioni per vincoli o per accesso
   difficile al cantiere). Decisione del riscontro S1 di Muse del
   27 dicembre 2026: questo elenco è quello definitivo del fork. Nel
   Progetto 6 la stessa quota del 10% era descritta come copertura parziale
   di pratiche edilizie e tecnico e includeva le spese di vendita: le spese
   di vendita qui non entrano perché non c'è nessuna vendita, e pratiche e
   tecnico stanno per intero fuori, dicitura più prudente per uno strumento
   di budget rivolto al cliente finale. La divergenza è solo di dicitura,
   va documentata in FONTI.md e non cambia l'aritmetica: la quota resta
   +10% e copre imprevisti e accessori minori di cantiere.
3. IVA: 10% sull'importo dopo gli accessori.
4. Risultato: costo IVA compresa, come forchetta. Il lato basso della
   forchetta si ottiene applicando la stessa catena ai minimi, il lato alto
   applicandola ai massimi; nessun mescolamento tra lati.

Arrotondamento in visualizzazione: all'euro, con la regola già in uso nel
Progetto 6 dichiarata in testa a `src/calcolo.js`. I test lavorano sui
valori non arrotondati. Decisione del riscontro S1 del 27 dicembre 2026:
nel Progetto 6 la regola stava nell'interfaccia; qui si dichiara in testa
a `src/calcolo.js`, senza cambiarla.

### 2.3 Detrazione fiscale, sezione separata e opzionale

La detrazione non entra mai nel numero principale. Il risultato primario è
il costo lordo IVA compresa. Solo se l'utente apre la sezione «Detrazione»
la pagina mostra anche il costo netto dopo detrazione, calcolato così:

- Aliquota per anno di pagamento e per abitazione principale, secondo le
  regole vigenti: anno 2026, 50% per l'abitazione principale e 36% negli
  altri casi; anno 2027, 36% per l'abitazione principale e 30% negli altri
  casi, salvo proroga in approvazione. Nessuna aliquota non ancora in
  vigore alla data di costruzione va applicata: se al momento della sosta
  S1 una proroga per il 2027 è diventata legge, si applica il testo
  pubblicato in Gazzetta Ufficiale e si aggiorna FONTI.md; se non lo è, si
  applicano 36% e 30% con la nota «salvo proroga».
- Tetto di spesa detraibile: 96.000 €. Oltre il tetto, la detrazione si
  ferma a tetto per aliquota e la pagina lo dice in chiaro.
- Recupero in 10 rate annuali di pari importo, con la nota che il recupero
  è spalmato in dieci anni e richiede capienza fiscale.
- Base di calcolo: la spesa IVA compresa, come nel Progetto 6.
- Output della sezione: detrazione totale recuperabile, costo netto dopo
  detrazione (forchetta coerente con la forchetta lorda) e importo medio
  della rata annuale.

Le regole fiscali stanno solo in `src/dati.js`, in un blocco separato da
quello dei prezzi, ciascuna con fonte, anno di validità e data di verifica.
Il blocco prezzi e il blocco fiscale si aggiornano con procedure distinte:
un aggiornamento del Prezzario non tocca le aliquote e un cambio di
aliquota non tocca i prezzi.

## 3. Requisito distintivo: verifica degli aggiornamenti del Prezzario

Richiesta di Marco: il calcolatore «verifica prima se ci sono aggiornamenti
e li applica». Precisazione che questa specifica fissa e che la CLI deve
rispettare: la pagina pubblicata è un file HTML statico, senza server, e
non si aggiorna da sola nel browser del cliente. Un prezzo nuovo applicato
in automatico senza riscontro potrebbe essere un prezzo sbagliato, letto
male o riferito a un'altra edizione. Il requisito si realizza quindi come
verifica obbligatoria prima di ogni costruzione e a ogni nuova edizione,
con applicazione tramite il flusso controllato qui sotto. Nessun testo in
pagina e nessun README deve promettere un aggiornamento automatico in
tempo reale.

### 3.1 Un solo punto per i prezzi

Tutti i prezzi e tutte le composizioni stanno solo in `src/dati.js`.
Nessun prezzo è scritto in `src/calcolo.js`, nella pagina o nei test come
costante: i test leggono le attese da casi documentati, non da valori
sparsi nel codice. Ogni voce in `src/dati.js` porta: codice del Prezzario,
descrizione, unità, prezzo minimo e massimo o composizione a corpo con le
sue righe, edizione del Prezzario (anno e DGR), data di entrata in vigore e
fonte. In testa al file, un blocco unico dichiara l'edizione corrente:
`edizione`, `dgr`, `inVigoreDal`, `fonte`, `dataVerifica`.

### 3.2 Verifica prima della costruzione (parte della sosta S1)

La prima azione della CLI, prima di qualsiasi calcolo o interfaccia, è
confrontare l'edizione importata dal Progetto 6 (aggiornamento 2026,
DGR 486/2026) con l'ultima edizione o l'ultimo aggiornamento del Prezzario
regionale del Veneto pubblicato dalla Regione alla data di lavoro. Esito
possibile in due soli casi:

- L'edizione 2026 è ancora l'ultima: si procede con quella e FONTI.md
  registra la verifica, con data e indirizzo della fonte regionale
  consultata.
- Esiste un'edizione o un aggiornamento più recente: la CLI si ferma, lo
  segnala come punto aperto in testa alla consegna S1 e propone
  l'importazione della nuova edizione con lo strumento del paragrafo 3.3,
  prima di costruire il motore. Nessun motore nasce su un prezziario già
  superato in silenzio.

### 3.3 Lo strumento di aggiornamento

La cartella contiene `tools/aggiorna-prezzario.mjs`, con due modalità:

- `--verifica`: legge il blocco edizione in `src/dati.js` e il file della
  nuova edizione fornito in ingresso, e produce solo un rapporto: edizione
  rilevata, voci confrontate, voci mancanti, voci nuove, voci con codice
  cambiato e variazioni oltre soglia. Non scrive nulla.
- `--applica`: con lo stesso file in ingresso, rigenera `src/dati.js`
  conservando le composizioni a corpo approvate e la loro struttura, e
  aggiorna il blocco edizione. Dopo l'applicazione, la suite di test
  completa va rieseguita per intero.

Il formato reale del file di ingresso (il supporto con cui la Regione
pubblica l'edizione: PDF, foglio di calcolo o altro) va accertato e
documentato in FONTI.md alla sosta S1, sulla fonte regionale effettiva.
Lo strumento lavora sul file fornito da chi aggiorna; non scarica nulla da
solo e non inventa un formato di importazione che la Regione non pubblica.

Accertamento S1 del 27 dicembre 2026, registrato al riscontro di Muse: la
Regione pubblica l'elenco prezzi in PDF, .ods e .xml in formato aperto.
Il file di ingresso dello strumento è il .ods, un foglio unico con colonne
Codice, Descrizione, UMI, Prezzo e % Manodopera. Nel Progetto 6 non esiste
una routine di aggiornamento del Prezzario da importare (esiste solo quella
delle quotazioni OMI): il lettore `tools/prezzario-ods.mjs`, scritto alla
S1 di questo fork, legge il .ods e sul file 2026 riproduce l'indice del
Progetto 6 (26.268 codici, nessuna differenza). Le modalità `--verifica` e
`--applica` di `tools/aggiorna-prezzario.mjs` si appoggiano a questo lettore
e si costruiscono alla S2. Alla prossima edizione il prefisso dei codici
cambierà (da VEN26- a VEN27-): lo strumento deve riconoscere il prefisso
dall'edizione dichiarata nel file e non dare per fisso VEN26-, segnalando
ogni codice il cui prefisso non corrisponde all'edizione.

Soglie di anomalia, che producono segnalazione e non blocco automatico:
variazione di una singola voce oltre il ±15% rispetto all'edizione
precedente; variazione del totale di una composizione a corpo oltre il
±10%; voce presente nelle composizioni e assente nella nuova edizione;
codice voce riutilizzato con descrizione diversa. Ogni segnalazione resta
nel rapporto finché Muse non l'ha riscontrata e Marco non l'ha approvata.

### 3.4 Flusso a ogni aggiornamento, dopo la prima pubblicazione

1. La CLI esegue `tools/aggiorna-prezzario.mjs` in modalità `--verifica` e
   consegna il rapporto.
2. Se il rapporto è pulito, la CLI applica, riesegue tutta la suite di
   test e consegna i casi campione aggiornati.
3. Muse riscontra a campione almeno tre voci sulla fonte regionale e
   ricalcola almeno un caso campione completo.
4. Marco dà l'OK.
5. Nuovo commit, nuovo indirizzo GitHack con hash completo verificato da
   Muse, aggiornamento dello `src` dell'iframe nella pagina del sito,
   del Registro URL e del Registro di manutenzione.

La pagina mostra sempre, accanto ai risultati e nel riepilogo stampabile,
la riga: «Prezzi: Prezzario regionale del Veneto, aggiornamento [anno],
[DGR]». Se l'edizione in pagina non è l'ultima pubblicata, la differenza si
vede a colpo d'occhio e scatta il flusso qui sopra. La cadenza di controllo
da registrare nel Registro di manutenzione è: a ogni nuova edizione o
aggiornamento regionale del Prezzario, e comunque una verifica almeno una
volta l'anno, nel mese di gennaio.

## 4. Input e percorso d'uso

Massimo cinque gruppi di input, nessuno tecnico, nessun dato personale
richiesto per il calcolo. Calcolo interamente nel browser: nessun dato
esce dalla pagina.

Percorso su una sola pagina, in tre passi visibili:

1. La casa: superficie in metri quadri (unico campo numerico obbligatorio).
2. I lavori: spunte con icona SVG, nome in linguaggio piano e una riga di
   spiegazione ciascuna. Testi delle spunte:
   - «Rifare il bagno» — demolizioni, impianti, sanitari e rubinetterie.
   - «Rifare la cucina» — opere e impianti; arredo escluso, dichiarato qui.
   - «Impianto elettrico nuovo» — rifacimento a punti luce.
   - «Riscaldamento a pompa di calore» — nuovo impianto termico.
   - «Serramenti nuovi» — finestre stimate in automatico dai metri quadri.
   - «Pavimenti nuovi» — sull'85% della superficie, dichiarato qui.
   - «Tinteggiare tutta la casa» — pareti e soffitti.
   - «Cappotto termico» — sulla facciata stimata dai metri quadri,
     dichiarato qui.
   Il numero dei bagni segue in automatico la regola del Progetto 6
   (decisione del riscontro S1 di Muse del 27 dicembre 2026): 1 bagno
   fino a 90 m², 2 bagni oltre i 90 m², e si aggiorna da solo quando la
   superficie cambia. Nel passo stesso un selettore semplice (1, 2, 3)
   permette all'utente di correggerlo, perché il bagno è a corpo e il
   numero cambia il totale in modo sostanziale; dal momento della modifica
   manuale il valore scelto prevale e non viene più sovrascritto dalla
   superficie. Accanto al selettore, la dicitura «In automatico dai metri
   quadri, modificabile». Con il selettore in automatico, a parità di
   superficie e di lavori il costo dei lavori di questo fork coincide
   esattamente con quello del Progetto 6.
3. La detrazione (facoltativo, chiuso in partenza): due domande sole,
   «È la casa in cui vivi o che comprerai per viverci?» (sì/no) e «In che
   anno pagherai i lavori?» (2026 o 2027). Senza apertura della sezione,
   la pagina mostra solo il costo lordo e una riga che rimanda alla
   sezione stessa.

Livello «Dettagli» opzionale, chiuso in partenza e mai necessario per
ottenere il risultato: numero di finestre, metri quadri di serramento,
superficie dei pavimenti, superficie da tinteggiare e metri quadri di
facciata per il cappotto. Ogni campo del livello dettagli mostra il valore
ricavato in automatico che sta sostituendo, così la modifica è consapevole.
Un pulsante «Torna ai valori automatici» ripristina tutte le quantità
ricavate.

Regole di comportamento: il risultato si aggiorna a ogni modifica, senza
pulsante di invio; con nessuna spunta attiva la pagina mostra un invito a
scegliere almeno un lavoro, non uno zero; valori vuoti, zero o negativi
nella superficie non producono nessun numero e mostrano un messaggio in
linguaggio piano accanto al campo; nessuna scelta dell'utente viene
salvata, inviata o tracciata.

## 5. Risultato e riepilogo

Il risultato, sul foglio bianco del design comune, contiene in ordine:

1. La forchetta totale IVA compresa, in evidenza, con la riga
   dell'edizione del Prezzario (§ 3.4).
2. Il dettaglio per singola voce spuntata: nome del lavoro, quantità usata
   (per esempio «2 bagni», «6 finestre, circa 11 m²») e forchetta della
   voce IVA compresa, così l'utente vede da dove nasce il totale.
3. La scomposizione della catena: lavori, +10% accessori e imprevisti,
   IVA 10%, totale. Tre righe, in linguaggio piano.
4. «Che cosa è incluso» e «Che cosa resta fuori»: due elenchi brevi, con
   le esclusioni del § 2.2 e l'arredo della cucina sempre nominato.
5. Se aperta, la sezione detrazione con i suoi tre valori (§ 2.3),
   graficamente distinta e mai sommata al numero principale senza etichetta.
6. I limiti del § 6, per intero, sopra le azioni di contatto.
7. Le azioni: «Stampa o salva il riepilogo» e il contatto per la
   valutazione riservata o per il sopralluogo con tecnico partner.

Il riepilogo stampabile (fogli di stile di stampa dedicati) riporta: data,
edizione del Prezzario, superficie e lavori scelti con le quantità usate,
forchetta totale, scomposizione, eventuale detrazione con anno e aliquota
applicati, limiti per intero e contatti dell'agenzia. Nessun nome, nessun
indirizzo e nessun dato dell'immobile specifico compaiono nel riepilogo,
perché il calcolo non li ha mai chiesti.

## 6. Limiti da dichiarare in pagina (testo approvato per la specifica)

Testo da riportare in pagina senza tagli, salvo modifiche approvate da
Marco alla sosta S3:

«Questa è una stima di massima, calcolata sui prezzi del Prezzario
regionale del Veneto, aggiornamento [anno], [DGR]: non è un preventivo. I
prezzi reali dei lavori dipendono dallo stato effettivo dell'immobile, dai
materiali scelti e dall'impresa che li esegue, e possono discostarsi anche
in misura sensibile da questa forchetta. Restano fuori dalla stima le voci
elencate in "Che cosa resta fuori". Per una cifra su cui decidere serve il
sopralluogo e il computo di un tecnico. Le detrazioni indicate seguono le
regole in vigore per l'anno di pagamento scelto e richiedono i requisiti e
la capienza fiscale previsti dalla legge: per il tuo caso concreto,
confrontati con il tuo commercialista.»

Divieti collegati: la pagina non scrive mai che un lavoro «conviene», non
promette risparmi, non presenta la detrazione come uno sconto immediato e
non confronta il costo con il valore dell'immobile, perché quel confronto
è il Progetto 6 e qui non entra.

## 7. Design e regole di interfaccia

Vale il DESIGN-COMUNE.md v2, senza eccezioni: sfondo pagina #2C3E50,
pannello del form #0D1F31, risultati su foglio bianco, primario #0F766E,
accento #32D296, font Montserrat (600/700) e Open Sans, raggi 16px per i
pannelli, 10px per i campi e bottoni a pillola, spaziature 8/16/24/32/48,
contenitore 960px, classe `embedded` su `<html>` dentro l'iframe (nasconde
eyebrow e H1) e altezza dinamica con
`postMessage({source:'gb-calcolatore', type:'height', height})` a ogni
variazione, con lo stesso protocollo delle utility esistenti.

Su questa base vincolante si applicano le regole della skill UI/UX Pro Max
(repository pubblico nextlevelbuilder/ui-ux-pro-max-skill, licenza MIT),
come adattate dallo studio approvato:

- Niente emoji come icone: solo icone SVG inline, una per lavoro, con lo
  stesso tratto e la stessa dimensione.
- `cursor-pointer` su ogni elemento cliccabile: spunte, selettori, pulsanti,
  intestazioni delle sezioni apribili.
- Contrasto testo di almeno 4,5:1 in entrambi i temi della pagina. Regola
  di applicazione ai token comuni: l'accento #32D296 si usa come testo o
  icona solo sul pannello scuro #0D1F31; sul foglio bianco il colore attivo
  è il primario #0F766E e il testo è quello scuro delle utility esistenti.
  Ogni coppia testo/sfondo nuova va verificata e il risultato della
  verifica va riportato nella consegna S3.
- Stati di focus visibili per la navigazione da tastiera su campi, spunte e
  pulsanti, senza rimuovere gli outline senza sostituirli.
- `prefers-reduced-motion` rispettato: con l'impostazione attiva, nessuna
  animazione di transizione sui risultati o sulle sezioni apribili.
- Responsive verificato a 375, 768, 1024 e 1440 pixel: le spunte passano a
  una colonna sola a 375 pixel senza testi tagliati, il dettaglio per voce
  resta leggibile e la forchetta totale non va mai a capo in modo da
  separare cifra e valuta.
- Testi, etichette e badge non si tagliano e non si sovrappongono a nessuna
  larghezza; le parole lunghe («ristrutturazione», «tinteggiatura») sono il
  caso di prova esplicito della consegna S3.
- Le spunte sono controlli veri, raggiungibili e azionabili da tastiera,
  con etichetta associata; gli errori di campo sono testuali e compaiono
  accanto al campo, non affidati al solo colore.
- Checklist pre-consegna della skill, compilata voce per voce, allegata
  alla consegna S3: icone SVG, cursor-pointer, contrasto, focus,
  reduced-motion, quattro larghezze responsive, stampa.

## 8. Struttura e soste

Struttura, come negli altri progetti: `FONTI.md`; `src/dati.js` (blocco
edizione, prezzi e composizioni, blocco fiscale separato: ogni valore con
fonte e data); `src/calcolo.js` (funzioni pure, nessuna costante di prezzo);
`src/pagina.html` con lo stile comune; `build.mjs` che produce il file HTML
unico autonomo finale; test in Node; `tools/aggiorna-prezzario.mjs`;
`README.md`; `PIANO-CREDITI.md`.

- S1 Dati e verifica aggiornamenti (STOP): verifica del § 3.2 sulla fonte
  regionale; importazione delle composizioni dal Progetto 6 con codici
  voce; formato reale del file di ingresso dello strumento di
  aggiornamento accertato e documentato; regole fiscali verificate sul
  testo in vigore (per il 2027, Gazzetta Ufficiale alla mano); bozza del
  blocco edizione di `src/dati.js`. Nessun calcolo, nessuna interfaccia.
  Muse riscontra a campione almeno tre voci sul Prezzario e la CLI si
  ferma.
- S2 Motore (STOP): `src/calcolo.js`, strumento di aggiornamento in
  modalità `--verifica` funzionante sull'edizione corrente, e casi di
  prova calcolati a mano da Muse prima della costruzione (li fornisce lui
  alla consegna della S1): casa di 80 m² con un solo bagno; casa di 110 m²
  con tutti i lavori spuntati e due bagni; caso con il tetto di detrazione
  di 96.000 € superato; caso con quantità modificate dal livello dettagli;
  confronto a parità di input tra il costo lavori di questo fork e quello
  del Progetto 6, che devono coincidere esattamente. Per «a parità di
  input» (decisione S1 del 27 dicembre 2026) si intende: stessa superficie,
  stessi lavori e selettore dei bagni in automatico; la S2 comprende in
  più un caso con correzione manuale dei bagni (110 m² con 1 bagno) che
  documenta la differenza come effetto voluto della correzione, non come
  errore. Prima della S4, e comunque prima della pubblicazione, il blocco
  fiscale 2027 va riverificato in Gazzetta Ufficiale: se la proroga al
  50% e 36% è diventata legge, si aggiorna solo il blocco fiscale, si
  rieseguono i test e si registra la variazione in FONTI.md, senza
  riaprire la S1. La CLI si ferma per il ricalcolo di Muse.
- S3 Interfaccia: pagina completa secondo i §§ 4, 5, 6 e 7, controllo a
  schermo alle quattro larghezze, dentro l'iframe con classe `embedded`,
  in stampa, e checklist pre-consegna compilata. Testi delle spunte e
  testo dei limiti sottoposti a Marco in questa sosta, prima della S4.
- S4 Pubblicazione solo dopo OK esplicito di Marco: creazione del
  repository, commit, indirizzo GitHack con hash completo verificato da
  Muse dal vivo, voce nel Registro URL e voce nel Registro di
  manutenzione con la cadenza del § 3.4. La pagina del sito che ospita
  l'iframe segue la procedura sito registrata di Marco e non è parte del
  lavoro della CLI.

## 9. Piano crediti

Crediti Perplexity Engineering residui dichiarati al 27 dicembre 2026:
circa 102.100 su 105.000, con scadenza il 2 gennaio 2027. Il fork riusa
motore, composizioni e design già costruiti e verificati, quindi il
consumo atteso è basso. Tetto proposto per questo progetto: 5.000 crediti,
con piano preventivo in `PIANO-CREDITI.md` prima della S1 e stop con
segnalazione a Marco in caso di superamento previsto, come negli altri
progetti. Il consumo effettivo va riportato a ogni sosta.

## 10. Regole permanenti

- Nessun dato inventato: ogni numero o ha una fonte in FONTI.md o non
  entra. Ogni prezzo o è una voce del Prezzario citata per codice o non
  entra.
- Lessico: «valutazione riservata», mai «gratuita», in nessun testo,
  pulsante, meta o commento. La provvigione non è oggetto di questa
  utility; se un testo di contorno la menziona, solo con la formula
  approvata «condizioni definite prima, insieme e per iscritto», mai con
  un importo rigido.
- Nessun dato personale richiesto, raccolto, salvato o inviato dal
  calcolatore; il calcolo è interamente nel browser.
- Nessuna pubblicazione, spesa o invio senza OK di Marco. Le soste S1 e S2
  sono fermate vere: la CLI consegna e aspetta il riscontro di Muse e
  l'OK di Marco.
- A ogni consegna, la CLI dichiara: sosta raggiunta, file prodotti, esito
  dei test, crediti consumati e punti aperti. Un punto aperto che cambia
  il motore si segnala in testa alla consegna, non in nota.
