// Data for the RLBCAU Jhansi Advt RLBCAU/09/2026 page (dated 17.11.2026): Comptroller plus 81 teaching posts.
// Online from 18.11.2026, 10:00 AM to 24.12.2026, 05:00 PM; the signed printout must reach the Registrar by
// 31.12.2026 through India Post (no time printed). Read from the 31-page advertisement, the short notice, the
// "Regular" recruitment list on rlbcau.ac.in, and Advt RLBCAU/01/2026 for comparison.

export const DOCS = {
  advt: 'https://rlbcau.ac.in/wp-content/uploads/2026/11/Advt_09_26.pdf',
  short: 'https://rlbcau.ac.in/wp-content/uploads/2026/11/SVNT.pdf',
  list: 'https://rlbcau.ac.in/recruitment/regular/',
  vacancies: 'https://rlbcau.ac.in/vacancies/',
  teaching: 'https://rlbcaurec.samarth.edu.in/',
  nonTeaching: 'https://rlbcaunt.samarth.edu.in/',
  earlier: 'https://rlbcau.ac.in/wp-content/uploads/2026/01/RLBCAU_01_2026.pdf',
};

/** Post groups as printed in the tables on pages 1 to 4. Split is UR / OBC / SC / ST / EWS. */
export const GROUPS = [
  {
    post: 'Comptroller',
    codes: 'C-1',
    level: '14',
    seats: 1,
    split: '1 UR',
    age: 57,
    note: 'Direct, deputation or contract. A 3-year term. No fee.',
  },
  {
    post: 'Professor',
    codes: 'P-1 to P-33',
    level: '14',
    seats: 33,
    split: '14 / 9 / 5 / 2 / 3',
    age: 57,
    note: 'One seat per subject. P-22 (spices and medicinal plants) is kept for a PwBD candidate.',
  },
  {
    post: 'Associate Professor',
    codes: 'ASP-1 to ASP-27',
    level: '13A',
    seats: 27,
    split: '10 / 6 / 5 / 2 / 4',
    age: 47,
    note: '12 backlog (*) and 11 re-advertised (#) seats. ASP-4 and ASP-9 are PwBD.',
  },
  {
    post: 'Assistant Professor',
    codes: 'AP-1 to AP-21',
    level: '10A',
    seats: 21,
    split: '6 / 5 / 4 / 3 / 3',
    age: 40,
    note: '6 backlog and 3 re-advertised seats. AP-10, AP-15 and AP-21 are PwBD.',
  },
];

/** "Preferably below X years as on last date of advertisement": the first birth date that is still below X on 24.12.2026. */
export const AGE_EDGE = [
  { post: 'Assistant Professor', below: 40, bornOnOrAfter: '1986-12-25' },
  { post: 'Associate Professor', below: 47, bornOnOrAfter: '1979-12-25' },
  { post: 'Professor and Comptroller', below: 57, bornOnOrAfter: '1969-12-25' },
];

/** Advt RLBCAU/01/2026, the university's previous regular call, for comparison. */
export const EARLIER = {
  advt: 'RLBCAU/01/2026',
  dated: '2026-01-21',
  onlineFrom: '2026-01-22',
  onlineTo: '2026-02-21',
  hardCopy: '2026-02-28',
  hardCopyTime: '5:00 PM',
  seats: 75,
  posts: 'a Registrar, a Dean, an Assistant Registrar, 29 Associate Professor seats and 43 Assistant Professor seats',
};

export const FAQ = [
  {
    q: 'I sent the online form on 24 December. Is a speed post on 30 December fine?',
    a: 'Only if it is in Jhansi by 31 December. What matters is when the envelope gets there. The notice also says RLBCAU is not to blame if the post is slow or the envelope is lost.',
  },
  {
    q: 'Can I hand over the printout at the RLBCAU office myself?',
    a: 'The notice names only one way: India Post. It also says forms that come any other way will be rejected. So a hand-delivered or courier envelope is at risk.',
  },
  {
    q: 'I want to apply for two subjects. One form or two?',
    a: 'Two. Instruction 2 asks for a separate form, with its own fee, for each post code. That also means two printouts and two envelopes.',
  },
  {
    q: 'I am a woman candidate. Do I pay Rs 1,000?',
    a: 'No. Women do not pay the fee. SC, ST and PwBD candidates pay Rs 500. Others pay Rs 1,000, online only, and it is not refunded.',
  },
  {
    q: 'I work in a state agricultural university. When must my NOC come?',
    a: 'Upload it with the online form and send the original with the printout. Instruction 8 says a NOC sent after the online last date will not be counted.',
  },
  {
    q: 'How will I know if I am called for the interview?',
    a: 'By email only. RLBCAU will not write to people who are not shortlisted. Keep checking your email and the Regular list on rlbcau.ac.in.',
  },
];
