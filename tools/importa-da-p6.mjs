// tools/importa-da-p6.mjs — S1: genera src/dati.js importando VOCI e LAVORI dal modulo del Progetto 6,
// senza ritrascrizione. Controlla ogni prezzo sul file .ods regionale. Usato una volta; resta come prova.
import fs from 'node:fs';
import * as P6 from '../../06-vendere-dopo-lavori/src/dati.js';
import { indiceOds } from './prezzario-ods.mjs';

const ODS = 'fonti/prezzario/elenco-2026.ods';
const { titolo, idx } = indiceOds(ODS);
const OGGI = '2026-12-27';
const EDIZIONE = { edizione: 2026, titoloFile: titolo, dgr: 'DGR n. 486 del 09/06/2026 (BUR n. 75 del 12/06/2026)',
  inVigoreDal: '2026-07-01', fonte: 'Regione del Veneto, Prezzario regionale dei lavori pubblici, Elenco prezzi in formato aperto .ods',
  url: 'https://www.regione.veneto.it/web/lavori-pubblici/prezzario-regionale',
  file: ODS, prefissoCodici: 'VEN26-', dataVerifica: OGGI };

const VOCI = {};
for (const [c, [d, um, p]] of Object.entries(P6.VOCI)) {
  const x = idx[c];
  if (!x) throw new Error(`codice del Progetto 6 assente nel .ods: ${c}`);
  if (Number(x.p) !== p || x.um !== um) throw new Error(`prezzo o u.m. diversi dal .ods: ${c}`);
  VOCI[c] = { descrizione: d, descrizionePrezzario: x.d, um, prezzo: p };
}
const j = (o) => JSON.stringify(o, null, 2);
const out = `// src/dati.js — unico punto per prezzi, composizioni e regole fiscali (vedi FONTI.md).
// BOZZA S1, generata il ${OGGI} da tools/importa-da-p6.mjs: VOCI e LAVORI importati dal modulo
// src/dati.js del Progetto 6 (06-vendere-dopo-lavori), prezzi ricontrollati sul file .ods regionale.
// Nessun calcolo qui. Due blocchi con procedure distinte:
//   PREZZI  -> si aggiorna solo con tools/aggiorna-prezzario.mjs (S2); non tocca il blocco FISCALE.
//   FISCALE -> si aggiorna solo a mano su testo di legge in Gazzetta Ufficiale; non tocca i prezzi.
// Ipotesi marcate come nel Progetto 6: P-MUSE (quantità decise da Muse), P-CLI (composizioni approvate da Muse il 27/12/2026).

// <PREZZI:inizio>
export const EDIZIONE = ${j(EDIZIONE)};

// Riga obbligatoria in pagina e in stampa (SPEC §3.4).
export const RIGA_EDIZIONE = 'Prezzi: Prezzario regionale del Veneto, aggiornamento ' + EDIZIONE.edizione + ', DGR 486/2026';

export const NOTA_PREZZI = ${j(P6.PREZZARIO.nota)};

// Prezzi unitari (€, IVA esclusa), edizione EDIZIONE. Ogni codice è verificato sul file .ods.
export const VOCI = ${j(VOCI)};

// Composizioni e regole di quantità, identiche al Progetto 6 (vedi FONTI.md §2 per i punti aperti).
export const LAVORI = ${j(P6.LAVORI)};

export const FACCIATA_PROPOSTA = ${P6.FACCIATA_PROPOSTA};
// <PREZZI:fine>

// Ipotesi di catena, non prezzi: IVA e accessori (decisioni Muse/Marco del 27/12/2026, Progetto 6).
export const IVA = ${j(P6.IVA)};
export const ACCESSORI = ${j(P6.ACCESSORI)};
// Elenco «resta fuori» come pubblicato nel Progetto 6 (src/ui.js), da confrontare con SPEC §2.2: vedi FONTI.md §2.4.
export const ESCLUSIONI_P6 = ['arredo e elettrodomestici della cucina', 'eventuali opere strutturali',
  'parti comuni condominiali diverse dal cappotto', 'traslochi e affitto durante il cantiere', 'spese di vendita'];

// <FISCALE:inizio>
export const FISCALE = {
  dataVerifica: '${OGGI}',
  tetto: 96000,
  rate: 10,
  base: 'spesa IVA compresa',
  aliquote: {
    2026: { principale: 0.50, altro: 0.36, validita: 'spese sostenute nel 2026', stato: 'in vigore',
      fonte: 'art. 16 c. 1 D.L. 63/2013, testo modificato da L. 30/12/2025 n. 199, art. 1 c. 22 (GU n. 301 del 30/12/2025, S.O. n. 42)' },
    2027: { principale: 0.36, altro: 0.30, validita: 'spese sostenute nel 2027', stato: 'legge vigente al ${OGGI}',
      fonte: 'disciplina vigente al ${OGGI}; proroga 50%/36% nel ddl di bilancio 2027 (A.C. 3174-bis-A), approvato dalla Camera il 22/12/2026, non ancora legge',
      nota: 'Salvo proroga in approvazione.' },
  },
};
// <FISCALE:fine>
`;
fs.writeFileSync('src/dati.js', out);
console.log(`scritto src/dati.js: ${Object.keys(VOCI).length} voci, ${Object.keys(P6.LAVORI).length} lavori, tutte verificate sul .ods`);
