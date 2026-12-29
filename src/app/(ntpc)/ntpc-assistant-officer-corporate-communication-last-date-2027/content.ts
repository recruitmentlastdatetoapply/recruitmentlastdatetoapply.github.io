// Plain-English, EAV-structured content built from the 300 deadline-focused NTPC Advt. No. 20/26 attributes.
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
  createdIst: '28 December 2026, 11:48:21 AM IST',
  author: 'S.V.D.R. SANKAR',
  producer: 'Microsoft: Print To PDF',
  bytes: '900,863 bytes (~880 KiB)',
  pdfVersion: 'PDF 1.7',
  pageSize: '612 × 792 pts (US Letter; stamped 20x38cm)',
  sha256: 'ab9ac0627753897b589da101e8ac381983b51e7a97d6f049bce3a87e1686c1e7',
  portalUrl: 'https://careers.ntpc.co.in',
  corpUrl: 'https://www.ntpc.co.in',
};

export const CENTERPIECE_TEXT =
  'NTPC Limited opened online forms for 20 Assistant Officer (Corporate Communication) posts (Advt. No. 20/26) on 29 December 2026 at careers.ntpc.co.in. Apply by Tuesday, 12 January 2027, at 6:00 PM — six hours before midnight. General, EWS, and OBC pay ₹500 (others pay ₹0). Age (max 29), degrees, all 8 document scans, and offline SBI payment details are all due by that same deadline.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'closing-time', label: '6 PM cutoff' },
  { id: 'window', label: '15-day calendar' },
  { id: 'fee', label: 'Fee & SBI slip' },
  { id: 'documents', label: '8 uploads' },
  { id: 'eligibility', label: 'Age & DOB pairs' },
  { id: 'mistakes', label: 'Locks & mistakes' },
  { id: 'how-to-apply', label: '4-step workflow' },
  { id: 'notice-audit', label: 'Gaps & PDF check' },
  { id: 'myths', label: '15 myths checked' },
  { id: 'safeguards', label: 'Legal terms' },
  { id: 'faq', label: 'FAQ' },
];

export const WINDOW_ROWS: [string, string][] = [
  ['Opening date (Day 1 of 15)', '29 December 2026 (Tuesday) · ISO week 2026-W53'],
  ['Closing date & time (Day 15 of 15)', '12 January 2027 (Tuesday), 6:00 PM · ISO week 2027-W02'],
  ['Printed vs ISO closing format', 'PDF prints “12.01.2027 (till 6 PM)” = 2027-01-12T18:00'],
  ['Total calendar days', '15 days inclusive (14 days difference; non-leap years 2026 & 2027)'],
  ['Month split (2026 → 2027)', '3 days in Dec 2026 (20%) · 12 days in Jan 2027 (80%)'],
  ['Weekday & weekend split', '11 weekdays · 2 Saturdays (2 & 9 Jan) · 2 Sundays (3 & 10 Jan)'],
  ['Conditional hour span (if 00:00 open)', '354 hours total (14 days 18 hours)'],
  ['Closing-day hours open (if 00:00 start)', '18 of 24 hours (75% of Tuesday — shuts 6 hrs before midnight)'],
  ['New Year’s Day 2027 position', 'Day 4 of 15 (Friday, 1 January 2027)'],
  ['Early weekend (Days 5–6)', '2 Jan (1st Sat — SBI open) & 3 Jan (Sun — SBI closed)'],
  ['Final weekend (Days 12–13)', '9 Jan (2nd Sat — SBI closed!) & 10 Jan (Sun — SBI closed)'],
  ['24-hour mark before close', 'Monday, 11 January 2027 at 6:00 PM (last full banking weekday)'],
  ['Personal safe finish buffer', 'Before 4:00 PM on Tuesday, 12 January 2027 (2-hr rush buffer)'],
  ['Post-close verification date', '13 January 2027 (check portal closed or extended)'],
];

export const FEE_ROWS: [string, string, string, string][] = [
  ['General, EWS, OBC (non-exempt)', '₹500', 'No', 'Online (Net Banking / Debit / Credit Card) or SBI pay-in-slip'],
  ['SC', '₹0 (Exempt)', '—', 'No fee step needed'],
  ['ST', '₹0 (Exempt)', '—', 'No fee step needed'],
  ['PwBD', '₹0 (Exempt)', '—', 'No fee step needed'],
  ['Ex-Servicemen (XSM)', '₹0 (Exempt)', '—', 'No fee step needed'],
  ['All female candidates (any category)', '₹0 (Exempt)', '—', 'No fee step needed'],
];

export const SBI_ROWS: [string, string][] = [
  ['Authorized bank', 'State Bank of India (SBI) — nearby branch during banking hours'],
  ['Account number (11 digits)', '30987919993 (dedicated collection account on behalf of NTPC)'],
  ['Receiving branch & code (5 digits)', 'CAG Branch, New Delhi · Branch Code: 09996'],
  ['Allowed deposit slip', 'Portal-generated “pay-in-slip” printed from careers.ntpc.co.in only'],
  ['Bank-issued numbers to enter online', 'Unique Journal Number + Collecting Branch Code'],
  ['Deadline to type both numbers', 'Before 6:00 PM on Tuesday, 12 January 2027 (zero extra grace days)'],
  ['Closed days before closing', 'Sunday 3 Jan, Saturday 9 Jan (2nd Sat holiday) & Sunday 10 Jan 2027'],
  ['Wrong-account deposit liability', 'NTPC is not responsible; keep stamped counterfoil safely'],
];

export const DOCUMENT_ROWS: [string, string, string][] = [
  ['1', 'Class 10 cert/marksheet + PAN + Aadhar Card', 'Name and birth date must match identically across all three.'],
  ['2', 'Bachelor’s Degree + PG Degree / PG Diploma', 'Final or Provisional certificate accepted (full-time, India-approved).'],
  ['3', 'Consolidated / transcript / all-semester marksheets', 'Must clearly show total percentage across all semesters (both UG and PG).'],
  ['4', 'University CGPA-to-% conversion formula', 'Covers CGPA, CGPI, DGPA, CGI, or CPI — needed for both UG and PG if GPA-based.'],
  ['5', 'Caste / Disability certificate (as applicable)', 'Valid applicable-year certificate in latest Govt. of India format.'],
  ['6', 'OBC-NCL certificate', 'Central Govt. format for FY 2026–27 (state format or older FY invalid).'],
  ['7', 'EWS Income & Asset certificate', 'Valid for FY 2026–27, based on family income of FY 2025–26.'],
  ['8', 'Disability certificate (PwBD)', 'Online-generated via Swavalamban / UDID portal (Central format; type & % shown).'],
];

export const CERT_CHECK_ROWS: [string, string][] = [
  ['CGPA / GPA self-calculation risk', 'Do not upload your own math — upload the official University/Institute formula.'],
  ['Single-semester marksheet risk', 'Do not upload only the final semester; all semesters or consolidated sheet required.'],
  ['OBC-NCL state vs Central format', 'Central format for FY 2026–27 only; FY 2025–26 certificates risk rejection.'],
  ['EWS dual financial years', 'Income measured in FY 2025–26; certificate must be valid for FY 2026–27 (not FY 2024–25).'],
  ['Manual old PwBD paper certificate', 'Must be generated online via Swavalamban / UDID portal; “likely to improve” excluded.'],
  ['Name / middle-name mismatch', 'Match spelling and birth date on Class 10, PAN, and Aadhar before uploading.'],
  ['Specialization proof burden', 'Candidate must prove one of the 6 listed PG fields (or combination) via degree or university letter.'],
  ['Foreign / distance degree status', 'Full-time courses from Indian-approved universities/institutes only; no foreign-equivalence clause printed.'],
];

export const AGE_ROWS: [string, string, string, string][] = [
  ['General / EWS', '29 years (none)', '12 Jan 1998 (Mon)', '11 Jan 1998 (Sun)'],
  ['OBC-NCL (seat listed)', '32 years (+3 yrs)', '12 Jan 1995 (Thu)', '11 Jan 1995 (Wed)'],
  ['SC / ST (seat listed)', '34 years (+5 yrs)', '12 Jan 1993 (Tue)', '11 Jan 1993 (Mon)'],
  ['PwBD — General / EWS', '39 years (+10 yrs)', '12 Jan 1988 (Tue)', '11 Jan 1988 (Mon)'],
  ['PwBD — OBC-NCL', '42 years (+13 yrs)', '12 Jan 1985 (Sat)', '11 Jan 1985 (Fri)'],
  ['PwBD — SC / ST', '44 years (+15 yrs)', '12 Jan 1983 (Wed)', '11 Jan 1983 (Tue)'],
];

export const NOT_IN_PDF: [string, string][] = [
  ['Opening hour (29 Dec) & IST label', 'Not printed — only “till 6 PM” appears. Read 6:00 PM as Indian Standard Time (IST).'],
  ['Server vs client clock authority', 'Not printed — submit by 4:00 PM on 12 Jan to stay well ahead of portal shutdown.'],
  ['UPI / Google Pay / PhonePe', 'Not listed — keep Net Banking, Debit Card, Credit Card, or SBI pay-in-slip ready.'],
  ['Payment gateway name & extra charges', 'Not printed on the 1-page PDF (flat ₹500 stated; check live checkout screen).'],
  ['Upload formats (PDF/JPG) & KB/pixel caps', 'Not printed — check live file rules directly on careers.ntpc.co.in.'],
  ['Edit / correction window after Submit', 'Not mentioned — verify every detail and scan before final submit.'],
  ['Separate slip download or fee grace date', 'Not printed — one single 12 Jan 2027 (6 PM) cutoff governs everything.'],
  ['Helpdesk email, phone & SLA', 'Not printed anywhere on the 1-page notice (no contact block included).'],
  ['Minimum age, work experience & DOB table', 'Not printed — only “Upper Age Limit: 29 years” is stated.'],
  ['Duplicate-application precedence rule', 'Not printed — avoid submitting multiple forms for Advt. No. 20/26.'],
  ['Bank reconciliation SLA & rush waiver', 'Not printed — unlike notices with explicit server-failure disclaimers.'],
  ['Notice issue date, PwBD seat count & exam dates', 'Issue date and PwBD count unprinted; exam/interview dates not announced yet.'],
];

export const PDF_QUIRKS_ROWS: [string, string][] = [
  ['Important Dates box layout', '2-row box (“A” & “B”) at bottom-right; no Row “C” for separate fee, slip, or exam date.'],
  ['Upload list numeral case', 'Starts with uppercase “I.” then switches to lowercase “ii.”–“viii.”.'],
  ['Aadhaar spelling', 'Prints “Aadhar Card” (single “a”) in item I.'],
  ['Financial-year spacing', 'Prints “FY2026-27” and “FY2025-26” with no space after “FY”.'],
  ['Quoted slip label & abbreviation', 'Uses “pay-in-slip” in quotes and “w.r.t.” for the closing-date cut-off rule.'],
  ['Embedded title & bilingual suffix', 'NTPC_Ad 20-26_Detailed English_22-12-2026_E & H.pdf (22 Dec = 7d pre-open, 21d pre-close).'],
  ['PDF creation & technical specs', 'Saved 28 Dec 2026, 11:48:21 AM IST (1d pre-open) · PDF 1.7 · 900,863 bytes · 20x38cm print stamp · image-only (no text layer).'],
];

export const MYTHS_ROWS: [string, string, string][] = [
  ['“Form closes at 11:59 PM on 12 Jan.”', 'False', 'Prints “12.01.2027 (till 6 PM)” — six hours before midnight.'],
  ['“Closing day 12 Jan 2027 is a Friday.”', 'False', '12 January 2027 is a Tuesday.'],
  ['“Age is counted on 1 January 2027.”', 'False', 'Checked on the 12 January 2027 closing date (0-day offset).'],
  ['“Final-year awaited results count past 12 Jan.”', 'False', 'No relaxation — final result or marksheet must be out by 12 Jan 2027.'],
  ['“Send application slip & docs by post.”', 'False', 'No document is required by post. Upload all 8 groups online.'],
  ['“Offline SBI pay-in-slip gets extra grace days.”', 'False', 'Journal Number and Branch Code are due by 6:00 PM on 12 Jan 2027.'],
  ['“UPI or mobile wallets are listed online.”', 'Not listed', 'Only Net Banking, Debit Card, Credit Card, and SBI slip are printed.'],
  ['“Female General candidates pay ₹500.”', 'False', 'All female candidates are fully exempt (₹0).'],
  ['“OBC candidates get 5% marks relaxation (55%).”', 'False', '55% applies to SC, ST, and PwBD only; OBC needs 60%.'],
  ['“Submit CGPA formula later at interview.”', 'False', 'Upload the official formula online while applying (group 4).'],
  ['“State OBC-NCL certificate is accepted.”', 'False', 'Central Govt. format for FY 2026–27 is required.'],
  ['“Old FY 2025–26 EWS certificate works.”', 'False', 'Must be valid for FY 2026–27 (based on FY 2025–26 income).'],
  ['“Temporary ‘likely to improve’ PwBD qualifies.”', 'False', 'Explicitly excluded; online Swavalamban / UDID cert required.'],
  ['“Nepal / Bhutan nationals can apply.”', 'False', 'Indian Nationals only.'],
  ['“Category can be edited after submission.”', 'False', 'Category (and test centre) lock once filled and cannot change later.'],
];

export const SAFEGUARDS_ROWS: [string, string][] = [
  ['Official update / corrigendum site', 'careers.ntpc.co.in only (“only” is bolded in the official notice).'],
  ['Applicant monitoring duty', 'Re-check careers.ntpc.co.in before 12 Jan 2027 for any addendum or extension.'],
  ['Vacancy / notice change power', 'NTPC may cancel, restrict, curtail, or increase posts without notice or reason.'],
  ['False data or suppressed facts', 'Automatic cancellation at any stage — or termination without notice even after joining.'],
  ['Pre-apply medical norms check', 'Read detailed medical norms on careers.ntpc.co.in before applying.'],
  ['Language conflict rule', 'English version prevails over Hindi or other versions in any dispute.'],
  ['Exclusive court jurisdiction', 'Courts, tribunals, and forums at Delhi only (covers both notice and application disputes).'],
  ['Comparison vs PSPCL CRA 319/2026', '6 days shorter (15 vs 21 days); prints 6 PM hour (PSPCL omits hour); 1 unified date (PSPCL uses 4).'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'NTPC AO 20/26 Last Date — When Does Online Application Close?',
    a: 'Tuesday, 12 January 2027, at 6:00 PM on careers.ntpc.co.in. Forms opened on Tuesday, 29 December 2026 (15 calendar days total).',
  },
  {
    q: 'NTPC AO 20/26 Closing Time — 6:00 PM or Midnight?',
    a: '6:00 PM — six hours before midnight. The notice prints “12.01.2027 (till 6 PM)” with no timezone printed (read as IST).',
  },
  {
    q: 'NTPC AO 20/26 Offline SBI Fee — Are There Extra Days After 12 Jan?',
    a: 'No. Deposit ₹500 into SBI A/C 30987919993 (Code 09996) early — note Saturday 9 January is a 2nd Saturday bank holiday and Sunday 10 January is closed — and enter both the Journal Number and Branch Code online before 6:00 PM on 12 January 2027.',
  },
  {
    q: 'NTPC AO 20/26 Extension Status — Has the Closing Date Moved?',
    a: 'No. As of 29 December 2026, NTPC has issued no extension or corrigendum. Check careers.ntpc.co.in only.',
  },
  {
    q: 'NTPC AO 20/26 Fee Waiver — Do Women Candidates Pay ₹500?',
    a: 'No. All female candidates — plus SC, ST, PwBD, and Ex-Servicemen — pay ₹0. Only General, EWS, and OBC non-exempt candidates pay ₹500 (non-refundable).',
  },
  {
    q: 'NTPC AO 20/26 Online Payment — Is UPI Accepted?',
    a: 'Not listed. The notice lists Net Banking, Debit Card, Credit Card, and the offline SBI pay-in-slip only.',
  },
  {
    q: 'NTPC AO 20/26 Postal Mailing — Must I Send Hard Copies?',
    a: 'No. Upload all 8 document groups online while applying and save your downloaded application slip. Send nothing by post.',
  },
  {
    q: 'NTPC AO 20/26 Final-Year Rule — Can Result-Awaited Candidates Apply?',
    a: 'No, unless your final result or final marksheet is declared on or before 12 January 2027. Provisional degrees are fine if the result is out by that date.',
  },
  {
    q: 'NTPC AO 20/26 Age Cut-Off — Is Age Counted on 1 Jan or 12 Jan 2027?',
    a: '12 January 2027 (closing date, 0-day offset). Maximum age is 29 years for UR/EWS (born 12 Jan 1998 or later under the exact-birthday rule).',
  },
  {
    q: 'NTPC AO 20/26 CGPA Formula — Upload While Applying or Later?',
    a: 'While applying (before 6:00 PM on 12 January 2027). Upload the official University/Institute conversion formula for both UG and PG if graded on a GPA scale.',
  },
  {
    q: 'NTPC AO 20/26 Form Locks — Can Category or Test Centre Change Later?',
    a: 'No. Both lock once filled and cannot be changed under any circumstance.',
  },
  {
    q: 'NTPC AO 20/26 Refund Policy — Can the ₹500 Fee Be Refunded?',
    a: 'No. It is non-refundable under all circumstances, so confirm eligibility and medical norms before paying.',
  },
];
