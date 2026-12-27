// src/dati.js — unico punto per prezzi, composizioni e regole fiscali (vedi FONTI.md).
// BOZZA S1, generata il 2026-12-27 da tools/importa-da-p6.mjs: VOCI e LAVORI importati dal modulo
// src/dati.js del Progetto 6 (06-vendere-dopo-lavori), prezzi ricontrollati sul file .ods regionale.
// Nessun calcolo qui. Due blocchi con procedure distinte:
//   PREZZI  -> si aggiorna solo con tools/aggiorna-prezzario.mjs (S2); non tocca il blocco FISCALE.
//   FISCALE -> si aggiorna solo a mano su testo di legge in Gazzetta Ufficiale; non tocca i prezzi.
// Ipotesi marcate come nel Progetto 6: P-MUSE (quantità decise da Muse), P-CLI (composizioni approvate da Muse il 27/12/2026).

// <PREZZI:inizio>
export const EDIZIONE = {
  "edizione": 2026,
  "titoloFile": "Prezzario 2026",
  "dgr": "DGR n. 486 del 09/06/2026 (BUR n. 75 del 12/06/2026)",
  "inVigoreDal": "2026-07-01",
  "fonte": "Regione del Veneto, Prezzario regionale dei lavori pubblici, Elenco prezzi in formato aperto .ods",
  "url": "https://www.regione.veneto.it/web/lavori-pubblici/prezzario-regionale",
  "file": "fonti/prezzario/elenco-2026.ods",
  "prefissoCodici": "VEN26-",
  "dataVerifica": "2026-12-27"
};

// Riga obbligatoria in pagina e in stampa (SPEC §3.4).
export const RIGA_EDIZIONE = 'Prezzi: Prezzario regionale del Veneto, aggiornamento ' + EDIZIONE.edizione + ', DGR 486/2026';

export const NOTA_PREZZI = "Prezzi al netto dell’IVA; lavorazioni comprensive di spese generali e utile d’impresa (appalto pubblico).";

// Prezzi unitari (€, IVA esclusa), edizione EDIZIONE. Ogni codice è verificato sul file .ods.
export const VOCI = {
  "VEN26-01.05.15.00": {
    "descrizione": "Demolizione rivestimenti ceramici",
    "descrizionePrezzario": "DEMOLIZIONE TOTALE O PARZIALE DI RIVESTIMENTI CERAMICI",
    "um": "m²",
    "prezzo": 8.93
  },
  "VEN26-01.05.21.c": {
    "descrizione": "Demolizione pavimenti freddi e massetto di sottofondo",
    "descrizionePrezzario": "Pavimenti freddi",
    "um": "m²",
    "prezzo": 26.43
  },
  "VEN26-01.05.26.a": {
    "descrizione": "Smontaggio corpi sanitari",
    "descrizionePrezzario": "SMONTAGGIO DI CORPI SANITARI",
    "um": "cad",
    "prezzo": 26.88
  },
  "VEN26-01.05.07.a": {
    "descrizione": "Demolizione serramenti esterni in legno",
    "descrizionePrezzario": "Serramenti esterni in legno",
    "um": "m²",
    "prezzo": 27.1
  },
  "VEN26-01.13.07.00": {
    "descrizione": "Massetto comune",
    "descrizionePrezzario": "FORNITURA E POSA IN OPERA DI MASSETTO COMUNE",
    "um": "m²",
    "prezzo": 26.15
  },
  "VEN26-01.14.04.a": {
    "descrizione": "Pavimento/rivestimento ceramico pressato omogeneo (gres), variante a",
    "descrizionePrezzario": "FORNITURA E POSA IN OPERA DI PAVIMENTO CERAMICO PRESSATO OMOGENEO finitura superficiale grezza",
    "um": "m²",
    "prezzo": 50.64
  },
  "VEN26-01.14.04.b": {
    "descrizione": "Pavimento/rivestimento ceramico pressato omogeneo (gres), variante b",
    "descrizionePrezzario": "FORNITURA E POSA IN OPERA DI PAVIMENTO CERAMICO PRESSATO OMOGENEO finitura superficiale levigata",
    "um": "m²",
    "prezzo": 96.44
  },
  "VEN26-01.28.05.a": {
    "descrizione": "Tinteggiatura a due mani, idropittura lavabile",
    "descrizionePrezzario": "TINTEGGIATURA A DUE MANI CON IDROPITTURE LAVABILI DI LOCALI / ALLOGGI",
    "um": "m²",
    "prezzo": 21.53
  },
  "VEN26-01.28.06.00": {
    "descrizione": "Tinteggiatura a quattro mani, idropittura lavabile",
    "descrizionePrezzario": "TINTEGGIATURA A QUATTRO MANI CON IDROPITTURE LAVABILI DI LOCALI / ALLOGGI",
    "um": "m²",
    "prezzo": 36.28
  },
  "VEN26-01.25.25.c": {
    "descrizione": "Finestra PVC 2 ante a battente, Uw ≤ 1,67",
    "descrizionePrezzario": "finestra a 2 ante, a battente, trasmittanza termica Uw ≤ 1,67 W/m2K",
    "um": "m²",
    "prezzo": 485.13
  },
  "VEN26-01.25.25.g": {
    "descrizione": "Finestra PVC 1 anta a battente, Uw ≤ 1,30",
    "descrizionePrezzario": "finestra a 1 anta, a battente, trasmittanza termica Uw ≤ 1,30 W/m2K",
    "um": "m²",
    "prezzo": 590.53
  },
  "VEN26-01CAM.04.03.a": {
    "descrizione": "Cappotto EPS CAM, variante a",
    "descrizionePrezzario": "CAPPOTTO IN PANNELLI DI POLISTIRENE ESPANSO SINTERIZZATO A CELLULE CHIUSE (EPS) CAM - spessore cm 6, densità 32/35 kg/mc",
    "um": "m²",
    "prezzo": 81.52
  },
  "VEN26-01CAM.04.03.g": {
    "descrizione": "Cappotto EPS CAM, variante g",
    "descrizionePrezzario": "CAPPOTTO IN PANNELLI DI POLISTIRENE ESPANSO SINTERIZZATO A CELLULE CHIUSE (EPS) CAM - spessore cm 18, densità 32/35 kg/mc",
    "um": "m²",
    "prezzo": 129.89
  },
  "VEN26-21.01.85.a": {
    "descrizione": "Ponteggio a telaio: montaggio, nolo primo mese, smontaggio",
    "descrizionePrezzario": "PONTEGGIO A TELAIO Montaggio, nolo per il primo mese e smontaggio a fine lavori",
    "um": "m²",
    "prezzo": 17.41
  },
  "VEN26-10.01.44.03": {
    "descrizione": "Punto luce deviato, incassato IP40",
    "descrizionePrezzario": "PUNTO ELETTRIC. IN ESEC. INCASSATA IP40 (TIPO OSPEDALIERO O SIMILARE) Punto luce deviato",
    "um": "cad",
    "prezzo": 126.22
  },
  "VEN26-10.01.44.10": {
    "descrizione": "Punto presa 2x10A+T, incassato IP40",
    "descrizionePrezzario": "PUNTO ELETTRIC. IN ESEC. INCASSATA IP40 (TIPO OSPEDALIERO O SIMILARE) Punto presa 2x10A+T",
    "um": "cad",
    "prezzo": 93.53
  },
  "VEN26-10.01.44.18": {
    "descrizione": "Punto doppia presa, incassato IP40",
    "descrizionePrezzario": "PUNTO ELETTRIC. IN ESEC. INCASSATA IP40 (TIPO OSPEDALIERO O SIMILARE) Punto doppia presa universale 2x10/16A",
    "um": "cad",
    "prezzo": 129.37
  },
  "VEN26-10.01.56.02": {
    "descrizione": "Centralino da incasso 12 moduli",
    "descrizionePrezzario": "CENTRALINO DA INCASSO IN MATERIALE ISOLANTE Centralino da 12 moduli",
    "um": "cad",
    "prezzo": 114.08
  },
  "VEN26-10.01.56.04": {
    "descrizione": "Centralino da incasso 36 moduli",
    "descrizionePrezzario": "CENTRALINO DA INCASSO IN MATERIALE ISOLANTE Centralino da 36 moduli",
    "um": "cad",
    "prezzo": 167.64
  },
  "VEN26-10.01.13.02": {
    "descrizione": "Differenziale puro classe AC 2P 25A 30mA",
    "descrizionePrezzario": "INTERRUTTORE DIFFERENZIALE PURO CLASSE AC 2P, In = 25A, Idn = 30 mA",
    "um": "cad",
    "prezzo": 99.54
  },
  "VEN26-10.01.13.03": {
    "descrizione": "Differenziale puro classe AC 2P 40A 30mA",
    "descrizionePrezzario": "INTERRUTTORE DIFFERENZIALE PURO CLASSE AC 2P, In = 40A, Idn = 30 mA",
    "um": "cad",
    "prezzo": 151.18
  },
  "VEN26-11.03.36.01": {
    "descrizione": "Vaso in vetrochina a pavimento",
    "descrizionePrezzario": "VASO WATER INVETROCHINA Tipo a pavimento, dim. 52x36 cm",
    "um": "cad",
    "prezzo": 271.85
  },
  "VEN26-11.03.36.02": {
    "descrizione": "Vaso in vetrochina sospeso",
    "descrizionePrezzario": "VASO WATER INVETROCHINA Tipo sospeso, dim. 57x36 cm",
    "um": "cad",
    "prezzo": 291.11
  },
  "VEN26-11.03.10.01": {
    "descrizione": "Bidet in vetrochina",
    "descrizionePrezzario": "BIDET IN VETROCHINA Dim. 58x36 cm",
    "um": "cad",
    "prezzo": 321.56
  },
  "VEN26-11.03.10.02": {
    "descrizione": "Bidet in vetrochina sospeso",
    "descrizionePrezzario": "BIDET IN VETROCHINA Tipo sospeso, dim. 52x36 cm",
    "um": "cad",
    "prezzo": 438.32
  },
  "VEN26-11.03.16.04": {
    "descrizione": "Lavabo in vetrochina 60x50",
    "descrizionePrezzario": "LAVABO IN VETROCHINA Tipo normale, dim. 60x50 cm",
    "um": "cad",
    "prezzo": 252.63
  },
  "VEN26-11.03.16.05": {
    "descrizione": "Lavabo in vetrochina con semicolonna",
    "descrizionePrezzario": "LAVABO IN VETROCHINA Tipo normale con semicolonna, dim. 60x50 cm",
    "um": "cad",
    "prezzo": 366.93
  },
  "VEN26-11.03.30.01": {
    "descrizione": "Piatto doccia 80x80",
    "descrizionePrezzario": "PIATTO DOCCIA Dim. 80x80 cm",
    "um": "cad",
    "prezzo": 177.28
  },
  "VEN26-11.03.30.02": {
    "descrizione": "Piatto doccia 90x90",
    "descrizionePrezzario": "PIATTO DOCCIA Dim. 90x90 cm",
    "um": "cad",
    "prezzo": 297.93
  },
  "VEN26-11.03.02.01": {
    "descrizione": "Cassetta di risciacquo da incasso",
    "descrizionePrezzario": "ACCESSORI PER APPARECCHIO SANITARIO, CASSETTA DI RISCIACQUO DA INCASSO 6/9 l",
    "um": "cad",
    "prezzo": 225.35
  },
  "VEN26-11.02.11.01": {
    "descrizione": "Gruppo monocomando per lavabo",
    "descrizionePrezzario": "GRUPPO DI EROGAZIONE MONOCOMANDO per lavabi normali",
    "um": "cad",
    "prezzo": 168.41
  },
  "VEN26-11.02.11.02": {
    "descrizione": "Gruppo monocomando per bidet",
    "descrizionePrezzario": "GRUPPO DI EROGAZIONE MONOCOMANDO per bidet",
    "um": "cad",
    "prezzo": 168.41
  },
  "VEN26-11.02.38.01": {
    "descrizione": "Miscelatore termostatico da incasso per doccia",
    "descrizionePrezzario": "MISCELATORE TERMOSTATICO DA INCASSO Per doccia D=1/2\"",
    "um": "cad",
    "prezzo": 328.2
  },
  "VEN26-11.02.03.01": {
    "descrizione": "Set doccia completo",
    "descrizionePrezzario": "ACCESSORI PER APPARECCHIO SANITARIO: SET DOCCIA COMPLETO Set doccia con asta murale completo",
    "um": "cad",
    "prezzo": 124.92
  },
  "VEN26-11.02.01.01": {
    "descrizione": "Coppia di prese acqua 1/2\"",
    "descrizionePrezzario": "ACCESSORI PER APPARECCHIO SANITARIO: COPPIA DI PRESE ACQUA D=1/2\"",
    "um": "cad",
    "prezzo": 54.5
  },
  "VEN26-11.03.33.02": {
    "descrizione": "Scarico PE-HD D=40",
    "descrizionePrezzario": "SCARICO IN PE-HD D=40 mm",
    "um": "m",
    "prezzo": 10.47
  },
  "VEN26-11.03.33.04": {
    "descrizione": "Scarico PE-HD D=63",
    "descrizionePrezzario": "SCARICO IN PE-HD D=63 mm",
    "um": "m",
    "prezzo": 13.89
  },
  "VEN26-11.03.33.07": {
    "descrizione": "Scarico PE-HD D=110",
    "descrizionePrezzario": "SCARICO IN PE-HD D=110 mm",
    "um": "m",
    "prezzo": 26.57
  },
  "VEN26-12.02.84a.01": {
    "descrizione": "Pompa di calore aria/acqua R290 5 kW",
    "descrizionePrezzario": "POMPA DI CALORE ARIA/ACQUA REVERSIBILE R290 - Potenza 5,0 kW\nPotenza termica (A7/W35): 5,00 kW\nPotenza frigorifera (A35/W7): 3,90 kW\nAlimentazione: 230 V - 50 Hz",
    "um": "cad",
    "prezzo": 5663.32
  },
  "VEN26-12.02.84a.02": {
    "descrizione": "Pompa di calore aria/acqua R290 8 kW",
    "descrizionePrezzario": "POMPA DI CALORE ARIA/ACQUA REVERSIBILE R290 - Potenza 8,0 kW\nPotenza termica (A7/W35): 8,00 kW\nPotenza frigorifera (A35/W7): 5,70 kW\nAlimentazione: 230 V - 50 Hz",
    "um": "cad",
    "prezzo": 6091.23
  },
  "VEN26-12.02.48.02": {
    "descrizione": "Radiatore in alluminio interasse 600",
    "descrizionePrezzario": "RADIATORE IN ALLUMINIO interasse 600",
    "um": "kW",
    "prezzo": 173.15
  },
  "VEN26-12.02.75.02": {
    "descrizione": "Valvola termostatica per radiatore 1/2\"",
    "descrizionePrezzario": "VALVOLA TERMOSTATICA PER RADIATORE D = 1/2\"",
    "um": "cad",
    "prezzo": 60.95
  }
};

// Composizioni e regole di quantità, identiche al Progetto 6 (vedi FONTI.md §2 per i punti aperti).
export const LAVORI = {
  "bagno": {
    "etichetta": "Bagno",
    "regola": "a corpo per bagno: 1 fino a 90 m², 2 oltre (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-01.05.26.a",
          "VEN26-01.05.26.a"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 4
        },
        "ip": "P-CLI: 4 sanitari smontati"
      },
      {
        "v": [
          "VEN26-01.05.15.00",
          "VEN26-01.05.15.00"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 20
        },
        "ip": "P-CLI: 20 m² di rivestimento"
      },
      {
        "v": [
          "VEN26-01.05.21.c",
          "VEN26-01.05.21.c"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 5
        },
        "ip": "P-CLI: 5 m² di pavimento"
      },
      {
        "v": [
          "VEN26-01.13.07.00",
          "VEN26-01.13.07.00"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 5
        },
        "ip": "P-CLI: 5 m² di massetto"
      },
      {
        "v": [
          "VEN26-01.14.04.a",
          "VEN26-01.14.04.b"
        ],
        "nome": "Gres porcellanato, fornitura e posa (varianti a–b)",
        "q": {
          "tipo": "perBagno",
          "n": 25
        },
        "ip": "P-CLI: 25 m² di gres (5 pavimento + 20 pareti)"
      },
      {
        "v": [
          "VEN26-11.03.36.01",
          "VEN26-11.03.36.02"
        ],
        "nome": "Vaso in vetrochina, a pavimento o sospeso",
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.03.10.01",
          "VEN26-11.03.10.02"
        ],
        "nome": "Bidet in vetrochina, a pavimento o sospeso",
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.03.16.04",
          "VEN26-11.03.16.05"
        ],
        "nome": "Lavabo in vetrochina, con o senza semicolonna",
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.03.30.01",
          "VEN26-11.03.30.02"
        ],
        "nome": "Piatto doccia, da 80x80 a 90x90",
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.03.02.01",
          "VEN26-11.03.02.01"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.02.11.01",
          "VEN26-11.02.11.01"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.02.11.02",
          "VEN26-11.02.11.02"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.02.38.01",
          "VEN26-11.02.38.01"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.02.03.01",
          "VEN26-11.02.03.01"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.02.01.01",
          "VEN26-11.02.01.01"
        ],
        "q": {
          "tipo": "perBagno",
          "n": 4
        },
        "ip": "P-CLI: 4 coppie di prese acqua"
      },
      {
        "v": [
          "VEN26-11.03.33.02",
          "VEN26-11.03.33.07"
        ],
        "nome": "Scarichi in PE-HD, da D40 a D110",
        "q": {
          "tipo": "perBagno",
          "n": 8
        },
        "ip": "P-CLI: 8 m di scarichi"
      }
    ]
  },
  "cucina": {
    "etichetta": "Cucina (opere e impianti, senza arredo)",
    "regola": "a corpo, una (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-01.05.15.00",
          "VEN26-01.05.15.00"
        ],
        "q": {
          "tipo": "fisso",
          "n": 6
        },
        "ip": "P-CLI: 6 m² di rivestimento"
      },
      {
        "v": [
          "VEN26-01.14.04.a",
          "VEN26-01.14.04.b"
        ],
        "nome": "Gres porcellanato, fornitura e posa (varianti a–b)",
        "q": {
          "tipo": "fisso",
          "n": 6
        },
        "ip": "P-CLI: 6 m² di gres a parete"
      },
      {
        "v": [
          "VEN26-11.02.01.01",
          "VEN26-11.02.01.01"
        ],
        "q": {
          "tipo": "fisso",
          "n": 1
        }
      },
      {
        "v": [
          "VEN26-11.03.33.02",
          "VEN26-11.03.33.04"
        ],
        "nome": "Scarico in PE-HD, da D40 a D63",
        "q": {
          "tipo": "fisso",
          "n": 3
        },
        "ip": "P-CLI: 3 m di scarico"
      },
      {
        "v": [
          "VEN26-10.01.44.10",
          "VEN26-10.01.44.18"
        ],
        "nome": "Punti presa, singola o doppia",
        "q": {
          "tipo": "fisso",
          "n": 6
        },
        "ip": "P-CLI: 6 punti presa"
      }
    ]
  },
  "impianti": {
    "etichetta": "Impianto elettrico",
    "regola": "al m² di superficie (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-10.01.44.10",
          "VEN26-10.01.44.03"
        ],
        "nome": "Punti luce e presa incassati",
        "q": {
          "tipo": "perM2",
          "k": 0.5
        },
        "ip": "P-CLI: 0,5 punti per m²"
      },
      {
        "v": [
          "VEN26-10.01.56.02",
          "VEN26-10.01.56.04"
        ],
        "nome": "Centralino da incasso, da 12 a 36 moduli",
        "q": {
          "tipo": "fisso",
          "n": 1
        },
        "ip": "P-CLI: un centralino"
      },
      {
        "v": [
          "VEN26-10.01.13.02",
          "VEN26-10.01.13.03"
        ],
        "nome": "Interruttori differenziali, da 25 a 40 A",
        "q": {
          "tipo": "fisso",
          "n": 2
        },
        "ip": "P-CLI: due differenziali"
      }
    ]
  },
  "termici": {
    "etichetta": "Impianto termico",
    "regola": "a corpo (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-12.02.84a.01",
          "VEN26-12.02.84a.02"
        ],
        "nome": "Pompa di calore aria/acqua, da 5 a 8 kW",
        "q": {
          "tipo": "fisso",
          "n": 1
        },
        "ip": "P-CLI: pompa di calore 5–8 kW (non caldaia a gas: esclusa dalla detrazione)"
      },
      {
        "v": [
          "VEN26-12.02.48.02",
          "VEN26-12.02.48.02"
        ],
        "q": {
          "tipo": "perM2",
          "k": 0.1
        },
        "ip": "P-CLI: 0,1 kW di radiatori per m²"
      },
      {
        "v": [
          "VEN26-12.02.75.02",
          "VEN26-12.02.75.02"
        ],
        "q": {
          "tipo": "perM2Ceil",
          "k": 0.1
        },
        "ip": "P-CLI: una valvola ogni 10 m², per eccesso"
      }
    ]
  },
  "serramenti": {
    "etichetta": "Serramenti",
    "regola": "una finestra ogni 12 m², per eccesso (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-01.05.07.a",
          "VEN26-01.05.07.a"
        ],
        "q": {
          "tipo": "finestre",
          "m2": 1.8
        },
        "ip": "P-CLI: 1,8 m² per finestra"
      },
      {
        "v": [
          "VEN26-01.25.25.c",
          "VEN26-01.25.25.g"
        ],
        "nome": "Finestre in PVC, da 2 ante Uw ≤ 1,67 a 1 anta Uw ≤ 1,30",
        "q": {
          "tipo": "finestre",
          "m2": 1.8
        },
        "ip": "P-CLI: 1,8 m² per finestra"
      }
    ]
  },
  "pavimenti": {
    "etichetta": "Pavimenti",
    "regola": "al m² sull’85% della superficie (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-01.05.21.c",
          "VEN26-01.05.21.c"
        ],
        "q": {
          "tipo": "perM2",
          "k": 0.85
        }
      },
      {
        "v": [
          "VEN26-01.13.07.00",
          "VEN26-01.13.07.00"
        ],
        "q": {
          "tipo": "perM2",
          "k": 0.85
        }
      },
      {
        "v": [
          "VEN26-01.14.04.a",
          "VEN26-01.14.04.b"
        ],
        "nome": "Gres porcellanato, fornitura e posa (varianti a–b)",
        "q": {
          "tipo": "perM2",
          "k": 0.85
        }
      }
    ]
  },
  "tinteggiatura": {
    "etichetta": "Tinteggiatura completa",
    "regola": "m² di parete = 2,6 × superficie (P-MUSE)",
    "righe": [
      {
        "v": [
          "VEN26-01.28.05.a",
          "VEN26-01.28.06.00"
        ],
        "nome": "Tinteggiatura con idropittura lavabile, da due a quattro mani",
        "q": {
          "tipo": "perM2",
          "k": 2.6
        }
      }
    ]
  },
  "cappotto": {
    "etichetta": "Cappotto / facciata",
    "regola": "m² di facciata indicati da chi compila; valore proposto 1,2 × superficie (P-MUSE)",
    "avvertenza": "In condominio richiede la delibera dell’assemblea e il costo è la quota di competenza, non l’intera facciata.",
    "righe": [
      {
        "v": [
          "VEN26-01CAM.04.03.a",
          "VEN26-01CAM.04.03.g"
        ],
        "nome": "Cappotto in EPS (CAM), varianti a–g",
        "q": {
          "tipo": "facciata"
        },
        "ip": "m² di facciata"
      },
      {
        "v": [
          "VEN26-21.01.85.a",
          "VEN26-21.01.85.a"
        ],
        "q": {
          "tipo": "facciata"
        },
        "ip": "P-CLI: ponteggio sulla stessa superficie, un mese"
      }
    ]
  }
};

export const FACCIATA_PROPOSTA = 1.2;
// <PREZZI:fine>

// Ipotesi di catena, non prezzi: IVA e accessori (decisioni Muse/Marco del 27/12/2026, Progetto 6).
export const IVA = {
  "aliquota": 0.1,
  "nota": "IVA 10% per interventi di recupero su abitazioni, applicata a tutte le voci."
};
export const ACCESSORI = {
  "aliquota": 0.1,
  "etichetta": "Costi accessori e imprevisti",
  "nota": "Copre solo in parte discarica, assistenze murarie, pratiche edilizie e tecnico."
};
// Regole di quantità ricavate (Progetto 6, P-MUSE); il motore le legge da qui.
export const QUANTITA = {
  bagni: { soglia: 90, fino: 1, oltre: 2, scelte: [1, 2, 3],
    nota: 'Automatico: 1 bagno fino a 90 m², 2 oltre (Progetto 6). La scelta manuale prevale (Muse, 27/12/2026).' },
  m2PerFinestra: 12, // una finestra ogni 12 m², per eccesso
};

// Che cosa copre il +10% e che cosa resta fuori: testo definitivo della SPEC (Muse, 27/12/2026).
// Aritmetica identica al Progetto 6; cambia solo la dicitura (FONTI.md §2.4).
export const COPERTURA_ACCESSORI = 'Imprevisti e accessori minori di cantiere.';
export const ESCLUSIONI = [
  'parcelle tecniche e direzione lavori',
  'oneri e diritti comunali',
  'allacci',
  'arredi, compreso l’arredo della cucina',
  'trasloco e sistemazioni temporanee',
  'opere strutturali e adeguamento sismico',
  'bonifiche',
  'maggiorazioni per vincoli o per accesso difficile al cantiere',
];

// <FISCALE:inizio>
export const FISCALE = {
  dataVerifica: '2026-12-27',
  tetto: 96000,
  rate: 10,
  base: 'spesa IVA compresa',
  aliquote: {
    2026: { principale: 0.50, altro: 0.36, validita: 'spese sostenute nel 2026', stato: 'in vigore',
      fonte: 'art. 16 c. 1 D.L. 63/2013, testo modificato da L. 30/12/2025 n. 199, art. 1 c. 22 (GU n. 301 del 30/12/2025, S.O. n. 42)' },
    2027: { principale: 0.36, altro: 0.30, validita: 'spese sostenute nel 2027', stato: 'legge vigente al 2026-12-27',
      fonte: 'disciplina vigente al 2026-12-27; proroga 50%/36% nel ddl di bilancio 2027 (A.C. 3174-bis-A), approvato dalla Camera il 22/12/2026, non ancora legge',
      nota: 'Salvo proroga in approvazione.' },
  },
};
// <FISCALE:fine>
