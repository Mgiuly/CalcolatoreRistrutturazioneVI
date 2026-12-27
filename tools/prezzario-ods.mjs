// tools/prezzario-ods.mjs — legge l'Elenco prezzi del Prezzario regionale del Veneto nel formato
// aperto .ods pubblicato dalla Regione (un foglio; colonne Codice, Descrizione, UMI, Prezzo, % Man.).
// Solo lettura del file fornito: non scarica nulla. Usa solo moduli Node (zip letto a mano + zlib).
import fs from 'node:fs';
import zlib from 'node:zlib';

function leggiZip(buf, nome) {
  // directory centrale: cerca la firma di fine (EOCD) dal fondo
  let e = buf.length - 22; while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('file non zip: non è un .ods');
  let p = buf.readUInt32LE(e + 16); const n = buf.readUInt16LE(e + 10);
  for (let i = 0; i < n; i++) {
    const metodo = buf.readUInt16LE(p + 10), comp = buf.readUInt32LE(p + 20);
    const ln = buf.readUInt16LE(p + 28), lx = buf.readUInt16LE(p + 30), lc = buf.readUInt16LE(p + 32);
    const loc = buf.readUInt32LE(p + 42); const f = buf.toString('utf8', p + 46, p + 46 + ln);
    if (f === nome) {
      const d = loc + 30 + buf.readUInt16LE(loc + 26) + buf.readUInt16LE(loc + 28);
      const dati = buf.subarray(d, d + comp);
      return metodo === 0 ? dati : zlib.inflateRawSync(dati);
    }
    p += 46 + ln + lx + lc;
  }
  throw new Error(`${nome} assente nel file`);
}

const ent = (s) => s.replace(/<text:s(?: text:c="(\d+)")?\/>/g, (_, c) => ' '.repeat(c ? +c : 1))
  .replace(/<text:tab\/>/g, '\t').replace(/<text:line-break\/>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

export function righeOds(percorso) {
  const xml = leggiZip(fs.readFileSync(percorso), 'content.xml').toString('utf8');
  const righe = [];
  for (const r of xml.matchAll(/<table:table-row\b[^>]*>([\s\S]*?)<\/table:table-row>/g)) {
    const celle = [];
    for (const c of r[1].matchAll(/<table:(?:covered-)?table-cell\b([^>]*?)(?:\/>|>([\s\S]*?)<\/table:(?:covered-)?table-cell>)/g)) {
      const rip = Math.min(+((c[1].match(/number-columns-repeated="(\d+)"/) || [])[1] || 1), 10);
      const val = (c[1].match(/office:value="([^"]+)"/) || [])[1];
      const testo = c[2] ? [...c[2].matchAll(/<text:p\b[^>]*>([\s\S]*?)<\/text:p>|<text:p\b[^>]*\/>/g)].map((m) => ent(m[1] || '')).join('\n') : '';
      for (let i = 0; i < rip; i++) celle.push(val !== undefined ? val : testo);
    }
    if (celle.some((x) => x !== '')) righe.push(celle.slice(0, 5));
  }
  return righe;
}

// Indice { codice: { d, um, p, long } }, stessa forma di fonti/prezzario/idx-2026.json del Progetto 6.
// La riga senza codice che segue una voce è la sua descrizione estesa.
export function indiceOds(percorso) {
  const righe = righeOds(percorso);
  const intest = righe.findIndex((r) => r[0] === 'Codice');
  if (intest < 0 || righe[intest].join('|') !== 'Codice|Descrizione|UMI|Prezzo|% Man.')
    throw new Error('intestazione inattesa: il formato del file è cambiato, va riesaminato');
  const titolo = righe.slice(0, intest).map((r) => r.join(' ').trim()).join(' ');
  const idx = {}; let ultimo = null;
  for (const r of righe.slice(intest + 1)) {
    const [c, d = '', um = '', p = ''] = r;
    if (c) { idx[c] = { d, um, p: p === '' ? '' : String(Number(p)), long: '' }; ultimo = c; }
    else if (ultimo && d) idx[ultimo].long = idx[ultimo].long ? idx[ultimo].long + '\n' + d : d;
  }
  return { titolo, idx };
}
