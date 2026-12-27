// src/calcolo.js — funzioni pure. Nessun prezzo, aliquota o coefficiente è scritto qui: tutto arriva da dati.js.
//
// Arrotondamento (regola del Progetto 6, invariata):
//  - quantità: m² × coefficiente senza arrotondamento, salvo il «per eccesso» dichiarato (finestre, valvole);
//  - ogni riga: quantità × prezzo unitario, arrotondata al centesimo; totale per lavoro e somma lavori al centesimo;
//  - catena passo-passo, per lato: accessori = lavori × 10% al centesimo; imponibile = lavori + accessori;
//    IVA = imponibile × 10% al centesimo; totale = imponibile + IVA. Mai la moltiplicazione diretta per 1,21;
//  - detrazione: min(totale IVA compresa, tetto) × aliquota al centesimo, per lato; rata = detrazione / 10 al centesimo;
//  - al centesimo = metà per eccesso in valore assoluto;
//  - in visualizzazione (S3): arrotondamento all'euro con Math.round, solo sul valore mostrato.
//    I test lavorano sui valori al centesimo.
// Forchette: il lato minimo usa solo i prezzi minimi, il lato massimo solo i massimi; nessun mescolamento.

// toFixed(6) toglie l'errore di rappresentazione binaria (es. 5028,025 × 100 = 502802,49999…).
export const c2 = (x) => { const s = x < 0 ? -1 : 1; const v = Math.round(Number((Math.abs(x) * 100).toFixed(6))) / 100; return v === 0 ? 0 : s * v; };

const pos = (x) => typeof x === 'number' && Number.isFinite(x) && x > 0;

export function bagniAutomatici(m2, D) { const b = D.QUANTITA.bagni; return m2 <= b.soglia ? b.fino : b.oltre; }
export function finestreAutomatiche(m2, D) { return Math.ceil(m2 / D.QUANTITA.m2PerFinestra); }

// Quantità effettive: automatiche dalla superficie, sostituite da quelle del livello «Dettagli» quando date.
// dettagli = { bagni, finestre, m2Serramenti, m2Pavimenti, m2Tinteggiatura, m2Facciata } (tutti facoltativi)
export function quantitaEffettive(m2, dettagli, D) {
  const d = dettagli ?? {};
  const m2Finestra = D.LAVORI.serramenti.righe[0].q.m2;
  const auto = { bagni: bagniAutomatici(m2, D), finestre: finestreAutomatiche(m2, D) };
  auto.m2Serramenti = auto.finestre * m2Finestra;
  auto.m2Pavimenti = D.LAVORI.pavimenti.righe[0].q.k * m2;
  auto.m2Tinteggiatura = D.LAVORI.tinteggiatura.righe[0].q.k * m2;
  auto.m2Facciata = D.FACCIATA_PROPOSTA * m2;
  if (d.bagni !== undefined && d.bagni !== null && !D.QUANTITA.bagni.scelte.includes(d.bagni)) throw new Error('numero di bagni non previsto');
  const q = { bagni: d.bagni ?? auto.bagni, finestre: pos(d.finestre) ? d.finestre : auto.finestre };
  q.m2Serramenti = pos(d.m2Serramenti) ? d.m2Serramenti : pos(d.finestre) ? q.finestre * m2Finestra : auto.m2Serramenti;
  for (const k of ['m2Pavimenti', 'm2Tinteggiatura', 'm2Facciata']) q[k] = pos(d[k]) ? d[k] : auto[k];
  const manuali = Object.keys(auto).filter((k) => q[k] !== auto[k]);
  return { auto, q, manuali };
}

// Quantità di una riga. Le regole «al m²» del lavoro sostituito dai dettagli usano la superficie dichiarata.
function quantitaRiga(chiave, r, m2, Q) {
  const t = r.q.tipo;
  if (t === 'fisso') return r.q.n;
  if (t === 'perBagno') return r.q.n * Q.bagni;
  if (t === 'finestre') return Q.m2Serramenti;
  if (t === 'facciata') return Q.m2Facciata;
  if (t === 'perM2' && chiave === 'pavimenti') return Q.m2Pavimenti;
  if (t === 'perM2' && chiave === 'tinteggiatura') return Q.m2Tinteggiatura;
  if (t === 'perM2') return r.q.k * m2;
  if (t === 'perM2Ceil') return Math.ceil(r.q.k * m2);
  throw new Error(`quantità sconosciuta: ${t}`);
}

export function catena(lavori, D) {
  const accessori = [c2(lavori[0] * D.ACCESSORI.aliquota), c2(lavori[1] * D.ACCESSORI.aliquota)];
  const imponibile = [c2(lavori[0] + accessori[0]), c2(lavori[1] + accessori[1])];
  const iva = [c2(imponibile[0] * D.IVA.aliquota), c2(imponibile[1] * D.IVA.aliquota)];
  return { lavori, accessori, imponibile, iva, totale: [c2(imponibile[0] + iva[0]), c2(imponibile[1] + iva[1])] };
}

export function detrazioneLato(spesa, anno, principale, D) {
  const F = D.FISCALE; const a = F.aliquote[anno];
  if (!a) throw new Error(`anno di pagamento non previsto: ${anno}`);
  const aliquota = principale ? a.principale : a.altro;
  const totale = c2(Math.min(spesa, F.tetto) * aliquota);
  return { aliquota, tettoSuperato: spesa > F.tetto, totale, rata: c2(totale / F.rate) };
}

export function detrazione(totale, anno, principale, D) {
  const lati = [detrazioneLato(totale[0], anno, principale, D), detrazioneLato(totale[1], anno, principale, D)];
  return { anno, principale, aliquota: lati[0].aliquota, nota: D.FISCALE.aliquote[anno].nota ?? null,
    tettoSuperato: [lati[0].tettoSuperato, lati[1].tettoSuperato], detrazione: [lati[0].totale, lati[1].totale],
    rata: [lati[0].rata, lati[1].rata], netto: [c2(totale[0] - lati[0].totale), c2(totale[1] - lati[1].totale)] };
}

// input = { m2, lavori: [chiavi di D.LAVORI], dettagli?, detrazione?: { anno, principale } }
export function calcola(input, D) {
  const { m2, lavori } = input;
  if (!pos(m2)) return { stato: 'superficie-non-valida' };
  if (!Array.isArray(lavori) || lavori.length === 0) return { stato: 'nessun-lavoro' };
  const QE = quantitaEffettive(m2, input.dettagli, D);
  const dettaglio = []; let sub = [0, 0];
  for (const chiave of Object.keys(D.LAVORI).filter((k) => lavori.includes(k))) {
    const lav = D.LAVORI[chiave];
    const righe = lav.righe.map((r) => {
      const q = quantitaRiga(chiave, r, m2, QE.q); const [cMin, cMax] = r.v;
      const p = [D.VOCI[cMin].prezzo, D.VOCI[cMax].prezzo];
      return { codici: [cMin, cMax], descrizione: r.nome ?? D.VOCI[cMin].descrizione, um: D.VOCI[cMin].um, quantita: q, prezzo: p,
        importo: [c2(q * p[0]), c2(q * p[1])] };
    });
    const tot = [c2(righe.reduce((s, r) => s + r.importo[0], 0)), c2(righe.reduce((s, r) => s + r.importo[1], 0))];
    sub = [c2(sub[0] + tot[0]), c2(sub[1] + tot[1])];
    dettaglio.push({ lavoro: chiave, etichetta: lav.etichetta, righe, lavori: tot, ivaCompresa: catena(tot, D).totale });
  }
  for (const k of lavori) if (!D.LAVORI[k]) throw new Error(`lavoro sconosciuto: ${k}`);
  const C = catena(sub, D);
  const out = { stato: 'ok', edizione: D.RIGA_EDIZIONE, quantita: QE, dettaglio, ...C };
  if (input.detrazione) out.detrazione = detrazione(C.totale, input.detrazione.anno, input.detrazione.principale, D);
  return out;
}
