import fs from 'node:fs';
import { indiceOds } from '../tools/prezzario-ods.mjs';
const { titolo, idx } = indiceOds('fonti/prezzario/elenco-2026.ods');
const vec = JSON.parse(fs.readFileSync('../06-vendere-dopo-lavori/fonti/prezzario/idx-2026.json','utf8'));
let n=0,dp=0,du=0,dd=0,mis=0; const es=[];
for (const [c,v] of Object.entries(vec)) { n++; const x=idx[c]; if(!x){mis++;if(es.length<3)es.push('manca '+c);continue;}
  if(String(x.p)!==String(v.p===''?'':Number(v.p))){dp++;if(es.length<6)es.push(c+' p '+x.p+' vs '+v.p);} if(x.um!==v.um)du++; if(x.d.trim()!==v.d.trim())dd++; }
console.log({titolo,nuovo:Object.keys(idx).length,vecchio:n,mancanti:mis,prezzoDiverso:dp,umDiversa:du,descrDiversa:dd,es});
