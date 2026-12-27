import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../src/dati.js';
import { indiceOds } from '../tools/prezzario-ods.mjs';
import { verifica, prefissoPrevalente } from '../tools/aggiorna-prezzario.mjs';

const corrente = indiceOds(D.EDIZIONE.file);

test('stessa edizione: nessuna variazione, segnalata solo come non più recente', () => {
  const R = verifica(D, corrente, corrente.idx);
  assert.equal(R.edizioneRilevata.prefisso, 'VEN26');
  assert.ok(R.voci.every((v) => v.esito === 'confrontata' && v.variazione === 0));
  assert.deepEqual(R.segnalazioni.map((s) => s.tipo), ['edizione']);
  assert.deepEqual([R.nuoveVoci, R.mancantiNelFile], [0, 0]);
});

test('edizione VEN27 simulata: prefisso riconosciuto e ogni anomalia segnalata', () => {
  const idx = {};
  for (const [c, v] of Object.entries(corrente.idx)) idx[c.replace(/^VEN26-/, 'VEN27-')] = { ...v };
  const p = (c) => 'VEN27-' + c.slice(6);
  idx[p('VEN26-01.28.05.a')].p = String(21.53 * 1.20);             // +20% voce, e tinteggiatura +10% oltre soglia
  idx[p('VEN26-11.03.30.01')].p = String(177.28 * 1.05);           // +5%: nessuna segnalazione
  const sposta = idx[p('VEN26-01.05.26.a')]; delete idx[p('VEN26-01.05.26.a')]; idx['VEN27-01.05.26.z'] = sposta; // codice cambiato
  delete idx[p('VEN26-11.02.03.01')];                               // voce mancante
  idx[p('VEN26-10.01.56.02')].d = 'ALTRA COSA';                      // codice riutilizzato
  idx['VEN27-99.99.99.99'] = { d: 'VOCE NUOVA', um: 'cad', p: '1', long: '' };
  const R = verifica(D, { titolo: 'Prezzario 2027', idx }, corrente.idx);
  assert.equal(prefissoPrevalente(idx), 'VEN27');
  const tipi = R.segnalazioni.map((s) => s.tipo).sort();
  assert.deepEqual(tipi, ['codice-cambiato', 'codice-riutilizzato', 'mancante', 'variazione-composizione', 'variazione-voce'].sort());
  assert.ok(R.segnalazioni.find((s) => s.tipo === 'variazione-composizione').testo.startsWith('tinteggiatura'));
  assert.deepEqual(R.voci.find((v) => v.codice === 'VEN26-01.05.26.a').candidati, ['VEN27-01.05.26.z']);
  assert.equal(R.nuoveVoci, 2); assert.equal(R.mancantiNelFile, 2);
  assert.equal(R.pulito, false);
});

test('nessuna scrittura in modalità --verifica', async () => {
  const fs = await import('node:fs');
  const prima = fs.readFileSync('src/dati.js', 'utf8');
  verifica(D, corrente, corrente.idx);
  assert.equal(fs.readFileSync('src/dati.js', 'utf8'), prima);
});
