# Casi S2 per il riscontro del motore — Progetto 7 «Quanto costa ristrutturare?»

Calcolati a mano da Muse il 27 dicembre 2026, dai casi verificati del
Progetto 6 (CASI-S2 del Progetto 6, ricalcolo Muse chiuso il 27 dicembre
2026). La CLI costruisce il motore in S2 e confronta i suoi risultati con
questi: devono coincidere al centesimo. Valori non arrotondati nei passaggi,
arrotondamento all'euro solo in visualizzazione.

## Convenzioni e quantità usate nei casi

- Arrotondamento per riga (regola fissata al riscontro S2 di Muse del
  27 dicembre 2026): ogni riga di composizione è arrotondata al centesimo,
  per eccesso sui mezzi centesimi, prima della somma; i totali di lavoro
  sono somme di righe già arrotondate. È la regola del motore del
  Progetto 6. Nei casi qui sotto i «prezzi composti a m²» sono una
  scorciatoia di lettura: quando la moltiplicazione unica per il prezzo
  composto e la somma delle righe arrotondate differiscono di un
  centesimo, vale la somma delle righe. Nei casi F2 e F5 la prima versione
  di questo file, calcolata da Muse con il prezzo composto, era più bassa
  di un centesimo sui pavimenti a 93,5 m²: la versione corretta è quella
  del motore, come dimostra anche il caso b-bis del Progetto 6, dove i
  pavimenti a 161,5 m² valgono 16.670,04 € per somma di righe e non
  16.670,03 € per prezzo composto.
- Catena: lavori → +10% accessori e imprevisti (arrotondato all'euro nel
  passaggio) → imponibile → IVA 10% (arrotondata nel passaggio) → costo IVA
  compresa. È la catena passo-passo del Progetto 6, non la moltiplicazione
  diretta per 1,21: sui centesimi i due metodi possono differire di un
  centesimo e vale il passo-passo.
- Bagno a corpo, per 1 bagno: 4.155,39 – 5.800,16 € (caso b del Progetto 6;
  per 2 bagni: 8.310,78 – 11.600,32 €, caso d).
- Cucina a corpo (opere e impianti, senza arredo), quantità fissa come nei
  casi del Progetto 6: 1.004,51 – 1.504,61 €.
- Impianto elettrico: punti luce = superficie / 2 (80 m² → 40, 190 m² → 95
  nei casi verificati), più le due voci fisse (114,08 – 167,64 € e
  199,08 – 302,36 €). Prezzo a punto: 93,53 – 126,22 €.
- Impianto termico: kW = superficie / 10 (80 m² → 8, 190 m² → 19), elementi
  pari ai kW; pompa 5.663,32 – 6.091,23 €, 173,15 €/kW, 60,95 € a elemento.
- Serramenti: finestre = ceil(superficie / 12), 1,8 m² a finestra; prezzo
  complessivo a m²: (27,10 + 485,13) – (27,10 + 590,53) €.
- Pavimenti: 85% della superficie; prezzo complessivo a m²:
  (26,43 + 26,15 + 50,64) – (26,43 + 26,15 + 96,44) €.
- Tinteggiatura: 2,6 × superficie; 21,53 – 36,28 €/m².
- Cappotto: facciata = 1,2 × superficie; prezzo complessivo a m²:
  (81,52 + 17,41) – (129,89 + 17,41) €.
- Se il `src/dati.js` della S1 applica regole di quantità diverse da
  queste, la CLI si ferma e le segnala come punto aperto prima di
  confrontare i casi: i casi non si adattano al motore, è il motore che
  deve risultare coerente con le regole verificate del Progetto 6.

## Caso F1 — 80 m², solo bagno, bagni in automatico (1), abitazione principale, pagamento 2026

- Bagno (1): 4.155,39 – 5.800,16
- Lavori: **4.155,39 – 5.800,16**
- Accessori 10%: 415,54 – 580,02 → imponibile 4.570,93 – 6.380,18
- IVA 10%: 457,09 – 638,02
- **Costo IVA compresa: 5.028,02 – 7.018,20**
- Detrazione 50%: 2.514,01 – 3.509,10 (10 rate da 251,40 – 350,91)
- Costo netto dopo detrazione: 2.514,01 – 3.509,10

## Caso F2 — 110 m², tutti i lavori, bagni in automatico (2), finestre in automatico (10, 18,0 m²), abitazione principale, pagamento 2026

| Lavoro | Quantità | Minimo | Massimo |
|---|---|---:|---:|
| Bagno | 2 | 8.310,78 | 11.600,32 |
| Cucina | a corpo | 1.004,51 | 1.504,61 |
| Impianto elettrico | 55 punti | 5.457,31 | 7.412,10 |
| Impianto termico | 11 kW | 8.238,42 | 8.666,33 |
| Serramenti | 18,0 m² | 9.220,14 | 11.117,34 |
| Pavimenti | 93,5 m² | 9.651,08 | 13.933,38 |
| Tinteggiatura | 286 m² | 6.157,58 | 10.376,08 |
| Cappotto | 132 m² facciata | 13.058,76 | 19.443,60 |
| **Lavori** | | **61.098,58** | **84.053,76** |

- Pavimenti per riga: 2.471,21 + 2.445,03 + 4.734,84 = 9.651,08 (minimo) e
  2.471,21 + 2.445,03 + 9.017,14 = 13.933,38 (massimo).
- Accessori 10%: 6.109,86 – 8.405,38 → imponibile 67.208,44 – 92.459,14
- IVA 10%: 6.720,84 – 9.245,91
- **Costo IVA compresa: 73.929,28 – 101.705,05**
- Detrazione 50%: sul minimo, base 73.929,28 (sotto il tetto) → 36.964,64;
  sul massimo, base oltre il tetto di 96.000 € → detrazione ferma a
  **48.000,00**. Il tetto si applica per lato, sulla spesa IVA compresa:
  questo caso verifica proprio l'applicazione asimmetrica.
- Costo netto dopo detrazione: 36.964,64 – 53.705,05

## Caso F3 — 190 m², tutti i lavori, bagni in automatico (2), tetto di detrazione superato su entrambi i lati, abitazione principale, pagamento 2026

È il caso b-bis del Progetto 6, riportato senza le parti di vendita.

- Lavori: **93.239,14 – 129.466,16**
- Accessori 10%: 9.323,91 – 12.946,62 → imponibile 102.563,05 – 142.412,78
- IVA 10%: 10.256,31 – 14.241,28
- **Costo IVA compresa: 112.819,36 – 156.654,06**
- Detrazione 50%: base oltre il tetto su entrambi i lati → **48.000,00**
  (10 rate da 4.800,00)
- Costo netto dopo detrazione: 64.819,36 – 108.654,06

## Caso F4 — 110 m², solo serramenti, quantità modificata dal livello «Dettagli»: 6 finestre invece di 10

- Serramenti automatici (10 finestre, 18,0 m²): 9.220,14 – 11.117,34 →
  costo IVA compresa **11.156,37 – 13.451,98** (riferimento).
- Serramenti con dettagli (6 finestre, 10,8 m²): 5.532,08 – 6.670,40
- Accessori 10%: 553,21 – 667,04 → imponibile 6.085,29 – 7.337,44
- IVA 10%: 608,53 – 733,74
- **Costo IVA compresa con dettagli: 6.693,82 – 8.071,18**
- Il caso verifica che il livello dettagli sostituisce la quantità
  automatica e che il ripristino ai valori automatici torna al riferimento.

## Caso F5 — 110 m², tutti i lavori, bagni corretti a mano: 1 invece di 2

- Lavori: **56.943,19 – 78.253,60** (caso F2 meno un bagno a corpo)
- Accessori 10%: 5.694,32 – 7.825,36 → imponibile 62.637,51 – 86.078,96
- IVA 10%: 6.263,75 – 8.607,90
- **Costo IVA compresa: 68.901,26 – 94.686,86**
- Differenza rispetto a F2: −5.028,02 / −7.018,19. Sul lato massimo la
  differenza è di un centesimo inferiore al costo IVA compresa di un
  bagno del caso F1 (7.018,20), per effetto dell'arrotondamento per riga
  dei pavimenti presente in F2 e F5 e assente in F1: è l'esito corretto
  della regola per riga, non un errore. Il caso verifica che la correzione
  manuale dei bagni prevale sulla regola automatica e produce una
  differenza documentabile.
