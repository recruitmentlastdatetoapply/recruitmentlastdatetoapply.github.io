// Verified plain-English EAV content for NaBFID Senior Analyst Recruitment 2026 (NaBFID/REC/SNA/2026-27/01).
// Source: 20-page official PDF (nabfid.pdf, dated 31 December 2026).
// SHA-256: 8875c3a59d31d54b7e9f6b0f855bdf1b6c72ed1eb6209af8091bf72ef21a9b26

export const PDF_META = {
  advtNo: 'NaBFID/REC/SNA/2026-27/01',
  noticeDate: '31 December 2026',
  checkedDate: '2026-12-31',
  checkedDisplay: '31 December 2026',
  vacancies: 19,
  streams: 8,
  pages: 20,
  sha256: '8875c3a59d31d54b7e9f6b0f855bdf1b6c72ed1eb6209af8091bf72ef21a9b26',
  portalUrl: 'https://nabfid.org/careers',
};

export const CENTERPIECE_TEXT =
  'National Bank for Financing Infrastructure and Development (NaBFID) invites online forms for 19 regular Senior Analyst posts across 8 streams under Advt. NaBFID/REC/SNA/2026-27/01. Registrations at nabfid.org/careers run from 31 Dec 2026 until 21 Jan 2027 (₹800 + taxes; SC/ST/PwBD ₹100 + taxes). Annual fixed pay is ~₹27.00 lakh plus up to 20% variable; eligibility cut-off is 30 Nov 2026.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'dates', label: 'Key dates' },
  { id: 'vacancies', label: '19 vacancies' },
  { id: 'eligibility', label: '8 streams' },
  { id: 'age-certs', label: 'Age & certs' },
  { id: 'pay-fee', label: 'Pay & fee' },
  { id: 'pattern', label: 'Exam & −0.50' },
  { id: 'centres-scribe', label: 'Centres & scribe' },
  { id: 'uploads', label: '7 PDFs & photo' },
  { id: 'audit', label: 'PDF quirks' },
  { id: 'faq', label: 'FAQ' },
];

export const DATES_ROWS: [string, string, string][] = [
  ['Age & degree cut-off date', '30 November 2026', 'Monday (31 days before opening; 52 before close)'],
  ['Notice date & registration opens', '31 December 2026', 'Thursday — live now (Day 1 of 22)'],
  ['Last date — form & fee payment', '21 January 2027', 'Thursday (16 wkdays, 6 wkend days; closing hour unprinted)'],
  ['Call letters & Information Handout', '10 days before exam', 'Online only at nabfid.org/careers (no postal copy)'],
  ['Online Examination (tentative)', 'February / March 2027', '11–69 days after close; exact date via call letter'],
  ['Personal Interview (Mumbai only)', 'To be announced', 'Shortlisted applicants notified by email'],
];

export const VACANCY_ROWS: [string, string, string, string, string, string, string, string, string][] = [
  ['1. Lending Operations (Lending & Project Finance)', '0', '2', '1', '2', '1', '6', '31.6%', '30–90'],
  ['2. Accounts', '0', '0', '0', '0', '1', '1', '5.3%', '5–15'],
  ['3. Investment & Treasury', '0', '0', '1', '0', '1', '2', '10.5%', '10–30'],
  ['4. Risk Management', '1', '1', '0', '0', '3', '5', '26.3%', '25–75'],
  ['5. Risk Management (Information Security)', '0', '0', '0', '0', '1', '1', '5.3%', '5–15'],
  ['6. Compliance', '0', '0', '1', '0', '0', '1', '5.3%', '5–15'],
  ['7. Legal', '0', '0', '0', '0', '2', '2', '10.5%', '10–30'],
  ['8. Human Resources', '0', '0', '0', '0', '1', '1', '5.3%', '5–15'],
  ['Total (All 8 Streams)', '1', '3', '3', '2', '10', '19', '100%', '~95–285'],
];

export const ELIGIBILITY_ROWS: [string, string, string, string][] = [
  [
    'Lending Operations (6)',
    'CA / CFA / CMA, or 2-yr PG/MBA (Finance / Banking & Finance)',
    '4 yrs in financial sector, incl. 2 yrs Corporate Credit / Project / Infra Finance',
    'Project / Infrastructure Finance background preferred',
  ],
  [
    'Accounts (1)',
    'CA / CMA, or 2-yr PG (Commerce / Fin / Acct) or PG/MBA (Fin / B&F / Acct)',
    '4 yrs specifically in banks or AIFIs in Finance, Accounts & Taxation',
    'Accounting software, MS Office & presentation decks',
  ],
  [
    'Investment & Treasury (2)',
    '2-yr MBA/PG (Fin / B&F / Forex / Intl. Business) or CMA / CA / CFA',
    '4 yrs in treasury / investment desk / ALM / back-office (settlements, forex, derivatives)',
    'Treasury or Forex certification',
  ],
  [
    'Risk Management (5)',
    'CA / CFA, or 2-yr PG/MBA (Finance / Banking & Finance)',
    '4 yrs in financial sector (credit appraisal, risk, monitoring — Project / Infra / Corp.)',
    'FRM or equivalent risk certification',
  ],
  [
    'Risk Mgmt — InfoSec (1)',
    'B.E./B.Tech/M.Sc/PG (CS/IT/ECE/Cyber) or MCA + mandatory CISA / CISM / CISSP / CRISC',
    '4 yrs in financial sector, incl. 2 yrs in Banking (InfoSec/Cyber Gov, Audits, IT Risk)',
    'Above security certification is mandatory (AND)',
  ],
  [
    'Compliance (1)',
    'CA from ICAI only (no MBA, CS, or CMA option)',
    '4 yrs post-qual Compliance Testing / Audit in SCB/AIFI or firm auditing SCB/AIFI (IFC/ICOFR/SOX)',
    'Data analytics / GRC tools; advanced Excel',
  ],
  [
    'Legal (2)',
    'LLB from a recognized Indian university / institution',
    '4 yrs legal work in Infrastructure / Project financing & corporate lending',
    'Master’s in Law (LLM)',
  ],
  [
    'Human Resources (1)',
    '2-yr PG Degree / Diploma in Mgmt (HR / IR / Personnel Mgmt)',
    '4 yrs in HR, incl. 2 yrs in HR inside a Bank, AIFI, or Upper Layer NBFC',
    'Hands-on Darwinbox HRMS configuration preferred',
  ],
];

export const AGE_ROWS: [string, string, string, string][] = [
  ['General / EWS', 'None', '40 years', '01 December 1986'],
  ['OBC (Non-Creamy Layer)', '+3 years', '43 years', '01 December 1983'],
  ['SC / ST', '+5 years', '45 years', '01 December 1981'],
  ['Ex-Servicemen / ECO / SSCO (5+ yrs service)', '+5 years', '45 years', '01 December 1981'],
  ['PwBD (General / EWS)', '+10 years', '50 years', '01 December 1976'],
  ['PwBD (OBC-NCL)', '+13 years', '53 years', '01 December 1973'],
  ['PwBD (SC / ST)', '+15 years', '55 years', '01 December 1971'],
];

export const FEE_ROWS: [string, string, string][] = [
  ['General / EWS / OBC', '₹800 + applicable taxes', 'UPI, net banking, credit/debit cards, IMPS, wallets & cash cards'],
  ['SC / ST / PwBD', '₹100 + applicable taxes (intimation only)', 'Non-refundable; bank transaction charges & GST paid by applicant'],
];

export const PATTERN_ROWS: [string, string, string, string, string][] = [
  ['Online Exam: Professional Knowledge', '50 MCQs · 5 options · Hindi / English', '100 marks (2.0/Q)', '60 min', '70% weight · −0.50 wrong · min 40% (35% res.)'],
  ['Personal Interview (Mumbai only)', 'Panel assessment; up to IInd AC rail refund', '100 marks', 'TBA', '30% weight · min 40% (35% res.)'],
  ['Optional Additions / Fallback', 'Psychometric (non-qual.) & GD; or Shortlisting-cum-Interview', 'Discretionary', 'TBA', 'Triggered if fewer apps arrive in a stream'],
];

export const EXAM_CENTRES: string[] = [
  'Ahmedabad / Gandhinagar', 'Bangalore', 'Bhopal', 'Bhubaneshwar', 'Chennai',
  'Mohali', 'Delhi/NCR', 'Guwahati', 'Hyderabad', 'Jaipur',
  'Kolkata', 'Lucknow', 'Mumbai / Navi Mumbai / Thane / MMR region', 'Nagpur', 'Patna',
  'Pune', 'Raipur', 'Varanasi', 'Vijayawada / Guntur', 'Thiruvananthapuram',
];

export const UPLOAD_ROWS: [string, string, string, string][] = [
  ['Scanned Photo (4.5 × 3.5 cm)', 'Recent colour, white/light background', '200 × 230 px (JPG/JPEG)', '20 KB – 50 KB'],
  ['Live Photo Capture', 'Webcam button OR mobile QR scan', 'Passport-size framing', 'Auto-uploaded (mandatory)'],
  ['Signature (no CAPS)', 'Black ink on white sheet', '140 × 60 px (JPG/JPEG)', '10 KB – 20 KB'],
  ['Left Thumb Impression', 'Black or blue ink (right thumb if absent)', '240 × 240 px, 200 DPI (3×3 cm)', '20 KB – 50 KB'],
  ['Handwritten Declaration (no CAPS)', 'English only, black ink, own writing', '800 × 400 px, 200 DPI (10×5 cm)', '50 KB – 100 KB'],
  ['7 Supporting Documents', 'Separate A4 PDFs, 200 DPI True Colour', 'A4 page size (PDF)', '≤ 500 KB each'],
];

export const SEVEN_PDFS: string[] = [
  'Brief Resume',
  'ID Proof',
  'Proof of Date of Birth',
  'Educational Marksheets / Degree / PG Degree Certificates',
  'Experience Certificates',
  'Caste / OBC-NCL / EWS Certificate (if applicable)',
  'PwBD Certificate (if applicable)',
];

export const AUDIT_ROWS: [string, string, string][] = [
  ['Closing hour & timezone (21 Jan 2027)', 'No closing time printed across 20 pages', 'Complete payment & download e-Receipt by 20 Jan 2027.'],
  ['Missing Section D. heading', 'Jumps from C. (p. 7) + bullets (pp. 11–12) to E. (p. 13)', 'Pay, fee & selection terms are present — just unheaded.'],
  ['Inline “Page 15 of 21” remnant', 'Left mid-sentence in Section H on p. 14', 'Shows earlier 21-page draft trimmed to 20 pages.'],
  ['Duplicate A / B / C numbering', 'How to Apply (pp. 15–19) reuses main letters', 'Cite page numbers when quoting clauses.'],
  ['Unstated items (not printed)', 'GST %, exact exam date, syllabus, probation, bond, min %, helpdesk email/phone, scribe forms', 'Check nabfid.org/careers regularly for updates.'],
  ['Print typos & metadata', 'B..E., multiple dystrophy, unusal, RFUNDABLE, submittedby, candidateis, eyescan, Incase, cropand; Author: udays; p. 20 QR graphic', 'Write normal “submitted by” in declaration; QR URL not decoded here.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'NaBFID Senior Analyst 2026 — Can I apply for more than one stream?',
    a: 'No. Only one position is allowed per candidate (p. 3, Cl. n). Multiple completed forms leave only the latest valid registration standing, and earlier fees are forfeited.',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — What is the exact negative marking per wrong answer?',
    a: '−0.50 marks per wrong answer, not −0.25. Fifty questions total 100 marks (2.0 marks each), so the ¼-mark deduction removes 0.50 marks per error (p. 13, Section E).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Is a closing hour printed for 21 January 2027?',
    a: 'No. None of the 20 pages prints an exact closing time or timezone. Finish uploading, paying, and printing your e-Receipt by 20 January 2027.',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Are distance or part-time MBA/PG degrees valid?',
    a: 'No. All qualifications must be regular full-time from Government/AICTE/UGC-recognized institutions (p. 11). MBA/PG courses must be 2 years; MCA 3 years (or 2 years if admitted from 2020-21).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Is CISA, CISM, CISSP, or CRISC mandatory for InfoSec?',
    a: 'Yes. Stream 5 (Risk Management — Information Security, 1 UR seat) requires one of those four certifications in addition to the technical degree and 2 years of Banking InfoSec experience (p. 9).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Can an MBA (Finance) apply for Compliance?',
    a: 'No. The single Compliance (OBC-NCL) seat is open exclusively to Chartered Accountants (CA from ICAI) with 4 years of Compliance Testing or SCB/AIFI audit experience (pp. 9–10).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Do Ex-Servicemen get quota or age relaxation?',
    a: 'Zero reserved seats, but +5 years upper-age relaxation. There is no Ex-Servicemen quota in the Officers’ Cadre (p. 4), yet 5+ years of military service qualifies for +5 years non-cumulative age relaxation (p. 6).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Can NaBFID skip the Online Exam for a stream?',
    a: 'Yes, if fewer applications arrive. NaBFID may switch that stream to Shortlisting-cum-Interview via a corrigendum on nabfid.org/careers plus email/SMS notice (p. 12).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Is Mumbai interview travel reimbursed?',
    a: 'Yes, up to IInd AC Mail/Express rail fare. Hand in copies of to-and-fro tickets on or before the interview date; candidates found ineligible forfeit reimbursement (p. 3, Cl. j–k).',
  },
  {
    q: 'NaBFID Senior Analyst 2026 — Is UPI accepted for the application fee?',
    a: 'Yes. Page 17 explicitly lists UPI alongside net banking, IMPS, credit/debit cards, cash cards, and mobile wallets. Applicable taxes/GST and bank charges are extra.',
  },
];
