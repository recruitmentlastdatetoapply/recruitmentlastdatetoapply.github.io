// Data for the AIESL Aviation Technician (Northern Region) page. Every item comes from the 13-page notice dated
// 2 Dec 2026, the AIESL careers table, or the February 2024 Northern Region notice in the archive tab.

export const DOCS = {
  notice: 'https://aiesl.in/public/storage/careers/documents/1796303332_6b1169e465dd5.pdf',
  careers: 'https://aiesl.in/careers',
  formB1B2: 'https://forms.gle/zkb9PzD7Lf56Eipt7',
  formAncillary: 'https://forms.gle/jh1PhKzgnLZtkTMN6',
  formDefence: 'https://forms.gle/RtNWofaqcGN8hwdx8',
  notice2024: 'https://aiesl.in/public/storage/careers/documents/1XQZ5OXAnTFCbRr7XZHDmr0OkTvWuqFbvaCfAbqH.pdf',
};

/** The three Google Forms on page 5, in the notice's order. */
export const FORMS = [
  {
    n: 1,
    who: 'B1 or B2 applicants, at junior or experienced level.',
    href: DOCS.formB1B2,
    short: 'forms.gle/zkb9PzD7Lf56Eipt7',
  },
  {
    n: 2,
    who: 'Ancillary trade applicants: the 5 sheet-metal seats.',
    href: DOCS.formAncillary,
    short: 'forms.gle/jh1PhKzgnLZtkTMN6',
  },
  {
    n: 3,
    who: 'People who retired from the armed forces, in any trade.',
    href: DOCS.formDefence,
    short: 'forms.gle/RtNWofaqcGN8hwdx8',
  },
];

/** Seats on page 4. */
export const SEATS = [
  { stream: 'B1', count: 27 },
  { stream: 'B2', count: 28 },
  { stream: 'Ancillary (sheet metal)', count: 5 },
];

/** Entry levels, from the eligibility table (pages 1–3), age limits and pay scales (pages 4–5). */
export const LEVELS = [
  {
    name: 'Junior Aviation Technician (grade M0)',
    need: 'At least 1 year of hands-on aircraft maintenance in your trade. For sheet metal, 2 years in any industry also works.',
    age: 'Up to 30 (General, EWS), 33 (OBC), 35 (SC, ST).',
    pay: 'Rs 15,000 a month for the first 6 months. Then basic pay starts at Rs 17,000 and rises in steps of Rs 750 up to Rs 22,250 (scale M0).',
    test: 'Written exam, then interview. Sheet metal adds a skill test.',
  },
  {
    name: 'Aviation Technician (M1) or higher',
    need: '2 years or more of hands-on aircraft maintenance in your trade.',
    age: 'Up to 35 (General, EWS), 38 (OBC), 40 (SC, ST).',
    pay: 'The committee picks your grade from your experience. At M1, basic pay starts at Rs 22,000 and can reach Rs 30,690.',
    test: 'Interview only. Sheet metal: skill test and interview.',
  },
  {
    name: 'Retired defence personnel',
    need: 'Grade by service: 10 years in defence with 4 in aircraft work gives M1, 15 with 7 gives M2, 20 with 10 gives M3.',
    age: 'Up to 45, for every category.',
    pay: 'Basic pay at M2 runs from Rs 30,000 to Rs 40,560. At M3 it runs from Rs 34,000 to Rs 45,000.',
    test: 'Papers checked, then interview.',
  },
];

/** What counts as experience, notes 1–4 under the table on page 3. */
export const EXPERIENCE_RULES = [
  'It must be real hands-on work on aircraft, engines, APUs or parts, at an airline or a Part 145 repair shop.',
  'A finished NAPS or NATS apprenticeship at an airline or repair shop counts.',
  'Quality, planning or logistics jobs do not count.',
  'Time spent inside your diploma or AME course does not count. The years must come after it.',
];

/** February 2024 notice (AIESL/NR/HR/62) against this one. */
export const THEN_NOW = [
  { what: 'Seats', then: '100 (B1 67, B2 23, ancillary 10)', now: '60 (B1 27, B2 28, sheet metal 5)' },
  { what: 'Pay when you join', then: 'Rs 28,000 a month', now: 'Juniors: Rs 15,000 stipend for 6 months' },
  { what: 'Top age, General', then: '35 for everyone', now: '30 for juniors, 35 for experienced' },
  { what: 'Fee goes to', then: 'SBI, Parliament Street', now: 'HDFC Bank, Noida' },
  { what: 'Tests', then: 'Skill or trade test and interview', now: 'Juniors also sit a written exam' },
];

export const FAQ = [
  {
    q: 'Is there a closing hour on 18 December?',
    a: 'No. Page 5 gives the AIESL Aviation Technician recruitment last date as Friday 18 December 2026, with no hour. A Google Form can be switched off by its owner at any moment, so do not leave it to the evening.',
  },
  {
    q: 'Do I need a Gmail account to apply?',
    a: 'When we opened the three links on 9 December, each one went to a Google sign-in page first. So keep a Google account ready. The notice itself does not mention this.',
  },
  {
    q: 'Will AIESL give me a room in Delhi?',
    a: 'No. Condition 13 says you must find your own housing where you are posted.',
  },
  {
    q: 'Can the written exam be dropped?',
    a: 'Maybe. Note 5 on page 3 lets the management skip the written exam if few people apply. You will hear by email or phone.',
  },
  {
    q: 'Who gets bus or train fare back for the test?',
    a: 'SC and ST applicants who live more than 80 km from the venue and do not work for the government or a PSU. You get second-class fare both ways. Fill the form on page 11 and bring your tickets, caste certificate and a cancelled cheque.',
  },
];
