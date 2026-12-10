// Data for the CRPF ASI (Steno) / HC (Ministerial) compassionate-ground page (notice of 03/12/2026). Every item comes
// from the 11-page notice or from the 2024 HC (Ministerial) drive on rect.crpf.gov.in/Archived.

export const DOCS = {
  notice:
    'https://rect.crpf.gov.in/Upload/Recruitment/ADVERTISEMENT_NOTICE_360122026_ASSISTANT_SUB_INSPECTOR_STENOGRAPHER_AND_HEAD_CONSTABLE_MINISTERIAL_ON_COMPASSIONATE_GROUND-715.pdf',
  rect: 'https://rect.crpf.gov.in/',
  archived: 'https://rect.crpf.gov.in/Archived',
  notice2024: 'https://rect.crpf.gov.in/Upload/Recruitment/526072024-761.pdf',
  corr2024: 'https://rect.crpf.gov.in/Upload/Recruitment/558072024-819.pdf',
  addendum2024: 'https://rect.crpf.gov.in/Upload/Recruitment/633082024-187.pdf',
  list2024: 'https://rect.crpf.gov.in/Upload/Recruitment/783082024-211.pdf',
};

export const POSTS = [
  {
    name: 'Assistant Sub Inspector (Stenographer)',
    seats: 4,
    level: 5,
    pay: 'Rs 29,200 to Rs 92,300',
    skill:
      'Shorthand: 10 minutes of dictation at 80 words a minute. Transcription time is 50 minutes for English and 65 for Hindi. Mistakes up to 5% (40 words) still pass.',
  },
  {
    name: 'Head Constable (Ministerial)',
    seats: 26,
    level: 4,
    pay: 'Rs 25,500 to Rs 81,100',
    skill: 'Typing on a computer for 10 minutes: 35 words a minute in English, or 30 in Hindi.',
  },
];

/** Who counts as a dependant (para 4.2–4.3). */
export const WHO = [
  'Wife or husband of the employee.',
  'Son or daughter, adopted ones included. A married son can also be considered.',
  'Unmarried brother or sister, if the employee was unmarried.',
  'A child born after the employee died.',
];

/** The route a form travels (para 6, 2nd phase). */
export const ROUTE = [
  'You give the form to the unit or office where the employee last served.',
  'The unit sends it to its Group Centre (GC).',
  'The GC checks it and sends it to the Sector IG.',
  'The Sector IG sends the complete cases to the Recruitment Directorate in Delhi.',
];

/** Physical tests (para 7, items 4 and 5). */
export const PHYSICAL = [
  { item: 'Height', men: '165 cm', women: '155 cm' },
  { item: 'Height (ST, hill states, Garhwali, Kumaoni, Gorkha, Dogra, Maratha)', men: '162.5 cm', women: '150 cm' },
  { item: 'Race', men: '1.6 km in 6 min 30 s', women: '800 m in 4 min 45 s' },
];

/** Written test (para 7, item 7): 20 questions per part, 1 hour 40 minutes, 100 marks. */
export const WRITTEN = [
  'Hindi or English language',
  'General Intelligence',
  'Numerical Aptitude',
  'Clerical Aptitude',
  'Computer Knowledge',
];

/** 2024 HC (Ministerial) compassionate drive, from the Archived page. */
export const DRIVE_2024 = {
  notice: '2024-07-13',
  close: '2024-08-15',
  corrigendum: '2024-07-26',
  report: '2024-07-31',
  written: '2024-08-19',
  list: '2024-08-28',
  seats: 17,
};

export const FAQ = [
  {
    q: 'Where do I send the form? Not to Delhi?',
    a: 'No. Para 4 says to send it to the unit or office where the employee last served. Use registered post, speed post, or hand it in.',
  },
  {
    q: 'Can I wear glasses for the eye test?',
    a: 'No. The notice asks for 6/6 in one eye and 6/9 in the other without glasses or lenses. Squint, knock knee, flat foot and varicose veins are also not allowed.',
  },
  {
    q: 'Is a diploma after Class 10 enough?',
    a: 'No. You need Class 12 (10+2) or equal. The notice says a 2 or 3-year technical diploma after Class 10 does not count as 10+2.',
  },
  {
    q: 'What papers go with the form?',
    a: 'Appendix A lists 18 items. Some are: an undertaking on stamp paper to look after the family, an NOC from other dependants, a dependant certificate, property details from the Tehsildar, and the death certificate.',
  },
];
