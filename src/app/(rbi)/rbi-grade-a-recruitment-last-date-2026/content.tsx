// Content for the RBI Grade 'A' (General) CSG cadre PY 2026 last-date page, from the article the site owner supplied
// on 19 Dec 2026, checked against RBI's notice Advt. No. RBISB/DA/03/2026-27 (with Appendix I and III), the online
// form and its help files, RBI's vacancies page and the PY 2027 recruitment calendar.
// Written for this recruitment only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

export const DOCS = {
  notice: 'https://opportunities.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=5241',
  pdf: 'https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DARODR04122026A37D848FD2444868BB31132061902C99.PDF',
  ap1: 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP1.pdf',
  ap3: 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP3.pdf',
  portal: 'https://ibpsreg.ibps.in/rbiocsgaug26/',
  vacancies: 'https://opportunities.rbi.org.in/Scripts/Vacancies.aspx',
  calendar: 'https://opportunities.rbi.org.in/downloads/Class_I_(Officers)_Annual_Recruitment_Calendar_2027.pdf',
};

export const GLANCE: [string, string, boolean?][] = [
  ['Last date to apply', 'Thursday, 24 December 2026', true],
  ['Closing time', '6:00 PM', true],
  ['What closes', 'Online registration and fee payment, together'],
  ['Form opened', '4 December 2026, 12:00 AM'],
  ['Recruitment', 'Officers in Grade ‘A’ (DR) (General) in CSG Cadre, Panel Year 2026'],
  ['Advertisement number', 'RBISB/DA/03/2026-27'],
  ['Vacancies', '40'],
  ['Mode of application', 'Online only, through www.rbi.org.in'],
  ['Fee', '₹850 + 18% GST (General, OBC, EWS); ₹100 + 18% GST (SC, ST, PwBD)'],
  ['Late applications', 'No provision'],
  ['Age and qualification counted on', '1 December 2026'],
  ['Edit window', '2 days after the last date; dates not announced'],
  ['Last date to print the form', '10 January 2027'],
  ['Online exam', '18 January 2027 (Monday)'],
];

export const CLOSING_WORDS: [string, string][] = [
  [
    'Notice, clause 1',
    'Closing Date for Online Registration of Applications and Payment of Application Fees/Intimation Charges: “December 24, 2026 (till 06:00 PM)”',
  ],
  ['Notice, clause 14', '“The Online Applications can be filled up to December 24, 2026 till 06:00 PM.”'],
  [
    'Application portal',
    '“Closure of registration of application 24/12/2026 (06:00 PM)” and “Online Fee Payment 04/12/2026 (12:00 AM) to 24/12/2026 (06:00 PM)”',
  ],
];

export const WINDOW: [string, string][] = [
  ['Calendar days, counting both dates', '21'],
  ['Exact length', '20 days 18 hours (498 hours)'],
  ['Weekdays', '15'],
  ['Weekend days', '6 (5–6, 12–13 and 19–20 December)'],
  ['Midpoint', '9:00 AM, Monday 14 December 2026'],
  ['Last weekend inside the window', 'Saturday 19 and Sunday 20 December 2026'],
  ['Last full day', 'Wednesday 23 December 2026'],
  ['Share of the 45 days from notice to exam', 'About 46%'],
];

export const SAME_DAY: [string, string, string][] = [
  ['Online registration', '6:00 PM', 'Notice, portal'],
  ['Payment of the fee or intimation charges', '6:00 PM', 'Notice, portal'],
  ['Editing application details on the portal', '6:00 PM', 'Portal'],
  ['Date on certificates for reservation or relaxation', 'None', 'Notice'],
  ['Applications from RBI staff candidates', 'Same online form', 'Notice'],
  ['Pre-exam training application, by email', 'None', 'Appendix III'],
];

export const FEES: [string, string, string, string, string][] = [
  ['General, OBC, EWS', 'Application fee including intimation charges', '₹850', '₹153', '₹1,003'],
  ['SC, ST, PwBD', 'Intimation charges only', '₹100', '₹18', '₹118'],
  ['Eligible RBI staff', 'Waived', 'Nil', 'Nil', 'Nil'],
];

export const AGE_ROWS: [string, string, string, string][] = [
  ['General, EWS', 'None', '2 Dec 1998 – 1 Dec 2005', '28 years 22 days'],
  ['OBC (non-creamy layer)', '3 years', '2 Dec 1995 – 1 Dec 2005', '31 years 22 days'],
  ['SC, ST', '5 years', '2 Dec 1993 – 1 Dec 2005', '33 years 22 days'],
  ['PwBD (General, EWS)', '10 years', '2 Dec 1988 – 1 Dec 2005', '38 years 22 days'],
  ['PwBD (OBC)', '13 years', '2 Dec 1985 – 1 Dec 2005', '41 years 22 days'],
  ['PwBD (SC, ST)', '15 years', '2 Dec 1983 – 1 Dec 2005', '43 years 22 days'],
];

export const CERTS: [string, string][] = [
  [
    'EWS Income and Asset Certificate',
    'For financial year 2025-26 and valid for 2026-27. You must hold it on or before 24 December 2026.',
  ],
  [
    'OBC non-creamy layer certificate',
    'Based on income for financial years 2025-26, 2024-25 and 2023-24. Issued on or after 1 April 2026 and not later than the closing date.',
  ],
  ['Disability certificate', 'A permanent certificate, issued before the closing date.'],
  ['SC or ST caste certificate', 'In the set format, dated on or before the closing date.'],
];

export const STEPS: [string, string][] = [
  [
    'Register',
    'Open www.rbi.org.in › Opportunities@RBI › Current Vacancies › Vacancies and click “Online Application Form”. Choose “Click here for New Registration”. Enter your name, contact details and email ID. Write down the Provisional Registration Number and Password the screen then gives you.',
  ],
  [
    'Upload the images',
    'Upload the photograph, signature, left thumb impression and handwritten declaration as JPG or JPEG files. Then take a live photograph by webcam or phone.',
  ],
  [
    'Fill in and preview',
    'Enter the rest of the details. “SAVE AND NEXT” keeps what you have typed, so you can fill the form over several sittings. Check every entry on the Preview tab.',
  ],
  [
    'Complete registration',
    'Click COMPLETE REGISTRATION only after checking the photograph, signature and details. After this click, nothing can change except in the edit window.',
  ],
  ['Pay the fee', 'Open the Payment tab and pay online. Wait for the server’s reply. Do not press Back or Refresh.'],
  ['Submit and print', 'Click Submit. Print the e-Receipt and the application form, and keep both.'],
];

export const FILES: [string, string, string][] = [
  ['Photograph', '200 × 230 pixels', '20 KB to 50 KB'],
  ['Signature', '140 × 60 pixels', '10 KB to 20 KB'],
  ['Left thumb impression', '240 × 240 pixels', '20 KB to 50 KB'],
  ['Handwritten declaration', '800 × 400 pixels', '50 KB to 100 KB'],
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-24',
    label: 'Before 6:00 PM on 24 December',
    items: [
      { id: 'dob', text: 'Date of birth falls inside the accepted range for my category.' },
      { id: 'cert', text: 'Category certificate, if I claim one, is dated on or before 24 December 2026.' },
      {
        id: 'scans',
        text: 'Photograph, signature, thumb impression and handwritten declaration are scanned within the file limits.',
      },
      { id: 'prn', text: 'Provisional Registration Number and Password are noted down.' },
      { id: 'centres', text: 'Four exam centre preferences are chosen.' },
      { id: 'preview', text: 'Every entry is checked on the Preview tab.' },
      { id: 'complete', text: 'COMPLETE REGISTRATION is clicked.' },
      { id: 'paid', text: 'Fee is paid and an e-Receipt is on screen.' },
      { id: 'print', text: 'Application form and e-Receipt are printed or saved.' },
      { id: 'training', text: 'Pre-exam training email is sent, if I am eligible and want the training.' },
    ],
  },
];

export const PROBLEMS: [string, string][] = [
  ['Pages are slow or do not open', 'Retry after a gap of 15 minutes, or during off-peak hours in the night.'],
  [
    'Not sure the form is registered',
    'A successful registration shows the “REGISTRATION NO.” and “PASSWORD” after Submit.',
  ],
  ['Not sure the form is saved', 'Open Re-Print of Application / e-Receipt and make the printout.'],
  [
    'Blank screen, lost connection or shutdown',
    'If Re-Print gives no printout or e-Receipt, the form is not saved. Apply again.',
  ],
  ['Blank or zero registration number', 'Register again and check through Re-Print.'],
  [
    'No confirmation email',
    'Delivery depends on the email ID and the mail provider. If no auto-reply comes within 24 hours, report it through the grievance link on www.ibps.in.',
  ],
  [
    'An error that will not clear',
    'Try once more from another PC and browser with JavaScript on, then file a complaint.',
  ],
];

export const AFTER: [string, string, string][] = [
  ['Edit window (2 days)', 'Not announced', '–'],
  ['Last date to print the form with fee details', '10 January 2027 (Sunday)', '17'],
  ['Admit card', 'Not announced', '–'],
  ['Online exam', '18 January 2027 (Monday)', '25'],
  ['Personal interaction', 'Not announced', '–'],
  ['Final result', 'Not announced', '–'],
];

export const NEXT_CYCLE: [string, string, string][] = [
  ['Officers in Grade ‘A’ (DR), General', 'July 2027', 'Single phase, September 2027'],
  ['Officers in Grade ‘B’ (DR), General, DEPR, DSIM', 'February 2027', 'Phase I April 2027; Phase II May or June 2027'],
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is the last date to apply for RBI Grade A 2026?',
    a: 'The last date to apply for RBI Grade A 2026 is Thursday, 24 December 2026, and the form shuts at 6:00 PM, not midnight.',
  },
  {
    q: 'Is there an extension to the RBI Grade A 2026 last date?',
    a: 'No. No extension was listed when we checked on 19 December 2026 at 2:19 PM IST. The Board can change the date, and any change would be posted on www.rbi.org.in.',
  },
  {
    q: 'Will RBI take a Grade A form after the last date?',
    a: 'No. RBI’s papers give no late form, late fee or grace period, and the online form is the only way to apply.',
  },
  {
    q: 'Is the last date for fee payment the same as for registration?',
    a: 'Yes. Both close at 6:00 PM on 24 December 2026. A form without the fee is rejected.',
  },
  {
    q: 'Is age counted on the last date to apply?',
    a: 'No. Age is counted on 1 December 2026. You must be born from 2 December 1998 to 1 December 2005, before any category relaxation.',
  },
  {
    q: 'I turn 21 between 2 and 24 December 2026. Can I apply?',
    a: 'No. You must have turned 21 by 1 December 2026, so the latest birth date accepted is 1 December 2005.',
  },
  {
    q: 'Can I edit my form after the last date?',
    a: 'Only in the two-day edit window: five fields, once, for ₹200 including GST. RBI has not announced the window’s dates.',
  },
  {
    q: 'What is the last date to print the RBI Grade A form?',
    a: 'The form with fee details can be printed up to 10 January 2027.',
  },
  {
    q: 'What is the last date for RBI Grade A pre-exam training?',
    a: 'SC, ST, OBC and PwBD candidates ask for the training by email to an RBI office on or before 24 December 2026.',
  },
  {
    q: 'Which time zone does 6:00 PM mean?',
    a: 'RBI’s papers do not name one. The hiring is in India, so this page reads the time as Indian Standard Time.',
  },
  {
    q: 'What if my fee payment fails on 24 December?',
    a: 'Sign in again with your registration number and password and repeat the payment before 6:00 PM. Only an e-Receipt on screen proves it went through.',
  },
  {
    q: 'When is the RBI Grade A last date to apply for 2027?',
    a: 'It is not set. RBI’s calendar points to a notice in July 2027 and an exam in September 2027, and leaves the dates to that notice.',
  },
];
