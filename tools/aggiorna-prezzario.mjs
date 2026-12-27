// tools/aggiorna-prezzario.mjs — verifica (e, dopo approvazione, applicazione) di una nuova edizione del
// Prezzario regionale del Veneto sul file .ods «Elenco prezzi» fornito da chi aggiorna. Non scarica nulla.
//
//   node tools/aggiorna-prezzario.mjs --verifica <file.ods>   rapporto, nessuna scrittura
//   node tools/aggiorna-prezzario.mjs --applica  <file.ods>   non ancora attiva (SPEC §3.3, dopo la S2)
//
// Soglie (SPEC §3.3), segnalazioni e non blocchi: voce oltre ±15%; totale di una composizione oltre ±10%
// (su un alloggio di riferimento, vedi RIFERIMENTO); voce delle composizioni assente; codice riutilizzato
// con descrizione diversa. Il prefisso d'edizione dei codici (VEN26-, VEN27-…) è riconosciuto dal file.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { indiceOds } from './prezzario-ods.mjs';
import { calcola } from '../src/calcolo.js';

export const SOGLIE = { voce: 0.15, composizione: 0.10 };
// Alloggio di riferimento per il confronto dei totali a corpo: 100 m², quantità automatiche.
export const RIFERIMENTO = { m2: 100 };

const RE_PREF = /^([A-Z]+\d{2})-(.+)$/;
export const separa = (c) => { const m = RE_PREF.exec(c); return m ? { prefisso: m[1], resto: m[2] } : { prefisso: '', resto: c }; };
const norma = (s) => String(s ?? '').normalize('NFKC').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim().toUpperCase();

export function prefissoPrevalente(idx) {
  const n = {};
  for (const c of Object.keys(idx)) { const p = separa(c).prefisso; if (p) n[p] = (n[p] ?? 0) + 1; }
  const [p] = Object.entries(n).sort((a, b) => b[1] - a[1])[0] ?? [''];
  return p;
}

// Nucleo puro, testabile senza file: D = modulo dati.js; nuovo = { titolo, idx }; vecchioIdx facoltativo (intero file precedente).
export function verifica(D, nuovo, vecchioIdx = null) {
  const ed = D.EDIZIONE; const pNuovo = prefissoPrevalente(nuovo.idx);
  const annoNuovo = Number((/(\d{4})/.exec(nuovo.titolo) ?? [])[1]);
  const R = { edizioneCorrente: { edizione: ed.edizione, dgr: ed.dgr, prefisso: ed.prefissoCodici.replace(/-$/, '') },
    edizioneRilevata: { titolo: nuovo.titolo, anno: annoNuovo || null, prefisso: pNuovo, codici: Object.keys(nuovo.idx).length },
    segnalazioni: [], voci: [], composizioni: [], nuoveVoci: null, mancantiNelFile: null };
  const segnala = (tipo, testo) => R.segnalazioni.push({ tipo, testo });
  if (!annoNuovo) segnala('edizione', `anno non leggibile dal titolo del file («${nuovo.titolo}»)`);
  else if (annoNuovo <= ed.edizione) segnala('edizione', `il file è l'edizione ${annoNuovo}: non più recente della corrente (${ed.edizione})`);
  if (!pNuovo) segnala('formato', 'prefisso d’edizione dei codici non riconosciuto');

  // indice del nuovo file per codice senza prefisso, e per descrizione (per i codici cambiati)
  const perResto = new Map(); const perDescr = new Map();
  for (const [c, v] of Object.entries(nuovo.idx)) {
    const s = separa(c); if (s.prefisso !== pNuovo || v.p === '') continue;
    perResto.set(s.resto, { codice: c, ...v });
    const k = norma(v.d) + '|' + v.um; perDescr.set(k, [...(perDescr.get(k) ?? []), c]);
  }
  const mappa = {}; // codice corrente -> prezzo nuovo (per i totali a corpo)
  for (const [c, v] of Object.entries(D.VOCI)) {
    const { resto } = separa(c); const x = perResto.get(resto);
    const riga = { codice: c, resto, um: v.um, prezzo: v.prezzo };
    if (!x) {
      // candidati solo nello stesso capitolo (prime due parti del codice): esclude i prezzi elementari omonimi (PR-…)
      const cap = resto.split('.').slice(0, 2).join('.') + '.';
      const alt = (perDescr.get(norma(v.descrizionePrezzario) + '|' + v.um) ?? []).filter((x) => separa(x).resto.startsWith(cap));
      riga.esito = alt.length ? 'codice-cambiato' : 'mancante'; riga.candidati = alt;
      segnala(riga.esito, alt.length ? `${c}: assente come ${pNuovo}-${resto}; stessa descrizione in ${alt.join(', ')}`
        : `${c}: voce delle composizioni assente nella nuova edizione`);
    } else {
      riga.codiceNuovo = x.codice; riga.prezzoNuovo = Number(x.p); riga.umNuova = x.um;
      riga.variazione = riga.prezzoNuovo / v.prezzo - 1;
      riga.esito = 'confrontata';
      if (norma(x.d) !== norma(v.descrizionePrezzario)) { riga.esito = 'descrizione-diversa';
        segnala('codice-riutilizzato', `${x.codice}: descrizione diversa («${x.d}» invece di «${v.descrizionePrezzario}»)`); }
      if (x.um !== v.um) segnala('unita', `${x.codice}: unità ${x.um} invece di ${v.um}`);
      if (Math.abs(riga.variazione) > SOGLIE.voce) segnala('variazione-voce', `${x.codice}: ${pc(riga.variazione)} (${v.prezzo} → ${riga.prezzoNuovo})`);
      mappa[c] = riga.prezzoNuovo;
    }
    R.voci.push(riga);
  }
  // totali a corpo sull'alloggio di riferimento, solo se tutte le voci del lavoro sono state trovate
  const Dn = { ...D, VOCI: Object.fromEntries(Object.entries(D.VOCI).map(([c, v]) => [c, { ...v, prezzo: mappa[c] ?? v.prezzo }])) };
  for (const k of Object.keys(D.LAVORI)) {
    const codici = D.LAVORI[k].righe.flatMap((r) => r.v);
    const completo = codici.every((c) => c in mappa);
    const a = calcola({ m2: RIFERIMENTO.m2, lavori: [k] }, D).lavori;
    const r = { lavoro: k, prima: a, completo };
    if (completo) {
      const b = calcola({ m2: RIFERIMENTO.m2, lavori: [k] }, Dn).lavori; r.dopo = b; r.variazione = [b[0] / a[0] - 1, b[1] / a[1] - 1];
      if (r.variazione.some((x) => Math.abs(x) > SOGLIE.composizione))
        segnala('variazione-composizione', `${k}: ${pc(r.variazione[0])} / ${pc(r.variazione[1])} (min / max, ${RIFERIMENTO.m2} m²)`);
    }
    R.composizioni.push(r);
  }
  if (vecchioIdx) {
    const pV = prefissoPrevalente(vecchioIdx);
    const restiV = new Set(Object.entries(vecchioIdx).filter(([c, v]) => separa(c).prefisso === pV && v.p !== '').map(([c]) => separa(c).resto));
    const restiN = new Set(perResto.keys());
    R.nuoveVoci = [...restiN].filter((r) => !restiV.has(r)).length;
    R.mancantiNelFile = [...restiV].filter((r) => !restiN.has(r)).length;
  }
  R.pulito = R.segnalazioni.length === 0;
  return R;
}

const pc = (x) => (x >= 0 ? '+' : '') + (x * 100).toFixed(2).replace('.', ',') + '%';

export function rapportoTesto(R) {
  const L = [];
  L.push(`Edizione corrente: ${R.edizioneCorrente.edizione} (${R.edizioneCorrente.dgr}), prefisso ${R.edizioneCorrente.prefisso}`);
  L.push(`File fornito: «${R.edizioneRilevata.titolo}», anno ${R.edizioneRilevata.anno ?? '?'}, prefisso ${R.edizioneRilevata.prefisso || '?'}, ${R.edizioneRilevata.codici} codici`);
  const n = (e) => R.voci.filter((v) => v.esito === e).length;
  L.push(`Voci delle composizioni: ${R.voci.length}; confrontate ${n('confrontata') + n('descrizione-diversa')}; mancanti ${n('mancante')}; codice cambiato ${n('codice-cambiato')}; descrizione diversa ${n('descrizione-diversa')}`);
  if (R.nuoveVoci !== null) L.push(`Intero elenco rispetto all'edizione corrente: ${R.nuoveVoci} voci nuove, ${R.mancantiNelFile} voci non più presenti`);
  L.push('', 'Voce | prezzo corrente | prezzo nuovo | variazione');
  for (const v of R.voci) L.push(`${v.codice} | ${v.prezzo} | ${v.prezzoNuovo ?? '—'} | ${v.variazione === undefined ? v.esito : pc(v.variazione)}`);
  L.push('', `Composizioni, lavori IVA esclusa su ${RIFERIMENTO.m2} m² (min / max)`);
  for (const c of R.composizioni) L.push(`${c.lavoro}: ${c.prima.join(' / ')} → ${c.completo ? c.dopo.join(' / ') + ` (${pc(c.variazione[0])} / ${pc(c.variazione[1])})` : 'non confrontabile: voci mancanti'}`);
  L.push('', R.pulito ? 'Esito: rapporto pulito, nessuna segnalazione.' : `Esito: ${R.segnalazioni.length} segnalazioni, da riscontrare (Muse) e approvare (Marco):`);
  for (const s of R.segnalazioni) L.push(`- [${s.tipo}] ${s.testo}`);
  return L.join('\n');
}

async function main(argv) {
  const [modo, file] = argv;
  if (modo === '--applica') { console.error('--applica non è ancora attiva: arriva dopo il riscontro della S2 (SPEC §3.3).'); process.exit(2); }
  if (modo !== '--verifica' || !file) { console.error('uso: node tools/aggiorna-prezzario.mjs --verifica <Elenco prezzi .ods>'); process.exit(2); }
  const D = await import('../src/dati.js');
  const nuovo = indiceOds(file);
  const vecchio = fs.existsSync(D.EDIZIONE.file) ? indiceOds(D.EDIZIONE.file).idx : null;
  console.log(rapportoTesto(verifica(D, nuovo, vecchio)));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
