// Data for the Bank of Baroda Advt 22 page (regular basis: Manager – AI Engineer and two Company Secretariat
// posts). Sources, all on bankofbaroda.bank.in, read on 8 Dec 2026: both uploads of the 18-page advertisement
// (…-07-26.pdf and …-08-08.pdf), the Know More page, the Professional_Recruitment gateway, the January 2026 IT
// advertisement (Advt 2026/04) with its shortlists and AI result, and the 2026 regular-basis advertisements
// and addenda listed in REGULAR_2026.
import type { AgePost } from '@/components/recruitment/AgeOnCutoff';
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const MEDIA = 'https://bankofbaroda.bank.in/-/media/Project/BOB/CountryWebsites/India/Career';

export const FILES = {
  first: `${MEDIA}/2026/26-12/Detailed-Advertisement-07-26.pdf`,
  current: `${MEDIA}/2026/26-12/Detailed-Advertisement-08-08.pdf`,
  janAdvt: `${MEDIA}/2026/26-01/Advertisement-IT-Regular-30-01-2026-29-32.pdf`,
  janScreening: `${MEDIA}/2026/26-05/List-of-Candidates-Provisionally-Shortlisted-16-30.pdf`,
  janFinalRound: `${MEDIA}/2026/26-06/List-of-candidates-Provisionally-shortlisted-15-24.pdf`,
  janResult: `${MEDIA}/2026/26-08/Notification-13-05.pdf`,
};

export const KNOW_MORE =
  'https://bankofbaroda.bank.in/career/current-opportunities/recruitment-of-professionals-on-regular-basis-in-various-departments-28-12';
export const JAN_PAGE =
  'https://bankofbaroda.bank.in/career/current-opportunities/regular-basis-for-information-technology-it-department-in-bank-of-baroda-19-02';

// The two uploads, from each PDF's own metadata (IST).
export const UPLOADS = [
  { file: 'Detailed-Advertisement-07-26.pdf', saved: '7 Dec 2026, 6:49 PM', href: FILES.first, linked: false },
  { file: 'Detailed-Advertisement-08-08.pdf', saved: '8 Dec 2026, 5:22 AM', href: FILES.current, linked: true },
];

// Manager – AI Engineer seats by category: Dec (page 2) and Jan 2026 Advt 04 (its reservation table).
export const CATS = ['SC', 'ST', 'OBC', 'EWS', 'UR'] as const;
export const AI_SEATS = {
  decNew: { SC: 13, ST: 6, OBC: 23, EWS: 8, UR: 35 },
  decUnfilled: { SC: 3, ST: 1, OBC: 7, EWS: 2, UR: 5 },
  jan: { SC: 3, ST: 1, OBC: 7, EWS: 2, UR: 10 },
};
// Registration numbers printed for Manager – AI Engineer in the 13.08.2026 result.
export const JAN_MANAGER_SELECTED = 6;

export const JAN_DATES = {
  advert: '2026-01-30',
  close: '2026-02-19',
  screening: '2026-05-16',
  finalRound: '2026-06-15',
  result: '2026-08-13',
};

// What moved for the same Manager – AI Engineer post between Jan and Dec 2026.
export const AI_THEN_NOW: { row: string; jan: string; dec: string }[] = [
  { row: 'Age band', jan: '24–34 on 01.01.2026', dec: '23–33 on 01.12.2026' },
  {
    row: 'Degree',
    jan: 'B.E./B.Tech/M.Tech/M.E./MCA in CS, IT or Electronics & Communication',
    dec: 'B.E./B.Tech/M.Tech/M.E. in CS, IT, AI, Data Science or Data Engineering, or MCA; ECE is gone',
  },
  { row: 'Preferred', jan: 'Certification on AI, Gen AI, NLP, ML', dec: 'M.Tech/MS in AI, ML, Data Science, Vision or NLP; PG Diploma in AI & ML from IITs, IISc, IIITs, NITs' },
  { row: 'Sister grades', jan: 'Officer (4 seats) and Senior Manager (12) advertised alongside', dec: 'Manager only' },
];

// 2026 regular-basis advertisements before this one, from each advertisement's page 1 and its addenda.
export const REGULAR_2026: { advt: string; depts: string; printed: string; addendum?: string; finalClose: string; note?: string }[] = [
  { advt: '04', depts: 'Information Technology (418 seats, incl. AI Engineer)', printed: '2026-02-19', finalClose: '2026-02-19' },
  { advt: '07', depts: 'MSME Banking', printed: '2026-02-26', addendum: '2026-02-26', finalClose: '2026-03-08' },
  { advt: '10', depts: 'Corporate & Institutional Credit', printed: '2026-07-06', addendum: '2026-07-06', finalClose: '2026-07-16' },
  {
    advt: '15',
    depts: 'Six departments',
    printed: '2026-08-26',
    addendum: '2026-08-26',
    finalClose: '2026-09-05',
    note: 'Security and Corporate Accounts & Taxation only; EDMO, Facility Management, Information Security and Digital Banking shut on 26 Aug',
  },
  {
    advt: '17',
    depts: 'Wealth Management and C&IC',
    printed: '2026-09-24',
    addendum: '2026-09-17',
    finalClose: '2026-10-16',
    note: 'Wealth Management moved twice (17 Sep → 1 Oct, then 1 Oct → 16 Oct); C&IC once, on 24 Sep, to 1 Oct',
  },
];

export const AGE_POSTS: AgePost[] = [
  {
    name: 'Manager – AI Engineer (MMG/S-II)',
    min: 23,
    max: { UR: 33, EWS: 33, OBC: 36, SC: 38, ST: 38, 'PwBD-UR': 43, 'PwBD-OBC': 46, 'PwBD-SC/ST': 48 },
  },
  {
    name: 'Officer, Company Secretariat (JMG/S-I)',
    min: 24,
    max: { UR: 36, EWS: 36, OBC: 36, SC: 36, ST: 36, 'PwBD-UR': 36, 'PwBD-OBC': 36, 'PwBD-SC/ST': 36 },
  },
  {
    name: 'Manager, Company Secretariat (MMG/S-II)',
    min: 25,
    max: { UR: 37, EWS: 37, OBC: 37, SC: 37, ST: 37, 'PwBD-UR': 37, 'PwBD-OBC': 37, 'PwBD-SC/ST': 37 },
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-28',
    label: 'Before you press SUBMIT (nothing can be edited after it)',
    items: [
      { id: 'bob22-resume', text: 'Resume as a PDF, A4, under 500 KB' },
      { id: 'bob22-edu', text: 'Every degree mark sheet and certificate merged into one PDF (Annexure II), under 500 KB' },
      { id: 'bob22-exp', text: 'Experience letters for 3 AI/data years (AI Engineer) or 2–3 listed-company years (Company Secretariat), counted to 01.12.2026' },
      { id: 'bob22-ctc', text: 'CTC break-up and latest salary slips: clause 12(a)(vi) asks for them with the form, though Annexure II’s upload list leaves them out' },
      { id: 'bob22-photo', text: 'Photo 200×230 px, 20–50 KB; signature 140×60 px, 10–20 KB, not in capitals; webcam or phone ready for the live photo' },
      { id: 'bob22-obc', text: 'OBC: non-creamy-layer certificate issued within one year of 08.12.2026, in the Central-list format' },
      { id: 'bob22-fee', text: 'Fee paid in the same sitting (₹850, or ₹175 for SC/ST/PwBD/ESM/women) and the e-receipt printed' },
    ],
  },
];

export const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I sat January’s AI Engineer interviews and wasn’t selected. Can I apply again?',
    a: 'Nothing in Advt 22 bars a repeat applicant. Check the new age band, though: the upper limit is now 33 on 01.12.2026, against 34 on 01.01.2026 in January, and Electronics & Communication degrees are no longer listed.',
  },
  {
    q: 'Does experience before my degree, or as a lecturer, count towards the three years?',
    a: 'No to both. The notes under the table on page 1 count only post-qualification experience. They also leave out stints shorter than six months unless that is your current job, and they exclude clerical-cadre and teaching or training experience.',
  },
  {
    q: 'Will AI Engineer applicants sit an online exam before any interview?',
    a: 'Clause 11 keeps it open: the process "may comprise" an online test, a psychometric test, GD and interviews, and any test structure would be posted on the careers page. For January’s AI Engineer posts the bank published screening-interview and final-interview shortlists, and the January drive’s page shows no exam notice.',
  },
  {
    q: 'What does leaving within three years cost?',
    a: 'Clause 8: three months’ gross salary, capped at ₹3 lakh for MMG/S-II (AI Engineer and the Company Secretariat manager) and ₹2 lakh for JMG/S-I. Probation is 12 months.',
  },
];
