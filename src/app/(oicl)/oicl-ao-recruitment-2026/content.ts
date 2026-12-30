// Verified plain-English EAV content for OICL AO Recruitment 2026 (Ref. OICL/RECRT/DR-AO 2026).
// Source: 27-page official notification PDF (oicl_ao.pdf, dated 29 December 2026).
// SHA-256: 8d2403555c774ff442655cb06209a04336d36d87f1aca4ed93c65d22f3174889

export const PDF_META = {
  refNo: 'OICL/RECRT/DR-AO 2026',
  noticeDate: '29 December 2026',
  checkedDate: '2026-12-30',
  checkedDisplay: '30 December 2026',
  vacancies: 596,
  pages: 27,
  cin: 'U66010DL1947GOI007158',
  sha256: '8d2403555c774ff442655cb06209a04336d36d87f1aca4ed93c65d22f3174889',
  embeddedTitle: 'Microsoft Word - Ultimate Final  Advertisement of DR AO 2026 28 12 2026',
  createdUtc: '2026-12-29T10:56:05Z',
  portalUrl: 'https://www.orientalinsurance.org.in',
};

export const CENTERPIECE_TEXT =
  'The Oriental Insurance Company Limited (OICL) opened online applications for 596 Administrative Officers (Scale-I: 200 Generalist, 396 Specialist) under Ref. OICL/RECRT/DR-AO 2026 on 29 December 2026 at orientalinsurance.org.in. Apply by 12 January 2027 (fee ₹1,000; SC/ST/PwBD ₹250). Prelims run 25 January 2027, Mains 7 March 2027, and age (21–30) and degrees count on 30 November 2026.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'dates', label: 'Dates & fee window' },
  { id: 'vacancies', label: '596 vacancies' },
  { id: 'qualifications', label: 'Qualifications' },
  { id: 'age', label: 'Age & DOB' },
  { id: 'pay-bond', label: 'Pay & bond' },
  { id: 'fee', label: 'Fees & payment' },
  { id: 'pattern', label: 'Exam pattern' },
  { id: 'uploads', label: 'Uploads & declaration' },
  { id: 'steps', label: 'How to apply' },
  { id: 'pdf-traps', label: '9 PDF traps' },
  { id: 'faq', label: 'FAQ' },
];

export const DATES_ROWS: [string, string, string][] = [
  ['Age & degree cut-off date', '30 November 2026', 'Monday (43 days before close)'],
  ['Online registration opens', '29 December 2026', 'Tuesday (Day 1 of 15)'],
  ['Fee payment opens', '29 December 2026, 6:30 PM', 'Evening start (18:30 onwards)'],
  ['Last date — registration & fee', '12 January 2027 (midnight)', 'Tuesday (11 wkdays, 4 wkend days; 341.5 fee hrs)'],
  ['Call letter download', 'To be notified later', 'Via orientalinsurance.org.in + email/SMS'],
  ['Tentative Prelims (Tier I)', '25 January 2027', 'Monday (13 days after closing)'],
  ['Tentative Mains (Tier II)', '7 March 2027', 'Sunday (41 days after Prelims)'],
  ['Ex-SM SPE completion limit', '30 June 2027', 'Wednesday (for serving Armed Forces applicants)'],
];

export const VACANCY_ROWS: [string, string, string, string, string, string, string, string, string, string, string][] = [
  ['Generalist', '200', '30', '16', '56', '20', '78', '2', '4', '3', '3'],
  ['Insurance Specialist', '100', '15', '7', '28', '10', '40', '1', '2', '1', '1'],
  ['Legal Specialist', '55', '9', '4', '15', '6', '21', '0', '0', '1', '0'],
  ['Medical Specialist', '30', '5', '2', '8', '3', '12', '0', '0', '0', '0'],
  ['Data Analyst', '30', '5', '2', '9', '3', '11', '0', '1', '0', '1'],
  ['Accounts Specialist', '10', '2', '1', '3', '1', '3', '0', '0', '0', '0'],
  ['I.T. Specialist', '22', '4', '1', '6', '2', '9', '0', '1', '1', '0'],
  ['Actuarial Specialist', '15', '2', '1', '4', '2', '6', '0', '0', '0', '0'],
  ['Agriculture Specialist', '10', '1', '1', '3', '1', '4', '0', '0', '0', '0'],
  ['Risk Mgmt. & Fraud Inv.', '15', '2', '1', '4', '1', '7', '0', '0', '0', '1'],
  ['Forensic Science Specialist', '7', '1', '0', '2', '0', '4', '0', '0', '0', '0'],
  ['Automobile Engineer', '85', '13', '6', '23', '9', '34', '2', '1', '1', '1'],
  ['Marine & Aviation Engineer', '7', '0', '0', '1', '0', '6', '0', '0', '0', '0'],
  ['Risk Assessment Engineer', '10', '1', '1', '3', '1', '4', '0', '0', '0', '0'],
  ['Total (all 14 streams)', '596', '90', '43', '165', '59', '239', '5', '9', '7', '7'],
];

export const QUAL_ROWS: [string, string][] = [
  ['Generalist', 'Graduate or PG in any stream (60% in either; 55% SC/ST)'],
  ['Insurance Specialist', 'Any Bachelor’s + AIII/FIII/ACII (UK, Non-Life) OR MBA/PGDM in Insurance + min. 2 yrs in IRDAI-regulated General Insurance (60%; 55% SC/ST)'],
  ['Legal Specialist', 'Graduate or PG in Law (60%; 55% SC/ST)'],
  ['Medical Specialist', 'MBBS/MD/MS/BDS/MDS/BAMS (60%; 55% SC/ST) + valid MCI/DCI/State Council or NCISM reg. (no NPA)'],
  ['Data Analyst', 'B.Tech/M.Tech or B.Sc/M.Sc in Data Analytics/Data Science, OR B.Sc/M.Sc Statistics (60%; 55% SC/ST)'],
  ['Accounts Specialist', 'CA (ICAI) or CMA (formerly ICWAI) + Graduate/PG in any discipline (60%; 55% SC/ST)'],
  ['I.T. Specialist', 'BE/B.Tech/ME/M.Tech in IT/CS or MCA (60%; 55% SC/ST)'],
  ['Actuarial Specialist', 'Graduate/PG (60%; 55% SC/ST) + min. 4 actuarial papers (excl. CB3) from IAI or IFoA (UK)'],
  ['Agriculture Specialist', 'B.Sc. Agriculture or B.Tech. Agricultural Engineering (60%; 55% SC/ST)'],
  ['Risk Mgmt. & Fraud Inv.', 'MBA Finance/Risk Mgmt., OR degree + 1-yr PGD Insurance & Risk Mgmt., OR degree + Fraud Risk cert from ICAI/ACAMS/ISACA/ACFCS/NFSU (60%; 55% SC/ST)'],
  ['Forensic Science', 'B.Sc/BE in Chemical Engineering (60%; 55% SC/ST; PGD in Forensic Audit is added advantage)'],
  ['Automobile Engineer', 'BE/B.Tech/ME/M.Tech in Automobile / Mechatronics Engineering (60%; 55% SC/ST)'],
  ['Marine & Aviation Engineer', 'BE/B.Tech/ME/M.Tech in Marine / Mechanical / Aeronautical Engineering (60%; 55% SC/ST)'],
  ['Risk Assessment Engineer', 'BE/B.Tech/ME/M.Tech in Electrical / Mechanical / Chemical / Civil / AI (60%; 55% SC/ST)'],
];

export const AGE_ROWS: [string, string, string][] = [
  ['General / EWS', 'None', '30 years (born 01.12.1996 – 30.11.2005)'],
  ['OBC (Non-Creamy Layer)', '+3 years', '33 years'],
  ['SC / ST', '+5 years', '35 years'],
  ['PwBD', '+10 years', '40 years'],
  ['Ex-Servicemen / ECO / SSCO (≥5 yrs)', '+5 years', '35 years (no reservation quota in Officers’ cadre)'],
  ['Defence disabled in operations', '+3 years', '33 years'],
  ['Confirmed PSGIC Staff (incl. GIC & AIC)', '+8 years', '38 years'],
  ['Multiple categories combined', 'Cumulative cap', 'Max 45 years (PwBD vs PSGIC: pick better one)'],
];

export const FEE_ROWS: [string, string, string, string][] = [
  ['General, OBC, EWS (all others)', '₹1,000', 'No', 'Debit (RuPay/Visa/MC/Maestro), Credit, Net Banking, IMPS, Cash Cards / Mobile Wallets'],
  ['SC, ST, PwBD', '₹250 (Intimation)', 'No', 'Same online modes (bank charges borne by candidate)'],
];

export const PATTERN_ROWS: [string, string, string, string, string][] = [
  ['Phase-I: Prelims (All)', 'Eng (30/20m) · Reas (35/20m) · Quant (35/20m)', '100 Q / 100 marks', '60 min (sectional)', '~20× vacancies (~11,920)'],
  ['Phase-II: Mains (Generalist)', 'Reas (50/40m) · Eng (50/40m) · GA (50/30m) · Quant (50/40m) + Descriptive', '200 Obj + 30 Desc (qual.)', '150m + 30m', '~3× vacancies (~1,788)'],
  ['Phase-II: Mains (Specialist)', 'Reas (40/30m) · Eng (40/30m) · GA (40/25m) · Quant (40/30m) · Tech/Prof (40/35m) + Desc.', '200 Obj + 30 Desc* (prose says 50)', '150m + 30m', '~3× vacancies'],
  ['Phase-III: Interview', 'Mains Obj (200) + Interview (50) = 250 scale', '80:20 weightage', '—', 'Waitlist up to 50% (~298)'],
];

export const UPLOAD_ROWS: [string, string, string, string][] = [
  ['Photograph (4.5 × 3.5 cm)', 'Recent colour, light/white background', '200 × 230 px', '20 KB – 50 KB'],
  ['Live Photo Capture', 'Webcam OR mobile QR code scan', 'Auto-uploaded', 'Good light; no cap/mask/sunglasses'],
  ['Signature (no CAPS)', 'Black ink on white paper', '140 × 60 px', '10 KB – 20 KB'],
  ['Left Thumb Impression', 'Black or blue ink, white paper', '240 × 240 px (3×3 cm)', '20 KB – 50 KB'],
  ['Handwritten Declaration (no CAPS)', 'English only, black ink, white paper', '800 × 400 px (10×5 cm)', '50 KB – 100 KB'],
];

export const PDF_TRAPS_ROWS: [string, string, string][] = [
  ['Fee payment says “29.12.2026 TO 12.01.2026”', 'p. 19 vs pp. 1, 14', 'Backward year typo. Actual window ends midnight of 12 January 2027.'],
  ['Result proof date says “30.11.2025”', 'p. 13 vs pp. 3–5, 14', 'Typo. Actual cut-off date is 30 November 2026.'],
  ['Specialist Descriptive: “50 marks” vs “30 marks”', 'p. 10 vs p. 11', 'Prose says 50 marks; table and clause both print 30 marks (10×3, 30 min).'],
  ['Multiple streams: “latest retained” vs “ALL invalid”', 'p. 2 vs p. 26', 'Submit ONE discipline and ONE form only to stay safe.'],
  ['OBC-NCL issue date: “after 31/03/2025” (FY 23–26)', 'p. 24 vs p. 25 (EWS)', 'To avoid dispute, carry a cert issued after 31 March 2026 covering FY 2023–24, 24–25, 25–26.'],
  ['Initial posting stay: “3 years” vs “5-year period”', 'p. 3 vs p. 26', 'Specialist min. 5 yrs in specialization; company may transfer anywhere anytime.'],
  ['Copy-paste word “bank” inside misconduct block', 'p. 23 vs p. 24', 'Unnumbered p. 23 block came from a bank template; p. 24 names OICL.'],
  ['Missing Appendix-I/II, Proforma A–D & Annexures', 'pp. 8, 13, 25, 27', 'Absent from this 27-page PDF — download formats separately from OICL’s website.'],
  ['Spelling typo “motile registration(s)”', 'p. 2 Note', 'Means multiple registrations; extra fees paid are forfeited.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'OICL AO 2026 Last Date — When Do Registration and Fee Payment Close?',
    a: 'Tuesday, 12 January 2027. Registration opened 29 December 2026, and fee payment runs from 29 Dec 2026 (6:30 PM onwards) to midnight of 12 Jan 2027 (both days inclusive). Ignore the 12.01.2026 year typo on page 19.',
  },
  {
    q: 'OICL AO 2026 Multiple Streams — Can I Apply for Both Generalist and Specialist?',
    a: 'No. Apply for one discipline only — page 26 warns that applying in more than one discipline makes all your applications invalid.',
  },
  {
    q: 'OICL AO 2026 Application Fee — How Much Must Each Category Pay?',
    a: '₹1,000 for General, OBC, and EWS candidates, and ₹250 for SC, ST, and PwBD candidates (both include GST; bank charges extra). Fees are non-refundable under all circumstances.',
  },
  {
    q: 'OICL AO 2026 Cut-Off Date — When Are Age and Degree Marks Checked?',
    a: '30 November 2026 (Monday) for both age (21–30 years; born 01.12.1996 to 30.11.2005 inclusive) and educational qualifications. Ignore the 30.11.2025 typo on page 13.',
  },
  {
    q: 'OICL AO 2026 Rounding Rule — Does 59.99% Count as 60%?',
    a: 'No. Fractions are ignored, so 59.99% is treated as less than 60%. The 55% floor applies to SC and ST candidates only (not OBC or PwBD in the notice text).',
  },
  {
    q: 'OICL AO 2026 Service Bond — Is There a Bond and Licentiate Exam?',
    a: 'Yes. Selected officers execute a 4-year bond (including 1-year probation) equal to one year’s gross salary with two non-blood-relative sureties. All streams except Insurance Specialist must pass the III Licentiate Exam during probation.',
  },
  {
    q: 'OICL AO 2026 Live Photo — Is a Webcam or Mobile Phone Required?',
    a: 'Yes. Alongside your scanned passport photo (20–50 KB), OICL requires a live photo captured via webcam or mobile QR code.',
  },
  {
    q: 'OICL AO 2026 Edit Window — Can I Change Details After Complete Registration?',
    a: 'No. Name, Category, DOB, Address, Mobile, Email, and Centre lock once you click COMPLETE REGISTRATION.',
  },
  {
    q: 'OICL AO 2026 Exam Dates — When Are Prelims and Mains Scheduled?',
    a: 'Tentative Prelims (Tier I) are on Monday, 25 January 2027, and tentative Mains (Tier II) are on Sunday, 7 March 2027.',
  },
  {
    q: 'OICL AO 2026 Exam Hall ID — Is E-Aadhaar Compulsory?',
    a: 'Yes. The notice lists Call Letter, original and photocopy Photo ID, and E-Aadhaar Card as compulsory documents. Ration Card and Learner’s Driving Licence are not valid.',
  },
];
