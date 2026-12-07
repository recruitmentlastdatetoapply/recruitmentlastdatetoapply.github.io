// Data for the RCF unionised-category page (Advt. 15072026). Sources: the revised detailed advertisement
// (04-12-2026, 26 pages), the original 81-post advertisement (file dated 27-11-2026, 28 pages), the corrigendum
// of 04.12.2026, RCF's recruitment page and the IBPS form, all read 7 Dec 2026.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const FILES = 'https://www.rcfltd.com/files/';
export const ORIGINAL_ADVT = `${FILES}Final%20Detailed%20Advertisement%20technician%2027_11_2026.pdf`;
export const CORRIGENDUM = `${FILES}Corrigendum%20-%20Advt%20No_%2015072026(1).pdf`;

// Table 1 of the revised advertisement. Junior Fireman Grade II (25) is shown for the record only.
export const POSTS = [
  { code: 'TECHTR_MECH', post: 'Technician (Mechanical) Trainee', seats: 11, split: 'UR 5 · SC 1 · ST 1 · OBC 3 · EWS 1', pay: 'Stipend ₹22,000, then A6 (₹22,000–60,000)' },
  { code: 'TECHTR_ELEC', post: 'Technician (Electrical) Trainee', seats: 20, split: 'UR 10 · SC 2 · ST 1 · OBC 5 · EWS 2', pay: 'Stipend ₹22,000, then A6 (₹22,000–60,000)' },
  { code: 'TECHTR_INSTR', post: 'Technician (Instrumentation) Trainee', seats: 9, split: 'UR 4 · SC 1 · ST 2 (backlog) · OBC 2 · no EWS', pay: 'Stipend ₹22,000, then A6 (₹22,000–60,000)' },
  { code: 'EQUIP_ATTNDT', post: 'Equipment Attendant Grade II', seats: 16, split: 'UR 8 · SC 1 · ST 1 · OBC 5 · EWS 1', pay: 'A3 (₹18,000–42,000), about ₹40,100 gross' },
];
export const FIREMAN = { seats: 25, split: 'UR 11 · SC 2 · ST 3 · OBC 7 · EWS 2' };

// What changed between the two versions of advertisement 15072026 (line-by-line comparison).
export const VERSIONS = [
  { what: 'Posts', before: '81, in five post codes', after: '56, in four' },
  { what: 'Junior Fireman Grade II', before: '25 seats', after: 'Withdrawn' },
  { what: 'Ex-servicemen posts (horizontal)', before: '8', after: '6' },
  { what: 'Registration opens', before: '5 Dec 2026, 8:00 am', after: '5 Dec 2026, 5:00 pm' },
  { what: 'Last date', before: '19 Dec 2026, 5:00 pm', after: '21 Dec 2026, 5:00 pm' },
];

// RCF's other 2026 drives on the same recruitment page.
export const RCF_2026 = [
  { advt: '16022026', post: 'Management Trainee', window: '8–24 Aug 2026', note: 'Corrigendum of 24 Aug (the last day) extended it to 10 Sep and moved the qualification cut-off from 01.02.2026 to 01.08.2026; the age cut-off stayed.' },
  { advt: '—', post: 'Assistant Officer (Secretarial), E0', window: '10–26 Sep 2026', note: 'Opened 8:00 am, closed 5:00 pm.' },
  { advt: '09092026', post: 'Assistant Officer (IPD) Compliance, E0', window: '31 Oct – 16 Nov 2026', note: 'Skill-test shortlist now posted on the page.' },
];

export const FAQ = [
  {
    q: 'My diploma certificate carries a June 2026 issue date. Is that too late?',
    a: 'Not under this advertisement as written. RCF counts the "Date of Issue" printed on the passing certificate, and the reckoning date is 01.02.2026, "irrespective of any reason whatsoever". Final-year students are also barred. (Sections II and XIV b)',
  },
  {
    q: 'Why is the advertisement numbered 15072026 when it opened in December?',
    a: 'RCF’s numbers are not publication dates. On the same page, advertisement 09092026 opened on 31 Oct 2026 and 16022026 was notified on 8 Aug 2026. Go by the dates on the card and the IBPS form.',
  },
  {
    q: 'Can I write the online test in Marathi?',
    a: 'Yes. The test is offered in Marathi, Hindi and English, at centres in Mumbai and Nagpur only. (Section VII ii)',
  },
  {
    q: 'I hold a regular job at a state undertaking. What paperwork does RCF want from my employer?',
    a: 'RCF wants your employer’s NOC in hand at the skill test, unless the application went through proper channel, and says this rule is not relaxed. People on contract, fixed-term, casual or ad-hoc terms and Act apprentices are exempt. (Section XIV h)',
  },
  {
    q: 'Will the Junior Fireman post come back?',
    a: 'Only through a fresh notification, according to the corrigendum of 04.12.2026. No date is given.',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-18',
    label: 'Papers dated on or before 1 Feb 2026, and scans ready',
    items: [
      { id: 'cert', text: 'Diploma, B.Sc or SSC certificate whose "Date of Issue" is on or before 01.02.2026' },
      { id: 'boat', text: 'BOAT apprenticeship (or NCVT IM(CP)) finished after the diploma or degree' },
      { id: 'caste', text: 'OBC (NCL) or EWS certificate issued on or after 1 Apr 2025, or caste validity / self-declaration' },
      { id: 'pdf', text: 'Each upload tab combined into one PDF under 500 KB' },
      { id: 'scans', text: 'Photo 20–50 KB, signature 10–20 KB, left thumb 20–50 KB, handwritten declaration 50–100 KB' },
    ],
  },
  {
    by: '2026-12-21',
    label: '21 Dec, before 5 pm: register, pay, submit',
    items: [
      { id: 'live', text: 'Live photo captured by webcam or phone QR' },
      { id: 'fee', text: 'Fee ₹700 plus bank charges and GST paid (not for women, SC, ST, PwBD, ex-servicemen)' },
      { id: 'receipt', text: 'e-Receipt generated; if not, log in again and pay' },
    ],
  },
  {
    by: '2027-01-05',
    label: 'Print by 5 Jan 2027, 5 pm',
    items: [{ id: 'print', text: 'Application with fee details printed from the IBPS login' }],
  },
];
