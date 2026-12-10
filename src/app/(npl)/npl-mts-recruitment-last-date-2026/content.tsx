// Data for the CSIR-NPL Multi Tasking Staff page (Advt Rectt./05/2026). Every item comes from the advertisement PDF,
// the 5-page application form, the corrigendum of 1 Dec 2026, or the Technician(1) screening notice of 18 Nov 2026,
// all on nplindia.in.

export const DOCS = {
  advt: 'https://www.nplindia.in/wp-content/uploads/2026/11/advt_MTS_2026.pdf',
  form: 'https://www.nplindia.in/wp-content/uploads/2026/11/application_MTS.pdf',
  corrigendum: 'https://www.nplindia.in/wp-content/uploads/2026/12/Corrigendum.pdf',
  careers: 'https://www.nplindia.in/index.php/recruitments/',
  techAdvt: 'https://www.nplindia.in/wp-content/uploads/2026/05/Gr-II-Advt-2026-English-with-form.pdf',
  techScreening: 'https://www.nplindia.in/wp-content/uploads/2026/11/Notice_Gr.II_Final.pdf',
};

/** Seats on page 1. There is no SC seat. */
export const SEATS = [
  { cat: 'UR (unreserved)', n: 12 },
  { cat: 'OBC (NCL)', n: 6 },
  { cat: 'ST', n: 4 },
  { cat: 'EWS', n: 3 },
];

/** What goes into the envelope: para 5 and para 6 on pages 10–11. */
export const ENVELOPE = [
  'The 5-page form, filled in your own handwriting, in blue ink only.',
  'One colour photo pasted on Part I and signed across. A second photo on Part II, not signed.',
  'Self-attested copies of your 10th certificate (birth date proof) and mark sheets.',
  'Caste, EWS, disability or ex-servicemen certificate, if you claim one, in the formats at the end of the PDF.',
  'A Rs 500 demand draft for "Director, National Physical Laboratory", payable at New Delhi, unless you are exempt. Write your name and the post code "MTS" on the back.',
  'Write "APPLICATION FOR THE POST OF MTS" on the envelope.',
];

/** Written exam, para 4. Each right answer gets 3 marks; each wrong answer loses 1. */
export const EXAM = [
  { part: 'General Intelligence', q: 25 },
  { part: 'Quantitative Aptitude', q: 25 },
  { part: 'General Awareness', q: 50 },
  { part: 'English Language', q: 50 },
];

/** Technician(1), Advt Rectt./02/2026: last date and the screening notice that followed. */
export const TECH = {
  last: '2026-06-30',
  screening: '2026-11-18',
  posts: 20,
  called: 544,
  lateCodeAtLeast: 31,
  overageSc: 19,
};

export const FAQ = [
  {
    q: 'Is it enough if I post the envelope on 23 December?',
    a: 'No. Point d on page 10 counts the day the form arrives at the laboratory, 23.12.2026. Point h adds that late, wrongly addressed or delayed post will not be taken, whatever the reason.',
  },
  {
    q: 'I am SC and 27. Can I still apply?',
    a: 'Not with extra years. All 25 posts are UR, OBC, ST or EWS. Page 6 says SC, ST and OBC get extra years only on posts reserved for them. So an SC applicant must be 25 or under, unless a disability or ex-servicemen rule applies. You still do not pay the fee.',
  },
  {
    q: 'Can I type the form or print my signature?',
    a: 'The form says to fill it in your own handwriting, in blue ink. NPL’s screening notice for the Technician round listed "Scanned Photo/Signature" (R7) and "Photograph not signed" (R8) as reasons to reject.',
  },
  {
    q: 'What if I work for the government already?',
    a: 'Send the form through your office. Its hard copy must reach NPL by 23.12.2026 (page 4, point d). You can also send an advance copy before that date (page 11, point g).',
  },
];
