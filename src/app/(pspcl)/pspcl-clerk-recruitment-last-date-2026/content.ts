// Structured Tier-1 EAV+QPR content for PSPCL Clerk CRA 319/2026 Last Date to Apply.
// Extracted verbatim from CRA_319-26_Clerk_advertisement_23.12.26_(website).pdf (30 pages; pp. 1–24 native text, pp. 25–30 scanned Normalization Method).
// PDF SHA-256: f7b5d88a5d345da99a8faab7a9cf2e166891cb4e4c78f647d36051efa78fb42c
// Written uniquely for this PSPCL Clerk CRA 319/2026 page.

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
  'PSPCL Clerk CRA 319/2026 (450 posts, Post Code 11) opens online registration today, 29 Dec 2026, on www.pspcl.in. Registration closes Monday, 18 Jan 2027 (no closing time printed), while fee payment (₹1,416; SC/PwD ₹885 incl. 18% GST) closes Saturday, 23 Jan 2027—a 5-day gap. Degree and Punjabi proof is due on 31 Jan 2027, age counts on 1 Jan 2026, and no edit window follows final submission.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'deadlines', label: 'Split deadlines' },
  { id: 'window', label: 'Window breakdown' },
  { id: 'four-dates', label: 'Four cut-off dates' },
  { id: 'fee', label: 'Application fee' },
  { id: 'age', label: 'Age cut-off' },
  { id: 'traps', label: 'Uploads & no-edit traps' },
  { id: 'steps', label: 'Submission steps' },
  { id: 'after', label: 'After last date' },
  { id: 'open-points', label: 'Open points & myths' },
  { id: 'faq', label: 'FAQ' },
];

export const DEADLINES_TABLE: [string, string, string, string, string][] = [
  [
    'Start date of online registration / submission of online application and fees deposit',
    '29 Dec 2026',
    'Tuesday',
    'Day 0 (opens today)',
    'Not printed (novalue)',
  ],
  [
    'Last date of online registration / submission of online application',
    '18 Jan 2027',
    'Monday',
    '20 days remaining',
    'Not printed (novalue)',
  ],
  [
    'Last date for deposit of fees',
    '23 Jan 2027',
    'Saturday',
    '25 days remaining',
    'Not printed (novalue)',
  ],
];

export const WINDOW_MEASURES: [string, string][] = [
  ['Registration window (counting both 29 Dec and 18 Jan)', '21 calendar days (20 days difference)'],
  ['Weekdays inside registration window', '15 weekdays'],
  ['Weekend days inside registration window', '6 days (2–3 Jan, 9–10 Jan, 16–17 Jan 2027)'],
  ['Final weekend before registration closes', 'Saturday 16 Jan & Sunday 17 Jan 2027'],
  ['Trailing fee-only window (19 Jan – 23 Jan 2027)', '5 calendar days (Step-I registrants only)'],
  ['Total fee window (inclusive, 29 Dec – 23 Jan)', '26 calendar days'],
  ['Gap from PDF creation metadata (23 Dec) to opening', '6 days'],
];

export const FOUR_CUTOFFS: [string, string, string, string][] = [
  ['Age limit (18–37 years)', '1 January 2026 (Thursday)', '382 days earlier', 'Cl. 3.3, PDF p. 5'],
  [
    'Online registration & Sports Gradation upload',
    '18 January 2027 (Monday)',
    'Day 0 (anchor)',
    'p. 1; Cl. 5.7.3, p. 10',
  ],
  ['Online fee deposit (SBI Payment Gateway)', '23 January 2027 (Saturday)', '+5 days later', 'p. 1, Important Dates'],
  [
    'Essential Qualification & Matric Punjabi',
    '31 January 2027 (Sunday)',
    '+13 days later',
    'Note 3(i) p. 4; Cl. 3.2 p. 5; Note 4(ii) p. 14',
  ],
  [
    'EWS Income & Asset Certificate',
    'FY 2025-26 income, valid for FY 2026-27',
    'Checked at DC',
    'Cl. 5.6, PDF p. 9',
  ],
];

export const FEE_ROWS: [string, string, string, string, string][] = [
  [
    'All categories except SC & PwD (Gen, EWS, BC, XSM, SP, FF, Women)',
    '₹1,200',
    '₹216',
    '₹1,416 + bank charges',
    'Online only — SBI Payment Gateway',
  ],
  [
    'SC Category / Person with Disability (PwD)',
    '₹750',
    '₹135',
    '₹885 + bank charges',
    'Online only — SBI Payment Gateway',
  ],
];

export const AGE_ROWS: [string, string, string][] = [
  ['General / Unreserved (normal)', '18 to 37 years', '01 Jan 1989 – 01 Jan 2008'],
  ['SC and Backward Class (Punjab domicile)', '+5 years (42 yrs)', '01 Jan 1984 – 01 Jan 2008'],
  ['Physically Handicapped (PwD)', '+10 years (47 yrs)', '01 Jan 1979 – 01 Jan 2008'],
  ['Specified women categories (Note d)', 'Upper limit 40 years', '01 Jan 1986 – 01 Jan 2008'],
  ['Ex-Servicemen (Self, Punjab domicile)', 'Deduct Armed Forces service; max +3 yrs', 'Case-specific'],
  ['Serving PSPCL / PSTCL / Punjab Govt. employees', 'To the extent of service rendered', 'Case-specific'],
];

export const POST_DEADLINE_CLOCKS: [string, string, string][] = [
  ['Pre-centre Admit Card', 'Uploaded on www.pspcl.in at least 1–2 weeks before exam (no test centre)', 'Cl. 7(b), p. 13'],
  ['Final Admit Card (with centre)', 'Available at least 3 days before exam (email + website)', 'Cl. 7(b), p. 13'],
  [
    'Document Checking (DC)',
    'Registered email + website notice; personal appearance mandatory; 1 missed date → 2nd & final chance; no TA/DA',
    'Cl. 11 & Note 6(ii)–(iii), pp. 15–16; p. 22',
  ],
  [
    'Selection Panel & Waiting List',
    'Valid for 1 year from approval of 1st panel (waiting list ends even if DC done)',
    'Note 7, pp. 16–17',
  ],
  [
    'Joining Window',
    '21 days, plus final/last notice of max 21 days; originals deposited; Govt/PSU staff need NOC after resigning & before joining',
    'Note 8(ii)–(iii),(vi), p. 17; Cl. 17(g),(l), p. 22',
  ],
  [
    'Probation & Typing Test',
    '3-year probation (₹19,900/mo min admissible pay); pass English & Punjabi typing at 30 w.p.m. within probation',
    'Cl. 1** p. 2; Note 3(ii) p. 5',
  ],
];

export const OPEN_POINTS: [string, string, string][] = [
  [
    'Closing hour & timezone (18 Jan / 23 Jan)',
    'novalue',
    'PDF writes “last date & time” / “last hour rush” without naming any clock hour or IST.',
  ],
  [
    'UPI / mobile wallets',
    'novalue',
    'Only Internet Banking, Credit Card and Debit Card via SBI Payment Gateway are listed (pp. 19–20).',
  ],
  ['Application printout closing date', 'novalue', 'Advises printing immediately (p. 20); sets no final print cutoff.'],
  [
    'Printed p. 1 issue date & DOB range',
    'novalue',
    'Filename/metadata = 23 Dec 2026; p. 5 states age as on 01/01/2026 with no printed DOB dates.',
  ],
  [
    'Certificate issue-date cutoff (non-Sports)',
    'novalue',
    'No explicit 18 Jan 2027 stamp printed for SC/BC/XSM/FF/PwD; EWS specifies FY 2025-26 / 2026-27.',
  ],
  [
    'Literal PDF typo “(EC in PDF format” & Note 8 jump',
    'Quirk',
    'p. 19 prints unclosed “(EC in PDF format”; p. 17 jumps from iv) straight to vi), skipping v).',
  ],
  ['CBT exam date, shift timing, answer-key dates', 'somevalue', 'To be announced on www.pspcl.in (pp. 12–13).'],
];

export const REFUTED_CLAIMS: [string, string, string][] = [
  [
    '“Closing time is 11:59 PM / 5:00 PM / 6:00 PM.”',
    'UNSUPPORTED',
    'Zero closing hour is printed anywhere in pp. 1–30. Check the live portal at www.pspcl.in.',
  ],
  [
    '“Registration and fee both close on 18 Jan 2027.”',
    'REFUTED',
    'Registration closes 18 Jan 2027; fee deposit runs 5 extra days until 23 Jan 2027 (p. 1).',
  ],
  [
    '“Age is counted on the 18 Jan 2027 last date.”',
    'REFUTED',
    'Age (18–37) is counted on 1 January 2026 — 382 days earlier (p. 5, Cl. 3.3).',
  ],
  [
    '“Degree and Punjabi must finish by 18 Jan 2027.”',
    'REFUTED',
    'Crucial date is 31 January 2027 (last day of closing month); Note 5 locks Punjabi even if registration extends (pp. 4–5, 14).',
  ],
  [
    '“Post-submit edit window exists / UPI supported.”',
    'REFUTED',
    'No editing follows SUBMIT (p. 18); UPI and wallets are not listed under SBI Payment Gateway options (p. 20).',
  ],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'What is the last date to apply for PSPCL Clerk CRA 319/2026?',
    a: 'The last date for online registration and submission of the PSPCL Clerk (CRA 319/2026, 450 posts, Post Code 11) application on www.pspcl.in is Monday, 18 January 2027, after opening on Tuesday, 29 December 2026 (PDF p. 1).',
  },
  {
    q: 'Is the last date for fee payment the same as registration?',
    a: 'No. Online registration closes 18 January 2027, whereas the fee deposit window closes five days later on Saturday, 23 January 2027. However, PSPCL advises paying immediately upon submitting Step-I (PDF p. 1, Note 1(II)).',
  },
  {
    q: 'What is the exact closing time on 18 January and 23 January 2027?',
    a: 'The 30-page official PDF prints no closing time or timezone (novalue), even though it refers to “last date & time” and “last hour rush”. Check the live portal at www.pspcl.in and finish at least one day early.',
  },
  {
    q: 'Has PSPCL extended the CRA 319/2026 last date?',
    a: 'No extension was issued as of 29 December 2026, the day registration opened. Note 5 confirms extensions via corrigendum are possible, and any update will appear only on www.pspcl.in (PDF p. 14 Note 5; p. 23 Cl. 17(r)).',
  },
  {
    q: 'What is the crucial date for graduation degree and Matric Punjabi?',
    a: 'Essential qualification (Bachelor’s Degree + 120-hour computer course / ‘O’ level or exemption) and Matric-level Punjabi must be completed by Sunday, 31 January 2027 (“last date of the month of registration/submission”). Under Note 5, Punjabi remains locked to 31 January 2027 even if registration extends into a later month (PDF pp. 4–5, 14).',
  },
  {
    q: 'Can final-year students awaiting results apply?',
    a: 'Yes, provided results are declared on or before 31 January 2027. Write ‘RESULT AWAITED’ in the Year of Passing column; the date of declaration of result counts as completion date (PDF p. 14 Note 4(iii); p. 19 Cl. 15.4.8).',
  },
  {
    q: 'Is age counted on the 18 January 2027 last date?',
    a: 'No. Age (18–37 years before category relaxation) is counted on 1 January 2026 — 382 days earlier than the 18 January 2027 closing date (PDF p. 5, Cl. 3.3). Turning 18 after 1 January 2026 does not qualify.',
  },
  {
    q: 'How much is the PSPCL Clerk 2026 application fee and which payment modes are listed?',
    a: 'The non-refundable fee is ₹1,416 (₹1,200 + ₹216 GST at 18%) for all categories except SC and PwD, and ₹885 (₹750 + ₹135 GST) for SC and PwD, plus applicable bank charges. Payment is online only via the SBI Payment Gateway using Internet Banking, Credit Card, or Debit Card (UPI is not listed; PDF pp. 6, 19–20).',
  },
  {
    q: 'Can I edit my application form after clicking SUBMIT?',
    a: 'No. Once you click “SUBMIT” on the confirmation screen, no further edits are permitted, and category/sub-category can never be changed (PDF p. 3 Note 2(iii); p. 7 Cl. 5.1; p. 18 Cl. 15.4.6). Use Save Draft and Save and Preview before submitting.',
  },
  {
    q: 'Which certificate must be uploaded before 18 January 2027?',
    a: 'Applicants claiming Sportsperson reservation must upload a valid Sports Gradation Certificate issued by Director Sports, Punjab online while applying — offline copies are rejected (PDF p. 10, Cl. 5.7.3). Other reservation certificates (including EWS for FY 2025-26, valid 2026-27) are produced in original at document checking.',
  },
  {
    q: 'What if I submit two applications for PSPCL Clerk CRA 319/2026?',
    a: 'PSPCL entertains only the latest application (highest/latest Application Number), and fees paid against an earlier Application Number cannot be adjusted (PDF p. 20 Cl. 15.6.4; p. 21 Cl. 17(b)).',
  },
  {
    q: 'Who can non-Punjab residents apply as, and what if I face technical trouble?',
    a: 'Non-Punjab residents can apply only under Gen - General (171 posts), since all reservations — including women reservation — require Punjab domicile, and they must still pass Matric-level Punjabi (PDF pp. 2, 5, 7). For portal help, email helpdesk-recruitment@pspcl.in quoting your Registration Number, or visit O/o Dy. Secy./Recruitment, PSPCL, Patiala (PDF p. 23, Cl. 17(o)–(p)).',
  },
];
