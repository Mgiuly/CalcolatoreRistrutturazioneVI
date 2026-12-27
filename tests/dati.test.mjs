import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
// Il confronto con il Progetto 6 richiede la cartella 06-vendere-dopo-lavori accanto a questa; altrimenti è saltato.
const C6 = new URL('../../06-vendere-dopo-lavori/src/', import.meta.url);
const CON_P6 = existsSync(new URL('dati.js', C6));
const P6 = CON_P6 ? await import(new URL('dati.js', C6)) : null;
const P6C = CON_P6 ? await import(new URL('calcolo.js', C6)) : null;
import * as D from '../src/dati.js';
import { indiceOds } from '../tools/prezzario-ods.mjs';

test('composizioni identiche al Progetto 6', { skip: !CON_P6 && 'Progetto 6 assente' }, () => {
  assert.deepEqual(D.LAVORI, P6.LAVORI);
  assert.equal(D.FACCIATA_PROPOSTA, P6.FACCIATA_PROPOSTA);
  assert.deepEqual(D.IVA, P6.IVA); assert.deepEqual(D.ACCESSORI, P6.ACCESSORI);
  for (const [c, [, um, p]] of Object.entries(P6.VOCI)) assert.deepEqual([D.VOCI[c].um, D.VOCI[c].prezzo], [um, p], c);
});
test('ogni prezzo coincide con il file .ods regionale', () => {
  const { titolo, idx } = indiceOds(D.EDIZIONE.file);
  assert.equal(titolo, 'Prezzario ' + D.EDIZIONE.edizione);
  for (const [c, v] of Object.entries(D.VOCI)) { assert.equal(Number(idx[c].p), v.prezzo, c); assert.equal(idx[c].um, v.um, c); }
});
test('ogni codice usato nelle composizioni esiste in VOCI', () => {
  for (const l of Object.values(D.LAVORI)) for (const r of l.righe) for (const c of r.v) assert.ok(D.VOCI[c], c);
});
test('blocco fiscale separato dai prezzi', () => {
  assert.equal(D.FISCALE.tetto, 96000); assert.equal(D.FISCALE.rate, 10);
  assert.deepEqual([D.FISCALE.aliquote[2026].principale, D.FISCALE.aliquote[2026].altro], [0.5, 0.36]);
  assert.deepEqual([D.FISCALE.aliquote[2027].principale, D.FISCALE.aliquote[2027].altro], [0.36, 0.30]);
});
