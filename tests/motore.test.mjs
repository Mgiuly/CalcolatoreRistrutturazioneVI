import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
// Il confronto con il Progetto 6 richiede la cartella 06-vendere-dopo-lavori accanto a questa; altrimenti è saltato.
const C6 = new URL('../../06-vendere-dopo-lavori/src/', import.meta.url);
const CON_P6 = existsSync(new URL('dati.js', C6));
const P6 = CON_P6 ? await import(new URL('dati.js', C6)) : null;
const P6C = CON_P6 ? await import(new URL('calcolo.js', C6)) : null;
import fs from 'node:fs';
import * as D from '../src/dati.js';
import { calcola, quantitaEffettive } from '../src/calcolo.js';
import { CASI } from './casi.mjs';

const valori = (r) => ({ lavori: r.lavori, accessori: r.accessori, imponibile: r.imponibile, iva: r.iva, totale: r.totale,
  ...(r.detrazione ? { detrazione: r.detrazione.detrazione, rata: r.detrazione.rata, netto: r.detrazione.netto } : {}) });

for (const [id, c] of Object.entries(CASI)) {
  test(`caso ${id}${c.scartoNoto ? ' (scarto noto di 1 centesimo, vedi CASI-S2-CLI.md)' : ''}`, () => {
    const v = valori(calcola(c.input, D));
    for (const [k, att] of Object.entries(c.attese)) for (let i = 0; i < 2; i++) {
      const diff = Math.abs(v[k][i] - att[i]);
      if (c.scartoNoto) assert.ok(diff <= 0.011, `${id} ${k}[${i}]: ${v[k][i]} contro ${att[i]}`);
      else assert.equal(v[k][i], att[i], `${id} ${k}[${i}]`);
    }
  });
}

test('costo lavori identico al Progetto 6 a parità di input (bagni in automatico), molte superfici e combinazioni', { skip: !CON_P6 && 'Progetto 6 assente' }, () => {
  const { costoLavori, numeroBagni } = P6C;
  const chiavi = Object.keys(D.LAVORI);
  for (const m2 of [30, 45, 60, 79.5, 80, 90, 90.5, 110, 137, 190, 250]) {
    for (let mask = 1; mask < 1 << chiavi.length; mask += 7) {
      const lav = chiavi.filter((_, i) => mask & (1 << i));
      const f = calcola({ m2, lavori: lav }, D);
      const p = costoLavori(lav, m2, P6, P6.FACCIATA_PROPOSTA * m2);
      for (const k of ['lavori', 'accessori', 'imponibile', 'iva', 'totale']) assert.deepEqual(f[k], p[k], `${m2} m² ${lav} ${k}`);
      assert.equal(f.quantita.q.bagni, numeroBagni(m2));
    }
  }
});

test('regola termico ereditata dal Progetto 6: 115 m² = 11,5 kW di radiatori e 12 valvole', () => {
  const t = calcola({ m2: 115, lavori: ['termici'] }, D).dettaglio[0].righe;
  assert.deepEqual(t.map((r) => r.quantita), [1, 11.5, 12]);
});

test('pavimenti del caso b-bis (161,5 m²): somma di righe al centesimo = 16.670,04', () => {
  assert.equal(calcola({ m2: 190, lavori: ['pavimenti'] }, D).dettaglio[0].lavori[0], 16670.04);
});

test('bagni: automatici dalla superficie, la scelta manuale prevale', () => {
  assert.equal(quantitaEffettive(90, {}, D).q.bagni, 1);
  assert.equal(quantitaEffettive(91, {}, D).q.bagni, 2);
  assert.equal(quantitaEffettive(200, { bagni: 1 }, D).q.bagni, 1);
  assert.equal(quantitaEffettive(50, { bagni: 3 }, D).q.bagni, 3);
  assert.throws(() => quantitaEffettive(50, { bagni: 4 }, D));
});

test('dettagli: sostituiscono le quantità automatiche; senza dettagli si torna al riferimento', () => {
  const q = quantitaEffettive(110, { finestre: 6, m2Pavimenti: 70, m2Tinteggiatura: 250, m2Facciata: 90 }, D).q;
  assert.deepEqual([q.finestre, q.m2Serramenti, q.m2Pavimenti, q.m2Tinteggiatura, q.m2Facciata], [6, 6 * 1.8, 70, 250, 90]);
  assert.equal(quantitaEffettive(110, { m2Serramenti: 12 }, D).q.m2Serramenti, 12);
  assert.deepEqual(calcola({ m2: 110, lavori: ['serramenti'], dettagli: {} }, D).totale, CASI.F4rif.attese.totale);
});

test('input non validi: nessun numero', () => {
  for (const m2 of [0, -5, NaN, undefined, '80']) assert.equal(calcola({ m2, lavori: ['bagno'] }, D).stato, 'superficie-non-valida');
  assert.equal(calcola({ m2: 80, lavori: [] }, D).stato, 'nessun-lavoro');
});

test('detrazione: aliquote per anno e casa, tetto per lato, mai sommata al lordo', () => {
  const r = calcola({ m2: 80, lavori: ['bagno'], detrazione: { anno: 2027, principale: false } }, D);
  assert.equal(r.detrazione.aliquota, 0.30); assert.equal(r.detrazione.nota, 'Salvo proroga in approvazione.');
  assert.deepEqual(r.totale, [5028.02, 7018.20]);
  assert.equal(calcola({ m2: 80, lavori: ['bagno'], detrazione: { anno: 2027, principale: true } }, D).detrazione.aliquota, 0.36);
  assert.throws(() => calcola({ m2: 80, lavori: ['bagno'], detrazione: { anno: 2028, principale: true } }, D));
});

test('nessun prezzo, aliquota o soglia scritti in calcolo.js', () => {
  const src = fs.readFileSync('src/calcolo.js', 'utf8').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
  for (const n of ['0.1', '0.85', '2.6', '1.2', '1.8', '96000', '0.5', '0.36', '0.3', '90', '12']) assert.ok(!new RegExp(`[^\\w.]${n.replace('.', '\\.')}(?![\\d])`).test(src), n);
});
