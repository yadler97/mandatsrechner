export const PartyColours = {
  "AT": {
    "ÖVP": "rgb(99, 195, 208)",
    "SPÖ": "rgb(227, 30, 45)",
    "FPÖ": "rgb(32, 92, 165)",
    "Grüne": "rgb(81, 165, 30)",
    "NEOS": "rgb(232, 65, 136)",
    "KPÖ": "rgb(170, 0, 0)",
    "HC": "rgb(23, 50, 83)",
    "LINKS": "rgb(92, 10, 163)",
    "BIER": "rgb(255, 204, 0)",
    "SÖZ": "rgb(60, 45, 130)"
  },
  "DE": {
    "SPD": "rgb(227, 0, 15)",
    "CDU": "rgb(21, 21, 24)",
    "CSU": "rgb(0, 138, 197)",
    "Grüne": "rgb(64, 154, 60)",
    "FDP": "rgb(255, 237, 0)",
    "AfD": "rgb(0, 158, 224)",
    "Linke": "rgb(190, 48, 117)",
    "BSW": "rgb(125, 37, 79)",
    "FW": "rgb(248, 165, 1)",
    "Volt": "rgb(138, 43, 226)",
    "Tierschutz": "rgb(0, 109, 119)",
    "PARTEI": "rgb(181, 21, 43)",
    "ÖDP": "rgb(255, 100, 0)",
    "Familie": "rgb(255, 102, 0)",
    "PIRATEN": "rgb(255, 130, 10)",
    "PDF": "rgb(245, 166, 18)",
    "SSW": "rgb(0, 60, 143)",
    "BIW": "rgb(0, 90, 176)"
  },
  "NL": {
    "PVV": "rgb(0, 0, 138)",
    "GL-PvdA": "rgb(191, 33, 33)",
    "VVD": "rgb(58, 95, 205)",
    "NSC": "rgb(239, 195, 0)",
    "D66": "rgb(0, 176, 60)",
    "BBB": "rgb(148, 192, 31)",
    "CDA": "rgb(43, 200, 77)",
    "SP": "rgb(138, 0, 0)",
    "PvdD": "rgb(0, 106, 39)",
    "DENK": "rgb(51, 191, 194)",
    "FvD": "rgb(130, 23, 23)",
    "SGP": "rgb(233, 93, 14)",
    "CU": "rgb(0, 166, 235)",
    "Volt": "rgb(86, 39, 130)",
    "JA21": "rgb(35, 43, 87)",
    "50PLUS": "rgb(139, 0, 139)"
  },
  "SI": {
    "GS": "rgb(0, 84, 165)",
    "SDS": "rgb(255, 221, 0)",
    "NSi + SLS + FOKUS": "rgb(0, 159, 227)",
    "SD": "rgb(227, 6, 19)",
    "Levica + Vesna": "rgb(147, 40, 140)",
    "Demokrati": "rgb(0, 48, 135)",
    "Resni.ca": "rgb(255, 120, 0)",
    "Pirati": "rgb(0, 0, 0)",
    "PVP": "rgb(112, 41, 99)",
    "Minorities": "rgb(128, 128, 128)"
  },
  "DK": {
    "A": "rgb(220, 36, 31)",
    "V": "rgb(0, 0, 139)",
    "M": "rgb(132, 41, 144)",
    "F": "rgb(196, 0, 6)",
    "Æ": "rgb(18, 114, 194)",
    "I": "rgb(255, 127, 42)",
    "C": "rgb(3, 69, 54)",
    "Ø": "rgb(208, 0, 77)",
    "B": "rgb(255, 0, 144)",
    "Å": "rgb(1, 223, 1)",
    "O": "rgb(231, 208, 30)",
    "H": "rgb(5, 189, 232)",
    "Grönland": "rgb(128, 128, 128)",
    "Färöer": "rgb(128, 128, 128)",
    "D": "rgb(0, 40, 70)"
  },
  "SE": {
    "S": "rgb(237, 27, 52)",
    "SD": "rgb(254, 223, 9)",
    "M": "rgb(1, 156, 219)",
    "V": "rgb(176, 0, 0)",
    "C": "rgb(18, 72, 56)",
    "KD": "rgb(35, 25, 119)",
    "MP": "rgb(43, 145, 44)",
    "L": "rgb(0, 106, 179)"
  },
  "FI": {
    "KOK": "rgb(0, 98, 136)",
    "PS": "rgb(255, 222, 85)",
    "SDP": "rgb(245, 75, 75)",
    "KESK": "rgb(58, 173, 46)",
    "VIHR": "rgb(0, 104, 69)",
    "VAS": "rgb(240, 10, 100)",
    "RKP": "rgb(255, 221, 147)",
    "KD": "rgb(43, 103, 201)",
    "LIIK": "rgb(174, 35, 117)",
    "Å": "rgb(177, 200, 0)"
  }
};

export const PartyColoursEU = {
  'EPP': { bg: '#3399FF', text: 'white' },
  'S&D': { bg: '#F0001C', text: 'white' },
  'RE':  { bg: '#FFD700', text: 'black' },
  'G/EFA': { bg: '#57B45F', text: 'white' },
  'ECR': { bg: '#111860', text: 'white' },
  'PFE': { bg: '#004494', text: 'white' },
  'Left': { bg: '#B71C1C', text: 'white' },
  'ESN': { bg: '#222222', text: 'white' },
  'NI':  { bg: '#999999', text: 'white' }
};

export function getTransColour(rgbColor: string, opacity = 0.5): string {
  return rgbColor.replace('rgb(', 'rgba(').replace(')', `, ${opacity})`);
}