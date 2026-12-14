// Data for the UPSC Assistant Legislative Counsel page: Advertisement No. 15/2026 (Vacancy No. 26121501212), which
// re-advertises the eight vacancies first offered at item 2 of Advertisement No. 12/2026 (Vacancy No. 26091202226).

export const DOCS = {
  advt15: 'https://www.upsc.gov.in/uploads/2026/12/AdvtNo-15-2026-Engl-111226.pdf',
  advt12: 'https://www.upsc.gov.in/uploads/2026/10/AdvtNo-12-2026-Engl-250926_0.pdf',
  list: 'https://www.upsc.gov.in/advertisements/',
  archive: 'https://www.upsc.gov.in/archived-advertisements/',
  portal: 'https://upsconline.nic.in/',
  corrigendum: 'https://www.upsc.gov.in/status-of-recruitment-cases-advertisement-wise/corrigendum/',
  proformas: 'https://upsc.gov.in/recruitment/recruitment-performas',
};

/** The two rounds for the same eight seats. */
export const ROUNDS = [
  { advt: '12/2026', vacancy: '26091202226', opened: '2026-09-26', closed: '2026-10-16', href: 'advt12' },
  { advt: '15/2026', vacancy: '26121501212', opened: '2026-12-12', closed: '2027-01-01', href: 'advt15' },
] as const;

/** Essential qualification (pages 2-3): a law degree plus ONE of these. */
export const ROUTES = [
  { who: 'State judge', need: '7 years as a member of a State Judicial Service.' },
  {
    who: 'State legal department',
    need: '7 years in a "superior post", meaning a non-clerical post that needs a law degree.',
  },
  { who: 'Central Government servant', need: '7 years of experience in legal affairs.' },
  { who: 'Law teacher or researcher', need: 'An LLM (Master’s in Law) plus 5 years of teaching or research in law.' },
  {
    who: 'Practising lawyer',
    need: 'At least 30 years old, and 7 years of practice as an advocate or pleader. An attorney of the Bombay or Calcutta High Court needs 5 years.',
  },
];

/** Seats from page 1. PwBD seat is in group (a), blindness and low vision. */
export const SEATS = [
  { cat: 'UR', n: 4 },
  { cat: 'EWS', n: 1 },
  { cat: 'OBC', n: 2 },
  { cat: 'SC', n: 1 },
];

export const FAQ = [
  {
    q: 'I applied for this post under Advertisement 12/2026. Is my old form still counted?',
    a: 'No. The cancellation notice on page 4 asks everyone, "including those who applied earlier", to apply afresh against Vacancy No. 26121501212. Para 4(e) also says a paid fee is never refunded or carried over to another selection.',
  },
  {
    q: 'I am a 29-year-old advocate with 7 years at the Bar. Can I apply through the lawyer route?',
    a: 'Not through that route. The rule asks for a qualified legal practitioner "of not less than 30 years of age". The age is checked on the closing date, 1 January 2027. The other four routes have no lower age.',
  },
  {
    q: 'I updated my URN profile after my last UPSC application. Does the change carry over?',
    a: 'Only to forms you submit after re-locking the profile. An already-sent application keeps the old details (page 10, Note 1). UPSC gives this edit chance only once.',
  },
  {
    q: 'Which disabilities can claim the one PwBD seat?',
    a: 'The reserved seat sits in group (a): blind (B) and low vision (LV). Many other types are listed as suitable but not reserved, so they compete on general merit. The post is also marked suitable for ASD (M), mild autism.',
  },
];
