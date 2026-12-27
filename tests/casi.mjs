// Casi di Muse (CASI-S2.md, 27/12/2026). Attese trascritte dal documento, non dal motore.
// F2 e F5 corretti da Muse il 27/12/2026 (arrotondamento per riga, come nel Progetto 6).
const tutti = ['bagno', 'cucina', 'impianti', 'termici', 'serramenti', 'pavimenti', 'tinteggiatura', 'cappotto'];
const d26 = { anno: 2026, principale: true };
export const CASI = {
  F1: { input: { m2: 80, lavori: ['bagno'], detrazione: d26 },
    attese: { lavori: [4155.39, 5800.16], accessori: [415.54, 580.02], imponibile: [4570.93, 6380.18], iva: [457.09, 638.02],
      totale: [5028.02, 7018.20], detrazione: [2514.01, 3509.10], rata: [251.40, 350.91], netto: [2514.01, 3509.10] } },
  F2: { input: { m2: 110, lavori: tutti, detrazione: d26 },
    attese: { lavori: [61098.58, 84053.76], accessori: [6109.86, 8405.38], imponibile: [67208.44, 92459.14], iva: [6720.84, 9245.91],
      totale: [73929.28, 101705.05], detrazione: [36964.64, 48000.00], netto: [36964.64, 53705.05] } },
  F3: { input: { m2: 190, lavori: tutti, detrazione: d26 },
    attese: { lavori: [93239.14, 129466.16], accessori: [9323.91, 12946.62], imponibile: [102563.05, 142412.78], iva: [10256.31, 14241.28],
      totale: [112819.36, 156654.06], detrazione: [48000.00, 48000.00], rata: [4800.00, 4800.00], netto: [64819.36, 108654.06] } },
  F4rif: { input: { m2: 110, lavori: ['serramenti'] }, attese: { lavori: [9220.14, 11117.34], totale: [11156.37, 13451.98] } },
  F4: { input: { m2: 110, lavori: ['serramenti'], dettagli: { finestre: 6 } },
    attese: { lavori: [5532.08, 6670.40], accessori: [553.21, 667.04], imponibile: [6085.29, 7337.44], iva: [608.53, 733.74], totale: [6693.82, 8071.18] } },
  F5: { input: { m2: 110, lavori: tutti, dettagli: { bagni: 1 } },
    attese: { totale: [68901.26, 94686.86] } },
};
