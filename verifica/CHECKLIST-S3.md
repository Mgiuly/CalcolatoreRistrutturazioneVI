# Sosta S3 — controlli dell'interfaccia (27/12/2026)

File: `src/pagina.html`, `src/ui.js`, `src/stile-comune.css` (dal Progetto 6, invariato), `src/stile.css`, compilati da `node build.mjs` in `quanto-costa-ristrutturare.html`.
Controlli automatici: `node verifica/cdp.mjs` (Chrome headless via DevTools Protocol); esiti in `verifica/s3/rapporto-console.json`, schermate e PDF in `verifica/s3/`.
Stato di prova: 110 m², tutti i lavori, 9 finestre corrette a mano, Dettagli e Detrazione aperti (2027, abitazione principale).

## Checklist pre-consegna UI/UX Pro Max, voce per voce

| Voce | Esito | Come è stato verificato |
|---|---|---|
| Icone SVG, niente emoji | OK | 8 icone SVG inline, viewBox 24, tratto 1,75, `aria-hidden`; nessuna emoji nel file |
| `cursor-pointer` su ogni cliccabile | OK | Controllo su caselle, radio, pulsanti, `summary`, link, schede delle spunte: 0 elementi senza `pointer` |
| Contrasto ≥ 4,5:1 | OK dopo una correzione | 19 coppie calcolate (`verifica/s3/contrasto.txt`). Il segnaposto dei campi era a 4,46:1: portato a 5,36:1. Accento #32D296 usato solo su #0D1F31 (8,58:1); sul foglio bianco solo #0F766E (5,47:1) e testi scuri |
| Fuoco visibile da tastiera | OK | 16 pressioni di Tab: superficie, 8 spunte, Dettagli, Detrazione, tutte con fuoco visibile (anello menta sulla scheda della spunta) |
| Spunte vere e azionabili | OK | `input type=checkbox` dentro `label`; lo Spazio sulla spunta «bagno» la attiva |
| Errori testuali accanto al campo | OK | Superficie −4: «Scrivi una superficie maggiore di zero, in metri quadri.» sotto il campo, `role=alert`, `aria-invalid`; nessun importo mostrato. Stesso schema nei Dettagli |
| `prefers-reduced-motion` | OK dopo una correzione | Con l'impostazione attiva: 0 transizioni o animazioni (all'inizio restavano quelle dei bordi dei campi, ora azzerate) |
| 375 px | OK | Spunte su 1 colonna, nessun testo tagliato o fuori pagina, nessuna tabella con scorrimento, forchetta senza cifra separata dalla valuta (`pagina-375.png`) |
| 768 px | OK | Spunte su 2 colonne, 0 tagli (`pagina-768.png`) |
| 1024 px | OK | Spunte su 3 colonne, 0 tagli (`pagina-1024.png`) |
| 1440 px | OK | Contenitore 960 px, 0 tagli (`pagina-1440.png`) |
| Parole lunghe | OK | «ristrutturazione» (titolo, testo dei limiti) e «Tinteggiare tutta la casa», «Riscaldamento a pompa di calore» vanno a capo fra parole a tutte le larghezze; tolta la sillabazione automatica |
| Stampa | OK dopo una correzione | A4, 2 pagine (`stampa.pdf`, `stampa-2pagine.png`): data, riga dell'edizione, superficie e quantità corrette a mano, lavori con quantità, forchetta, catena, incluso e fuori, detrazione con anno e aliquota, limiti per intero, contatti. Prima i contatti finivano da soli su una terza pagina |

## Integrazione nell'iframe

- Pagina ospite di prova `verifica/ospite.html` (larghezza 768): `embedded` su `<html>`; eyebrow e H1 `display:none`.
- `postMessage({source:'gb-calcolatore', type:'height', height})`: 1326 all'apertura, 3277 dopo aver spuntato i lavori; l'ospite ha ridimensionato l'iframe a 3277 px, uguale all'altezza del corpo. Il link di contatto si apre con `target="_top"`, fuori dall'iframe.

## Comportamento (SPEC §4)

- Senza superficie: «Inserisci la superficie della casa in metri quadri per vedere la stima.» Senza lavori: «Scegli almeno un lavoro per vedere quanto mettere a budget.» Mai uno zero.
- Risultato aggiornato a ogni modifica, nessun pulsante di invio; nessun dato salvato, inviato o tracciato (nessuno script esterno; solo i font Google, come nelle utility pubblicate).
- Caso F1 a schermo: 5.028 € – 7.018 €; detrazione 2026 al 50%: 2.514 € – 3.509 €, rata 251 € – 351 € (motore: 5.028,02 – 7.018,20).
- Bagni: 3 scelti a mano restano 3 portando la superficie a 150 m² (suggerimento: «in automatico sarebbero 2»); «Torna ai valori automatici» ripristina 2.
- Lessico controllato dalla build su tutto il file: nessuna occorrenza di «gratuit», «conviene», «risparm», «sconto», «provvigion», «aggiornamento automatico», «tempo reale».

## Non applicato, con motivo

- Due pulsanti di contatto distinti (valutazione e sopralluogo): l'agenzia ha una sola pagina contatti (`giuliatobattistin.it/it/contatti`, la stessa delle utility pubblicate). Un solo pulsante, con le due richieste nel testo.
- Le schede della detrazione in stampa vanno a capo dentro la forchetta («26.213 € – / 34.560 €»): cifra e valuta restano unite. Lasciato così per non ridurre il corpo del testo.
