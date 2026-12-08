// Data for the SSC Grade 'C' Stenographers LDCE 2026 page. Sources, read on 8 Dec 2026, all on ssc.gov.in:
// the 39-page notice of 17.11.2026 (F. No. 4/12/2026-CONF-5), the corrigendum of 04.12.2026, and from the 2025
// edition its notice, addendum (09.01.2026), corrigendum (02.07.2026), CBE result write-up (25.08.2026),
// skill-test notice (25.09.2026) and revised tentative vacancies (as on 22.10.2026).
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const NB = 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards';

export const DOCS = {
  notice: `${NB}/Notice_of_STENO-LDC_2026.pdf`,
  corrigendum: `${NB}/Corrigendum_English_04122026.pdf`,
  board: 'https://ssc.gov.in/home/notice-board',
  nr: 'https://sscnr.nic.in/',
  notice2025: `${NB}/Notice_of_STENO-LDC_2025_03_20.pdf`,
  addendum2025: `${NB}/Notice_09012026.pdf`,
  corrigendum2025: `${NB}/Corrigendum%20to%20Notice%20Steno,%202025.pdf`,
  result2025: `${NB}/writeup_25082026.pdf`,
  skill2025: `${NB}/notice_25092026.pdf`,
  vacancy2025: `${NB}/tentative_vacancies_24102026.pdf`,
};

// Notice page 1 and paras 9–10, against corrigendum para 3.
export const MOVED: { step: string; was: string; now: string }[] = [
  { step: 'Online application on ssc.gov.in', was: '08.12.2026, 2300 hrs', now: '22.12.2026, 2300 hrs' },
  { step: 'Printed copy, forwarded by your office, at SSC (NR)', was: '22.12.2026, 1800 hrs', now: '05.01.2027, 1800 hrs' },
  { step: 'Same, from abroad, A&N Islands or Lakshadweep', was: '29.12.2026, 1800 hrs', now: '12.01.2027, 1800 hrs' },
];

// Para 30 of Annexure-I (AFHQ as amended by the corrigendum). `years` is the main length-of-service rule.
export const CADRES: {
  cadre: string;
  seats: { ur: number; sc: number; st: number; pwbd: number };
  crucial: string;
  years: number;
  rule: string;
  rr?: boolean;
}[] = [
  {
    cadre: 'CSSS (DoPT)',
    seats: { ur: 210, sc: 61, st: 16, pwbd: 11 },
    crucial: '2026-07-01',
    years: 6,
    rule: '6 years’ approved service; if appointed through an exam, result 6 years before the crucial date and 5 years’ continuous service',
  },
  {
    cadre: 'Railway Board (RBSSS)',
    seats: { ur: 7, sc: 1, st: 0, pwbd: 0 },
    crucial: '2026-07-01',
    years: 6,
    rule: '6 years’ approved service (3 years for those regular in Grade ‘D’ before the Rules began)',
  },
  {
    cadre: 'AFHQ',
    seats: { ur: 7, sc: 4, st: 3, pwbd: 0 },
    crucial: '2026-07-01',
    years: 3,
    rule: '3 years’ approved, continuous service; exam route: result 3 years before, 2 years’ service. Crucial date was 01.01.2026 until the corrigendum',
  },
  {
    cadre: 'IFS Branch ‘B’ (MEA)',
    seats: { ur: 5, sc: 2, st: 1, pwbd: 0 },
    crucial: '2026-07-01',
    years: 6,
    rule: '6 years’ approved service plus MEA’s mandatory training (5 years for those regular before the 2017 Rules)',
  },
  {
    cadre: 'Election Commission (ECI)',
    seats: { ur: 1, sc: 0, st: 0, pwbd: 0 },
    crucial: '2026-07-01',
    years: 3,
    rule: '3 years’ approved, continuous service; exam route 3 and 2 years',
    rr: true,
  },
  {
    cadre: 'CVC',
    seats: { ur: 1, sc: 1, st: 0, pwbd: 0 },
    crucial: '2026-01-01',
    years: 5,
    rule: '5 years’ regular service in the Commission',
    rr: true,
  },
];

// The 2025 edition, from its own papers on the Notice Board.
export const RUN_2025 = {
  notice: '2025-12-22',
  onlineClose: '2026-01-11',
  printedClose: '2026-01-27',
  addendum: '2026-01-09',
  corrigendum: '2026-07-02',
  cbe: '2026-07-04',
  cbeResult: '2026-08-25',
  skillTest: '2026-10-11',
  vacancyRevised: '2026-10-22',
  appeared: 371,
  toSkill: 370,
  seatsNotice: 326,
  seatsRevised: 314,
};

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-22',
    label: 'Your part, online, by Tue 22 Dec, 11 PM',
    items: [
      { id: 'steno26-otr', text: 'OTR on ssc.gov.in (an OTR from the old ssc.nic.in does not carry over)' },
      { id: 'steno26-sb', text: 'Upload: first page of your Service Book, attested by your Head of Department/Office' },
      { id: 'steno26-pos', text: 'Upload: particulars of service with posts, pay scales and capacity, attested the same way' },
      { id: 'steno26-skill', text: 'Upload: Stenography Skill Test exemption certificate, if you hold one; PwBD certificate if claimed' },
      { id: 'steno26-lang', text: 'Language chosen for CBE and skill test (it cannot be changed later); signature 10–20 KB, live photo' },
      { id: 'steno26-print', text: 'Printout of the submitted form handed to your office, which must certify the date you gave it (Annexure-VI, item 10)' },
    ],
  },
  {
    by: '2027-01-05',
    label: 'Your office’s part, to reach SSC (NR) by Tue 5 Jan, 6 PM',
    items: [
      { id: 'steno26-annex6', text: 'Annexure-VI certificate filled and signed by the Head of Department/Office' },
      { id: 'steno26-seal', text: 'Forwarding officer’s signature and seal across your photo on the printout (half on the photo, half off)' },
      { id: 'steno26-date', text: 'Certificate that you submitted the application to the office on or before the closing date' },
      { id: 'steno26-post', text: 'Packet addressed to the Regional Director, SSC (NR), Block 12, CGO Complex, Lodhi Road, New Delhi-110003' },
    ],
  },
];

export const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I am on deputation to an ex-cadre post. Can I appear?',
    a: 'Yes, if the deputation has the competent authority’s approval or you hold a lien in Grade ‘D’, for every cadre whose rule mentions it (CSSS, RBSSS, AFHQ, ECI). Para 34 also warns: leave the service or move to another service on transfer without a lien after applying, and you lose eligibility for appointment.',
  },
  {
    q: 'I am posted at an Indian mission abroad. Where do I write the exam?',
    a: 'In Delhi-NCR, at your own expense: there is no centre at any mission. Your printed copy gets the later date, 12.01.2027 (1800 hrs).',
  },
  {
    q: 'I want the skill test in Hindi. Anything to watch?',
    a: 'Type only in Mangal font: a transcript in any other font is not evaluated and you are treated as failing the skill test. You get 55 minutes to transcribe (40 in English), and you will have to learn English stenography after appointment.',
  },
  {
    q: 'Do I need to have passed SSC’s stenography test already?',
    a: 'Yes, unless exempted. Part B says you must have passed the test for confirmation or continuance in Grade ‘D’ on or before the notification date, 17.11.2026. If exempted, upload the certificate with the form.',
  },
];
