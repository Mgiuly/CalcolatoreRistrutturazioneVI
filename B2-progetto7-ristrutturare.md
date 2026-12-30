# Progetto 7 — Quanto costa ristrutturare?: istruzione CLI (Tranche B, 31/12/2026, piano approvato da Marco il 28/12/2026)

ATTESA: questa tranche parte solo dopo la conferma di Muse che la legge di bilancio 2027 è pubblicata in Gazzetta Ufficiale e che cosa conferma il testo definitivo. Se al 1° gennaio 2027 alle 09:00 la legge non è pubblicata, si eseguono solo bottoni e correzione «servono», senza toccare le aliquote.

Regole comuni (modello Progetto 13): due azioni finali affiancate nella zona di chiusura, dopo i limiti, entrambe target="_top" anche dentro l'iframe del sito; nessun incorporamento di Cal.com o WhatsApp in pagina; nessun'altra modifica a motore, testi approvati o design; bottone di stampa, dove esiste, invariato; mai «gratuita» / «free valuation»; testo WhatsApp generico che nomina solo la utility, mai risposte, esiti o dati inseriti. A fine lavoro: suite di test completa del progetto, commit, push sul repository pubblico esistente, nuovo indirizzo GitHack rawcdn con HASH COMPLETO, aggiornamento di REGISTRO-URL.md e REGISTRO-MANUTENZIONE.md in ~/workspace/utility-progetti-2026/, e consegna con file modificati, esito test, crediti consumati, hash e nuovo indirizzo. Tetto crediti: 500 per questo progetto (300 per il Progetto 8); se superato, fermarsi e spiegare il blocco.

Intervento:
- Bottone 1: «Chiedi una valutazione riservata» → https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata (sostituisce il contatto generico attuale; il riferimento al sopralluogo con tecnico partner resta nel testo di contesto, non diventa un bottone)
- Bottone 2: «Scrivici su WhatsApp» → https://wa.me/390444525447?text=Buongiorno%2C%20ho%20usato%20lo%20strumento%20%C2%ABQuanto%20costa%20ristrutturare%3F%C2%BB%20sul%20vostro%20sito%20e%20vorrei%20parlarne.
- Nella stessa ripubblicazione, sempre: correzione «serve» → «servono» nel testo dei limiti (approvata da Marco il 27/12/2026).
- Solo se la Gazzetta conferma la proroga: aggiornare il solo blocco fiscale, 2027 da 36%/30% a 50%/36%; rieseguire i 21 test.

## Motion kit — nello stesso commit dei bottoni (decisione di Marco del 29/12/2026, unificazione del 30/12/2026)

Nello stesso commit dei bottoni Cal.com e WhatsApp applicare anche il motion kit `motion-kit.js` (JavaScript puro, nessuna CDN, nessuna richiesta esterna, nessun framework):
1. Incollare l'intero contenuto di `motion-kit.js`, senza modifiche, in un blocco `<script>` subito prima di `</body>`. Il contenuto del kit va passato alla CLI insieme a questa istruzione.
2. Nel blocco `<style>` aggiungere `:root { --ease-premium: cubic-bezier(0.22, 1, 0.36, 1); --ease-soft: cubic-bezier(0.33, 1, 0.68, 1); }` e applicare `var(--ease-premium)` alle transizioni già presenti su pulsanti, schede selezionabili e pannello dei risultati; dove un elemento interattivo non ha transizioni, aggiungere `transition: all .35s var(--ease-premium);` solo a pulsanti e schede. Questo vale anche per i due bottoni Cal.com e WhatsApp appena aggiunti.
3. Cifra da animare in questo progetto: il costo totale dei lavori. Nella funzione che aggiorna quella cifra, sostituire l'assegnazione diretta del testo con `GBMotion.animateNumber(elemento, valore, { format: <formatter già presente nella pagina> })`, usando sempre il formatter esistente della pagina: il valore finale mostrato deve essere identico, carattere per carattere, a quello attuale.
4. Vincoli motion: nessuna modifica a testi, dati, formule, layout o colori per effetto del motion kit; se `prefers-reduced-motion` è attivo, il kit imposta subito il valore finale senza animazione (già previsto nel codice).
5. Verifica aggiuntiva prima del commit: ricalcolare un caso noto, controllare che la cifra finale coincida con quella della versione precedente e che la cifra scorra e si fermi sul valore esatto.
Un solo commit per repository, con bottoni e motion kit insieme.
