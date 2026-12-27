// Genera quanto-costa-ristrutturare.html (file unico autonomo) da src/.
import { readFileSync, writeFileSync } from 'node:fs';
const js = (f) => readFileSync(f, 'utf8').replace(/^export /gm, '').replace(/^import .*$/gm, '');
const html = readFileSync('src/pagina.html', 'utf8')
  .replace('/*STILE_COMUNE*/', () => readFileSync('src/stile-comune.css', 'utf8'))
  .replace('/*STILE*/', () => readFileSync('src/stile.css', 'utf8'))
  .replace('/*DATI*/', () => js('src/dati.js'))
  .replace('/*CALCOLO*/', () => js('src/calcolo.js'))
  .replace('/*UI*/', () => readFileSync('src/ui.js', 'utf8'));
writeFileSync('quanto-costa-ristrutturare.html', html);
const ext = [...html.matchAll(/(?:src|href)=["'](https?:[^"']+)/g)].map((m) => m[1]);
console.log('scritto quanto-costa-ristrutturare.html', html.length, 'byte; riferimenti esterni:', [...new Set(ext)].join(', '));
if (ext.some((u) => !u.startsWith('https://fonts.g'))) { console.error('Riferimento esterno non ammesso'); process.exit(1); }
// Lessico vietato (SPEC §§ 3, 6, 10) su tutto il file, testi generati compresi.
for (const v of [/gratuit/i, /conviene/i, /convenient/i, /risparm/i, /sconto/i, /provvigion/i, /aggiornament\w* automatic/i, /tempo reale/i])
  if (v.test(html)) { console.error('Lessico vietato:', v); process.exit(1); }
