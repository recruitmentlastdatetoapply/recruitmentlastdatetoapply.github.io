// Data for the CSIR-CBRI Project Staff-07/2026 page: 58 post codes, walk-in interviews at CSIR-CBRI Roorkee on
// 16, 17, 21, 22 and 23 December 2026, reporting 08:00-10:00 AM. Read from the 6-page scanned advertisement (rotated
// landscape pages), the 4-page application form, and the CBRI recruitments and archive pages.

export const DOCS = {
  advt: 'https://cbri.res.in/wp-content/uploads/2026/12/Advt-07-2026.pdf',
  form: 'https://cbri.res.in/wp-content/uploads/2026/12/Application-Foam-07.pdf',
  post: 'https://cbri.res.in/advt-no-csir-cbri-project-staff-07-2026/',
  list: 'https://cbri.res.in/notifications/recruitments/',
  archive: 'https://cbri.res.in/notifications/archive-recruitments/',
};

/** Walk-in days from the "Date of Interview" column, grouped by post code range. Seats summed from the table. */
export const DAYS = [
  { date: '2026-12-16', codes: '001–013', seats: 16, areas: 'Architecture, M.Sc., Chemistry, B.Sc. (PCM)' },
  {
    date: '2026-12-17',
    codes: '014–028',
    seats: 16,
    areas: 'ITI Fitter, Computer, Materials Science, Electrical, Electronics, Mechanical',
  },
  { date: '2026-12-21', codes: '029–038', seats: 14, areas: 'Civil (B.Tech, PAT-I)' },
  { date: '2026-12-22', codes: '039–053', seats: 17, areas: 'Civil (PAT-II, Senior PAT, PS-I)' },
  { date: '2026-12-23', codes: '054–058', seats: 20, areas: 'Diploma in Civil Engineering (PA-II)' },
];

/** Position levels in the table: monthly pay plus HRA. The higher figure applies with GATE/NET where printed. */
export const LEVELS = [
  { level: 'PA-I', pay: '18,000', age: 35, example: 'ITI Fitter (014), ITI Electrical (022)' },
  { level: 'PA-II', pay: '20,000', age: 35, example: 'B.Sc. PCM (012, 013), Diploma Civil (054–058)' },
  { level: 'PAT-I', pay: '25,000, or 31,000 with GATE/NET', age: 35, example: 'B.Arch, B.Tech, M.Sc.' },
  { level: 'PAT-II', pay: '28,000, or 35,000 with GATE', age: 35, example: 'B.Tech + 2 years, or M.Tech/M.Arch' },
  { level: 'Senior PAT', pay: '42,000', age: 40, example: 'M.Arch/M.Tech + 2 years, PhD Chemistry (010)' },
  { level: 'Principal PAT', pay: '49,000', age: 40, example: 'Master’s in Chemistry + 6 years (011)' },
  { level: 'PS-I', pay: '56,000', age: 40, example: 'M.Arch/PhD + 4 years (007), Civil (053)' },
];

/** Earlier CSIR-CBRI project staff walk-ins of 2026: post date from each CBRI post, result dates from the file names. */
export const EARLIER: {
  advt: string;
  slug: string;
  posted: string;
  firstResult: string | null;
  results: string;
  change: string | null;
}[] = [
  {
    advt: '01/2026',
    slug: 'advt-no-csir-cbri-project-staff-01-2026',
    posted: '2026-01-21',
    firstResult: '2026-01-28',
    results: '28 Jan – 6 Feb',
    change: 'modified advertisement',
  },
  {
    advt: '02/2026',
    slug: 'advt-no-csir-cbri-project-staff-02-2026',
    posted: '2026-03-28',
    firstResult: '2026-04-06',
    results: '6 – 15 Apr',
    change: null,
  },
  {
    advt: '03/2026',
    slug: 'advt-no-csir-cbri-project-staff-03-2026',
    posted: '2026-06-13',
    firstResult: '2026-06-22',
    results: '22 Jun – early Jul',
    change: 'corrigendum',
  },
  {
    advt: '04/2026',
    slug: 'advt-no-csir-cbri-ps-04-2026',
    posted: '2026-08-04',
    firstResult: '2026-08-13',
    results: '13 – 20 Aug',
    change: null,
  },
  {
    advt: '05/2026',
    slug: 'advt-no-csir-cbri-project-staff-05-2026',
    posted: '2026-09-18',
    firstResult: '2026-09-24',
    results: '24 – 30 Sep',
    change: 'corrigendum and modified advertisement',
  },
  {
    advt: '06/2026',
    slug: 'advt-no-csir-cbri-project-staff-06-2026',
    posted: '2026-10-17',
    firstResult: null,
    results: '28 Oct – 2 Nov (one file undated)',
    change: null,
  },
];

export const FAQ = [
  {
    q: 'My B.Tech final result is still awaited. Can I walk in on 21 December?',
    a: 'No. Note 1 at the end of the advertisement says candidates whose result for the essential qualification is awaited are not eligible.',
  },
  {
    q: 'I might be picked for two CBRI posts. What then?',
    a: 'Instruction 13 says you choose only one, within a week of the offer letter. The other offer then lapses.',
  },
  {
    q: 'I live far from Roorkee. Can I give the interview online?',
    a: 'No. Instruction 11 says online interview requests will not be considered at all. Instruction 12 also warns the interview may run till late night or the next day, so plan a stay.',
  },
  {
    q: 'I am already a project assistant in another CBRI lab group. What paper does the panel want from me?',
    a: 'An NOC (no objection certificate) signed by the Principal Investigator of your present project. It must say you will be relieved at once if selected (instruction 10). The advertisement says a proforma is enclosed, but the 4-page form file on the site has none.',
  },
];
