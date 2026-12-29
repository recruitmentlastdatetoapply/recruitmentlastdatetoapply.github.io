// Plain-English 10th-grade content for NTPC Assistant Officer (Corporate Communication) — Advt. No. 20/26.
// Uses EAV (noun attributes for tables) and EPV/SPO (simple action verbs for sentences & steps).
// Visually verified at 250 DPI from the 1-page official print PDF (NTPC.pdf, 20x38cm).
// SHA-256: ab9ac0627753897b589da101e8ac381983b51e7a97d6f049bce3a87e1686c1e7

export const PDF_META = {
  advtNo: '20/26',
  grade: 'E0 Grade / IDA',
  vacancies: 20,
  checkedDate: '2026-12-29',
  checkedDisplay: '29 December 2026',
  embeddedTitle: 'NTPC_Ad 20-26_Detailed English_22-12-2026_E & H.pdf',
  createdUtc: '2026-12-28T06:18:21Z',
  sha256: 'ab9ac0627753897b589da101e8ac381983b51e7a97d6f049bce3a87e1686c1e7',
  portalUrl: 'https://careers.ntpc.co.in',
  corpUrl: 'https://www.ntpc.co.in',
};

export const CENTERPIECE_TEXT =
  'NTPC Limited opened online forms for 20 Assistant Officer (Corporate Communication) posts (Advt. No. 20/26) on 29 December 2026 at careers.ntpc.co.in. Apply by Tuesday, 12 January 2027, at 6:00 PM — six hours before midnight. General, EWS, and OBC pay ₹500 (others pay ₹0). Age (max 29), degrees, all 8 document scans, and offline SBI payment details are all due by that same deadline.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'closing-time', label: '6 PM deadline' },
  { id: 'window', label: '15-day window' },
  { id: 'fee', label: 'Fee & SBI slip' },
  { id: 'documents', label: '8 uploads' },
  { id: 'eligibility', label: 'Who can apply' },
  { id: 'mistakes', label: '4 mistakes' },
  { id: 'how-to-apply', label: 'How to apply' },
  { id: 'not-printed', label: 'Missing details' },
  { id: 'myths', label: 'Myths vs facts' },
  { id: 'faq', label: 'FAQ' },
];

export const WINDOW_ROWS: [string, string][] = [
  ['Form opens', '29 December 2026 (Tuesday)'],
  ['Early weekend', '2–3 January 2027 (Saturday–Sunday)'],
  ['Final weekend (SBI closed!)', '9 January (2nd Saturday) & 10 January (Sunday)'],
  ['Safe target to finish', 'Monday, 11 January 2027 (last full 24-hour day)'],
  ['Closing day (open till 6 PM only)', 'Tuesday, 12 January 2027'],
  ['Total calendar days', '15 days (11 weekdays + 4 weekend days)'],
];

export const FEE_ROWS: [string, string, string][] = [
  ['General, EWS, OBC (male & non-exempt)', '₹500', 'No'],
  ['SC, ST, PwBD, XSM, and all women', '₹0 (Exempt)', '—'],
];

export const DOCUMENT_ROWS: [string, string, string][] = [
  ['1', 'Class 10 marksheet + PAN + Aadhar', 'Your name and birth date must match on all three.'],
  ['2', 'UG & PG degree / PG Diploma', 'Final or Provisional certificate is accepted.'],
  ['3', 'Consolidated / all-semester marksheets', 'Must show total percentage across all semesters (UG and PG).'],
  ['4', 'CGPA-to-% conversion formula', 'Official university rule — needed for both UG and PG if graded in GPA.'],
  ['5', 'Caste / Disability certificate', 'Valid certificate in the latest Govt. of India format.'],
  ['6', 'OBC-NCL certificate', 'Central format for FY 2026–27 (state format is not valid).'],
  ['7', 'EWS Income & Asset certificate', 'Valid for FY 2026–27, showing family income for FY 2025–26.'],
  ['8', 'Disability certificate (PwBD)', 'Online Swavalamban / UDID Central format; temporary “likely to improve” excluded.'],
];

export const AGE_ROWS: [string, string, string][] = [
  ['General / EWS', '29 years', '12 Jan 1998 or later'],
  ['OBC-NCL (seat listed)', '32 years (+3 yrs)', '12 Jan 1995 or later'],
  ['SC / ST (seat listed)', '34 years (+5 yrs)', '12 Jan 1993 or later'],
  ['PwBD — General / EWS', '39 years (+10 yrs)', '12 Jan 1988 or later'],
  ['PwBD — OBC-NCL', '42 years (+13 yrs)', '12 Jan 1985 or later'],
  ['PwBD — SC / ST', '44 years (+15 yrs)', '12 Jan 1983 or later'],
];

export const NOT_IN_PDF: [string, string][] = [
  ['Opening hour (29 Dec) & IST label', 'Only “till 6 PM” is printed. Read 6:00 PM as Indian Standard Time (IST).'],
  ['UPI / Google Pay / PhonePe', 'Not listed. Keep Net Banking, Debit Card, or Credit Card ready.'],
  ['Photo / file KB & pixel limits', 'Not printed in the 1-page notice. Check the live upload screen on careers.ntpc.co.in.'],
  ['Edit window after submitting', 'Not mentioned — double-check every box and upload before you click Submit.'],
  ['Helpline email or phone number', 'Not printed on the 1-page PDF notice.'],
  ['Separate fee or printout last date', 'None. One single 12 Jan 2027 (6 PM) cutoff covers everything.'],
  ['Exam & interview dates', 'Not announced yet. Watch careers.ntpc.co.in after closing.'],
];

export const MYTHS_ROWS: [string, string, string][] = [
  ['“Form closes at 11:59 PM on 12 Jan.”', 'False', 'Notice prints 12.01.2027 (till 6 PM) — six hours before midnight.'],
  ['“Send a hard copy by post.”', 'False', 'No document is required by post. Upload all 8 groups online.'],
  ['“Offline SBI slip gets extra days.”', 'False', 'Type your Journal Number and Branch Code by 6:00 PM on 12 Jan.'],
  ['“UPI is accepted online.”', 'Not listed', 'Only Net Banking, Debit Card, Credit Card, and SBI pay-in-slip are printed.'],
  ['“All female candidates pay ₹500.”', 'False', 'Every female candidate is exempt (₹0).'],
  ['“Temporary disability qualifies.”', 'False', '“Likely to improve” temporary conditions are explicitly excluded.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'What is the last date to apply for NTPC Assistant Officer (Corp. Comm.) 2027?',
    a: 'Tuesday, 12 January 2027, at 6:00 PM is the last date and time to apply online at careers.ntpc.co.in (Advt. No. 20/26, 20 posts).',
  },
  {
    q: 'Does the NTPC Advt. No. 20/26 form close at midnight or 6:00 PM?',
    a: '6:00 PM — six hours before midnight. The notice prints “12.01.2027 (till 6 PM)” (read as IST).',
  },
  {
    q: 'Are there extra days for offline SBI fee payment?',
    a: 'No. Deposit ₹500 at SBI early (note Saturday 9 Jan is a 2nd Saturday bank holiday and Sunday 10 Jan is closed), then type your Journal Number and Branch Code into the online form before 6:00 PM on 12 January 2027.',
  },
  {
    q: 'Has NTPC extended the Advt. No. 20/26 closing date?',
    a: 'No. As of 29 December 2026, NTPC has issued no extension. Any update will appear only on careers.ntpc.co.in.',
  },
  {
    q: 'Do women candidates pay the ₹500 application fee?',
    a: 'No. All female candidates — along with SC, ST, PwBD, and Ex-Servicemen — pay ₹0. Only General, EWS, and OBC non-exempt candidates pay ₹500.',
  },
  {
    q: 'Can I pay the NTPC 20/26 fee using UPI or mobile wallets?',
    a: 'Not listed. The official notice lists Net Banking, Debit Card, Credit Card, and the offline SBI pay-in-slip only.',
  },
  {
    q: 'Do I need to post any documents to NTPC New Delhi?',
    a: 'No. Upload all 8 document groups online while applying and save your downloaded application slip. Send nothing by post.',
  },
  {
    q: 'Can final-year students awaiting results apply for NTPC 20/26?',
    a: 'No, unless your final result or final marksheet is declared on or before 12 January 2027. There is no relaxation on this cut-off date.',
  },
  {
    q: 'Can I change my category or test centre after submitting the form?',
    a: 'No. Both your category and your chosen test centre lock once filled and cannot be changed later.',
  },
  {
    q: 'Is the ₹500 NTPC application fee refundable?',
    a: 'No. It is non-refundable under all circumstances, so check your eligibility before paying.',
  },
];
