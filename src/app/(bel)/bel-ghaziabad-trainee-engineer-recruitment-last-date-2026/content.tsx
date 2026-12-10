// Data for the BEL Ghaziabad Trainee Engineer-I / Trainee Officer-I page (Advt 12949/HR/GAD/TE/09, 10 Dec 2026).
// Every item comes from the 7-page advertisement, the jobapply.in form pages, the BEL Job Notifications row, or the
// BEL Panchkula Trainee Engineer advertisement of 25 Nov 2026 listed on the same page.

export const DOCS = {
  advt: 'https://bel-india.in/wp-content/uploads/2026/12/DETAIL-ADVERTISEMENT-1.pdf',
  jobs: 'https://bel-india.in/job-notifications/',
  form: 'https://jobapply.in/bel2026gzbteto/',
  schedule: 'https://jobapply.in/bel2026gzbteto/Schedule.aspx',
  feeHelp: 'https://bel-india.in/wp-content/uploads/2026/12/FEE-PAYMENT.doc',
  panchkula: 'https://bel-india.in/wp-content/uploads/2026/11/Trainee-Engineer-Advertisement.pdf',
};

type Split = { UR?: number; EWS?: number; OBC?: number; SC?: number; ST?: number };

/** Table-01 on page 1. */
export const SEATS: { post: 'TE-I' | 'TO-I'; field: string; total: number; split: Split; degree: string }[] = [
  {
    post: 'TE-I',
    field: 'Electronics',
    total: 110,
    split: { UR: 9, EWS: 32, OBC: 37, SC: 18, ST: 14 },
    degree:
      'BE/BTech/BSc Engg (4 years): Electronics, E&C, E&T, Communication, E&I, Instrumentation & Control, Telecom',
  },
  {
    post: 'TE-I',
    field: 'Mechanical',
    total: 32,
    split: { UR: 5, EWS: 6, OBC: 10, SC: 6, ST: 5 },
    degree: 'Mechanical, Mechanical & Industrial, Production or Industrial Production Engineering',
  },
  {
    post: 'TE-I',
    field: 'Computer Science',
    total: 2,
    split: { ST: 2 },
    degree: 'CS, CS & Engineering, Information Technology or Information Science',
  },
  {
    post: 'TE-I',
    field: 'Electrical',
    total: 2,
    split: { OBC: 1, ST: 1 },
    degree: 'Electrical, or Electrical and Electronics Engineering',
  },
  {
    post: 'TO-I',
    field: 'Finance',
    total: 5,
    split: { UR: 3, OBC: 1, SC: 1 },
    degree: 'MBA in Finance',
  },
  {
    post: 'TO-I',
    field: 'HR',
    total: 2,
    split: { UR: 1, OBC: 1 },
    degree:
      'A degree plus a 2-year full-time MBA, PG degree or PG diploma in HR, industrial relations or personnel management',
  },
  {
    post: 'TO-I',
    field: 'Hindi',
    total: 1,
    split: { UR: 1 },
    degree: 'MA in Hindi and a BA in Hindi or English, with at least one subject studied in English or Hindi',
  },
  {
    post: 'TO-I',
    field: 'MSW',
    total: 1,
    split: { UR: 1 },
    degree: 'A degree plus a 2-year full-time PG degree in social work or rural development',
  },
];

/** Pay table in section 1, page 2. */
export const PAY = [
  { year: 'Year 1 (TE-I / TO-I)', amount: 40000 },
  { year: 'Year 2 (TE-II / TO-II)', amount: 45000 },
  { year: 'Year 3, if extended (TE-III / TO-III)', amount: 50000 },
];

/** Places named in the posting column of Table-01. */
export const PLACES = ['Jammu & Kashmir', 'Shillong', 'Port Blair', 'Leh Ladakh', 'Kolkata', 'Delhi-NCR'];

/** Panchkula Trainee Engineer advertisement 2026-27/11/PK/TE/006 on the same BEL page. */
export const PANCHKULA = {
  advt: '2026-27/11/PK/TE/006',
  released: '2026-11-25',
  last: '2026-12-10',
  ageOn: '2026-11-01',
  te: 49,
};

export const FAQ = [
  {
    q: 'Will BEL send me an admit card for 27 December?',
    a: 'Page 4 says no separate call letter will be sent, and the Schedule of Selection repeats it. Print your submitted form and carry it with a government photo ID. The schedule page also says exam news comes by email, so watch the inbox you gave.',
  },
  {
    q: 'Can a current BEL Trainee or Project Engineer sit this test?',
    a: 'No. The note on page 5 says anyone working as a Trainee Engineer or Project Engineer in any BEL unit on 1 December 2026 cannot apply.',
  },
  {
    q: 'Do ex-servicemen skip the fee here?',
    a: 'Not in this notice. Only SC, ST and PwBD applicants are exempt. The Panchkula advertisement of 25 November also exempted ex-servicemen, but this one does not.',
  },
  {
    q: 'What do I need on joining day?',
    a: 'Proof of your own medical insurance of Rs 2 lakh a year and life cover of Rs 5 lakh (general condition xiv). BEL pays Rs 12,000 a year that can go towards it.',
  },
];
