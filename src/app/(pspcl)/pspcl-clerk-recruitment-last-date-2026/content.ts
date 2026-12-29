// Plain-English 10th-grade content for PSPCL Clerk CRA 319/2026 Last Date to Apply.
// Uses EAV (noun attributes for tables) and EPV/SPO (simple action verbs for sentences & steps).
// Verified against the 30-page official PSPCL PDF (CRA_319-26_Clerk_advertisement_23.12.26_(website).pdf).
// SHA-256: f7b5d88a5d345da99a8faab7a9cf2e166891cb4e4c78f647d36051efa78fb42c

export const PDF_META = {
  craNo: 'CRA 319/2026',
  postCode: '11',
  vacancies: 450,
  pages: 30,
  checkedDate: '2026-12-29',
  checkedDisplay: '29 December 2026',
  createdUtc: '2026-12-23T07:18:59Z',
  sha256: 'f7b5d88a5d345da99a8faab7a9cf2e166891cb4e4c78f647d36051efa78fb42c',
  portalUrl: 'https://www.pspcl.in',
  helpdeskEmail: 'helpdesk-recruitment@pspcl.in',
};

export const CENTERPIECE_TEXT =
  'PSPCL opened online forms for 450 Clerk posts (CRA 319/2026) on 29 December 2026 at www.pspcl.in. Submit your form by Monday, 18 January 2027, and pay the fee (₹1,416; SC/PwD ₹885) until Saturday, 23 January 2027. PSPCL prints no closing time in the PDF. Age is checked on 1 January 2026, degree and Punjabi pass count up to 31 January 2027, and you cannot edit your form after you click Submit.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'last-date', label: 'Last date' },
  { id: 'four-dates', label: '4 key dates' },
  { id: 'age', label: 'Age check' },
  { id: 'fee', label: 'Fees' },
  { id: 'who-can-apply', label: 'Who can apply' },
  { id: 'mistakes', label: '4 mistakes' },
  { id: 'how-to-apply', label: 'How to apply' },
  { id: 'vacancies', label: '450 vacancies' },
  { id: 'after', label: 'After applying' },
  { id: 'faq', label: 'FAQ' },
];

export const FOUR_DATES_ROWS: [string, string, string][] = [
  ['Your age (18–37 years)', '1 January 2026', 'PSPCL checks how old you were one year ago, not on 18 Jan 2027.'],
  ['Your online form (+ Sports cert)', '18 January 2027', 'Click Submit (and upload Sports certificate, if applying in Sports) by this day.'],
  ['Your fee payment', '23 January 2027', 'Last day to pay ₹1,416 or ₹885 online through SBI Payment Gateway.'],
  ['Your Degree + 10th Punjabi', '31 January 2027', 'You get 13 extra days after 18 Jan for your final result to be declared.'],
];

export const AGE_ROWS: [string, string][] = [
  ['General', '37 years'],
  ['SC / Backward Class (BC)', '42 years (+5 years)'],
  ['Persons with Disability (PwD)', '47 years (+10 years)'],
  ['Widows / divorced / legally separated / deserted >2 yrs / military wives', '40 years'],
  ['Ex-Servicemen (Self)', 'Actual age minus military service ≤ max + 3 years'],
  ['Serving PSPCL / PSTCL / Punjab Govt. staff', 'Relaxed by years of service rendered'],
];

export const FEE_ROWS: [string, string, string, string, string][] = [
  ['General, EWS, BC, Women, XSM, Sports, FF', '₹1,200', '₹216', '₹1,416 + bank charges', 'No'],
  ['SC and PwD only', '₹750', '₹135', '₹885 + bank charges', 'No'],
];

export const VACANCY_ROWS: [string, string, string, string, string][] = [
  ['Gen — General', '0', '171', '171', '48'],
  ['EWS — Economically Weaker Section', '0', '44', '44', '14'],
  ['SC (MZB) — Mazhabi Balmiki', '0', '39', '39', '17'],
  ['SC (MZB-XSM — Self / Dependent)', '0', '14', '14', '0'],
  ['SC (MZB-SP — Sportsperson)', '0', '2', '2', '0'],
  ['SC (OT) — Others', '0', '42', '42', '18'],
  ['SC (OT-XSM — Self / Dependent)', '0', '9', '9', '0'],
  ['SC (OT-SP — Sportsperson)', '0', '3', '3', '0'],
  ['BC Only — Backward Class', '1', '44', '45', '27'],
  ['BC (XSM — Self / Dependent)', '3', '9', '12', '0'],
  ['XSM — Ex-Servicemen (Self / Dependent)', '0', '31', '31', '17'],
  ['PwD (VH) — Blind / Low Vision', '0', '5', '5', '2'],
  ['PwD (HH) — Deaf / Hard of Hearing', '3', '4', '7', '4'],
  ['PwD (OH) — Orthopedically Handicapped', '0', '4', '4', '2'],
  ['PwD (MI/MD) — Intellectual / Mental / Multiple', '4', '5', '9', '4'],
  ['SP (G) — Sportsperson (General)', '0', '9', '9', '4'],
  ['FF — Freedom Fighter', '0', '4', '4', '2'],
  ['Total (all 17 groups)', '11', '439', '450', '159'],
];

export const PART_TWO_SUBJECTS: [string, string][] = [
  ['Logical Reasoning', '20 questions'],
  ['Punjabi Language Knowledge', '20 questions'],
  ['Basic Computer Knowledge', '20 questions'],
  ['General Knowledge', '20 questions'],
  ['General English', '10 questions'],
  ['Quantitative Aptitude', '10 questions'],
];

export const NOT_IN_PDF: [string, string][] = [
  ['Closing hour (18 Jan & 23 Jan)', 'The PDF prints no time like 5:00 PM or 11:59 PM. Finish by 17 Jan to be safe.'],
  ['Opening hour (29 Dec)', 'The PDF gives the opening date only, with no starting time.'],
  ['UPI / Google Pay / PhonePe', 'Not listed. The PDF lists only Net Banking, Debit Card and Credit Card.'],
  ['Form printout closing date', 'No separate last date to print. Save your form right after paying.'],
  ['Exact birth-date list', 'Only “18 to 37 years on 1 January 2026” is printed; dates above are worked out from that rule.'],
  ['Exam date & city list', 'Not announced yet. The exam will be held in Punjab or Chandigarh.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'What is the last date to apply for PSPCL Clerk 2026?',
    a: 'Monday, 18 January 2027 is the last date to fill and submit the PSPCL Clerk form (CRA 319/2026, 450 posts). Fee payment stays open until Saturday, 23 January 2027.',
  },
  {
    q: 'Is the last date to pay the fee the same as the form date?',
    a: 'No. You get 5 extra days (19 to 23 January 2027) to pay the fee — but only if you already submitted your form by 18 January 2027.',
  },
  {
    q: 'Does the PSPCL Clerk PDF give a closing time like 11:59 PM?',
    a: 'No. The 30-page official PDF does not print any closing time or time zone. Check www.pspcl.in and finish your form by Sunday, 17 January 2027 to stay safe.',
  },
  {
    q: 'Has PSPCL extended the Clerk 2026 form date?',
    a: 'No. As of 29 December 2026, PSPCL has issued no extension. Any future change will appear only on www.pspcl.in.',
  },
  {
    q: 'Can I edit my PSPCL Clerk form after clicking Submit?',
    a: 'No. There is no edit window. Check every box carefully in Save and Preview before you click Submit, because your details and category lock forever.',
  },
  {
    q: 'Can final-year students awaiting results apply for PSPCL Clerk?',
    a: 'Yes, if your final result is declared on or before 31 January 2027. Write RESULT AWAITED in the passing-year box when filling the form.',
  },
  {
    q: 'Is age counted on 18 January 2027?',
    a: 'No. PSPCL counts your age on 1 January 2026 — one year before the form closes. Turning 18 after 1 January 2026 does not qualify.',
  },
  {
    q: 'Can candidates from outside Punjab apply for PSPCL Clerk?',
    a: 'Yes, under General (171 posts) only, because every reserved quota (including women seats) is for Punjab residents. You must still have passed 10th-level Punjabi.',
  },
  {
    q: 'Can I pay the PSPCL Clerk fee using UPI?',
    a: 'Not listed. The official PDF lists only Net Banking, Debit Card, and Credit Card through the SBI Payment Gateway. Keep a card or net banking ready.',
  },
  {
    q: 'Does PSPCL email a copy of my final Clerk application form?',
    a: 'No. Log back into www.pspcl.in after paying, check that Fee Status shows paid, and download and print both the form and receipt yourself.',
  },
];
