// Facts for the Bank of Maharashtra Generalist Officer (Scale II) page, notice AX1/HRM/Generalist Officer/Phase II/
// 2026-27 dated 15.12.2026 (23 pages). Online form and fee 16.12.2026 to 31.12.2026, no closing time printed;
// eligibility counted on 31.10.2026. History from the August 2025 Scale II drive (notice 13.08.2025, result notices
// /01 21.11.2025, /02 24.11.2025, /03 26.12.2025), all on bankofmaharashtra.bank.in/current-openings.
import type { AgePost } from '@/components/recruitment/AgeOnCutoff';
import { daysBetween } from '@/lib/recruitments';

const LIB = 'https://bankofmaharashtra.bank.in/writereaddata/documentlibrary';

export const DOCS = {
  notice: `${LIB}/fab52346-67ac-440d-9e30-d841432bd9bd.pdf`,
  openings: 'https://bankofmaharashtra.bank.in/current-openings',
  notice2025: `${LIB}/e09a2a33-7198-4aa5-863a-f08bb9280b80.pdf`,
  result2025: `${LIB}/4b7c08ed-52e2-4b5a-9493-e8be116d9978.pdf`,
  extra2025: `${LIB}/83f6e88b-ff2b-43b3-910b-6255ab9c5984.pdf`,
  selected2025: `${LIB}/2fc4e532-f99a-4eae-a5cd-1a0b83e7bc76.pdf`,
  centre2022: `${LIB}/30c9d51d-4d06-40b1-b8a3-3073fa0e87bf.pdf`,
};

/** Seats by category, page 1 table A. PwBD seats (5 each) sit inside these totals. */
export const SEATS = { SC: 75, ST: 37, OBC: 135, EWS: 50, UR: 203 };

/** Age 22 to 35 on 31.10.2026 (table B), plus the relaxations in table E (page 4). */
export const AGE_POSTS: AgePost[] = [
  {
    name: 'Generalist Officer, Scale II',
    min: 22,
    max: { UR: 35, EWS: 35, OBC: 38, SC: 40, ST: 40, 'PwBD-UR': 45, 'PwBD-OBC': 48, 'PwBD-SC/ST': 50 },
  },
];

/** The August 2025 drive: dates from its notice and its three result notices. */
export const Y2025 = {
  ref: 'AX1/ST/RP/Officers in Scale II/Phase I/2025-26',
  cutoff: '2025-07-31',
  opens: '2025-08-13',
  closes: '2025-08-30',
  exam: '2025-10-12',
  result: '2025-11-21',
  interviewsFrom: '2025-11-27',
  interviewsTo: '2025-12-03',
  selected: '2025-12-26',
  marksListed: 4105,
  firstCall: 636,
  extraCall: 467,
  selectedCount: 420,
};

/** Rules that changed between the two notices (2025 notice page 1 and 5; 2026 notice page 1 and 5). */
export const CHANGED = [
  {
    what: 'Marks in the degree',
    then: '60% at least (55% for SC, ST, OBC, PwBD)',
    now: 'No minimum printed',
  },
  { what: 'JAIIB and CAIIB', then: '"desirable"', now: 'Not mentioned' },
  { what: 'Service bond', then: 'Rs 2 lakh for 2 years', now: 'Rs 3 lakh for 2 years' },
  {
    what: 'Pass marks',
    then: '50% (45% reserved) in test, interview and final list',
    now: '50% (45% reserved) in the test and the interview',
  },
];

export const FAQ = [
  {
    q: 'Will the Scale II form shut at a set time on 31 December, say 6 PM?',
    a: 'The notice prints none. Clause Y.3 asks you not to wait for the last date, because heavy load can jam the site. Plan to finish by 30 December.',
  },
  {
    q: 'My third year as a bank officer ends in November 2026. Can I apply?',
    a: 'No. Experience is counted up to 31 October 2026. Three full years must be done by then, as a permanent officer, after your degree.',
  },
  {
    q: 'My fee payment failed on the last day. What now?',
    a: 'Clause 12(d) says to register again and pay online. That new registration also has to be complete by 31 December.',
  },
  {
    q: 'I registered twice by mistake. Which form counts?',
    a: 'Only the last complete application is kept (clause Y.5). The fee paid on the other one is lost.',
  },
  {
    q: 'Can I change my category after I register?',
    a: 'No. Section F says the category cannot be changed at any stage after you register.',
  },
  {
    q: 'When is the online test?',
    a: `Not announced. In the August 2025 drive, the test came ${daysBetween(Y2025.closes, Y2025.exam)} days after the form closed. The 2026 notice itself names no test date.`,
  },
];
