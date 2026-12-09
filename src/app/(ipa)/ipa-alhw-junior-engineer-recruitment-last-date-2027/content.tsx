// Facts for the IPA / ALHW Junior Engineer (Civil, Mechanical) page: advertisement 2026/ALHW/01 dated 27.11.2026,
// IPA's listing and job page, the jobapply.in/IPA2026ALHW landing page, schedule, guide and FAQ, and IPA's
// Chennai Port drive IPA/ChPA/2026/01 for comparison, all read on 9 Dec 2026.
import type { AgePost } from '@/components/recruitment/AgeOnCutoff';

export const DOCS = {
  advert: 'https://ipa.org.in/upload/media/media-2026112810443561743639.pdf',
  jobPage: 'https://ipa.org.in/recruitment-view/87/je-civil-20-posts-je-mechanical-08-posts',
  listing: 'https://ipa.org.in/career-opening',
  archive: 'https://ipa.org.in/career-archives',
  portal: 'https://jobapply.in/IPA2026ALHW/',
  schedule: 'https://jobapply.in/IPA2026ALHW/Schedule.htm',
  guide: 'https://jobapply.in/IPA2026ALHW/HowToApply.pdf',
  faq: 'https://jobapply.in/IPA2026ALHW/FAQ.pdf',
  chpaPage: 'https://ipa.org.in/recruitment-view/79/executive-level-posts',
  chpaAdvert: 'https://ipa.org.in/upload/media/media-2026052316264993577930.pdf',
  chpaChange: 'https://ipa.org.in/upload/media/media-2026052316275545424168.pdf',
};

/** Vacancy table, page 1 of the advertisement. */
export const SEATS = [
  { cat: 'UR', civil: 8, mech: 3 },
  { cat: 'OBC', civil: 5, mech: 2 },
  { cat: 'SC', civil: 3, mech: 1 },
  { cat: 'ST', civil: 2, mech: 1 },
  { cat: 'EWS', civil: 2, mech: 1 },
];

/** The same fee question answered by three IPA documents for this one drive. */
export const FEES = [
  { who: 'General (UR)', advert: 'Rs 400', guide: 'Rs 400', faq: 'Rs 400' },
  { who: 'OBC and EWS', advert: 'Rs 300', guide: 'Rs 300', faq: 'Rs 300' },
  { who: 'SC, ST and women', advert: 'No fee', guide: 'Rs 200', faq: 'Rs 200' },
  { who: 'PwBD', advert: 'No fee', guide: 'No fee', faq: 'No fee' },
  { who: 'Ex-servicemen', advert: 'Not mentioned', guide: 'No fee', faq: 'Same as own category' },
];

/** Computer Based Test, paragraph 5 of the advertisement. */
export const CBT = [
  { part: 'Technical (Civil or Mechanical)', marks: 50 },
  { part: 'Reasoning', marks: 15 },
  { part: 'Quantitative Aptitude', marks: 15 },
  { part: 'General Awareness', marks: 10 },
  { part: 'English Language', marks: 10 },
];

export const CENTRES = [
  'New Delhi',
  'Mumbai',
  'Chennai',
  'Kochi',
  'Bengaluru',
  'Hyderabad',
  'Kolkata',
  'Madurai',
  'Sri Vijaya Puram (Port Blair)',
  'Kavaratti',
];

/** Paragraph 3: 30 years; SC/ST +5, OBC +3, PwBD +10 (+15 SC/ST, +13 OBC). EWS gets none. */
export const AGE_POSTS: AgePost[] = [
  {
    name: 'Junior Engineer, Civil or Mechanical',
    min: 0,
    max: { UR: 30, EWS: 30, OBC: 33, SC: 35, ST: 35, 'PwBD-UR': 40, 'PwBD-OBC': 43, 'PwBD-SC/ST': 45 },
  },
];

/** IPA's previous drive run on a jobapply.in portal with a Computer Based Test. */
export const CHENNAI = {
  advt: 'IPA/ChPA/2026/01',
  posts: 12,
  opened: '2026-02-26',
  closed: '2026-03-19',
  extendedTo: '2026-04-18',
  cbt: '2026-05-10',
};

export const FAQ = [
  {
    q: 'If IPA moves the IPA ALHW Junior Engineer last date, will my age date move too?',
    a: 'The notice does not say. In IPA’s Chennai Port hiring of 2026, the closing date moved from 19 March to 18 April, but the date for checking eligibility stayed at 19 March. Read any date-change notice for this job carefully to see which date it changes.',
  },
  {
    q: 'Can I apply for both JE Civil and JE Mechanical?',
    a: 'IPA’s FAQ (Q7) says a candidate may apply for more than one post but must pay a separate fee for each application. Each post still needs its own diploma or degree branch.',
  },
  {
    q: 'I have a B.Tech in Civil, not a diploma. Is that enough for JE Civil?',
    a: 'Yes. Page 2 accepts B.E./B.Tech or M.E./M.Tech in the same branch as the diploma. The degree earns no extra marks or weight in selection.',
  },
  {
    q: 'What size should my photo and documents be?',
    a: 'The form guide wants a photo taken in the last 3 weeks and a signature in black ink. Each must be a JPG of up to 50 KB. Every document must be a PDF file of 300 KB or smaller.',
  },
  {
    q: 'Will I be posted in Port Blair only?',
    a: 'No. Page 1 says selected engineers can be posted on any island or field location in the Andaman & Nicobar Islands or Lakshadweep. ALHW’s headquarters is in Sri Vijaya Puram (Port Blair).',
  },
];
