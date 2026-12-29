// Structured Tier-1 EAV+QPR content for NTPC Limited Assistant Officer (Corporate Communication) — Advt. No. 20/26.
// Read visually verbatim at 250 DPI from the 1-page rasterized print PDF (20x38cm; zero embedded text layer).
// PDF SHA-256: ab9ac0627753897b589da101e8ac381983b51e7a97d6f049bce3a87e1686c1e
// Written uniquely for this NTPC Advt. No. 20/26 last-date guide.

export const PDF_META = {
  advtNo: '20/26',
  grade: 'E0 Grade / IDA',
  vacancies: 20,
  checkedDate: '2026-12-29',
  checkedDisplay: '29 December 2026',
  embeddedTitle: 'NTPC_Ad 20-26_Detailed English_22-12-2026_E & H.pdf',
  createdUtc: '2026-12-28T06:18:21Z',
  sha256: 'ab9ac0627753897b589da101e8ac381983b51e7a97d6f049bce3a87e1686c1e',
  portalUrl: 'https://careers.ntpc.co.in',
  corpUrl: 'https://www.ntpc.co.in',
};

export const CENTERPIECE_TEXT =
  'NTPC Limited Assistant Officer (Corporate Communication) E0 Grade (Advt. No. 20/26, 20 posts) opens online applications today, 29 Dec 2026, on careers.ntpc.co.in and closes Tuesday, 12 Jan 2027 at 6:00 PM (timezone unstated; read as IST). General/EWS/OBC pay ₹500 (SC/ST/PwBD/XSM/female exempt). Age (max 29 yrs) and qualification are judged on 12 Jan 2027; all 8 document scans must be uploaded.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'closing-time', label: 'Closing time (6 PM)' },
  { id: 'window', label: '15-day window' },
  { id: 'fee', label: 'Fees & SBI account' },
  { id: 'documents', label: '8 mandatory uploads' },
  { id: 'eligibility', label: 'Age, degree & posts' },
  { id: 'selection', label: 'Selection & centres' },
  { id: 'open-points', label: 'Open points & myths' },
  { id: 'faq', label: 'FAQ' },
];

export const WINDOW_MEASURES: [string, string][] = [
  ['Calendar days (counting both 29 Dec and 12 Jan)', '15 calendar days (14 days difference)'],
  ['Conditional span (if 12:00 AM open on 29 Dec → 6:00 PM on 12 Jan)', '14 days 18 hours (354 hours)'],
  ['Weekdays inside the window', '11 weekdays'],
  ['Weekend days inside the window', '4 days (2–3 Jan and 9–10 Jan 2027)'],
  ['Final weekend before closing', 'Saturday 9 Jan & Sunday 10 Jan 2027'],
  ['Final full 24-hour day', 'Monday 11 January 2027'],
  ['Gap from embedded title date (22 Dec 2026) to opening', '7 days'],
  ['Gap from PDF metadata (28 Dec 2026, 06:18 UTC) to opening', '1 day'],
];

export const FEE_ROWS: [string, string, string, string][] = [
  [
    'General / EWS / OBC (male & non-exempt)',
    '₹500',
    'No',
    'Online (Net Banking / Debit / Credit Card) or offline SBI pay-in-slip',
  ],
  ['SC / ST / PwBD / XSM / Female', 'Nil (₹0)', '—', 'No fee step required'],
];

export const DOCUMENT_ROWS: [string, string, string][] = [
  [
    'I.',
    'Class X passing cert / marksheet + PAN Card + Aadhaar Card',
    'Name and DOB must match identically across all three documents.',
  ],
  [
    'ii.',
    'Bachelor’s Degree + PG Degree / PG Diploma cert in required specialisation',
    'Final or Provisional acceptable; specialization proof burden rests on candidate (GC #4).',
  ],
  [
    'iii.',
    'Consolidated marksheet / transcript / all-semester marksheets',
    'Must clearly show aggregate % across all semesters for both UG and PG.',
  ],
  [
    'iv.',
    'University / Institution marks conversion formula (CGPA/CGPI/DGPA/CGI/CPI → %)',
    'Required for both Graduation and Post Graduation if graded on a GPA scale.',
  ],
  [
    'v.',
    'Caste / Disability certificate (EWS / OBC-NCL / SC / ST / PwBD)',
    'Applicable-year valid certificate in latest Govt. of India format (GC #5).',
  ],
  [
    'vi.',
    'OBC-NCL certificate',
    'Must be Central format for the current financial year (FY 2026-27).',
  ],
  [
    'vii.',
    'EWS Income & Asset certificate',
    'Valid for FY 2026-27 based on income of FY 2025-26 in prescribed Govt. format.',
  ],
  [
    'viii.',
    'Disability certificate (PwBD)',
    'Online-generated via Swavalamban / UDID portal (Central format); “likely to improve” temporary disability ineligible.',
  ],
];

export const AGE_ROWS: [string, string, string, string][] = [
  ['UR / EWS', 'None', '29 years', '12 Jan 1998'],
  ['OBC-NCL (vacancy identified)', '+3 years', '32 years', '12 Jan 1995'],
  ['SC / ST (vacancy identified)', '+5 years', '34 years', '12 Jan 1993'],
  ['PwBD (Gen / EWS)', '+10 years', '39 years', '12 Jan 1988'],
  ['PwBD (OBC-NCL)', '+13 years', '42 years', '12 Jan 1985'],
  ['PwBD (SC / ST)', '+15 years', '44 years', '12 Jan 1983'],
];

export const OPEN_POINTS: [string, string, string][] = [
  ['Opening hour (29 Dec) & timezone label (6 PM)', 'novalue', 'Only “till 6 PM” is printed; 12:00 AM and IST do not appear on the notice.'],
  ['UPI / mobile wallets', 'novalue', 'Lists Net Banking, Debit Card, Credit Card and offline SBI pay-in-slip only.'],
  ['Post-submit edit window & KB/pixel upload specs', 'novalue', 'Neither is mentioned in the 1-page PDF; check live careers.ntpc.co.in portal.'],
  ['Separate fee or printout closing date', 'novalue', 'Single 12 Jan 2027 (till 6 PM) deadline governs form, uploads and fee/journal entry.'],
  ['Minimum age, work experience & explicit DOB range', 'novalue', 'Only “Upper Age Limit: 29 years” is printed (no minimum age or experience requirement).'],
  ['Exact PwBD seat count', 'novalue', 'Footnote reads “*Reservation for PwBD candidates as per Govt. Guidelines.”'],
  ['Written test (SKT/EAT) & interview dates', 'somevalue', 'Not printed; watch careers.ntpc.co.in after closing.'],
];

export const REFUTED_CLAIMS: [string, string, string][] = [
  ['“NTPC 20/26 closes at 11:59 PM on 12 Jan 2027.”', 'REFUTED', 'Explicitly prints “12.01.2027 (till 6 PM)” — six hours before midnight.'],
  ['“Send the application slip & documents by post.”', 'REFUTED', 'States: “No document is required to be sent to us by post.” Upload all 8 groups online (HTA #4, #6).'],
  ['“Offline SBI pay-in-slip gets extra grace days.”', 'REFUTED', 'No trailing fee window exists; Journal No. & Branch Code must be entered by 6 PM on 12 Jan 2027.'],
  ['“UPI is listed as an accepted online payment mode.”', 'UNSUPPORTED', 'Only Net Banking, Debit Card and Credit Card are printed (HTA #2).'],
  ['“Temporary ‘likely to improve’ disability qualifies.”', 'REFUTED', 'Explicitly excluded from PwBD reservation; online Swavalamban / UDID cert required.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'What is the last date to apply for NTPC Assistant Officer (Corporate Communication) Advt. No. 20/26?',
    a: 'The last date to apply online at careers.ntpc.co.in is Tuesday, 12 January 2027, till 6:00 PM (timezone unstated in the PDF; read as IST), after opening on Tuesday, 29 December 2026 (NTPC.pdf, Important Dates).',
  },
  {
    q: 'Does NTPC Advt. No. 20/26 close at midnight or 6:00 PM?',
    a: 'It closes at 6:00 PM (12.01.2027 (till 6 PM)), which is six hours before midnight. On the final day, the portal is open 18 of 24 hours.',
  },
  {
    q: 'How many days is the NTPC 20/26 application window?',
    a: 'Counting both 29 December 2026 and 12 January 2027, the window spans 15 calendar days (11 weekdays and 4 weekend days: 2–3 Jan and 9–10 Jan 2027).',
  },
  {
    q: 'Is there any extension notice for NTPC Advt. No. 20/26?',
    a: 'No. As of 29 December 2026 (opening day), no extension or corrigendum had been issued. Any update appears exclusively on careers.ntpc.co.in (HTA #5).',
  },
  {
    q: 'How much is the application fee and who is exempt?',
    a: 'General, EWS, and OBC candidates pay a non-refundable fee of ₹500. SC, ST, PwBD, XSM, and all female candidates are fully exempt (Nil).',
  },
  {
    q: 'How does offline SBI fee payment work and what is the risk?',
    a: 'Print the portal ‘pay-in-slip’, deposit ₹500 at an SBI branch into A/C No. 30987919993 (CAG Branch, New Delhi — Code 09996), and enter the unique Journal Number and Branch Code in the online form before 6:00 PM on 12 Jan 2027. Late branch visits or wrong accounts are the candidate’s responsibility.',
  },
  {
    q: 'Can candidates pay the NTPC 20/26 fee using UPI or mobile wallets?',
    a: 'The PDF does not list UPI or wallets (novalue). Listed online modes are Net Banking, Debit Card, and Credit Card only (HTA #2).',
  },
  {
    q: 'Which documents must be uploaded before 12 January 2027?',
    a: 'All 8 document groups (I–viii) must be uploaded while applying: Class X + PAN + Aadhaar (matching name/DOB), UG & PG degrees, consolidated/all-semester marksheets showing aggregate %, university CGPA conversion formula (both UG & PG), caste/disability cert, Central-format OBC-NCL (FY 2026-27), EWS (FY 2026-27 / income FY 2025-26), and online Swavalamban/UDID disability cert.',
  },
  {
    q: 'Do I need to send a hard copy of the NTPC application by post?',
    a: 'No. The advertisement states explicitly: “No document is required to be sent to us by post.” Download and retain the system-generated application slip for future reference (HTA #4).',
  },
  {
    q: 'What is the age and qualification cut-off date for NTPC Advt. No. 20/26?',
    a: 'Both are judged w.r.t. 12 January 2027 (GC #3), with no relaxation. The date of declaration of final result / issuance of final marksheet counts as the date of acquiring the qualification.',
  },
  {
    q: 'What is the upper age limit and qualification relaxation?',
    a: 'Maximum age is 29 years for UR/EWS (no minimum age printed). Where a vacancy is identified for the category, SC/ST get +5 yrs (34), OBC-NCL get +3 yrs (32), and PwBD get +10 yrs (39); SC/ST/PwBD also get a 55% minimum mark threshold (vs. 60% for others).',
  },
  {
    q: 'What is the selection weightage and can I change my test centre later?',
    a: 'Where CBT and interview are conducted, selection weights the written test (SKT + EAT) at 85% and the interview at 15%, with separate qualifying required in every component. Test centres chosen in the form cannot be changed under any circumstance (GC #7).',
  },
];
