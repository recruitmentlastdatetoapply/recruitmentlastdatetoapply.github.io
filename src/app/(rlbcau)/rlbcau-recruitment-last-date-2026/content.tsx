// Date facts for the RLBCAU Jhansi Advt RLBCAU/09/2026 page (dated 17.11.2026). Only last-date content lives here.
// Online from 18.11.2026, 10:00 AM to 24.12.2026, 05:00 PM; the signed printout must reach the Registrar by
// 31.12.2026 through India Post (no time printed). Read from the 31-page advertisement, the "Regular" recruitment
// list on rlbcau.ac.in (checked 14 and 15 Dec 2026), and Advt RLBCAU/01/2026 for comparison.

export const DOCS = {
  advt: 'https://rlbcau.ac.in/wp-content/uploads/2026/11/Advt_09_26.pdf',
  short: 'https://rlbcau.ac.in/wp-content/uploads/2026/11/SVNT.pdf',
  list: 'https://rlbcau.ac.in/recruitment/regular/',
  teaching: 'https://rlbcaurec.samarth.edu.in/',
  earlier: 'https://rlbcau.ac.in/wp-content/uploads/2026/01/RLBCAU_01_2026.pdf',
};

export const OPENS = '2026-11-18';
export const PRINTOUT_BY = '2026-12-31';

/**
 * Instruction 11 fixes age "as on last date of advertisement", but the advertisement prints two last dates.
 * "Preferably below X" on a date D means born after D minus X years: the first birth date that still fits.
 */
export const AGE_EDGE = [
  { post: 'Assistant Professor', below: 40, if24: '1986-12-25', if31: '1987-01-01' },
  { post: 'Associate Professor', below: 47, if24: '1979-12-25', if31: '1980-01-01' },
  { post: 'Professor and Comptroller', below: 57, if24: '1969-12-25', if31: '1970-01-01' },
];

/** Advt RLBCAU/01/2026 against Advt RLBCAU/09/2026, date rows only (page 1 of each notice). */
export const COMPARE = [
  { what: 'Online form opened', jan: '22 Jan 2026', dec: '18 Nov 2026, 10 AM' },
  { what: 'Online form closed', jan: '21 Feb 2026, 5 PM', dec: '24 Dec 2026, 5 PM' },
  { what: 'Days the form was open', jan: '30', dec: '36' },
  { what: 'Printout had to reach by', jan: '28 Feb 2026, till 5 PM', dec: '31 Dec 2026, no time printed' },
  { what: 'Days for the post', jan: '7', dec: '7' },
];

export const FAQ = [
  {
    q: 'I post the printout by speed post on 30 December. Is that in time?',
    a: 'Only if it is in Jhansi by 31 December. What counts is when the envelope gets there. The notice also says RLBCAU is not to blame if the post is slow or the envelope is lost.',
  },
  {
    q: 'Can I hand over the printout at the RLBCAU office on 31 December?',
    a: 'The notice names only one way: India Post. It also says forms that come any other way will be rejected. So a hand-delivered or courier envelope is at risk.',
  },
  {
    q: 'I applied for two post codes. Do both envelopes have the same date?',
    a: 'Yes. Each post code needs its own form and its own envelope. Both must reach by 31 December, each with its own code on the cover.',
  },
  {
    q: 'Can I correct my online form after 24 December?',
    a: 'The notice does not offer any edit window. Check every entry before you submit, and well before 5 PM on 24 December.',
  },
  {
    q: 'My NOC from my employer will come late. What then?',
    a: 'Instruction 8 says a NOC or forwarded form sent after the online last date will be rejected. Ask your office to send it this week.',
  },
  {
    q: 'Does Christmas give me an extra day for the printout?',
    a: 'No. The notice gives no extra day for holidays. Christmas and a Sunday fall in the 7-day gap, so post the envelope as soon as you can.',
  },
  {
    q: 'Will RLBCAU extend the last date?',
    a: 'Nothing on the site says so. Any change will be posted only on rlbcau.ac.in, says the notice. Check the Regular list before you plan around a later date.',
  },
];
