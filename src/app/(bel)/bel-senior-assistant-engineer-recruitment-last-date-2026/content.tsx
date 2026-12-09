// Facts for the BEL Mil Com Senior Assistant Engineer (fixed tenure) page, all from advertisement
// 383/HR/MIL.COM.&NWCS dated 09.12.2026, the ex-servicemen advertisement listed beside it, and the
// jobapply.in/bel2026milcomsae pages, as read on 9 Dec 2026. Wording kept plain on purpose.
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

/** Table 1.0 of the advertisement (page 1). The reservation cell covers all three post codes together. */
export const POST_CODES = [
  {
    code: 'IND01',
    posts: 27,
    test: 'Bengaluru, Delhi, Mumbai or Kolkata',
    interview: 'Bengaluru',
    posting:
      'Mumbai, Vizag, Karwar, Kochi, Porbandar, Paradeep, J&K/Ladakh, Chennai, Guwahati, Goa, Delhi, Rajasthan, Lucknow',
  },
  { code: 'PBL01', posts: 4, test: 'Port Blair', interview: 'Port Blair', posting: 'Port Blair' },
  { code: 'LKS01', posts: 2, test: 'Lakshadweep', interview: 'Lakshadweep', posting: 'Lakshadweep' },
];

export const RESERVATION = [
  { cat: 'General (UR)', n: 16 },
  { cat: 'EWS', n: 3 },
  { cat: 'OBC', n: 8 },
  { cat: 'SC', n: 4 },
  { cat: 'ST', n: 2 },
];

/** The two Mil Com notices on bel-india.in that both show Last Date to Apply 29-12-2026. */
export const TWO_ADVERTS = [
  {
    what: 'Who can apply',
    online: 'Engineering graduates (ex-servicemen too, with no fee)',
    paper: 'Only ex-servicemen',
  },
  { what: 'Number of jobs', online: '33', paper: '7 (5 for SC, 2 for ST)' },
  {
    what: 'Study needed',
    online: 'B.E. or B.Tech in Electronics & Communication or a close branch',
    paper: 'A 3-year diploma (Electrical also allowed)',
  },
  {
    what: 'Work experience by 1 Dec 2026',
    online: '1 year after the degree',
    paper: '15 years in the Army, Navy or Air Force, leaving as a JCO or equal rank',
  },
  { what: 'Age limit on 1 Dec 2026', online: '28 for General, more for other groups', paper: '55' },
  { what: 'Length of the job', online: '5 years, can be stretched by 2 more', paper: '15 years or until age 60' },
  {
    what: 'How to apply',
    online: 'Online form at jobapply.in, closes 11:59 PM',
    paper: 'Post a printed form so it reaches Bengaluru by 29 Dec',
  },
];

/** Where BEL's own web pages for this job say something different from the 7-page advertisement. */
export const MISMATCHES = [
  {
    item: 'Start date',
    advert: 'Applications start 9 Dec 2026',
    other: 'The schedule page says 25 Nov 2026',
  },
  {
    item: 'Closing time',
    advert: 'Gives only the date, 29 Dec 2026, with no time',
    other: 'The form page says 23:59 (11:59 PM)',
  },
  {
    item: 'OBC certificate',
    advert: 'Must be dated 1 Dec 2025 or later',
    other: 'The help guide says 1 Nov 2025 or later',
  },
  {
    item: 'EWS certificate',
    advert: 'For the year 2025-26',
    other: 'The help guide says 2026-27, dated 1 Apr 2026 or later',
  },
  {
    item: 'Fee maths',
    advert: 'Rs 400 + 18% GST = Rs 472',
    other: 'The help guide says Rs 450 + 18% GST, but still writes Rs 472',
  },
  {
    item: 'Email for questions',
    advert: 'hrmilcom@bel.co.in (phone 080-2219 5466, 9 AM to 4 PM)',
    other: 'The help page lists pkhrrect@bel.co.in',
  },
];

/** Upper age from clause 2.1: 28 for General; OBC +3, SC/ST +5, disability +10 on top. */
export const AGE_POSTS: AgePost[] = [
  {
    name: 'Senior Assistant Engineer, all 33 jobs',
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

/** Files clause 9.0 (o) says you must upload, plus the size limits from the portal's help guide. */
export const UPLOADS = [
  'Class 10 certificate, to prove your date of birth',
  'Class 12 or diploma marks card, all semester marks cards of your degree, and your degree certificate',
  'A certificate from your university showing how it turns CGPA into a percentage, if your marks are in CGPA',
  'Proof of every job you have done; if you have no letter from your current employer, upload your joining letter, first and latest pay slips and staff ID card',
  'A short write-up of what you do at work; BEL says this is a must',
  'The fee receipt from SBI Collect (a JPEG under 250 KB), if you paid a fee',
];

export const FAQ = [
  {
    q: 'Does the BEL Senior Assistant Engineer last date of 29 December also apply to paying the fee?',
    a: 'Yes. The schedule page on jobapply.in puts the form and the fee payment in the same line, and both end at 23:59 on 29 December 2026. After paying on SBI Collect you still have to type the payment number into the form.',
  },
  {
    q: 'I left the Army and I have a B.Tech in ECE. Which notice should I use?',
    a: 'You can use the online one if you meet its degree, experience and age rules. Ex-servicemen pay no fee there (clause 8.0) and get an age relaxation under government rules (clause 2.1). The paper notice is for diploma holders with 15 years of service who left as a Junior Commissioned Officer or equal rank, and all 7 of its jobs are for SC or ST candidates.',
  },
  {
    q: 'I already work at BEL on a contract. Can I apply?',
    a: 'Clause 9.0 (a) says “Internal candidates of BEL are not eligible to apply.” It does not say whether contract or trainee staff count as internal, so ask BEL at hrmilcom@bel.co.in before you apply.',
  },
  {
    q: 'Do Port Blair and Lakshadweep applicants have to travel to the mainland?',
    a: 'No. The written test and the interview for PBL01 are in Port Blair, and for LKS01 they are in Lakshadweep. Only IND01 applicants pick one of four test cities and then go to Bengaluru for the interview.',
  },
  {
    q: 'Will BEL pay my train fare?',
    a: 'Not for the written test. If you are called for the interview, BEL pays an AC Chair Car or 3-tier AC train ticket both ways by the shortest route (clause 9.0 (e)).',
  },
];
