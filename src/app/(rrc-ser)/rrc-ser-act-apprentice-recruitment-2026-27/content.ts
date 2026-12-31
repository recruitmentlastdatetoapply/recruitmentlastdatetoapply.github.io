// Verified plain-English EAV content for South Eastern Railway (RRC/SER) Act Apprentice 2026-27.
// Source: 20-page official PDF (uploaded as rrcer.pdf; actual doc = RRC/SER, Notice dt. 30/12/2026).
// SHA-256: e86ab26cefa359a3a317e5d60dd366bd4f9bab7b26ec7b934c844c689c5de7e3

export const PDF_META = {
  noticeNo: 'SER/P-HQ/RRC/PERS/ACT APPRENTICES/2026-27',
  noticeDate: '30 December 2026',
  checkedDate: '2026-12-31',
  checkedDisplay: '31 December 2026',
  slots: 3565,
  units: 34,
  pages: 20,
  sha256: 'e86ab26cefa359a3a317e5d60dd366bd4f9bab7b26ec7b934c844c689c5de7e3',
  portalUrl: 'https://www.rrcser.co.in',
};

export const CENTERPIECE_TEXT =
  'South Eastern Railway (RRC/SER) invites online Act Apprentice applications for 3,565 training slots across 34 workshops and depots (Notice SER/P-HQ/RRC/PERS/ACT APPRENTICES/2026-27, dated 30 Dec 2026). Portal rrcser.co.in closes Friday, 29 Jan 2027 at 23:59 Hrs (fee ₹100; SC/ST/PwD/Women ₹0). Eligibility requires Class 10 (50%+) plus ITI, aged 15–24 on 1 Jan 2027; 10th-only merit applies.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'dates', label: 'Key dates' },
  { id: 'units', label: '34 units (3,565)' },
  { id: 'trades', label: 'Top trades' },
  { id: 'eligibility', label: 'Age & qualification' },
  { id: 'selection', label: 'Merit & fee' },
  { id: 'medical', label: 'Medical & PwD' },
  { id: 'annexures', label: '9 forms (pp. 11–20)' },
  { id: 'audit', label: 'Math errors & quirks' },
  { id: 'faq', label: 'FAQ' },
];

export const DATES_ROWS: [string, string, string][] = [
  ['Notice date & portal opens', '30 December 2026', 'Wednesday — online only at rrcser.co.in'],
  ['Age cut-off date', '1 January 2027', 'Friday (15 completed to under 24 completed years)'],
  ['Closing date & time', '29 January 2027, 23:59 Hrs', 'Friday (31 days incl.; 23 wkdays, 8 wkend; TZ unprinted, IST implied)'],
  ['Merit list & DV schedule', 'To be announced', '1.5× slots (~5,348 candidates) notified via email/SMS'],
];

// [unitLabel, UR, OBC, SC, ST, Total, PwD, ESM]
export const UNIT_ROWS: [string, string, string, string, string, string, string, string][] = [
  ['1. Kharagpur Workshop', '182', '98', '54', '26', '360', '14', '11'],
  ['2. Engineering Workshop / Sini', '51', '25', '17', '7', '100', '4', '3'],
  ['3. Track Machine Workshop / Sini', '4', '2', '1', '0', '7', '0', '0'],
  ['4. Elect(G) / Sr.DEE(G) / Adra', '16', '8', '5', '1', '30', '1', '1'],
  ['5. Carriage & Wagon Depot / Adra', '33', '18', '9', '5', '65', '3', '2'],
  ['6. Diesel Loco Shed / BKSC', '17', '9', '5', '2', '33', '1', '1'],
  ['7. TRD Depot / Electrical / Adra', '15', '8', '4', '3', '30', '1', '1'],
  ['8. Electric Loco Shed / BKSC', '15', '9', '4', '3', '31', '1', '1'],
  ['9. SSE(Works) / Engg / Adra', '12', '6', '4', '2', '24', '1', '1'],
  ['10. (P.Way) / Engg / Adra', '235', '127', '67', '33', '462', '18', '14'],
  ['11. Elect(G) / Sr.DEE(G) / Chakradharpur', '47', '25', '13', '8', '93', '4', '3'],
  ['12. Electric Traction Depot / Chakradharpur', '15', '8', '4', '3', '30', '1', '1'],
  ['13. Carriage & Wagon Depot / Chakradharpur', '35', '16', '9', '5', '65', '3', '2'],
  ['14. Electric Loco Shed / Tata', '36', '20', '10', '6', '72', '3', '2'],
  ['15. SSE(Works) / Engg / Chakradharpur', '20', '11', '6', '3', '40', '2', '1'],
  ['16. Electric Loco Shed / Bondamunda', '26', '14', '6', '4', '50', '2', '1'],
  ['17. Diesel Loco Shed / Bondamunda', '27', '14', '7', '3', '51', '2', '2'],
  ['18. Electric Loco Shed / ROU*', '17', '11', '5', '1*', '35*', '1', '1'],
  ['19. (P.Way) / Engg / Chakradharpur', '262', '144', '75', '41', '522', '21', '16'],
  ['20. Signal & Telecom (Workshop) / Kharagpur', '45', '25', '13', '7', '90', '4', '3'],
  ['21. Track Machine Workshop / Kharagpur', '59', '33', '19', '9', '120', '5', '4'],
  ['22. SSE(Works) / Engg / Kharagpur', '14', '8', '4', '2', '28', '1', '1'],
  ['23. Carriage & Wagon Depot / Kharagpur', '61', '33', '18', '9', '121', '5', '4'],
  ['24. Diesel Loco Shed / Kharagpur', '27', '13', '7', '3', '50', '2', '2'],
  ['25. Elect(G) / Sr.DEE(G) / Kharagpur', '46', '24', '14', '6', '90', '4', '3'],
  ['26. TRD Depot / Electrical / Kharagpur', '20', '10', '6', '4', '40', '2', '1'],
  ['27. EMU Shed / Electrical / TPKR', '15', '9', '4', '2', '30', '1', '1'],
  ['28. Electric Loco Shed / Santragachi', '18', '10', '4', '4', '36', '1', '1'],
  ['29. (P.Way) / Engg / Kharagpur*', '277', '146', '86', '42*', '551*', '22', '17'],
  ['30. Carriage & Wagon Depot / Ranchi', '25', '14', '7', '4', '50', '2', '2'],
  ['31. Elect(G) / Sr.DEE(G) / Ranchi', '8', '5', '1', '1', '15', '1', '1'],
  ['32. TRD Depot / Electrical / Ranchi', '6', '2', '2', '0', '10', '0', '0'],
  ['33. SSE(Works) / Engg / Ranchi', '12', '6', '4', '2', '24', '1', '1'],
  ['34. (P.Way) / Engg / Ranchi', '105', '59', '30', '16', '210', '8', '6'],
  ['Sum of Printed Totals (0 EWS)', '1,803', '970', '524', '267*', '3,565*', '142', '111'],
];

export const TOP_TRADES: [string, string, string][] = [
  ['Fitter', '997', '28.0%'],
  ['Electrician', '377', '10.6%'],
  ['Welder (G&E)', '268', '7.5%'],
  ['Carpenter', '181', '5.1%'],
  ['Structural Welder', '174', '4.9%'],
  ['Painter (General) / Advance Welder', '130 each', '3.6% each'],
  ['MMTM', '126', '3.5%'],
  ['Machinist Grinder / Mason / Surveyor / Quality Assurance Asst.', '116 each', '3.3% each'],
];

export const AGE_ROWS: [string, string, string, string][] = [
  ['General (UR)', 'None', 'Under 24 yrs', '02 Jan 2003 – 01 Jan 2012'],
  ['OBC', '+3 years', 'Under 27 yrs', '02 Jan 2000 – 01 Jan 2012'],
  ['SC / ST', '+5 years', 'Under 29 yrs', '02 Jan 1998 – 01 Jan 2012'],
  ['PwD (UR / OBC / SC-ST)', '+10 years', 'Under 34 / 37 / 39 yrs', '02 Jan 1993 / 1990 / 1988'],
  ['Ex-Servicemen (≥6 mo continuous)', 'PDF Cl. 2.1(iii) wording garbled*', 'Defence service + 3 yrs', 'Barred if re-employed Civil Govt. via ESM'],
];

export const FEE_ROWS: [string, string, string][] = [
  ['UR / OBC / Male', '₹100 (non-refundable)', 'UPI, e-Wallets, net banking, credit/debit cards (charges extra)'],
  ['SC / ST / PwD / Women', '₹0 (exempt)', 'Upload prescribed exemption annexure format'],
];

export const ANNEXURE_ROWS: [string, string, string, string][] = [
  ['pp. 11–12', 'ANNEXURE-II (text)', 'Medical Fitness Proforma (Schedule-II, Rule 4)', 'Duplicate label vs OBC form (p. 14)'],
  ['p. 13', 'Annexure - I (text, Page 17 of 16)', 'SC / ST Caste Certificate', 'Duplicate label vs vacancy tables (p. 4)'],
  ['p. 14', 'Annexure-II (image, Page 18 of 16)', 'OBC-NCL Certificate (GoI format)', 'OM 36012/22/93 & 36033/1/2013'],
  ['p. 15', 'Annexure-IIA (image)', 'OBC-NCL Self-Declaration', 'Prints typo “08.03.1993” below 08.09.1993'],
  ['p. 16', 'Annexure - III (image)', 'Disability Certificate FORM-II', 'Amputation / paralysis / blindness'],
  ['p. 17', 'Annexure - IV (image)', 'Disability Certificate FORM-III', 'Multiple disabilities (legacy wording)'],
  ['p. 18', 'Annexure - V (image)', 'Disability Certificate FORM-IV', 'Other cases (S.O. 908(E), 31.12.1996)'],
  ['p. 19', 'Annexure - VI (image, watermarked)', 'EWS Income & Asset Cert (< ₹8L)', '0 EWS columns in all 34 slot tables'],
  ['p. 20', 'Annexure - VII (image, watermarked)', 'EBC Fee Waiver (< ₹50,000/yr)', 'No EBC waiver printed in Clause 3 (p. 1)'],
];

export const AUDIT_ROWS: [string, string, string][] = [
  ['Unit 18 & Unit 29 arithmetic errors', 'ROU ST=1 (sum 34 ≠ 35; trade ST=2); P.Way/KGP Painter=38 (sum 39) & ST=42 (sum 43)', 'Expect 3,565 printed unit totals (3,564 cat. sum; 3,566 raw rows).'],
  ['3% prose vs 4% PwD tables', 'Cl. 4.8 (p. 2) prints 3%, yet 142 / 3,565 = 3.98% matches exact 4% rounding', 'Use unit-table PwD counts (ESM = 111, exact 3%).'],
  ['Additional subjects wording clash', 'Cl. 2.2 excludes additional subjects; Cl. 4.1 counts “all subjects”', 'Check live board-entry rules on rrcser.co.in.'],
  ['Low Vision conflict (p. 10)', 'Intro bars Low Vision, yet table right below lists LV for 5 trades', 'Verify trade eligibility via portal Help Desk button.'],
  ['Unreferenced EWS & EBC forms', 'Annexure-VI (p. 19) & VII (p. 20) attached with watermark, zero matching quotas', 'Only SC/ST/PwD/Women show ₹0 fee in Clause 3.'],
  ['Omitted details & print typos', 'No grand total, stipend ₹, duration, photo/sig px & KB, Help Desk phone/email, or TZ; Page 17–18 of 16; aggracation, Heminaopia, genitor urinary', 'Check live form upload prompts before submitting.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'RRC SER Apprentice 2026-27 — Is this South Eastern Railway or Eastern Railway?',
    a: 'South Eastern Railway (RRC/SER), Kolkata (www.rrcser.co.in). It is completely separate from Eastern Railway (RRC/ER, rrcer.org).',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — Are ITI marks counted in the merit list?',
    a: 'No. Merit is prepared trade-wise strictly on Class 10 (Matriculation) percentage (min 50% aggregate, p. 1 Cl. 4.1). ITI (NCVT/SCVT) is pass-only.',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — How many total slots are advertised?',
    a: '3,565 slots summing the 34 printed unit totals (pp. 4–10). Printed category totals sum to 3,564 (Unit 18 ST typo) and raw trade rows sum to 3,566 (Unit 29 Painter typo).',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — When do applications close?',
    a: 'Friday, 29 January 2027 at 23:59 Hrs (31 calendar days inclusive from 30 December 2026; timezone unprinted, IST implied).',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — Do EBC candidates get a fee waiver?',
    a: 'Not listed in Clause 3 (p. 1). Only SC, ST, PwD, and Women are exempt (₹0); Annexure-VII (p. 20) appears to be a leftover template form.',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — Are there any EWS seats?',
    a: 'No. None of the 34 unit tables includes an EWS column (UR/OBC/SC/ST only), despite Annexure-VI appearing on p. 19.',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — Does training guarantee a Railway job?',
    a: 'No, but NCVT Course Completed Act Apprentices receive 20% preference in erstwhile Group-D (Grade Pay ₹1,800) recruitment after clearing qualifying written marks (p. 3, Cl. 6.1).',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — How many workshop preferences can I pick?',
    a: 'Up to 3 training establishments (p. 2, Cl. 5.2) matching your ITI trade. Final allotment depends on merit and community slot availability.',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — Is colour vision required medically?',
    a: 'No — Annexure-II item 3(B) (p. 11) states colour vision is not required. One-eye vision disqualifies 17 trades including Surveyor (116 slots), and no hearing aid is allowed.',
  },
  {
    q: 'RRC SER Apprentice 2026-27 — How do I contact the Help Desk?',
    a: 'No email or phone number is printed in the PDF. Click the Help Desk button in the right corner of www.rrcser.co.in and supply your email ID (p. 3, Cl. 5.8).',
  },
];
