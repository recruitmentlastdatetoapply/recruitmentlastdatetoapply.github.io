// Data for the ECHS Bhubaneswar page: Station HQ (ECHS Cell) Bhubaneswar employment notice, 3-page scan uploaded to
// echs.gov.in on 14 Dec 2026 (page 3 is the Sunday Times of India, Bhubaneswar clipping of 29 Nov 2026). Ages and ESM
// shares come from the ECHS application form's Appendix A/B, because the notice prints none.

export const DOCS = {
  advt: 'https://www.echs.gov.in/assets/advertisement/Advt%20of%20bhuvneswar.pdf',
  page: 'https://www.echs.gov.in/advertisement.php',
  form: 'https://www.echs.gov.in/assets/policy/applicationform.pdf',
  gopalpur: 'https://www.echs.gov.in/assets/advertisement/Delagation%20of%20Power%20Emp%20-IHQ_removed.pdf',
  chilka: 'https://www.echs.gov.in/assets/advertisement/Bhubaneswar%20FWD%20OF%20ADV%20FOR%20MO%20ANG.pdf',
};

export const ADDRESS = [
  'The Administrative Commandant',
  'Station Headquarters, Bhubaneswar',
  'Unit-04, Bidyut Marg',
  'Bhubaneswar-751001',
];

/**
 * Posts from pages 1-2 of the notice. "age" is the "for employment" limit in the ECHS form's Appendix A/B
 * (null where the appendix prints none or does not list the post); "esm" is the appendix's ex-servicemen share.
 */
export const POSTS: {
  post: string;
  seats: number;
  at: string;
  pay: number;
  need: string;
  age: number | null;
  esm: string | null;
}[] = [
  {
    post: 'Officer in Charge',
    seats: 1,
    at: 'BBSR',
    pay: 95000,
    need: 'Graduate, 5 years in health care',
    age: 63,
    esm: '100%',
  },
  {
    post: 'Medical Officer',
    seats: 3,
    at: 'BBSR',
    pay: 95000,
    need: 'MBBS, 3 years after internship',
    age: 66,
    esm: '60%',
  },
  {
    post: 'Medical Specialist',
    seats: 2,
    at: 'BBSR',
    pay: 130000,
    need: 'MD/MS/DNB, 3 years after PG',
    age: 68,
    esm: '60%',
  },
  { post: 'Gynecologist', seats: 1, at: 'BBSR', pay: 130000, need: 'MD/MS/DNB, 3 years after PG', age: 68, esm: '60%' },
  { post: 'Dental Officer', seats: 2, at: 'BBSR', pay: 95000, need: 'BDS, 5 years', age: 63, esm: '60%' },
  {
    post: 'Radiologist',
    seats: 1,
    at: 'BBSR',
    pay: 130000,
    need: 'PG in radiology, 3 years after PG',
    age: 68,
    esm: '60%',
  },
  {
    post: 'Pharmacist',
    seats: 2,
    at: 'BBSR',
    pay: 36500,
    need: 'B Pharm, or 10+2 PCB + D Pharm and 3 years',
    age: 56,
    esm: '70%',
  },
  {
    post: 'Lab Asst',
    seats: 1,
    at: 'BBSR',
    pay: 36500,
    need: 'DMLT / Class I Lab Tech (Armed Forces)',
    age: 56,
    esm: '70%',
  },
  {
    post: 'Lab Tech',
    seats: 1,
    at: 'BBSR',
    pay: 36500,
    need: 'B.Sc MLT, or 10+2 + DMLT and 3 years',
    age: 56,
    esm: '70%',
  },
  {
    post: 'Dental Assistant/Technician/Hygienist',
    seats: 1,
    at: 'BBSR',
    pay: 36500,
    need: 'Dental hygienist diploma, 5 years in a dental lab',
    age: 56,
    esm: '70%',
  },
  {
    post: 'Nursing Asst',
    seats: 3,
    at: 'BBSR',
    pay: 36500,
    need: 'GNM / Class I Nursing Asst, 5 years',
    age: 56,
    esm: '70%',
  },
  {
    post: 'Clerk',
    seats: 1,
    at: 'BBSR',
    pay: 29200,
    need: 'Graduate / Class I Clerical, 5 years',
    age: null,
    esm: '70%',
  },
  {
    post: 'Clerk',
    seats: 1,
    at: 'MH Gopalpur',
    pay: 21800,
    need: 'Graduate / Class I Clerical, 5 years',
    age: null,
    esm: '70%',
  },
  {
    post: 'Female Attendant',
    seats: 1,
    at: 'BBSR',
    pay: 21800,
    need: 'Literate, 5 years in a health institution',
    age: 53,
    esm: '70%',
  },
  { post: 'Safaiwala', seats: 1, at: 'BBSR', pay: 21800, need: 'Literate, 5 years', age: 53, esm: '70%' },
  {
    post: 'DEO',
    seats: 1,
    at: 'BBSR',
    pay: 29200,
    need: 'Graduate / Class I Clerical, 5 years',
    age: null,
    esm: '70%',
  },
  { post: 'Peon', seats: 1, at: 'BBSR', pay: 21800, need: 'Class 8 / GD trade, 5 years', age: 53, esm: '70%' },
  {
    post: 'Information Technology Network Technical',
    seats: 1,
    at: 'BBSR',
    pay: 36500,
    need: 'IT networking diploma, 2 years',
    age: null,
    esm: null,
  },
];

/** Earlier rows in the same BHUBANESWAR group on echs.gov.in (notice date vs the date the row shows). */
export const EARLIER = [
  {
    station: 'Stn HQ Gopalpur (PC Brahmapur, Bhawanipatna)',
    notice: '2026-07-29',
    row: '2026-07-29',
    href: 'gopalpur',
  },
  { station: 'Stn HQ ECHS Chilka (PC Angul)', notice: '2026-07-03', row: '2026-07-03', href: 'chilka' },
] as const;

export const FAQ = [
  {
    q: 'The ECHS website says 30 Dec 2026. Can my envelope reach Bhubaneswar on the 30th?',
    a: 'Not safely. The form must arrive "by 29 Dec 2026". Anything that comes "on or after 30 Dec 2026" is refused, by para 3. The website row is one day off from the notice it links to.',
  },
  {
    q: 'I am not an ex-serviceman. Can I still apply?',
    a: 'Yes. Para 1 gives civilians an 11-month contract, against two years for ex-servicemen. But the form’s appendix keeps 60% to 100% of these seats for ex-servicemen, so most seats go to them first.',
  },
  {
    q: 'The notice mentions ECHS PC Cuttack. Which seats are in Cuttack?',
    a: 'None that the table shows. Para 1 names both Bhubaneswar and Cuttack. But every seat says BBSR, except one Clerk at MH Gopalpur. Ask the ECHS Cell at 0674-2392011 if you want Cuttack.',
  },
  {
    q: 'Which application form do I use?',
    a: 'Para 3 says "as per format given at our website". On echs.gov.in that is "Download Application Form", a 9-page PDF. It includes a medical fitness certificate that a doctor signs and a senior medical officer countersigns.',
  },
];
