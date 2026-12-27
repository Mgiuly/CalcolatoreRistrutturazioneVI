// Scrive CASI-S2-CLI.md: passaggi del motore sui casi di Muse, riga per riga, e confronto con le attese.
import fs from 'node:fs';
import * as D from '../src/dati.js';
import { calcola } from '../src/calcolo.js';
import { CASI } from '../tests/casi.mjs';
const e = (x) => x.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });
const q = (x) => x.toLocaleString('it-IT', { maximumFractionDigits: 4 });
const L = ['# CASI-S2-CLI — passaggi del motore sui casi di Muse', '',
  `Regola definitiva (Muse, 27/12/2026): ogni riga di composizione arrotondata al centesimo prima della somma, come nel Progetto 6. Attese F2 e F5 corrette in CASI-S2.md. Generato da \`node tools/passaggi.mjs\`. ${D.RIGA_EDIZIONE}. Importi in euro, al centesimo; regole di arrotondamento in testa a \`src/calcolo.js\`.`, ''];
for (const [id, c] of Object.entries(CASI)) {
  const r = calcola(c.input, D); const Q = r.quantita;
  L.push(`## ${id} — ${c.input.m2} m², ${c.input.lavori.join(', ')}${c.input.dettagli ? `, dettagli ${JSON.stringify(c.input.dettagli)}` : ''}`, '',
    `Quantità: bagni ${Q.q.bagni}${Q.manuali.includes('bagni') ? ' (manuale; automatico ' + Q.auto.bagni + ')' : ' (automatico)'}; finestre ${Q.q.finestre}, ${q(Q.q.m2Serramenti)} m²; pavimenti ${q(Q.q.m2Pavimenti)} m²; tinteggiatura ${q(Q.q.m2Tinteggiatura)} m²; facciata ${q(Q.q.m2Facciata)} m².`, '',
    '| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |', '|---|---|---|---:|---|---:|---:|');
  for (const l of r.dettaglio) {
    for (const x of l.righe) L.push(`| ${l.lavoro} | ${x.codici[0] === x.codici[1] ? x.codici[0] : x.codici.join(' / ')} | ${x.um} | ${q(x.quantita)} | ${e(x.prezzo[0])} / ${e(x.prezzo[1])} | ${e(x.importo[0])} | ${e(x.importo[1])} |`);
    L.push(`| **${l.lavoro}, totale** | | | | | **${e(l.lavori[0])}** | **${e(l.lavori[1])}** |`);
  }
  const v = { lavori: r.lavori, accessori: r.accessori, imponibile: r.imponibile, iva: r.iva, totale: r.totale,
    ...(r.detrazione ? { detrazione: r.detrazione.detrazione, rata: r.detrazione.rata, netto: r.detrazione.netto } : {}) };
  L.push('', '| Passaggio | Motore min | Motore max | Muse min | Muse max | Esito |', '|---|---:|---:|---:|---:|---|');
  for (const [k, m] of Object.entries(v)) {
    const a = c.attese[k];
    const es = !a ? '—' : (m[0] === a[0] && m[1] === a[1]) ? 'uguale' : `scarto ${e(m[0] - a[0])} / ${e(m[1] - a[1])}`;
    L.push(`| ${k} | ${e(m[0])} | ${e(m[1])} | ${a ? e(a[0]) : '—'} | ${a ? e(a[1]) : '—'} | ${es} |`);
  }
  if (r.detrazione) L.push('', `Detrazione: anno ${r.detrazione.anno}, ${r.detrazione.principale ? 'abitazione principale' : 'altri casi'}, aliquota ${r.detrazione.aliquota * 100}%; tetto superato min/max: ${r.detrazione.tettoSuperato.join(' / ')}.`);
  L.push('');
}
fs.writeFileSync('CASI-S2-CLI.md', L.join('\n'));
console.log('scritto CASI-S2-CLI.md');
