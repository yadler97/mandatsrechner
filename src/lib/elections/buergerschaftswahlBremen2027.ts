import { ApportionmentMethods } from "$lib/apportionmentMethods";

export const name = 'Bürgerschaftswahl Bremen 2027';
export const date = ['2027-05-30'];
export const lastDate = ['2023-05-14'];
export const countryCode = 'DE';

export const mandateCount = 87;
export const threshold = 5;
export const apportionmentMethod = ApportionmentMethods.SAINTE_LAGUE;
export const note = "Die Mandatsverteilung erfolgt auf Ebene der Wahlkreise. Mithilfe der Wahlkreisergebnisse der letzten Wahl werden die Stimmenanteile in den Wahlkreisen geschätzt und die Mandate entsprechend verteilt. Es kann dennoch zu Abweichungen vom tatsächlichen Ergebnis kommen."

export const data = {
  partyOrder: ['SPD', 'CDU', 'Grüne', 'Linke', 'BIW', 'FDP', 'Volt', 'AfD', 'BSW'],
  mandateOrder: ['BSW', 'Linke', 'SPD', 'Grüne', 'Volt', 'FDP', 'CDU', 'BIW', 'AfD'],
  parties: {
    SPD:   { votes: 29.80, mandates: 27, inGovernment: true },
    CDU:   { votes: 26.22, mandates: 24, inGovernment: false },
    Grüne: { votes: 11.89, mandates: 11, inGovernment: true },
    Linke: { votes: 10.89, mandates: 10, inGovernment: true },
    BIW:   { votes: 9.39,  mandates: 10, inGovernment: false },
    FDP:   { votes: 5.08,  mandates: 5,  inGovernment: false },
    Volt:  { votes: 1.97,  mandates: 0,  inGovernment: false },
    AfD:   { votes: 0,     mandates: 0,  inGovernment: false },
    BSW:   { votes: 0,     mandates: 0,  inGovernment: false },
  },
  electoralDistricts: {
    'Bremen': {
      mandateCount: 72,
      partyResults: {
        SPD:   { votes: 29.92, mandates: 23 },
        CDU:   { votes: 26.95, mandates: 21 },
        Grüne: { votes: 11.69, mandates: 9 },
        Linke: { votes: 11.61, mandates: 9 },
        BIW:   { votes: 7.39,  mandates: 6 },
        FDP:   { votes: 5.05,  mandates: 4 },
        Volt:  { votes: 2.26,  mandates: 0 },
        AfD:   { votes: 0,     mandates: 0 },
        BSW:   { votes: 0,     mandates: 0 },
      }
    },
    'Bremerhaven': {
      mandateCount: 15,
      partyResults: {
        SPD:   { votes: 29.00, mandates: 4 },
        CDU:   { votes: 21.35, mandates: 3 },
        Grüne: { votes: 13.23, mandates: 2 },
        Linke: { votes: 6.13,  mandates: 1 },
        BIW:   { votes: 22.73, mandates: 4 },
        FDP:   { votes: 5.23,  mandates: 1 },
        Volt:  { votes: 0,     mandates: 0 },
        AfD:   { votes: 0,     mandates: 0 },
        BSW:   { votes: 0,     mandates: 0 },
      }
    }
  }
};