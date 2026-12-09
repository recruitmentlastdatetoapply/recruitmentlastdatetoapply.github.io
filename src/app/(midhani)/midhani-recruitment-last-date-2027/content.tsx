// Facts for the MIDHANI Special Recruitment Drive page: advertisement MDN/HR/E/NE/2/26 dated 09 Dec 2026 (5 pages),
// its Word application form, the careers table, and MIDHANI's GM/GGM drive MDN/HR/E/1/26 for comparison, all read
// on 9 Dec 2026.

export const DOCS = {
  advert: 'https://midhani-india.in/WordPress-content/uploads/2018/11/Detailed-Advertisement_SRD_Final_English.pdf',
  form: 'https://midhani-india.in/WordPress-content/uploads/2018/11/Application-Format_Backlog-Posts_Final.doc',
  careers: 'https://midhani-india.in/department_hrd/career-at-midhani/',
  gmAdvert: 'https://midhani-india.in/WordPress-content/uploads/2018/11/Detailed-Advertisement_English_GM_GGM.pdf',
  gmCorrigendum: 'https://midhani-india.in/WordPress-content/uploads/2018/11/Corrigendum_GM_GGM_04-Jun-26.pdf',
  gmResult:
    'https://midhani-india.in/WordPress-content/uploads/2018/11/Provisionally-selected-candidates-for-various-GGM-GM-Posts.pdf',
};

export type Cat = 'OBC' | 'SC' | 'ST';

/** Page 1 table. `age` is the upper limit printed for that seat, relaxation already included. */
export const POSTS: {
  no: number;
  name: string;
  pay: string;
  ctc: number;
  seats: { cat: Cat; n: number; age: number }[];
}[] = [
  {
    no: 1,
    name: 'Senior Manager (Marketing), Armouring Unit, Rohtak',
    pay: '70,000–2,00,000',
    ctc: 17.0,
    seats: [{ cat: 'OBC', n: 1, age: 48 }],
  },
  {
    no: 2,
    name: 'Senior Manager (Production / Maintenance)',
    pay: '70,000–2,00,000',
    ctc: 18.7,
    seats: [{ cat: 'ST', n: 1, age: 50 }],
  },
  {
    no: 3,
    name: 'Manager (Production / Maintenance)',
    pay: '60,000–1,80,000',
    ctc: 16.0,
    seats: [
      { cat: 'OBC', n: 1, age: 43 },
      { cat: 'SC', n: 1, age: 45 },
    ],
  },
  {
    no: 4,
    name: 'Deputy Manager (Production / Maintenance)',
    pay: '50,000–1,60,000',
    ctc: 13.3,
    seats: [{ cat: 'SC', n: 1, age: 40 }],
  },
  {
    no: 5,
    name: 'Assistant Manager (Production / Maintenance)',
    pay: '40,000–1,40,000',
    ctc: 10.7,
    seats: [{ cat: 'ST', n: 1, age: 35 }],
  },
  { no: 6, name: 'Forge Press Operator (WG-5)', pay: '22,950', ctc: 6.0, seats: [{ cat: 'OBC', n: 1, age: 38 }] },
  {
    no: 7,
    name: 'Senior Operative Trainee – Civil (WG-4)',
    pay: '21,900',
    ctc: 5.7,
    seats: [{ cat: 'ST', n: 3, age: 40 }],
  },
  {
    no: 8,
    name: 'Junior Operative Trainee – Welder (WG-2)',
    pay: '20,000',
    ctc: 5.2,
    seats: [
      { cat: 'OBC', n: 1, age: 33 },
      { cat: 'SC', n: 2, age: 35 },
      { cat: 'ST', n: 1, age: 35 },
    ],
  },
  {
    no: 9,
    name: 'Crane Operator (WG-2)',
    pay: '20,000',
    ctc: 5.2,
    seats: [
      { cat: 'OBC', n: 1, age: 33 },
      { cat: 'SC', n: 1, age: 35 },
    ],
  },
  { no: 10, name: 'Refractory Mason (WG-1)', pay: '19,130', ctc: 5.0, seats: [{ cat: 'SC', n: 1, age: 35 }] },
];

/** What each post needs (page 1–2), shortened. */
export const NEEDS: Record<number, string> = {
  1: 'Engineering degree + MBA (Marketing); 10 years in marketing, 5 of them in vehicle or body armour',
  2: 'B.E./B.Tech (Metallurgy, Material Science, Mechanical or Production), 50%; 10 years in a process industry',
  3: 'Same degree, 60% (50% for SC); 7 years in a process industry',
  4: 'Same degree, 50%; 4 years in a process industry',
  5: 'Same degree, 50%; 2 years in a process industry',
  6: 'Class 10 + ITI + NAC (Fitter or Electrician); 8 years running hydraulic forge presses of 1,500 tonnes or more',
  7: 'Diploma in Civil Engineering, 50%; no experience needed',
  8: 'Class 10 + ITI + NAC (Welder); no experience needed',
  9: 'Class 10; 5 years on overhead cranes of 30 tonnes or more in a steel plant, with liquid metal handling',
  10: 'Class 10; 2 years of refractory work in a steel plant',
};

/** Clause 14: private-sector applicants for posts 1–5 need at least this CTC (Rs lakh a year) on the advert date. */
export const PRIVATE_CTC: Record<number, number> = { 1: 12.4, 2: 13.6, 3: 11.3, 4: 9.0, 5: 6.8 };

/** MIDHANI's previous postal drive, advertisement MDN/HR/E/1/26 (GGM and GM posts). */
export const GM = {
  advert: '2026-05-06',
  due: '2026-06-06',
  corrigendum: '2026-06-04',
  extendedTo: '2026-06-20',
  interviews: '2026-09-18',
  result: '2026-09-30',
  postsInResult: 4,
  filled: 3,
};

export const FAQ = [
  {
    q: 'If I post my form on the MIDHANI recruitment last date, 8 January, does it still count?',
    a: 'Almost certainly not. Page 5 says the form must reach the Corporate Office in Hyderabad on or before 08 Jan 2027, that MIDHANI is not responsible for postal delays, and that late arrivals are rejected. Post it early enough for the post or courier to deliver it by then.',
  },
  {
    q: 'I am in the General category. Can I apply?',
    a: 'No. This is a backlog drive: every one of the 17 seats is kept for SC, ST or OBC (non-creamy layer) candidates, and the category box on the application form offers only SC / ST / OBC.',
  },
  {
    q: 'Can I hand my application in at the MIDHANI office?',
    a: 'No. The advertisement (page 5) accepts applications only by post or courier and says hand delivery will not be accepted. It must reach the Corporate Office by 8 January 2027.',
  },
  {
    q: 'I am SC. Do I need to send the Rs 500 demand draft?',
    a: 'No. SC, ST, persons with disability and ex-servicemen do not pay. In this drive that leaves only OBC candidates (who are not disabled or ex-servicemen) paying the Rs 500 draft, made out to Mishra Dhatu Nigam Limited, payable at Hyderabad.',
  },
  {
    q: 'Does MIDHANI refund travel costs for the selection round?',
    a: 'Only for posts 1 to 5. Outstation candidates for those posts get a return AC-II train fare by the shortest route (clause 10). The advertisement promises no fare for posts 6 to 10, and for nobody does it pay daily allowance, hotel or local travel.',
  },
];
