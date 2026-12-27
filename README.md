# Quanto costa ristrutturare?

Utility di Giuliato&Battistin: stima di massima, IVA compresa, del costo dei lavori di ristrutturazione, sui prezzi del Prezzario regionale del Veneto. Pagina HTML statica, calcolo interamente nel browser, nessun dato raccolto.

I prezzi **non si aggiornano da soli**: a ogni nuova edizione regionale del Prezzario, e comunque ogni gennaio, si esegue la verifica descritta sotto e si pubblica una nuova versione.

- `node build.mjs` → `quanto-costa-ristrutturare.html` (file unico)
- `node --test tests/` → suite completa
- `node tools/aggiorna-prezzario.mjs --verifica <Elenco prezzi .ods>` → rapporto sulla nuova edizione, senza scrivere nulla (`--applica`: non ancora attiva)
- `node tools/passaggi.mjs` → `CASI-S2-CLI.md`, passaggi dei casi di prova
- `node verifica/cdp.mjs` → controlli a schermo, in stampa e in iframe (Chrome)

Fonti e decisioni: `FONTI.md`. Specifica: `SPEC-CLI.md`. Origine: fork del Progetto 6 «Vendere ora o dopo i lavori?».
