// Data for the MoEFCC IFS deputation (Central Staffing Scheme, vacancy year 2027) page. Every item comes from the
// First Vacancy Circular dated 13 Oct 2026, the extension letter dated 30 Nov 2026, the 2026 Second Vacancy Circular
// and its corrigendum, or the moef.gov.in recruitment archive.

export const DOCS = {
  extension: 'https://moef.gov.in/storage/tender/1796116370.pdf',
  circular: 'https://moef.gov.in/storage/tender/1793341111.pdf',
  scheme: 'https://moef.gov.in/storage/tender/1793341215.pdf',
  active: 'https://moef.gov.in/recruitment/update',
  archive: 'https://moef.gov.in/recruitment/update?archive=1',
  ifsSite: 'https://moef.gov.in/ifs',
  second2026: 'https://moef.gov.in/storage/tender/1774615714.pdf',
  corrigendum2026: 'https://moef.gov.in/storage/tender/1776683225.pdf',
  jtCeoExt: 'https://moef.gov.in/storage/tender/1776773343.pdf',
};

/** Annexure-II of the 13 Oct 2026 circular. Counts and stations are marked tentative there. */
export const LEVELS = [
  {
    code: 'ADGF',
    name: 'Additional Director General of Forests',
    count: 2,
    stations: [['New Delhi', 2]],
  },
  {
    code: 'DDGF',
    name: 'Deputy Director General of Forests',
    count: 3,
    stations: [
      ['Nagpur', 1],
      ['Ranchi', 1],
      ['Shillong', 1],
    ],
  },
  {
    code: 'IGF',
    name: 'Inspector General of Forests',
    count: 7,
    stations: [
      ['Bangalore', 1],
      ['Guwahati', 1],
      ['Kolkata', 1],
      ['Nagpur', 2],
      ['New Delhi', 1],
      ['Shimla', 1],
    ],
  },
  {
    code: 'DIGF',
    name: 'Deputy Inspector General of Forests',
    count: 34,
    stations: [
      ['Bangalore', 1],
      ['Bhopal', 1],
      ['Bhubaneswar', 1],
      ['Burnihat', 1],
      ['Chandigarh', 3],
      ['Dehradun', 10],
      ['Kolkata', 1],
      ['Lucknow', 1],
      ['Nagpur', 3],
      ['New Delhi', 8],
      ['Ranchi', 2],
      ['Shillong', 1],
      ['Shimla', 1],
    ],
  },
  {
    code: 'AIGF',
    name: 'Assistant Inspector General of Forests',
    count: 35,
    stations: [
      ['Bangalore', 1],
      ['Bhubaneswar', 1],
      ['Burnihat', 4],
      ['Coimbatore', 2],
      ['Dehradun', 9],
      ['Guwahati', 1],
      ['Kolkata', 2],
      ['Kurseong', 3],
      ['Mumbai', 1],
      ['New Delhi', 11],
    ],
  },
] as const;

/** Second Vacancy Circular for vacancy year 2026 (27 Mar 2026), after the 15 Apr 2026 corrigendum. */
export const LEVELS_2026 = [
  { code: 'DDGF', before: 3, after: 4 },
  { code: 'IGF', before: 5, after: 7 },
  { code: 'DIGF', before: 29, after: 29 },
  { code: 'AIGF', before: 27, after: 27 },
];

/** What goes in the email, from para 8 and the Annexure-III check list. Each item has a plain note. */
export const EMAIL_PACK = [
  {
    item: 'Annexure-I, Part I',
    plain:
      'You fill this. It asks for your batch, posts held in the last 10 years, and your top 3 stations in column 3.',
  },
  {
    item: 'Annexure-I, Part II',
    plain: 'Your State or UT forest head fills this. It confirms your record and says you can be released.',
  },
  {
    item: 'Vigilance clearance (Part III)',
    plain: 'Your state says whether any inquiry or case is open against you.',
  },
  {
    item: 'Attested APARs',
    plain: 'Copies of your yearly work reports, signed as true copies. Part II asks for the last eight years.',
  },
  {
    item: 'Executive Record Sheet',
    plain:
      'The government record of your postings and training. A blank one is in the circular. It must be up to date.',
  },
  {
    item: 'Consent of your State, or of the Ministry where you now serve',
    plain: 'Para 9 says a form without this consent will not be looked at.',
  },
];

/** Annexure-IV: extra rules for NTCA posts at Delhi, Nagpur, Bangalore and Guwahati. */
export const NTCA = [
  { level: 'AIGF (NTCA)', rule: 'At least 5 years of field work in wildlife management.' },
  { level: 'DIGF (NTCA)', rule: 'At least 5 years in a tiger reserve or protected area.' },
  {
    level: 'IGF (NTCA)',
    rule: '19 years of IFS service, and 8 years of wildlife work. Five of those years must be in tiger reserves, NTCA or the Project Tiger Division.',
  },
];

/** Joint CEO, NA-CAMPA: circular of 14 Nov 2025, as listed in the 21 Apr 2026 extension letter. */
export const JT_CEO_DATES = ['2025-12-15', '2026-01-21', '2026-02-16', '2026-03-10', '2026-04-10', '2026-05-10'];

export const FAQ = [
  {
    q: 'Can I email my form straight to ifs@nic.in myself?',
    a: 'Para 9 says forms without your State or UT government’s consent will not be considered. So the full set, with Part II signed by the state, must reach ifs@nic.in by 1 January 2027.',
  },
  {
    q: 'What happens if I am picked and then do not join?',
    a: 'Para 7 says you can be barred from central deputation for five years.',
  },
  {
    q: 'I came back from deputation recently. Can I apply?',
    a: 'Only if your cooling-off time is over. That is the gap you must spend back in your state cadre before a new central posting (para 4).',
  },
  {
    q: 'Are State Forest Service officers considered?',
    a: 'Only if not enough IFS officers apply for a post. Then SFS officers on the Select List for promotion to IFS can be considered. For posts in the North East, SFS officers not yet on that list can be considered too (para 6).',
  },
];
