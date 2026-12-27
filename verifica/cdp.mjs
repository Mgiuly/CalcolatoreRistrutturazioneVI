// verifica/cdp.mjs — controlli S3 con Chrome headless via DevTools Protocol (nessuna dipendenza).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGINA = 'file://' + path.resolve('quanto-costa-ristrutturare.html');
const OUT = 'verifica/s3';
const prof = fs.mkdtempSync('/tmp/cdp-');
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9333', '--user-data-dir=' + prof, '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let ws; for (let i = 0; i < 50; i++) { try { const l = await (await fetch('http://127.0.0.1:9333/json/list')).json(); const p = l.find((x) => x.type === 'page'); if (p) { ws = p.webSocketDebuggerUrl; break; } } catch {} await new Promise((r) => setTimeout(r, 200)); }
const sock = new WebSocket(ws); await new Promise((r) => sock.addEventListener('open', r));
let id = 0; const pend = new Map(); const eventi = [];
sock.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else eventi.push(d); });
const cmd = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); }).then((d) => { if (d.error) throw new Error(method + ': ' + d.error.message); return d.result; });
const ev = async (expr) => { const r = await cmd('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
const attesa = (ms) => new Promise((r) => setTimeout(r, ms));
await cmd('Page.enable'); await cmd('Runtime.enable');
const vai = async (url) => { await cmd('Page.navigate', { url }); await attesa(900); await ev('document.fonts.ready.then(()=>1)'); };
const scatta = async (nome, w) => {
  const h = await ev('Math.ceil(document.documentElement.scrollHeight)');
  await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  await attesa(200);
  const { data } = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  fs.writeFileSync(`${OUT}/${nome}.png`, Buffer.from(data, 'base64'));
};
// Stato di prova: 110 m², tutti i lavori, dettagli e detrazione aperti, una quantità corretta a mano.
const STATO = `(()=>{const f=document.getElementById('m2');f.value='110';f.dispatchEvent(new Event('input',{bubbles:true}));
document.querySelectorAll('input[name=lav]').forEach(c=>{c.checked=true});document.getElementById('f').dispatchEvent(new Event('change'));
document.getElementById('dettagli').open=true;const d=document.getElementById('d-finestre');d.value='9';d.dispatchEvent(new Event('input',{bubbles:true}));
document.getElementById('detr').open=true;return 1})()`;
// Controllo dei tagli e degli sconfinamenti: elementi con testo che esce dal proprio box o dalla pagina.
const TAGLI = `(()=>{const out=[];const W=document.documentElement.clientWidth;
if(document.documentElement.scrollWidth>W+1)out.push('pagina più larga della finestra: '+document.documentElement.scrollWidth);
document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(s.display==='none'||!e.offsetParent&&s.position!=='fixed')return;
const r=e.getBoundingClientRect();if(r.width===0)return;
if(r.right>W+1&&!e.closest('.tbl-wrap'))out.push('fuori a destra: '+e.tagName+'.'+e.className+' '+(e.textContent||'').slice(0,40));
if(e.scrollWidth>e.clientWidth+1&&s.overflowX!=='auto'&&s.overflowX!=='scroll'&&e.children.length===0&&e.clientWidth>0)out.push('testo tagliato: '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,40));});
document.querySelectorAll('.tbl-wrap').forEach(t=>{if(t.scrollWidth>t.clientWidth+1)out.push('tabella con scorrimento orizzontale ('+t.scrollWidth+'>'+t.clientWidth+')')});
// cifra e valuta mai separate
document.querySelectorAll('.nw').forEach(n=>{const rs=n.getClientRects();if(rs.length>1)out.push('importo spezzato: '+n.textContent)});
// parole lunghe nelle spunte
['ristrutturazione','Tinteggiare'].forEach(p=>{});
return out})()`;
const rapporto = {};
for (const w of [375, 768, 1024, 1440]) {
  await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 600 });
  await vai(PAGINA); await ev(STATO); await attesa(300);
  rapporto[w] = { tagli: await ev(TAGLI), colonneSpunte: await ev(`getComputedStyle(document.getElementById('lavori')).gridTemplateColumns.split(' ').length`),
    rigaTotale: await ev(`(()=>{const b=document.querySelector('.totale .big');const n=b.querySelectorAll('.nw');return [...n].map(x=>x.getClientRects().length).join(',')+' righe del box: '+Math.round(b.getBoundingClientRect().height)})()`) };
  await scatta(`pagina-${w}`, w);
}
// Stati vuoti ed errori
await cmd('Emulation.setDeviceMetricsOverride', { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
await vai(PAGINA);
rapporto.vuota = await ev(`document.getElementById('res').textContent`);
await ev(`(()=>{const f=document.getElementById('m2');f.value='-4';f.dispatchEvent(new Event('input',{bubbles:true}));})()`);
rapporto.negativa = await ev(`[document.getElementById('e-m2').textContent, document.getElementById('res').textContent, /\\d\\s?€/.test(document.getElementById('res').textContent)]`);
await ev(`(()=>{const f=document.getElementById('m2');f.value='80';f.dispatchEvent(new Event('input',{bubbles:true}));})()`);
rapporto.senzaLavori = await ev(`document.getElementById('res').textContent`);
await scatta('stati-vuoti-375', 375);
// Caso F1 a schermo: 80 m², solo bagno, detrazione 2026 abitazione principale
await ev(`(()=>{document.querySelector('input[value=bagno]').click();document.getElementById('detr').open=true;document.querySelector('input[name=anno][value="2026"]').click();return 1})()`); await attesa(200);
rapporto.F1 = await ev(`[document.querySelector('.totale .big').textContent, [...document.querySelectorAll('.detr .v')].map(x=>x.textContent).join(' | ')]`);
// Bagni: scelta manuale prevale sulla superficie
await ev(`(()=>{document.querySelector('input[name=bagni][value="3"]').click();const f=document.getElementById('m2');f.value='150';f.dispatchEvent(new Event('input',{bubbles:true}));return 1})()`); await attesa(100);
rapporto.bagniManuale = await ev(`[document.querySelector('input[name=bagni]:checked').value, document.getElementById('h-bagni').textContent]`);
await ev(`document.getElementById('btn-auto').click()`); await attesa(100);
rapporto.bagniRipristino = await ev(`document.querySelector('input[name=bagni]:checked').value`);
// Tastiera: ordine di Tab e fuoco visibile
await vai(PAGINA);
const fuochi = [];
for (let i = 0; i < 16; i++) { await cmd('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await cmd('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  fuochi.push(await ev(`(()=>{const a=document.activeElement;const l=a.closest('label');const s=getComputedStyle(a);const sl=l?getComputedStyle(l):null;
  const vis=s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0||s.boxShadow!=='none'||(sl&&sl.outlineStyle!=='none'&&parseFloat(sl.outlineWidth)>0);
  return (a.id||a.name||a.tagName)+(a.value&&a.type!=='number'?'='+a.value:'')+(vis?' [fuoco visibile]':' [FUOCO NON VISIBILE]')})()`)); }
rapporto.tab = fuochi;
// Spazio con la tastiera su una spunta
await ev(`document.querySelector('input[name=lav][value=bagno]').focus()`);
await cmd('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', windowsVirtualKeyCode: 32 }); await cmd('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32 });
rapporto.spazioSpunta = await ev(`document.querySelector('input[name=lav][value=bagno]').checked`);
// Cursori
rapporto.cursori = await ev(`[...document.querySelectorAll('input[type=checkbox],input[type=radio],button,summary,a,.lav,.choice')].filter(e=>getComputedStyle(e).cursor!=='pointer').map(e=>e.tagName+'.'+e.className+'#'+e.id).slice(0,10)`);
// Reduced motion
await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await vai(PAGINA); await ev(STATO);
rapporto.reducedMotion = await ev(`[...document.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return (parseFloat(s.transitionDuration)>0&&s.transitionProperty!=='none')||(s.animationName!=='none'&&parseFloat(s.animationDuration)>0)}).map(e=>e.tagName+'.'+e.className).slice(0,10)`);
await cmd('Emulation.setEmulatedMedia', { features: [] });
// Stampa
await cmd('Emulation.setDeviceMetricsOverride', { width: 1024, height: 900, deviceScaleFactor: 1, mobile: false });
await vai(PAGINA); await ev(STATO); await attesa(200);
const pdf = await cmd('Page.printToPDF', { printBackground: true, paperWidth: 8.27, paperHeight: 11.69, preferCSSPageSize: true });
fs.writeFileSync(`${OUT}/stampa.pdf`, Buffer.from(pdf.data, 'base64'));
await cmd('Emulation.setEmulatedMedia', { media: 'print' }); await attesa(200); await scatta('stampa-schermo', 794); await cmd('Emulation.setEmulatedMedia', { media: '' });
// Iframe: classe embedded, eyebrow e H1 nascosti, postMessage dell'altezza
fs.writeFileSync('verifica/ospite.html', `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#2C3E50"><iframe id="i" src="../quanto-costa-ristrutturare.html" style="width:100%;border:0;height:300px"></iframe>
<script>window.msgs=[];addEventListener('message',e=>{if(e.data&&e.data.source==='gb-calcolatore'&&e.data.type==='height'){msgs.push(e.data.height);document.getElementById('i').style.height=e.data.height+'px'}})</script>`);
await cmd('Emulation.setDeviceMetricsOverride', { width: 768, height: 900, deviceScaleFactor: 1, mobile: false });
await vai('file://' + path.resolve('verifica/ospite.html')); await attesa(800);
const prima = await ev('msgs.slice()');
await ev(`(()=>{const d=document.getElementById('i').contentDocument;const f=d.getElementById('m2');f.value='110';f.dispatchEvent(new Event('input',{bubbles:true}));d.querySelectorAll('input[name=lav]').forEach(c=>c.checked=true);d.getElementById('f').dispatchEvent(new Event('change'));return 1})()`);
await attesa(600);
rapporto.iframe = await ev(`(()=>{const d=document.getElementById('i').contentDocument;return {embedded:d.documentElement.classList.contains('embedded'),h1:getComputedStyle(d.querySelector('h1')).display,brand:getComputedStyle(d.querySelector('.brand')).display,messaggi:msgs.slice(),altezzaIframe:document.getElementById('i').style.height,altezzaBody:Math.ceil(d.body.getBoundingClientRect().height)}})()`);
rapporto.iframe.primaDellaModifica = prima;
await scatta('iframe-768', 768);
fs.writeFileSync(`${OUT}/rapporto.json`, JSON.stringify(rapporto, null, 2));
console.log(JSON.stringify(rapporto, null, 2));
sock.close(); ch.kill();
