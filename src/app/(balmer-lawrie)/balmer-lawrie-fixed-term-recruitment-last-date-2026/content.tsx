// Data for the Balmer Lawrie fixed-term (FTC) page, Ref BL/HR/CHR/RECT/RECFT/202627/0004 dated 2 Dec 2026.
// Every item comes from the 12-page advertisement, the Current Openings table, the regular-post advertisement
// 0003 of the same date, or the Selected Candidates list on balmerlawrie.com.

export const DOCS = {
  advt: 'https://www.balmerlawrie.com/storage/CareerDocument//Career_1796812192.pdf',
  openings: 'https://www.balmerlawrie.com/careers/current-openings',
  register: 'https://careers.balmerlawrie.com/sap/bc/webdynpro/sap/hrrcf_a_candidate_registration?sap-client=100',
  portal: 'https://careers.balmerlawrie.com/sap/bc/webdynpro/sap/hrrcf_a_startpage_ext_cand?sap-client=100',
  regular: 'https://www.balmerlawrie.com/storage/CareerDocument//Career_1796116387.pdf',
  selected: 'https://www.balmerlawrie.com/careers/selected-candidates-list',
};

export type Post = {
  n: number;
  role: string;
  grade: 'FTE-2' | 'FTE-1' | 'FTO-2' | 'FTO-1';
  place: string;
  age: number;
  need: string;
  takeHome: number;
  ctc: string;
};

/** Openings table (pages 1–3) and Compensation table (page 9). */
export const POSTS: Post[] = [
  {
    n: 1,
    role: 'Deputy Manager [Pharma Vertical]',
    grade: 'FTE-2',
    place: 'Hyderabad',
    age: 35,
    need: 'Any degree and 7 years in logistics and supply chain. Or an engineering degree or 2-year MBA and 4 years.',
    takeHome: 94970,
    ctc: '13.79',
  },
  {
    n: 2,
    role: 'Assistant Manager [Sales & Marketing]',
    grade: 'FTE-1',
    place: 'NRO, Okhla (Delhi)',
    age: 32,
    need: 'Engineering degree or 2-year MBA, and 2 years of sales in logistics services.',
    takeHome: 75941,
    ctc: '11.08',
  },
  {
    n: 3,
    role: 'Assistant Manager [Developer]',
    grade: 'FTE-1',
    place: 'Kolkata',
    age: 32,
    need: 'BE in CSE, IT or ECE, or MCA / MTech, and 2 years in IT.',
    takeHome: 75941,
    ctc: '11.08',
  },
  {
    n: 4,
    role: 'Assistant Manager [Networking]',
    grade: 'FTE-1',
    place: 'Kolkata',
    age: 32,
    need: 'BE in CSE, IT, ECE or similar, or MCA / MSc, and 2 years in IT.',
    takeHome: 75941,
    ctc: '11.08',
  },
  {
    n: 5,
    role: 'Assistant Manager [IT Service Delivery]',
    grade: 'FTE-1',
    place: 'Kolkata',
    age: 32,
    need: 'BE in any branch, and 2 years in network and IT support.',
    takeHome: 75941,
    ctc: '11.08',
  },
  {
    n: 6,
    role: 'Assistant Manager [HR & Administration]',
    grade: 'FTE-1',
    place: 'Chittoor',
    age: 32,
    need: '2-year MBA or PG in HR and related fields, or MSW, and 2 years of factory HR work.',
    takeHome: 68427,
    ctc: '10.00',
  },
  {
    n: 7,
    role: 'Assistant Manager [Civil]',
    grade: 'FTE-1',
    place: 'Manali, Chennai',
    age: 32,
    need: 'BE in Civil Engineering, and 2 years of civil work in a factory or on a construction site.',
    takeHome: 75941,
    ctc: '11.08',
  },
  {
    n: 8,
    role: 'Officer [Electrical & Maintenance]',
    grade: 'FTO-2',
    place: 'Manali, Chennai',
    age: 30,
    need: 'BE in Electrical with Tamil Nadu licences, and 2 years running HT/LT power with a valid C licence.',
    takeHome: 44318,
    ctc: '6.54',
  },
  {
    n: 9,
    role: 'Officer [Quality]',
    grade: 'FTO-2',
    place: 'Chittoor',
    age: 30,
    need: 'BE in any branch, and 2 years in a factory.',
    takeHome: 39764,
    ctc: '5.97',
  },
  {
    n: 10,
    role: 'Officer [SCM]',
    grade: 'FTO-2',
    place: 'Ballard, Mumbai',
    age: 30,
    need: 'Any degree, and 2 years in purchase, supply chain or commercial work.',
    takeHome: 44318,
    ctc: '6.54',
  },
  {
    n: 11,
    role: 'Junior Officer [OL & Administration]',
    grade: 'FTO-1',
    place: 'Manali, Chennai',
    age: 30,
    need: 'A degree with Hindi as an elective and English as 1st or 2nd language. Freshers may apply.',
    takeHome: 39706,
    ctc: '5.97',
  },
  {
    n: 12,
    role: 'Junior Officer [Operations]',
    grade: 'FTO-1',
    place: 'Dronagiri, Mumbai',
    age: 30,
    need: 'Any degree. Freshers may apply.',
    takeHome: 39706,
    ctc: '5.97',
  },
  {
    n: 13,
    role: 'Junior Officer [Sales & Marketing]',
    grade: 'FTO-1',
    place: 'Bengaluru',
    age: 30,
    need: 'Any degree. Freshers may apply.',
    takeHome: 39706,
    ctc: '5.97',
  },
];

/** Reservation table on page 10: seats are reserved per group of posts, not per post. */
export const RESERVATION = [
  { posts: 'Post 1', seats: '1 UR' },
  { posts: 'Posts 2 to 7', seats: '6 UR' },
  { posts: 'Posts 8 to 10', seats: '1 SC and 2 UR' },
  { posts: 'Posts 11 to 13', seats: '3 UR' },
];

/** Portal steps from page 9 and the guideline boxes on the Current Openings page. */
export const STEPS = [
  'Click "Register Now" and fill in your details. Then release your profile.',
  'Open the "Employment Opportunities" tab and apply for the exact post you want.',
  'Wait for the confirmation of receipt email. The careers page says it can take up to 30 minutes.',
  'Type each job’s start and end dates as DD.MM.YYYY. Wrong or missing dates mean rejection (condition 16).',
];

export const FAQ = [
  {
    q: 'Does this round charge anything to apply?',
    a: 'The 12-page advertisement does not mention any fee. Page 12 says outstation candidates called for interview get their travel fare back.',
  },
  {
    q: 'Can I ask for a scribe or a reader?',
    a: 'Yes, if you have a 40% or higher disability. Send a request through balmerlawrie.com/feedback within 7 days of applying (page 11, point 5).',
  },
  {
    q: 'Will the job stay in the city shown?',
    a: 'Not for sure. Note 3 and condition 25 say places are only indicative. You could be sent anywhere in India, or abroad to a joint venture.',
  },
  {
    q: 'If I am not picked, could Balmer Lawrie still call me later?',
    a: 'It can happen. Balmer Lawrie may keep a panel, which is a waiting list, from this round (note 2, page 3). It is used if someone drops out or a new seat opens.',
  },
];
