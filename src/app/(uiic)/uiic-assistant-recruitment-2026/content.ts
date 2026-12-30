// Verified plain-English EAV content for UIIC Assistant Recruitment 2026 (HO:HRM:REC:ASST:1:2026).
// Source: 24-page official PDF (Uiic-assistant-notification-2026.pdf, dated 24 December 2026).
// SHA-256: 047aa56781a0be6797148eb0dc37d71205c70f987749b117c22c2ef99eb463fe

export const PDF_META = {
  refNo: 'HO:HRM:REC:ASST:1:2026',
  noticeDate: '24 December 2026',
  checkedDate: '2026-12-30',
  checkedDisplay: '30 December 2026',
  vacancies: 400,
  pages: 24,
  cin: 'U93090TN1938GOI000108',
  sha256: '047aa56781a0be6797148eb0dc37d71205c70f987749b117c22c2ef99eb463fe',
  portalUrl: 'https://uiic.co.in',
};

export const CENTERPIECE_TEXT =
  'United India Insurance (UIIC) opened online forms for 400 Assistants across 27 States/UTs (Ref: HO:HRM:REC:ASST:1:2026) on 26 December 2026 at uiic.co.in. Apply and pay by Thursday, 14 January 2027 (₹1,000 + GST; SC/ST/PwBD/UIIC staff ₹250 + GST). Age (21–30) and graduation count on 30 November 2026. Selection uses Prelims (20 Feb 2027), Mains, and a Regional Language Test—no interview.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'dates', label: 'Dates & window' },
  { id: 'vacancies', label: '400 vacancies' },
  { id: 'eligibility', label: 'Eligibility & age' },
  { id: 'fee-terms', label: 'Fee & 5-yr stay' },
  { id: 'pattern', label: 'Exam pattern' },
  { id: 'uploads', label: 'Uploads & declaration' },
  { id: 'audit', label: 'Missing & quirks' },
  { id: 'faq', label: 'FAQ' },
];

export const DATES_ROWS: [string, string, string][] = [
  ['Age & degree cut-off date', '30 November 2026', 'Monday (45 days before closing)'],
  ['Notice date (Chennai)', '24 December 2026', 'Thursday (2 days before opening)'],
  ['Online registration opens', '26 December 2026', 'Saturday (Day 1 of 20)'],
  ['Last date — form & fee', '14 January 2027', 'Thursday (14 wkdays, 6 wkend days; closing hour not printed)'],
  ['Call letters (online exam)', '~7 days before each exam', 'Tentative 13 Feb 2027 for Prelims (no post copy)'],
  ['Tentative Tier-I Prelims', '20 February 2027', 'Saturday (37 days after closing)'],
  ['Tier-II Mains & RLT', 'To be notified later', 'Check uiic.co.in Recruitment section'],
];

export const VACANCY_ROWS: [string, string, string, string, string, string, string, string, string, string, string, string, string, string][] = [
  ['Andhra Pradesh', 'Telugu', '7', '1', '0', '2', '1', '11', '0', '0', '1', '0', '2', '1'],
  ['Assam', 'Assamese', '7', '0', '0', '4', '1', '12', '0', '1', '0', '0', '2', '1'],
  ['Bihar', 'Hindi', '0', '1', '0', '0', '0', '1', '0', '0', '0', '0', '0', '0'],
  ['Chandigarh', 'Hindi / Punjabi', '1', '0', '0', '0', '0', '1', '0', '0', '0', '0', '0', '0'],
  ['Chhattisgarh (printed Chattisgarh)', 'Hindi', '5', '0', '6', '0', '0', '11', '0', '1', '0', '0', '1', '1'],
  ['Goa', 'Konkani', '2', '0', '0', '0', '0', '2', '0', '0', '0', '0', '0', '0'],
  ['Gujarat', 'Gujarati', '3', '0', '0', '3', '1', '7', '0', '0', '0', '0', '2', '0'],
  ['Haryana', 'Hindi', '9', '3', '0', '1', '2', '15', '0', '1', '1', '0', '1', '1'],
  ['Himachal Pradesh', 'Hindi', '1', '0', '0', '0', '0', '1', '0', '0', '0', '0', '0', '0'],
  ['Jammu & Kashmir', 'Dogri / Urdu', '3', '0', '0', '2', '0', '5', '0', '0', '0', '0', '1', '0'],
  ['Karnataka', 'Kannada', '13', '2', '4', '8', '3', '30', '1', '0', '0', '0', '5', '2'],
  ['Kerala', 'Malayalam', '31', '6', '0', '15', '6', '58', '1', '1', '0', '0', '6', '3'],
  ['Ladakh', 'Bhoti / Ladakhi', '1', '0', '0', '0', '0', '1', '0', '0', '0', '0', '0', '0'],
  ['Madhya Pradesh', 'Hindi', '5', '1', '0', '0', '0', '6', '0', '0', '0', '0', '2', '0'],
  ['Maharashtra', 'Marathi', '12', '3', '2', '4', '4', '25', '0', '0', '0', '1', '4', '2'],
  ['Meghalaya', 'Khasi / Garo', '1', '0', '0', '0', '0', '1', '0', '0', '0', '0', '0', '0'],
  ['New Delhi', 'Hindi', '2', '0', '0', '3', '1', '6', '0', '0', '0', '0', '1', '0'],
  ['Odisha', 'Odia', '4', '0', '1', '1', '0', '6', '0', '0', '0', '0', '1', '0'],
  ['Puducherry', 'Tamil', '4', '0', '0', '0', '1', '5', '1', '0', '0', '0', '2', '0'],
  ['Punjab', 'Punjabi', '5', '1', '0', '7', '2', '15', '0', '1', '0', '0', '2', '2'],
  ['Rajasthan', 'Hindi', '18', '7', '8', '13', '5', '51', '1', '0', '0', '1', '5', '2'],
  ['Sikkim', 'English / Nepali', '1', '0', '0', '0', '0', '1', '0', '0', '0', '0', '0', '0'],
  ['Tamil Nadu', 'Tamil', '26', '19', '0', '29', '9', '83', '1', '0', '0', '2', '8', '7'],
  ['Telangana', 'Telugu', '12', '1', '0', '2', '1', '16', '0', '0', '1', '0', '1', '1'],
  ['Uttar Pradesh', 'Hindi', '5', '0', '0', '2', '3', '10', '0', '0', '0', '0', '2', '0'],
  ['Uttarakhand', 'Hindi', '5', '0', '0', '1', '0', '6', '0', '0', '0', '0', '1', '0'],
  ['West Bengal', 'Bengali', '5', '4', '1', '4', '0', '14', '0', '0', '1', '0', '1', '1'],
  ['Total (27 States/UTs)', '—', '188', '49', '22', '101', '40', '400', '5', '5', '4', '4', '50', '24'],
];

export const AGE_ROWS: [string, string, string][] = [
  ['General / EWS', 'None', '30 years (born 30.11.1996 – 30.11.2005)'],
  ['OBC (Non-Creamy Layer)', '+3 years', '33 years'],
  ['SC / ST', '+5 years', '35 years'],
  ['PwBD (≥40%; not “likely to improve”)', '+10 years', '40 years'],
  ['Ex-Servicemen (EXM)', 'Service + 3 years', 'Max 45 years'],
  ['Disabled Ex-Servicemen (DXM)', 'Service + 3 yrs (+8 yrs SC/ST)', 'Max 50 years (SC/ST DXM)'],
  ['Widows / divorced / legally separated women (unremarried)', '+5 years', '35 years'],
  ['Existing UIIC Employees', '+5 years', '35 years'],
  ['Multiple categories combined', 'Cumulative', 'Max 45 years (50 yrs for SC/ST DXM)'],
];

export const FEE_ROWS: [string, string, string][] = [
  ['All except SC/ST/PwBD/UIIC permanent staff', '₹1,000 + GST as applicable', 'Internet banking, IMPS, mobile wallets, cash cards, credit cards, or RuPay/Visa/MasterCard/Maestro debit cards'],
  ['SC / ST / PwBD / Permanent UIIC Employees', '₹250 + GST as applicable', 'Same online gateway options (non-refundable; bank charges paid by candidate)'],
];

export const PATTERN_ROWS: [string, string, string, string, string][] = [
  ['Tier-I: Prelims (20 Feb 2027)', 'Eng (30/30/20m) · Reas (35/35/20m) · Num (35/35/20m)', '100 Q / 100 marks', '60 min', 'Qualifying only (−0.25 wrong)'],
  ['Tier-II: Mains (Date TBA)', 'Eng (40/50/30m) · Reas (40/50/30m) · Num (40/50/30m) · GA-Financial (40/50/15m) · Computer (40/50/15m)', '200 Q / 250 marks', '120 min', '100% merit (−0.3125 wrong)'],
  ['Regional Language Test (RLT)', 'Reading, writing & speaking chosen State/UT language', 'Qualifying', 'TBA', 'Must pass + document check'],
];

export const UPLOAD_ROWS: [string, string, string, string][] = [
  ['Photograph (4.5 × 3.5 cm)', 'Recent colour, light/white background', '200 × 230 px', '20 KB – 50 KB'],
  ['Live Photo Capture', 'Webcam OR mobile QR code scan', 'Auto-uploaded', 'Good light; no mask/cap/sunglasses'],
  ['Signature (no CAPS)', 'Black ink on white paper', 'Not printed in PDF', 'Not printed (check portal)'],
  ['Left Thumb Impression', 'Black/blue ink, white paper (fallback order in PDF)', '240 × 240 px (3×3 cm)', '20 KB – 50 KB'],
  ['Handwritten Declaration (no CAPS)', 'English only, black ink recommended', '800 × 400 px (10×5 cm)', '50 KB – 100 KB'],
];

export const AUDIT_ROWS: [string, string, string][] = [
  ['Closing hour & timezone (14 Jan 2027)', 'Not printed in PDF', 'Submit and pay by Wednesday, 13 Jan 2027.'],
  ['GST rate on application fee', 'Prints “+ GST as applicable” (no %)', 'Check final payable total on the live checkout page.'],
  ['Signature pixel / KB limits', 'Omitted on p. 20 (Annexure-I C)', 'Check live upload screen on uiic.co.in.'],
  ['Declaration ink colour conflict', 'pp. 18, 20 say black; lower p. 20 says black/blue', 'Use black ink to satisfy both instructions.'],
  ['Page count & bundled forms', 'Footer stops at Page 17 of 17 (+7 unnumbered)', 'Total 24 pages; Appendix I, II (6-mo valid) & III included.'],
  ['Exam city list, Mains date, bond & helpline', 'Not printed in PDF', 'Monitor uiic.co.in Recruitment section.'],
  ['Minor print typos', 'Chattisgarh (p. 1), multiple dystrophy (p. 5), Appendix-I item 6 stream text', 'Follow DoPT rules (Cl. 9(h)) for scribe qualification.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'UIIC Assistant 2026 Last Date — When Do Registration and Fee Close?',
    a: 'Thursday, 14 January 2027 (20 calendar days inclusive from 26 December 2026). No closing hour or timezone is printed, so finish by 13 January 2027.',
  },
  {
    q: 'UIIC Assistant 2026 Interview — Is There an Interview Round?',
    a: 'No. Selection consists of Tier-I Prelims (qualifying), Tier-II Mains (250 marks — 100% merit), and a qualifying Regional Language Test (RLT).',
  },
  {
    q: 'UIIC Assistant 2026 Negative Marking — What Is the Penalty in Prelims and Mains?',
    a: 'One-fourth of each question’s marks: −0.25 mark per wrong answer in Tier-I Prelims (1 mark/Q) and −0.3125 mark per wrong answer in Tier-II Mains (1.25 marks/Q). Unattempted questions carry 0 penalty.',
  },
  {
    q: 'UIIC Assistant 2026 Application Fee — Does the Fee Include GST?',
    a: 'No. UIIC prints ₹1,000 + GST as applicable (others) and ₹250 + GST as applicable (SC/ST/PwBD and permanent UIIC employees), plus any bank transaction charges.',
  },
  {
    q: 'UIIC Assistant 2026 Multiple States — Can I Apply for More Than One State?',
    a: 'No. Recruitment is State/UT-wise, so you may apply for vacancies in one State/UT only.',
  },
  {
    q: 'UIIC Assistant 2026 Minimum Marks — Is 60% Required in Graduation?',
    a: 'No. Graduation in any discipline from a recognized university by 30 November 2026 is required with no minimum percentage printed, plus proficiency in your State/UT regional language.',
  },
  {
    q: 'UIIC Assistant 2026 Edit Window — Can I Edit Details After Submitting?',
    a: 'No. Name, Category, State, DOB, Centre, Email, and Mobile lock once you click COMPLETE REGISTRATION.',
  },
  {
    q: 'UIIC Assistant 2026 Live Photo — Is a Webcam or Mobile Phone Needed?',
    a: 'Yes. A live photo captured via webcam or mobile QR code is mandatory alongside the scanned passport photo.',
  },
  {
    q: 'UIIC Assistant 2026 Minimum Stay — Is There a Posting Lock-In Period?',
    a: 'Yes. Minimum 5 years at the place of posting, with no transfer requests entertained during that period.',
  },
  {
    q: 'UIIC Assistant 2026 Legal Jurisdiction — Which Courts Handle Disputes?',
    a: 'Competent courts in Chennai only; the English version on uiic.co.in prevails in any discrepancy.',
  },
];
