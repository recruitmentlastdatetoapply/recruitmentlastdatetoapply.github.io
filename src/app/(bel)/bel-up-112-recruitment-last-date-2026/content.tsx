// Data for the BEL UP 112 page: HLS & SCB SBU (Bengaluru Complex) Advt 6050/HR/HLS&SCB2026-27 dated 24 Nov 2026,
// 23 temporary posts for the NexGen UP 112 project. Every item comes from the 12-page original advertisement, the
// 11-page extended copy, the BEL Job Notifications row or the jobapply.in Schedule page.

export const DOCS = {
  original: 'https://bel-india.in/wp-content/uploads/2026/11/WEB_Advt_UP112_23Posts.pdf',
  extended: 'https://bel-india.in/wp-content/uploads/2026/12/WEB_Advt_UP112_23Posts-Extended-compressed.pdf',
  jobs: 'https://bel-india.in/job-notifications/',
  form: 'https://jobapply.in/BEL2026BNGHLSSCB/',
  schedule: 'https://jobapply.in/BEL2026BNGHLSSCB/Schedule.aspx',
  sbi: 'https://sbcollect.sbi.bank.in/sbicollect/icollecthome.htm?corpID=14842',
};

export type PostCode = 'Sr FOE' | 'FOE' | 'PE-I';

/** The three posts on pages 1-2, with pay from section 4 and the joining-day insurance rule. */
export const POSTS: {
  code: PostCode;
  name: string;
  seats: number;
  split: string;
  years: number;
  age: number;
  pay: number;
  yearly: number;
  fee: number;
  cover: string;
}[] = [
  {
    code: 'Sr FOE',
    name: 'Senior Field Operation Engineer',
    seats: 8,
    split: 'UR 3 · OBC 2 · EWS 1 · SC 1 · ST 1',
    years: 8,
    age: 45,
    pay: 90000,
    yearly: 20000,
    fee: 450,
    cover: 'Rs 2 lakh medical + Rs 10 lakh life',
  },
  {
    code: 'FOE',
    name: 'Field Operation Engineer',
    seats: 7,
    split: 'UR 2 · OBC 2 · EWS 1 · SC 1 · ST 1',
    years: 5,
    age: 40,
    pay: 70000,
    yearly: 20000,
    fee: 450,
    cover: 'Rs 2 lakh medical + Rs 10 lakh life',
  },
  {
    code: 'PE-I',
    name: 'Project Engineer-I',
    seats: 8,
    split: 'UR 2 · OBC 2 · EWS 1 · SC 2 · ST 1',
    years: 2,
    age: 32,
    pay: 50000,
    yearly: 12000,
    fee: 400,
    cover: 'Rs 2 lakh medical + Rs 5 lakh life',
  },
];

/** The nine roles (page 1-2 table and the duties table on pages 4-7). */
export const ROLES: { post: PostCode; role: string; seats: number; work: string }[] = [
  {
    post: 'Sr FOE',
    role: 'Database Administrator',
    seats: 1,
    work: 'Installs the databases, builds their schemas and keeps them fast.',
  },
  {
    post: 'Sr FOE',
    role: 'Sr System Administrator',
    seats: 2,
    work: 'Keeps the emergency response servers running well.',
  },
  {
    post: 'Sr FOE',
    role: 'Sr Network Administrator',
    seats: 1,
    work: 'Routers, switches, firewalls and network security.',
  },
  {
    post: 'Sr FOE',
    role: 'Sr Application Developer',
    seats: 1,
    work: 'Builds and changes the emergency response apps with the UP 112 team.',
  },
  {
    post: 'Sr FOE',
    role: 'SOC Expert',
    seats: 1,
    work: 'Watches for attacks round the clock and sends security reports to UP 112.',
  },
  {
    post: 'Sr FOE',
    role: 'Sr VAPT Expert',
    seats: 2,
    work: 'Tests systems for security holes (vulnerability and penetration testing).',
  },
  { post: 'FOE', role: 'System Admin', seats: 1, work: 'Day-to-day server and database administration.' },
  {
    post: 'FOE',
    role: 'IT Support staff',
    seats: 6,
    work: 'First fixes for desktops, radio sets, mobile data terminals (MDT), phones and network.',
  },
  {
    post: 'PE-I',
    role: 'IT Helpdesk staff',
    seats: 8,
    work: 'Logs each IT problem as a ticket and solves it on the spot or remotely.',
  },
];

/** Age limits for General/EWS on page 1-2; OBC +3, SC/ST +5, PwBD +10 on top (page 3, item 2). */
export const ageRow = (base: number) => ({
  UR: base,
  EWS: base,
  OBC: base + 3,
  SC: base + 5,
  ST: base + 5,
  'PwBD-UR': base + 10,
  'PwBD-OBC': base + 13,
  'PwBD-SC/ST': base + 15,
});

export const FAQ = [
  {
    q: 'Is the BEL UP 112 form open again after 9 December?',
    a: 'Yes. The extended copy says the last date for applying is extended till 19.12.2026, and the jobapply.in schedule marks it "(Extended)". You register as a new applicant on the same form site.',
  },
  {
    q: 'Is one form enough if I want two of these posts?',
    a: 'Page 8 lets you try for more than one post. Each post needs its own payment, made under that post’s SBI Collect category.',
  },
  {
    q: 'I have a Mechanical degree. Which roles are open to me?',
    a: 'Only IT Support staff (FOE) and IT Helpdesk staff (PE-I). Those two rows add "Mech" to the list of branches. The six senior roles and System Admin do not.',
  },
  {
    q: 'My OBC certificate is from 2024. Is that fine?',
    a: 'No. Page 9 says the OBC (NCL) certificate must not be older than 1 November 2025, and it must be in BEL’s format. EWS applicants need an income and asset certificate for 2026-27 or the current financial year.',
  },
  {
    q: 'I work in a PSU. Do I need anything extra?',
    a: 'Yes, a No Objection Certificate. Page 9 says to give it with the application or at the interview.',
  },
];
