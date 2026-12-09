// Facts for the BEL Mil Com Senior Assistant Engineer (fixed tenure) page, all from advertisement
// 383/HR/MIL.COM.&NWCS dated 09.12.2026, the ex-servicemen advertisement listed beside it, and the
// jobapply.in/bel2026milcomsae pages, as read on 9 Dec 2026.
import type { AgePost } from '@/components/recruitment/AgeOnCutoff';

export const DOCS = {
  advert: 'https://bel-india.in/wp-content/uploads/2026/12/CS-FTE-Web-Advt-Final.pdf',
  esmAdvert: 'https://bel-india.in/wp-content/uploads/2026/12/Web-Adv-ESM-MilCom-Final.pdf',
  careers: 'https://bel-india.in/job-notifications/',
  portal: 'https://jobapply.in/bel2026milcomsae/',
  schedule: 'https://jobapply.in/bel2026milcomsae/Schedule.aspx',
  clarification: 'https://jobapply.in/bel2026milcomsae/Clarification.htm',
  guide: 'https://jobapply.in/bel2026milcomsae/HowToApply.pdf',
  sbiCollect: 'https://www.onlinesbi.sbi/sbicollect/icollecthome.htm?corpID=14842',
  radarAdvert: 'https://bel-india.in/wp-content/uploads/2026/04/FINAL-AdvertisemntSAE-ExSM-SC-BG-27042026-1.pdf',
  radarExtension: 'https://bel-india.in/wp-content/uploads/2026/05/NOTIFICATION_ESM_ADV_001.pdf',
  delhiAddendum: 'https://bel-india.in/wp-content/uploads/2026/07/addendum-for-last-date-extension.pdf',
  oct2025: 'https://bel-india.in/wp-content/uploads/2025/10/Final-Revised_Web-Advt-MIL-COM.pdf',
};

/** Table 1.0 of the advertisement (page 1). The reservation cell spans all three post codes. */
export const POST_CODES = [
  {
    code: 'IND01',
    posts: 27,
    test: 'Bengaluru, Delhi, Mumbai or Kolkatta',
    interview: 'Bengaluru',
    posting: 'Mumbai, Vizag, Karwar, Kochi, Porbandar, Paradeep, J&K/Ladakh, Chennai, Guwahati, Goa, Delhi, Rajasthan, Lucknow',
  },
  { code: 'PBL01', posts: 4, test: 'Port Blair', interview: 'Port Blair', posting: 'Port Blair' },
  { code: 'LKS01', posts: 2, test: 'Lakshadweep', interview: 'Lakshadweep', posting: 'Lakshadweep' },
];

export const RESERVATION = [
  { cat: 'UR', n: 16 },
  { cat: 'EWS', n: 3 },
  { cat: 'OBC (NCL)', n: 8 },
  { cat: 'SC', n: 4 },
  { cat: 'ST', n: 2 },
];

/** The two Mil Com advertisements on bel-india.in with Last Date to Apply 29-12-2026. */
export const TWO_ADVERTS = [
  { what: 'Who may apply', online: 'B.E./B.Tech holders (ex-servicemen included, fee-free)', paper: 'Serving or retired ex-servicemen only' },
  { what: 'Posts', online: '33, reserved UR/EWS/OBC/SC/ST', paper: '7, all SC (5) or ST (2)' },
  { what: 'Degree', online: 'B.E./B.Tech, Electronics & Communication family', paper: 'Three-year diploma (Electrical accepted too)' },
  { what: 'Experience on 01.12.2026', online: 'At least 1 year after the degree', paper: '15 years in the forces, JCO rank or equivalent at discharge' },
  { what: 'Upper age on 01.12.2026', online: '28 (UR), plus relaxations', paper: '55, relaxation already included' },
  { what: 'Tenure', online: '5 years, extendable by up to 2', paper: '15 years or age 60, reviewed every 5 years' },
  { what: 'How it is sent', online: 'jobapply.in form, closes 23:59', paper: 'Ordinary or Speed Post, to reach Jalahalli by 29.12.2026' },
];

/** Where BEL's own pages for this drive disagree with the seven-page advertisement. */
export const MISMATCHES = [
  {
    item: 'When registration opened',
    advert: '09.12.2026 (page 3 table)',
    other: '25-Nov-2026 on the portal’s Schedule of Selection page',
  },
  {
    item: 'Closing hour',
    advert: 'None; the date 29.12.2026 only',
    other: '23:59 on the landing page; “23:59 PM” on the Schedule page',
  },
  {
    item: 'OBC (NCL) certificate',
    advert: 'Issued on or after 01.12.2025 (clauses 2.1 e and 9.0 o)',
    other: 'Issued on or after 01.11.2025 (guide, page 4)',
  },
  {
    item: 'EWS certificate',
    advert: 'For the year 2025-2026 (clause 2.1 f)',
    other: 'For 2026-27, issued on or after 01.04.2026 (guide, page 4)',
  },
  {
    item: 'Fee breakdown',
    advert: 'Rs. 400 + 18% GST = Rs. 472 (clause 8.0)',
    other: 'Rs. 450 + 18% GST, still totalled as Rs. 472 (guide, page 8)',
  },
  {
    item: 'Query address',
    advert: 'hrmilcom@bel.co.in, 080-2219 5466 (9 AM–4 PM); belbng@jobapply.in for the form',
    other: 'belbng@jobapply.in or pkhrrect@bel.co.in (portal Clarification page)',
  },
];

/** Upper limits from clause 2.1: 28 for UR; OBC +3, SC/ST +5, PwBD +10 on top of the category relaxation. */
export const AGE_POSTS: AgePost[] = [
  {
    name: 'Sr. Asst. Engineer (FT), all three post codes',
    min: 0,
    max: {
      UR: 28,
      EWS: 28,
      OBC: 31,
      SC: 33,
      ST: 33,
      'PwBD-UR': 38,
      'PwBD-OBC': 41,
      'PwBD-SC/ST': 43,
    },
  },
];

/** Uploads named in clause 9.0 (o) and the size limits printed in the portal guide. */
export const UPLOADS = [
  'SSLC/Matriculation certificate as the date-of-birth proof; a birth certificate only if the school certificate lacks the date (clause 2.1 a)',
  'PUC/12th or diploma marks card, every semester’s degree marks card, and the provisional or final degree certificate',
  'A CGPA-to-percentage conversion certificate from the university, where your marks are in CGPA',
  'Experience proof from each employer; without a current-employer certificate, the joining letter, first and last month pay slips and employee ID',
  'A write-up of your roles and responsibilities, which the advertisement calls mandatory',
  'The SBI Collect receipt (JPEG under 250 KB per the guide) if you pay the fee',
];

export const FAQ = [
  {
    q: 'Does the 23:59 limit cover the SBI Collect payment as well as the form?',
    a: 'Yes. The portal’s Schedule of Selection page puts “filling Online Application Form and / or making payment through Online Payment Portal” in the same row, ending 29-Dec-2026 23:59. The payment also has to be reported back on the portal with its SBI Collect reference number before the form is complete.',
  },
  {
    q: 'I am an ex-serviceman with a B.Tech in ECE. Which of the two advertisements is mine?',
    a: 'The online one is open to you if you meet its degree, one-year experience and age rules; clause 8.0 (i) waives the fee for ex-servicemen and clause 2.1 (i) gives age relaxation “as per Government guidelines”. The paper advertisement is written for diploma holders with 15 years’ service who hold Junior Commissioned Officer rank or equivalent at discharge, and its 7 seats are SC or ST.',
  },
  {
    q: 'I already work at BEL on a fixed-tenure or trainee contract. Can I apply?',
    a: 'Clause 9.0 (a) reads: “Internal candidates of BEL are not eligible to apply.” The advertisement does not define the term further.',
  },
  {
    q: 'Do Port Blair and Lakshadweep applicants travel to the mainland for the test?',
    a: 'No. Table 1.0 puts both the written test and the interview for PBL01 in Port Blair and for LKS01 in Lakshadweep. Only IND01 applicants choose among four written-test cities and are interviewed in Bengaluru.',
  },
  {
    q: 'Will BEL pay my fare to the written test?',
    a: 'Clause 9.0 (e) says no reimbursement for the written test. Those called to the interview get AC Chair Car or III-tier AC train fare both ways by the shortest route, from the correspondence address in the form or the actual starting point, whichever is nearer.',
  },
];
