(function () {
  var D = { EDIZIONE: EDIZIONE, RIGA_EDIZIONE: RIGA_EDIZIONE, NOTA_PREZZI: NOTA_PREZZI, VOCI: VOCI, LAVORI: LAVORI,
    FACCIATA_PROPOSTA: FACCIATA_PROPOSTA, IVA: IVA, ACCESSORI: ACCESSORI, QUANTITA: QUANTITA,
    COPERTURA_ACCESSORI: COPERTURA_ACCESSORI, ESCLUSIONI: ESCLUSIONI, FISCALE: FISCALE };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var grp = function (s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  // Visualizzazione all'euro (regola dichiarata in testa a src/calcolo.js); cifra e valuta non si separano mai.
  var eur = function (x) { return '<span class="nw">' + grp(String(Math.round(x))) + '&nbsp;€</span>'; };
  var eurT = function (x) { return grp(String(Math.round(x))) + ' €'; };
  var num = function (x) { var r = Math.round(x * 10) / 10; return grp(String(Math.trunc(r))) + (r % 1 ? ',' + String(Math.round(Math.abs(r % 1) * 10)) : ''); };
  var pct = function (x) { return String(Math.round(x * 1000) / 10).replace('.', ',') + '%'; };
  var forchetta = function (v) { return Math.round(v[0]) === Math.round(v[1]) ? eur(v[0]) : eur(v[0]) + ' – ' + eur(v[1]); };
  var leggi = function (el) { var s = String(el.value).trim().replace(',', '.'); if (s === '') return null; var v = Number(s); return isFinite(v) ? v : NaN; };
  var CAL = 'https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata';
  var WA = 'https://wa.me/390444525447?text=Buongiorno%2C%20ho%20usato%20lo%20strumento%20%C2%ABQuanto%20costa%20ristrutturare%3F%C2%BB%20sul%20vostro%20sito%20e%20vorrei%20parlarne.';
  var DGR_BREVE = 'DGR 486/2026';

  // Icone SVG inline: stesso tratto (1,75) e stessa dimensione (24×24).
  var P = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
  var ICONE = {
    bagno: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M8 19l-1 2M16 19l1 2"/>',
    cucina: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16"/><circle cx="9" cy="6" r=".6"/><circle cx="13" cy="6" r=".6"/><path d="M8 13h8"/>',
    impianti: '<path d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z"/>',
    termici: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0Z"/><path d="M12 9v7"/>',
    serramenti: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M12 3v18M5 12h14"/>',
    pavimenti: '<path d="M3 9 12 4l9 5-9 5-9-5Z"/><path d="M3 9v6l9 5 9-5V9"/><path d="M7.5 6.5l9 5"/>',
    tinteggiatura: '<rect x="4" y="3" width="13" height="6" rx="1.5"/><path d="M17 6h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-7v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
    cappotto: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M2 21h20"/><path d="M9 20v-5h6v5"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + P + '>' + ICONE[k] + '</svg>'; };

  // Testi delle spunte (SPEC §4, da sottoporre a Marco in S3). Le percentuali vengono da dati.js.
  var kPav = D.LAVORI.pavimenti.righe[0].q.k;
  var SPUNTE = {
    bagno: ['Rifare il bagno', 'Demolizioni, impianti, sanitari e rubinetterie.'],
    cucina: ['Rifare la cucina', 'Opere e impianti. Arredo ed elettrodomestici esclusi.'],
    impianti: ['Impianto elettrico nuovo', 'Rifacimento a punti luce e presa, con quadro.'],
    termici: ['Riscaldamento a pompa di calore', 'Nuovo impianto termico con radiatori.'],
    serramenti: ['Serramenti nuovi', 'Finestre stimate in automatico dai metri quadri.'],
    pavimenti: ['Pavimenti nuovi', 'Calcolati sul ' + pct(kPav) + ' della superficie della casa.'],
    tinteggiatura: ['Tinteggiare tutta la casa', 'Pareti e soffitti.'],
    cappotto: ['Cappotto termico', 'Sulla facciata, stimata dai metri quadri (' + num(D.FACCIATA_PROPOSTA) + ' volte la superficie).']
  };
  $('lavori').innerHTML = Object.keys(D.LAVORI).map(function (k) {
    return '<label class="lav"><input type="checkbox" name="lav" value="' + k + '">' + svg(k) +
      '<span><span class="t">' + esc(SPUNTE[k][0]) + '</span><span class="s">' + esc(SPUNTE[k][1]) + '</span></span></label>';
  }).join('');
  $('bagni').innerHTML = D.QUANTITA.bagni.scelte.map(function (n) {
    return '<label class="choice"><input type="radio" name="bagni" value="' + n + '"> ' + n + '</label>';
  }).join('');
  $('w-cond').textContent = D.LAVORI.cappotto.avvertenza;

  var CAMPI = [
    { id: 'finestre', label: 'Numero di finestre', k: 'finestre', serve: 'serramenti', um: '' },
    { id: 'm2Serramenti', label: 'Metri quadri di serramento', k: 'm2Serramenti', serve: 'serramenti', um: '\u00a0m²' },
    { id: 'm2Pavimenti', label: 'Superficie dei pavimenti', k: 'm2Pavimenti', serve: 'pavimenti', um: '\u00a0m²' },
    { id: 'm2Tinteggiatura', label: 'Superficie da tinteggiare', k: 'm2Tinteggiatura', serve: 'tinteggiatura', um: '\u00a0m²' },
    { id: 'm2Facciata', label: 'Metri quadri di facciata per il cappotto', k: 'm2Facciata', serve: 'cappotto', um: '\u00a0m²' }
  ];
  $('campi-dettagli').innerHTML = CAMPI.map(function (c) {
    return '<div class="field" id="w-' + c.id + '"><label for="d-' + c.id + '">' + esc(c.label) + '</label>' +
      '<input type="number" id="d-' + c.id + '" min="0" step="any" inputmode="decimal" aria-describedby="h-' + c.id + ' e-' + c.id + '">' +
      '<span class="field-error" id="e-' + c.id + '" role="alert" hidden></span><span class="hint" id="h-' + c.id + '"></span></div>';
  }).join('');

  var bagniManuale = null; // la scelta manuale prevale e non viene riscritta dalla superficie
  var setErr = function (el, msg) {
    var e = $('e-' + el.id.replace(/^d-/, '')); el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    e.textContent = msg || ''; e.hidden = !msg;
  };
  var scelti = function () { return [].slice.call(document.querySelectorAll('input[name=lav]:checked')).map(function (i) { return i.value; }); };
  var radio = function (n) { var r = document.querySelector('input[name=' + n + ']:checked'); return r ? r.value : null; };

  function leggiInput() {
    var m2 = leggi($('m2')); var okM2 = m2 !== null && m2 > 0;
    setErr($('m2'), m2 === null ? '' : !okM2 ? 'Scrivi una superficie maggiore di zero, in metri quadri.' : '');
    var lavori = scelti(); var dettagli = {}; var erroreDett = false;
    if (bagniManuale !== null) dettagli.bagni = bagniManuale;
    CAMPI.forEach(function (c) {
      var el = $('d-' + c.id); var v = leggi(el);
      var bad = v !== null && !(v > 0) || (c.id === 'finestre' && v !== null && v > 0 && v % 1 !== 0);
      setErr(el, bad ? (c.id === 'finestre' ? 'Scrivi un numero intero di finestre, maggiore di zero.' : 'Scrivi un valore maggiore di zero, oppure lascia vuoto.') : '');
      if (bad) erroreDett = true; else if (v !== null) dettagli[c.k] = v;
    });
    return { m2: okM2 ? m2 : null, m2Vuoto: m2 === null, lavori: lavori, dettagli: dettagli, erroreDett: erroreDett };
  }

  function syncForm(I) {
    var lav = I.lavori;
    $('w-bagni').hidden = lav.indexOf('bagno') < 0;
    $('w-cond').hidden = lav.indexOf('cappotto') < 0;
    var auto = I.m2 ? quantitaEffettive(I.m2, {}, D).auto : null;
    var nb = bagniManuale !== null ? bagniManuale : auto ? auto.bagni : D.QUANTITA.bagni.fino;
    document.querySelectorAll('input[name=bagni]').forEach(function (r) { r.checked = Number(r.value) === nb; });
    $('h-bagni').textContent = auto
      ? (bagniManuale !== null ? 'Scelto da te. In automatico, per ' + num(I.m2) + ' m², sarebbero ' + auto.bagni + '.'
        : 'In automatico: ' + auto.bagni + (auto.bagni === 1 ? ' bagno' : ' bagni') + ' per ' + num(I.m2) + ' m² (1 fino a ' + D.QUANTITA.bagni.soglia + ' m², 2 oltre). Puoi cambiarlo.')
      : 'In automatico dalla superficie: 1 bagno fino a ' + D.QUANTITA.bagni.soglia + ' m², 2 oltre. Puoi cambiarlo.';
    CAMPI.forEach(function (c) {
      $('w-' + c.id).hidden = lav.indexOf(c.serve) < 0;
      var el = $('d-' + c.id);
      el.placeholder = auto ? num(auto[c.k]) : '';
      $('h-' + c.id).textContent = auto ? 'Valore automatico che stai sostituendo: ' + num(auto[c.k]) + c.um + '.' : 'Inserisci prima la superficie.';
    });
    var nessunDett = CAMPI.every(function (c) { return lav.indexOf(c.serve) < 0; });
    $('campi-dettagli').previousElementSibling.textContent = nessunDett
      ? 'Spunta serramenti, pavimenti, tinteggiatura o cappotto per correggerne le quantità.'
      : 'Ogni campo mostra il valore ricavato in automatico che sostituisci. Lascia vuoto per usare quello automatico.';
    var a27 = D.FISCALE.aliquote[2027];
    $('h-anno').textContent = a27.nota ? 'Per il 2027 si applicano le aliquote della legge oggi in vigore. ' + a27.nota : '';
  }

  var NOMI_Q = { bagni: 'bagni', finestre: 'finestre', m2Serramenti: 'm² di serramento', m2Pavimenti: 'm² di pavimenti', m2Tinteggiatura: 'm² da tinteggiare', m2Facciata: 'm² di facciata' };
  // Quantità corrette a mano, solo fra quelle dei lavori scelti; i m² di serramento ricavati dalle finestre non contano a parte.
  function manuali(Q) {
    var serve = { bagni: 'bagno', finestre: 'serramenti', m2Serramenti: 'serramenti', m2Pavimenti: 'pavimenti', m2Tinteggiatura: 'tinteggiatura', m2Facciata: 'cappotto' };
    var lav = scelti();
    return Q.manuali.filter(function (k) { return lav.indexOf(serve[k]) >= 0 && !(k === 'm2Serramenti' && Q.manuali.indexOf('finestre') >= 0 && $('d-m2Serramenti').value === ''); })
      .map(function (k) { return NOMI_Q[k] + ' ' + num(Q.q[k]) + ' (automatico ' + num(Q.auto[k]) + ')'; });
  }

  function qTesto(k, Q) {
    var q = Q.q;
    switch (k) {
      case 'bagno': return q.bagni + (q.bagni === 1 ? ' bagno' : ' bagni');
      case 'cucina': return 'a corpo, senza arredo';
      case 'impianti': return num(D.LAVORI.impianti.righe[0].q.k * 1 * (Q.m2)) + ' punti luce e presa';
      case 'termici': return num(D.LAVORI.termici.righe[1].q.k * Q.m2) + ' kW di radiatori, pompa di calore';
      case 'serramenti': return q.finestre + (q.finestre === 1 ? ' finestra' : ' finestre') + ', circa ' + num(q.m2Serramenti) + '\u00a0m²';
      case 'pavimenti': return num(q.m2Pavimenti) + '\u00a0m²';
      case 'tinteggiatura': return num(q.m2Tinteggiatura) + ' m² di pareti e soffitti';
      case 'cappotto': return num(q.m2Facciata) + ' m² di facciata';
    }
    return '';
  }

  var LIMITI = 'Questa è una stima di massima, calcolata sui prezzi del Prezzario regionale del Veneto, aggiornamento ' + D.EDIZIONE.edizione + ', ' + DGR_BREVE +
    ': non è un preventivo. I prezzi reali dei lavori dipendono dallo stato effettivo dell’immobile, dai materiali scelti e dall’impresa che li esegue, e possono discostarsi anche in misura sensibile da questa forchetta. Restano fuori dalla stima le voci elencate in "Che cosa resta fuori". Per una cifra su cui decidere servono il sopralluogo e il computo di un tecnico. Le detrazioni indicate seguono le regole in vigore per l’anno di pagamento scelto e richiedono i requisiti e la capienza fiscale previsti dalla legge: per il tuo caso concreto, confrontati con il tuo commercialista.';
  var RIGA_ED = 'Prezzi: Prezzario regionale del Veneto, aggiornamento ' + D.EDIZIONE.edizione + ', ' + DGR_BREVE;

  function render() {
    var I = leggiInput(); syncForm(I);
    var el = $('res'); var h = [];
    if (!I.m2) { el.innerHTML = '<p class="invito">' + (I.m2Vuoto ? 'Inserisci la superficie della casa in metri quadri per vedere la stima.' : 'Correggi la superficie per vedere la stima.') + '</p>'; return; }
    if (!I.lavori.length) { el.innerHTML = '<p class="invito">Scegli almeno un lavoro per vedere quanto mettere a budget.</p>'; return; }
    if (I.erroreDett) { el.innerHTML = '<p class="invito">Correggi i valori segnalati nei dettagli per vedere la stima.</p>'; return; }
    var detrAperta = $('detr').open;
    var input = { m2: I.m2, lavori: I.lavori, dettagli: I.dettagli };
    if (detrAperta) input.detrazione = { anno: Number(radio('anno')), principale: radio('princ') === 'si' };
    var r = calcola(input, D); r.quantita.m2 = I.m2;

    h.push('<p class="print-only riga-stampa">Riepilogo del ' + new Date().toLocaleDateString('it-IT') + ' · Giuliato&amp;Battistin · Quanto costa ristrutturare?</p>');
    h.push('<div class="totale"><p class="kicker">Da mettere a budget, IVA compresa</p><span class="big">' + forchetta(r.totale) + '</span>' +
      '<span class="edizione">' + esc(RIGA_ED) + '</span></div>');
    h.push('<p class="print-only sheet-note">Superficie: ' + num(I.m2) + ' m²' + (manuali(r.quantita).length ? ' · quantità corrette a mano: ' + esc(manuali(r.quantita).join('; ')) : '') + '</p>');

    h.push('<h2>Da dove nasce il totale</h2><div class="tbl-wrap"><table><thead><tr><th scope="col">Lavoro</th><th scope="col" class="q">Quantità usata</th><th scope="col">IVA compresa</th></tr></thead><tbody>');
    r.dettaglio.forEach(function (d) {
      h.push('<tr><td>' + esc(SPUNTE[d.lavoro][0]) + '</td><td class="q">' + esc(qTesto(d.lavoro, r.quantita)) + '</td><td>' + forchetta(d.ivaCompresa) + '</td></tr>');
    });
    h.push('</tbody></table></div>');
    if (r.dettaglio.length > 1) h.push('<p class="sheet-note">Le singole voci sono arrotondate all’euro: la loro somma può differire di qualche euro dal totale.</p>');

    h.push('<h2>Come si arriva al totale</h2><div class="tbl-wrap"><table><thead><tr><th scope="col">Passaggio</th><th scope="col">Minimo</th><th scope="col">Massimo</th></tr></thead><tbody>' +
      '<tr><td>Lavori, ai prezzi del Prezzario</td><td>' + eur(r.lavori[0]) + '</td><td>' + eur(r.lavori[1]) + '</td></tr>' +
      '<tr><td>Più ' + pct(D.ACCESSORI.aliquota) + ' per imprevisti e accessori di cantiere</td><td>' + eur(r.accessori[0]) + '</td><td>' + eur(r.accessori[1]) + '</td></tr>' +
      '<tr><td>Più IVA al ' + pct(D.IVA.aliquota) + '</td><td>' + eur(r.iva[0]) + '</td><td>' + eur(r.iva[1]) + '</td></tr>' +
      '<tr class="strong"><td>Totale IVA compresa</td><td>' + eur(r.totale[0]) + '</td><td>' + eur(r.totale[1]) + '</td></tr></tbody></table></div>');

    h.push('<div class="due"><div><h3>Che cosa è incluso</h3><ul class="list">' +
      '<li>Le opere e gli impianti dei lavori scelti, a prezzi del Prezzario: fornitura, posa, spese generali e utile dell’impresa.</li>' +
      '<li>Il ' + pct(D.ACCESSORI.aliquota) + ' in più copre ' + esc(D.COPERTURA_ACCESSORI.charAt(0).toLowerCase() + D.COPERTURA_ACCESSORI.slice(1)) + '</li>' +
      '<li>L’IVA al ' + pct(D.IVA.aliquota) + ', l’aliquota dei lavori di recupero sulle abitazioni.</li></ul></div>' +
      '<div><h3>Che cosa resta fuori</h3><ul class="list">' + D.ESCLUSIONI.map(function (x) { return '<li>' + esc(x.charAt(0).toUpperCase() + x.slice(1)) + '.</li>'; }).join('') + '</ul></div></div>');
    if (I.lavori.indexOf('cappotto') >= 0) h.push('<p class="avv">' + esc(D.LAVORI.cappotto.avvertenza) + '</p>');

    if (r.detrazione) {
      var t = r.detrazione; var F = D.FISCALE;
      h.push('<div class="detr"><h2>Detrazione fiscale, a parte dal costo</h2>' +
        '<p class="sheet-note">Anno ' + t.anno + ', ' + (t.principale ? 'abitazione principale' : 'altri casi') + ': aliquota ' + pct(t.aliquota) + ' sulla spesa IVA compresa, fino a ' + eurT(F.tetto) + ' di spesa.' + (t.nota ? ' ' + esc(t.nota) : '') + '</p>' +
        '<div class="cards"><div class="card"><p class="kicker">Detrazione totale</p><span class="v">' + forchetta(t.detrazione) + '</span><small>recuperata in ' + F.rate + ' anni</small></div>' +
        '<div class="card"><p class="kicker">Costo dopo la detrazione</p><span class="v">' + forchetta(t.netto) + '</span><small>il costo IVA compresa, meno la detrazione</small></div>' +
        '<div class="card"><p class="kicker">Rata annuale media</p><span class="v">' + forchetta(t.rata) + '</span><small>per ' + F.rate + ' anni</small></div></div>' +
        (t.tettoSuperato[0] || t.tettoSuperato[1] ? '<p class="avv">' + (t.tettoSuperato[0] ? 'La spesa supera' : 'Sul lato alto della forchetta la spesa supera') + ' il tetto di ' + eurT(F.tetto) + ': la detrazione si ferma a ' + eurT(F.tetto * t.aliquota) + ', quella calcolata sul tetto.</p>' : '') +
        '<p class="sheet-note">La detrazione non riduce quanto paghi all’impresa: la recuperi dalle imposte in ' + F.rate + ' rate annuali di pari importo, e solo se hai imposte sufficienti ogni anno.</p></div>');
    } else {
      h.push('<p class="rimando no-print">Vuoi vedere anche il costo dopo la detrazione fiscale? Apri il passo 3, <a href="#detr" id="apri-detr">La detrazione</a>.</p>');
    }

    h.push('<div class="chiusura"><p class="limiti">' + esc(LIMITI) + '</p>');
    h.push('<p class="sheet-note">' + esc(D.NOTA_PREZZI) + ' I prezzi sono pensati per gli appalti pubblici: in un cantiere privato possono risultare più alti o più bassi.</p>');
    h.push('<div class="actions no-print"><button type="button" class="btn btn-secondary" id="btn-print">Stampa o salva il riepilogo</button>' +
      '<a class="btn btn-link" href="' + CAL + '" target="_top" rel="noopener">Chiedi una valutazione riservata</a>' +
      '<a class="btn btn-link" href="' + WA + '" target="_top" rel="noopener">Scrivici su WhatsApp</a></div>');
    h.push('<div class="contatti">Giuliato&amp;Battistin agenzia immobiliare · Corso SS. Felice e Fortunato 29, 36100 Vicenza · mgiuliato@giuliatobattistin.it · www.giuliatobattistin.it</div></div>');
    // Cifre visibili prima del ridisegno: l'animazione riparte da lì, anche se interrotta a metà.
    var leggiNw = function (box) { return box ? [].map.call(box.querySelectorAll('.nw'), function (n) { return Number(n.textContent.replace(/\D/g, '')); }) : null; };
    var vis = { totale: leggiNw(el.querySelector('.totale .big')) };
    var vv = el.querySelectorAll('.detr .card .v'); vis.detrazione = leggiNw(vv[0]); vis.netto = leggiNw(vv[1]); vis.rata = leggiNw(vv[2]);
    el.innerHTML = h.join('');
    // Motion kit: la cifra del totale scorre dal valore precedente; testo finale identico al formatter eur.
    var fmt = function (x) { return grp(String(Math.round(x))) + '\u00a0€'; };
    var anima = function (chiave, box, v) {
      if (!box) return; var celle = box.querySelectorAll('.nw'); var p = vis[chiave] && vis[chiave].length ? vis[chiave] : [0, 0]; if (p.length === 1) p = [p[0], p[0]];
      for (var i = 0; i < celle.length; i++) GBMotion.animateNumber(celle[i], v[i], { from: p[i], format: fmt, duration: 1600 });
    };
    anima('totale', el.querySelector('.totale .big'), r.totale);
    if (r.detrazione) {
      var v = el.querySelectorAll('.detr .card .v');
      anima('detrazione', v[0], r.detrazione.detrazione); anima('netto', v[1], r.detrazione.netto); anima('rata', v[2], r.detrazione.rata);
    }
    $('btn-print').addEventListener('click', function () { window.print(); });
    var a = $('apri-detr'); if (a) a.addEventListener('click', function (e) { e.preventDefault(); $('detr').open = true; $('detr').querySelector('summary').focus(); render(); });
  }

  $('f').addEventListener('input', function (e) { if (e.target.name === 'bagni') bagniManuale = Number(e.target.value); render(); });
  $('f').addEventListener('change', render);
  $('f').addEventListener('submit', function (e) { e.preventDefault(); });
  $('detr').addEventListener('toggle', render);
  $('btn-auto').addEventListener('click', function () {
    bagniManuale = null; CAMPI.forEach(function (c) { $('d-' + c.id).value = ''; }); render();
  });
  render();

  // Altezza dinamica nell'iframe — stesso protocollo delle utility pubblicate
  (function () {
    if (window.parent === window) return;
    var last = 0;
    var send = function () {
      var height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height && height !== last) { last = height; window.parent.postMessage({ source: 'gb-calcolatore', type: 'height', height: height }, '*'); }
    };
    if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.body);
    window.addEventListener('load', send); send();
  })();
})();
