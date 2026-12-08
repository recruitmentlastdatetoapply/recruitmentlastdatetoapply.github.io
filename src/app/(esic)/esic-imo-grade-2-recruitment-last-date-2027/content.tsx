// Data for the ESIC IMO Gr.-II (CMSE-2025, PRATIBHA Setu) page. Sources, read on 8 Dec 2026 from esic.gov.in:
// the 26-page advertisement signed 03.12.2026, the 44-page "Details of candidates of CMSE 2025" printout posted with
// it, and from the previous round the January 2026 advertisement (CMSE-2024), its 606-name list and the
// dossier-verification notice of 25.08.2026.
import type { AgePost } from '@/components/recruitment/AgeOnCutoff';
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const F = 'https://esic.gov.in/attachments/recruitmentfile';

export const DOCS = {
  advert: `${F}/Advertisement_for_Recruitment_of_Insurance_Medical_Officers_Grade_II_IMO_Gr_II_in_ESI_Corporation_quot_and_quot_Details_of_candidates_of_Combined_Medical_Services_Examination_2025_on_the_PRATIBHA_Setu_portal_of_UPSC_1796709134.pdf`,
  list: `${F}/Details_of_candidates_of_CMSE_2025_of_UPSC_1796709134.pdf`,
  page: 'https://esic.gov.in/recruitments',
  janAdvert: `${F}/Advertisement_for_Recruitment_of_Insurance_Medical_Officers_Grade_II_IMO_Gr_II_in_ESI_Corporation_English_1768300965.pdf`,
  janList: `${F}/Details_of_candidates_of_Combined_Medical_Services_Examination_2024_on_the_PRATIBHA_Setu_portal_of_UPSC_English_1768300965.pdf`,
  janDv: `${F}/Schedule_of_Dossier_Verification_for_Recruitment_to_the_post_of_Insurance_Medical_Officer_IMO_Grade_II_in_ESIC_through_CMSE_2024_from_Pratibha_Setu_Portal_of_UPSC_1787646241.pdf`,
};

// Page 1 table: [current, backlog marked *].
export const SEATS: { cat: string; fresh: number; backlog: number }[] = [
  { cat: 'SC', fresh: 81, backlog: 48 },
  { cat: 'ST', fresh: 49, backlog: 38 },
  { cat: 'OBC', fresh: 90, backlog: 53 },
  { cat: 'EWS', fresh: 74, backlog: 0 },
  { cat: 'UR', fresh: 438, backlog: 0 },
];
export const PWBD = { catC: 26, catD: 56 };

// ESIC's printout of the PRATIBHA Setu list: footer and first/last rows (no names used).
export const LIST = { names: 764, printed: '2 Dec 2026, 1:05 PM', top: '97.983', bottom: '95.769' };

// The January 2026 round, from its own papers.
export const JAN = {
  advert: '2026-01-13',
  close: '2026-02-17',
  farClose: '2026-02-24',
  seats: 225,
  names: 606,
  selectList: '2026-06-25',
  dvFrom: '2026-09-07',
  dvTo: '2026-09-10',
  dvCalled: 102,
};

export const AGE_POSTS: AgePost[] = [
  {
    name: 'IMO Gr.-II',
    min: 0,
    max: { UR: 35, EWS: 35, OBC: 38, SC: 40, ST: 40, 'PwBD-UR': 45, 'PwBD-OBC': 48, 'PwBD-SC/ST': 50 },
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2027-02-01',
    label: 'The envelope that must be in ESIC HQ by Mon 1 Feb',
    items: [
      { id: 'imo27-name', text: 'Your name checked against the CMSE-2025 list ESIC posted (and on PRATIBHA Setu, which counts as on 01.02.2027)' },
      { id: 'imo27-consent', text: 'Consent line signed, with “2025” written in the blank the form leaves after “CMSE”' },
      { id: 'imo27-fields', text: 'Items 19 and 20 filled: UPSC roll number and final marks in CMSE 2025' },
      { id: 'imo27-photo', text: 'Recent photo, self-attested, pasted (not stapled) on page 1 of the form' },
      { id: 'imo27-docs', text: 'Self-attested copies: Class 10 certificate showing DOB, MBBS degree with every year’s marksheets, and caste/EWS/PwBD certificates if claimed' },
      { id: 'imo27-reg', text: 'Item 18: NMC or state medical council registration number and date for MBBS (and any PG degree)' },
      { id: 'imo27-govt', text: 'Government or ESIC employee: declaration that your office knows you applied (NOC comes at document verification)' },
      { id: 'imo27-cover', text: 'Cover marked “Application for the post of IMO Gr. II in ESIC”, sent by Speed Post early enough to reach Panchdeep Bhawan' },
    ],
  },
];

export const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I cleared CMSE-2025 but my name is not on ESIC’s list. Can I still apply?',
    a: 'The advertisement says applications from anyone not on the CMSE-2025 PRATIBHA Setu list as on 01.02.2027 will be summarily rejected. The list counts as on the closing date, so if you have since opted in on the portal, check that you appear there before posting.',
  },
  {
    q: 'Can I email the form or use a private courier?',
    a: 'Email is expressly refused. The notice asks for Speed Post to reach the Joint Director (Recruitment) by 01.02.2027 and says ESIC is not responsible for postal delays; it says nothing either way about couriers or hand delivery.',
  },
  {
    q: 'My internship ends in March 2027. Am I eligible?',
    a: 'Yes, you may apply. Clause C(2) only requires the compulsory rotating internship to be complete before appointment, if you are selected.',
  },
  {
    q: 'Why does the form ask for my CMSE marks if UPSC is sharing them?',
    a: 'ESIC ranks applicants purely on CMSE-2025 marks (clause E(c)) and asks you to state them (item 20); UPSC shares the official figure only if you sign the consent. Without that consent the application is rejected.',
  },
];
