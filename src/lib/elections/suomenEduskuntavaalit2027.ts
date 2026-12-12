import { ApportionmentMethods } from "$lib/apportionmentMethods";

export const name = 'Suomen Eduskuntavaalit 2027';
export const date = ['2027-04-18'];
export const lastDate = ['2023-04-02'];
export const countryCode = 'FI';

export const mandateCount = 200;
export const threshold = null;
export const apportionmentMethod = ApportionmentMethods.DHONDT;
export const note = "Die Mandatsverteilung erfolgt auf Ebene der Wahlkreise. Mithilfe der Wahlkreisergebnisse der letzten Wahl werden die Stimmenanteile in den Wahlkreisen geschätzt und die Mandate entsprechend verteilt. Es kann dennoch zu Abweichungen vom tatsächlichen Ergebnis kommen."

export const data = {
  partyOrder: ['KOK', 'PS', 'SDP', 'KESK', 'VAS', 'VIHR', 'RKP', 'KD', 'LIIK', 'Å'],
  mandateOrder: ['VAS', 'SDP', 'VIHR', 'RKP', 'KESK', 'LIIK', 'KOK', 'KD', 'PS', 'Å'],
  parties: {
    KOK:     { votes: 20.82, mandates: 48, inGovernment: true },
    PS:      { votes: 20.06, mandates: 46, inGovernment: true },
    SDP:     { votes: 19.95, mandates: 43, inGovernment: false },
    KESK:    { votes: 11.29, mandates: 23, inGovernment: false },
    VAS:     { votes: 7.06,  mandates: 11, inGovernment: false },
    VIHR:    { votes: 7.04,  mandates: 13, inGovernment: false },
    RKP:     { votes: 4.31,  mandates: 9,  inGovernment: true },
    KD:      { votes: 4.22,  mandates: 5,  inGovernment: true },
    LIIK:    { votes: 2.42,  mandates: 1,  inGovernment: false },
    Å:       { votes: 0,     mandates: 1,  inGovernment: false, reservedSeats: 1 }
  },
  electoralDistricts: {
    'Helsinki': {
      mandateCount: 23,
      partyResults: {
        KOK:  { votes: 26.41, mandates: 7 },
        PS:   { votes: 11.29, mandates: 3 },
        SDP:  { votes: 20.93, mandates: 5 },
        KESK: { votes: 1.57,  mandates: 0 },
        VIHR: { votes: 15.31, mandates: 4 },
        VAS:  { votes: 11.80, mandates: 3 },
        RKP:  { votes: 5.07,  mandates: 1 },
        KD:   { votes: 1.90,  mandates: 0 },
        LIIK: { votes: 2.30,  mandates: 0 },
      }
    },
    'Uusimaa': {
      mandateCount: 37,
      partyResults: {
        KOK:  { votes: 26.21, mandates: 11 },
        PS:   { votes: 18.17, mandates: 7 },
        SDP:  { votes: 19.88, mandates: 8 },
        KESK: { votes: 4.77,  mandates: 2 },
        VIHR: { votes: 7.64,  mandates: 3 },
        VAS:  { votes: 4.56,  mandates: 1 },
        RKP:  { votes: 8.66,  mandates: 3 },
        KD:   { votes: 3.49,  mandates: 1 },
        LIIK: { votes: 3.73,  mandates: 1 },
      }
    },
    'Varsinais-Suomi': {
      mandateCount: 17,
      partyResults: {
        KOK:  { votes: 23.02, mandates: 5 },
        PS:   { votes: 19.98, mandates: 4 },
        SDP:  { votes: 18.13, mandates: 3 },
        KESK: { votes: 8.40,  mandates: 1 },
        VIHR: { votes: 6.96,  mandates: 1 },
        VAS:  { votes: 11.55, mandates: 2 },
        RKP:  { votes: 4.96,  mandates: 1 },
        KD:   { votes: 2.82,  mandates: 0 },
        LIIK: { votes: 2.35,  mandates: 0 },
      }
    },
    'Satakunta': {
      mandateCount: 8,
      partyResults: {
        KOK:  { votes: 17.04, mandates: 2 },
        PS:   { votes: 26.65, mandates: 3 },
        SDP:  { votes: 24.60, mandates: 2 },
        KESK: { votes: 13.91, mandates: 1 },
        VIHR: { votes: 2.70,  mandates: 0 },
        VAS:  { votes: 8.28,  mandates: 0 },
        RKP:  { votes: 0.35,  mandates: 0 },
        KD:   { votes: 3.21,  mandates: 0 },
        LIIK: { votes: 1.75,  mandates: 0 },
      }
    },
    'Åland/Ahvenanmaa': {
      mandateCount: 1,
      partyResults: {
        Å: { votes: 100, mandates: 1 },
      }
    },
    'Häme': {
      mandateCount: 14,
      partyResults: {
        KOK:  { votes: 21.50, mandates: 3 },
        PS:   { votes: 24.42, mandates: 4 },
        SDP:  { votes: 23.71, mandates: 4 },
        KESK: { votes: 8.64,  mandates: 1 },
        VIHR: { votes: 4.74,  mandates: 0 },
        VAS:  { votes: 5.87,  mandates: 1 },
        RKP:  { votes: 0.27,  mandates: 0 },
        KD:   { votes: 5.52,  mandates: 1 },
        LIIK: { votes: 3.14,  mandates: 0 },
      }
    },
    'Pirkanmaa': {
      mandateCount: 20,
      partyResults: {
        KOK:  { votes: 21.47, mandates: 5 },
        PS:   { votes: 20.16, mandates: 5 },
        SDP:  { votes: 25.85, mandates: 6 },
        KESK: { votes: 7.10,  mandates: 1 },
        VIHR: { votes: 7.50,  mandates: 1 },
        VAS:  { votes: 6.87,  mandates: 1 },
        RKP:  { votes: 0.30,  mandates: 0 },
        KD:   { votes: 5.46,  mandates: 1 },
        LIIK: { votes: 2.55,  mandates: 0 },
      }
    },
    'Kaakkois-Suomi': {
      mandateCount: 15,
      partyResults: {
        KOK:  { votes: 21.96, mandates: 4 },
        PS:   { votes: 22.76, mandates: 4 },
        SDP:  { votes: 23.67, mandates: 4 },
        KESK: { votes: 13.59, mandates: 2 },
        VIHR: { votes: 5.13,  mandates: 1 },
        VAS:  { votes: 3.75,  mandates: 0 },
        RKP:  { votes: 0.21,  mandates: 0 },
        KD:   { votes: 3.51,  mandates: 0 },
        LIIK: { votes: 3.51,  mandates: 0 },
      }
    },
    'Savo-Karelia': {
      mandateCount: 15,
      partyResults: {
        KOK:  { votes: 16.35, mandates: 3 },
        PS:   { votes: 20.04, mandates: 3 },
        SDP:  { votes: 19.12, mandates: 3 },
        KESK: { votes: 19.70, mandates: 3 },
        VIHR: { votes: 5.66,  mandates: 1 },
        VAS:  { votes: 5.47,  mandates: 1 },
        RKP:  { votes: 0.06,  mandates: 0 },
        KD:   { votes: 9.82,  mandates: 1 },
        LIIK: { votes: 2.09,  mandates: 0 },
      }
    },
    'Vaasa': {
      mandateCount: 16,
      partyResults: {
        KOK:  { votes: 14.22, mandates: 2 },
        PS:   { votes: 21.27, mandates: 4 },
        SDP:  { votes: 11.74, mandates: 2 },
        KESK: { votes: 17.93, mandates: 3 },
        VIHR: { votes: 2.73,  mandates: 0 },
        VAS:  { votes: 2.42,  mandates: 0 },
        RKP:  { votes: 19.27, mandates: 4 },
        KD:   { votes: 6.93,  mandates: 1 },
        LIIK: { votes: 1.50,  mandates: 0 },
      }
    },
    'Keski-Suomi': {
      mandateCount: 10,
      partyResults: {
        KOK:  { votes: 16.26, mandates: 2 },
        PS:   { votes: 20.46, mandates: 2 },
        SDP:  { votes: 22.81, mandates: 3 },
        KESK: { votes: 17.74, mandates: 2 },
        VIHR: { votes: 7.62,  mandates: 1 },
        VAS:  { votes: 6.52,  mandates: 0 },
        RKP:  { votes: 0.12,  mandates: 0 },
        KD:   { votes: 5.29,  mandates: 0 },
        LIIK: { votes: 1.33,  mandates: 0 },
      }
    },
    'Oulu': {
      mandateCount: 18,
      partyResults: {
        KOK:  { votes: 14.99, mandates: 3 },
        PS:   { votes: 25.47, mandates: 5 },
        SDP:  { votes: 13.75, mandates: 2 },
        KESK: { votes: 25.04, mandates: 5 },
        VIHR: { votes: 5.03,  mandates: 1 },
        VAS:  { votes: 9.44,  mandates: 2 },
        RKP:  { votes: 0.19,  mandates: 0 },
        KD:   { votes: 2.75,  mandates: 0 },
        LIIK: { votes: 1.07,  mandates: 0 },
      }
    },
    'Lappi': {
      mandateCount: 6,
      partyResults: {
        KOK:  { votes: 12.23, mandates: 1 },
        PS:   { votes: 26.76, mandates: 2 },
        SDP:  { votes: 18.06, mandates: 1 },
        KESK: { votes: 24.84, mandates: 2 },
        VIHR: { votes: 3.46,  mandates: 0 },
        VAS:  { votes: 9.94,  mandates: 0 },
        RKP:  { votes: 0.30,  mandates: 0 },
        KD:   { votes: 1.10,  mandates: 0 },
        LIIK: { votes: 0.65,  mandates: 0 },
      }
    },
  }
};