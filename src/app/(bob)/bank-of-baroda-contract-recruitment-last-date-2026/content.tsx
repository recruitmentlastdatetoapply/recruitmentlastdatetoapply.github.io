// Data for Bank of Baroda Advt 2026/21. Page numbers are those printed at the foot of the 33-page advertisement.
import type { AgePost } from '@/components/recruitment/AgeOnCutoff';

const MEDIA = 'https://bankofbaroda.bank.in/-/media/Project/BOB/CountryWebsites/India/Career';

export const DOCS = {
  advt22: `${MEDIA}/2026/26-12/Detailed-Advertisement-08-08.pdf`,
  form22: 'https://bankappsweb.bankofbaroda.bank.in/Professional_Recruitment/',
  entry21:
    'https://bankofbaroda.bank.in/career/current-opportunities/recruitment-of-professionals-on-contractual-basis-in-various-department-28-12',
  entry20: 'https://bankofbaroda.bank.in/career/current-opportunities/wealth-management-services-department-bob-hrm-rec-advt-2026-20',
  advt2405: `${MEDIA}/2024/24-06/advertisement-contractual-re-initiation-12-06-24-11-49.pdf`,
  advt2406: `${MEDIA}/2024/24-10/Advertisement-Contractual-30102024-Final-19-18.pdf`,
  advt2509: `${MEDIA}/2025/25-07/Advertisement-30072025-30-02.pdf`,
  result0107: `${MEDIA}/2025/25-07/Final-Result-01-12.pdf`,
  result1607: `${MEDIA}/2025/25-07/Final-Result-for-04-positions-16-08`,
  result3007: `${MEDIA}/2025/25-07/Final-Result-for-12-positions-30-15`,
  result2512: `${MEDIA}/2025/25-12/List-of-Provisionally-Selected-candidates-23-29`,
};

export type Turn = 'easier' | 'harder' | 'same';

/** Posts under “Unfilled Vacancies^” on page 7, set beside the older advertisement that carried the same title. */
export const REPEATS: { post: string; seats: number; was: string; now: string; outcome: string; turn: Turn }[] = [
  {
    post: 'New Age Mobile Banking App Product Manager',
    seats: 10,
    was: '10 years in mobile banking at a bank',
    now: '3 years; NBFC and UPI-app work counts',
    outcome: '1 picked in July 2025',
    turn: 'easier',
  },
  {
    post: 'Merchant Acquiring Ops Team',
    seats: 10,
    was: 'B.E., B.Tech or MCA, 5 years',
    now: 'Any degree, 3 years',
    outcome: '1 picked in July 2025',
    turn: 'easier',
  },
  { post: 'ATM/Kiosk Business Unit Manager', seats: 7, was: '5 years', now: '3 years', outcome: '9 picked in July 2025', turn: 'easier' },
  {
    post: 'Digital Fraud Prevention Specialist',
    seats: 5,
    was: 'B.E., MBA or MCA plus an FRM certificate, 5 years',
    now: 'Any degree, 3 years; FRM only preferred',
    outcome: '2 picked in July 2025',
    turn: 'easier',
  },
  {
    post: 'Business Manager, Payment Aggregator',
    seats: 4,
    was: 'B.E., B.Tech or MCA, 5 years',
    now: 'Any degree, 3 years',
    outcome: 'July 2025: “No candidate qualified”',
    turn: 'easier',
  },
  { post: 'Project Manager', seats: 4, was: 'B.E. or B.Tech, 7 years', now: 'MCA also accepted, 3 years', outcome: '4 picked in July 2025', turn: 'easier' },
  {
    post: 'Digital Payment – International',
    seats: 3,
    was: 'B.E., B.Tech or MCA, 5 years',
    now: 'M.Com also accepted, 3 years',
    outcome: 'Not in the three July 2025 lists',
    turn: 'easier',
  },
  {
    post: 'Digital Marketing, Analytic Platforms',
    seats: 2,
    was: 'Degree plus MBA/PGDM, 5 years',
    now: 'Degree, 3 years; MBA only preferred',
    outcome: 'July 2025: “No candidate qualified”',
    turn: 'easier',
  },
  {
    post: 'Digital Marketing, Personalization Platforms',
    seats: 2,
    was: 'Degree plus MBA/PGDM, 5 years',
    now: 'Degree, 3 years; MBA only preferred',
    outcome: 'Not in the three July 2025 lists',
    turn: 'easier',
  },
  {
    post: 'Digital Marketing, Campaign Platforms',
    seats: 2,
    was: 'Degree plus MBA/PGDM, 5 years leading a digital sales team',
    now: 'Degree, 3 years working with one',
    outcome: '1 picked in July 2025',
    turn: 'easier',
  },
  {
    post: 'Digital Product – CBDC',
    seats: 1,
    was: '5 years, one of them on the e-rupee',
    now: '3 years; e-rupee year only preferred',
    outcome: 'Nobody selected, December 2025',
    turn: 'easier',
  },
  {
    post: 'Product – Mobile Business Application',
    seats: 1,
    was: '5 years, 12 months on a business app',
    now: '3 years; the 12 months only preferred',
    outcome: 'Nobody selected, December 2025',
    turn: 'easier',
  },
  {
    post: 'Product – ONDC',
    seats: 1,
    was: '4 years with 3–6 months on ONDC',
    now: 'Same, but a similar marketplace app will do',
    outcome: '1 picked in December 2025',
    turn: 'easier',
  },
  {
    post: 'AVP I – Acquisition & Relationship Manager',
    seats: 9,
    was: 'Any 3 years of work, age up to 40',
    now: '3 years in cash management or a related field, age up to 35',
    outcome: 'Advertised June 2024 with 19 seats',
    turn: 'harder',
  },
  {
    post: 'Start Up Business Lead – Late Stage',
    seats: 5,
    was: 'Any degree, 8 years, age up to 45',
    now: 'IT/CS/ECE engineers only, age up to 40, though 3 years is enough',
    outcome: '2 picked in July 2025',
    turn: 'harder',
  },
  {
    post: 'Testing Specialist for Digital Products',
    seats: 4,
    was: 'Any B.E. or B.Tech, 3 years of testing',
    now: 'Four named branches or MCA; testing must be of bank or NBFC journeys',
    outcome: '5 picked in July 2025',
    turn: 'harder',
  },
  {
    post: 'Testing Specialist',
    seats: 3,
    was: '3 years of testing in any field',
    now: 'Testing must be of bank or NBFC journeys; MCA now accepted',
    outcome: '5 picked, 12 wait-listed in July 2025',
    turn: 'harder',
  },
  {
    post: 'DVP – Digital Partnership Lead, Fintechs',
    seats: 1,
    was: 'Any degree, 8 years',
    now: 'B.E. or B.Tech in IT, CS or ECE, 10 years',
    outcome: '1 picked, 9 wait-listed in July 2025',
    turn: 'harder',
  },
  {
    post: 'DVP – Head, Merchant Business Acquiring',
    seats: 1,
    was: 'Any degree, 10 years',
    now: 'Any degree, 10 years',
    outcome: '1 picked, 6 wait-listed in July 2025',
    turn: 'same',
  },
];

/** Contract-basis advertisements numbered BOB/HRM/REC/ADVT/2026/…: printed and final closing dates. */
export const CONTRACT_2026: { no: string; dept: string; printed: string; final: string; addendum: string }[] = [
  { no: '01', dept: 'IT, senior', printed: '2026-02-06', final: '2026-02-13', addendum: `${MEDIA}/2026/26-02/Notification-dated-06-02-2026-Extension-in-last-date-of-application.pdf` },
  { no: '05', dept: 'Corporate credit', printed: '2026-02-26', final: '2026-03-08', addendum: `${MEDIA}/2026/26-02/Addendum-26-02-2026-06-35.pdf` },
  { no: '06', dept: 'MSME', printed: '2026-02-26', final: '2026-03-08', addendum: `${MEDIA}/2026/26-02/Addendum-26-02-2026-06-36.pdf` },
  { no: '08', dept: 'Wealth', printed: '2026-04-16', final: '2026-04-26', addendum: `${MEDIA}/2026/26-04/16-04-2026-Addendum-16-15.pdf` },
  { no: '11', dept: 'Corporate credit', printed: '2026-07-06', final: '2026-07-16', addendum: `${MEDIA}/2026/26-07/Addendum-06-16.pdf` },
  { no: '18', dept: 'IT, senior', printed: '2026-11-17', final: '2026-11-24', addendum: `${MEDIA}/2026/26-11/Addendum-dated-17-11-2026-17-28.pdf` },
  {
    no: '20',
    dept: 'Wealth',
    printed: '2026-11-24',
    final: '2026-12-07',
    addendum:
      'https://bankofbaroda.bank.in/-/media/Project/BOB/CountryWebsites/India/shareholders-corner2/2026/26-11/Online-Application-Payment-of-Fees-24-01.pdf',
  },
];
/** Contract advertisements of 2026 that closed on the printed date. No. 02 was reopened for two posts a month later. */
export const UNMOVED_2026 = ['02', '03', '12', '13', '14'];

/** Years added to the printed maximum only where page 7 gives that category a roster point in the post (our reading of page 8). */
function age(name: string, min: number, max: number, points: string): AgePost {
  const has = (c: string) => points.split(' ').includes(c);
  const obc = max + (has('OBC') ? 3 : 0);
  const sc = max + (has('SC') ? 5 : 0);
  const st = max + (has('ST') ? 5 : 0);
  return { name, min, max: { UR: max, EWS: max, OBC: obc, SC: sc, ST: st, 'PwBD-UR': max, 'PwBD-OBC': obc, 'PwBD-SC/ST': Math.min(sc, st) } };
}

export const AGE_POSTS: AgePost[] = [
  age('Digital Support, Debit Card Support, Digital Sales', 25, 40, 'SC ST OBC'),
  age('AI Engineer (AVP I)', 25, 35, 'SC ST OBC'),
  age('Acquisition & Relationship Manager (no UR seat)', 23, 35, 'SC OBC'),
  age('ATM/Kiosk, Merchant Acquiring Ops', 25, 40, 'SC OBC'),
  age('New Age Mobile Banking App', 30, 40, 'SC OBC'),
  age('Payment Aggregator, Fraud Prevention', 25, 40, 'OBC'),
  age('Project Manager, Start Up Lead', 28, 40, 'OBC'),
  age('Testing Specialist', 25, 35, 'OBC'),
  age('PeopleSoft Developer', 26, 35, 'OBC'),
  age('Cybersecurity Risk Analyst (no UR seat)', 28, 38, 'SC OBC'),
  age('Threat Hunting Expert', 28, 38, 'ST'),
  age('Digital Marketing (3 posts), Payment International', 25, 40, ''),
  age('Testing for Digital Products, ONDC', 25, 35, ''),
  age('CBDC, Mobile Business Application', 26, 36, ''),
  age('Fintech Partnership Lead (DVP)', 30, 45, ''),
  age('Head, Merchant Acquiring (DVP)', 33, 50, ''),
  age('Deputy SOC Head (DVP)', 35, 45, ''),
];

/** Posts whose page 7 row is all UR, so page 8 gives nobody extra years. */
export const ALL_UR: { post: string; max: number }[] = [
  { post: 'Digital Marketing (Analytic, Personalization, Campaign)', max: 40 },
  { post: 'Digital Payment – International', max: 40 },
  { post: 'Testing Specialist for Digital Products', max: 35 },
  { post: 'ONDC', max: 35 },
  { post: 'CBDC', max: 36 },
  { post: 'Mobile Business Application', max: 36 },
  { post: 'Digital Partnership Lead', max: 45 },
  { post: 'Head – Merchant Business Acquiring', max: 50 },
  { post: 'Deputy SOC Head', max: 45 },
];

export const AI_TWINS: { row: string; here: React.ReactNode; there: React.ReactNode }[] = [
  { row: 'Grade', here: 'Assistant Vice President I', there: 'Manager, MMG/S-II' },
  { row: 'Seats', here: '15, all new', there: '103, of which 18 unfilled earlier' },
  { row: 'Age on 1 Dec', here: '25–35', there: '23–33' },
  { row: 'Experience', here: '5 years in IT/BFSI, 2 in AI or data', there: '3 years in AI or data' },
  { row: 'Tenure', here: '5 years, renewable for 5', there: 'Permanent after a one-year probation' },
  { row: 'Leaving early', here: 'No bond mentioned', there: '3-year bond, up to ₹3 lakh' },
  { row: 'Pay', here: 'Fixed person by person', there: 'Scale starting at ₹64,820' },
  { row: 'Form path', here: <code className="break-all">/Prof_Recruit_Cont/</code>, there: <code className="break-all">/Professional_Recruitment/</code> },
];
