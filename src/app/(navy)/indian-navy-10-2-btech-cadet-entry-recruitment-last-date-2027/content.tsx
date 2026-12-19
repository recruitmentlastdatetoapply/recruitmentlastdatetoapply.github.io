// Facts for the Indian Navy 10+2 (B.Tech) Cadet Entry, course commencing July 2027. One-page advertisement on
// joinindiannavy.gov.in (file dated 15.12.2026): Date of Opening 18 Dec 2026, Last Date for Online Application 11 Jan
// 2027, no hour printed. Compared with the Jan 2027 course advertisement on the same site (window 29 May to 18 Jun
// 2026, "extended upto 29 Jun 26" in the site's events list).
import type { BirthWindow } from '@/components/recruitment/BirthWindowCheck';

export const DOCS = {
  advert: 'https://www.joinindiannavy.gov.in/files/10+2_B.Tech_Jul_27_Notification.pdf',
  procedure: 'https://www.joinindiannavy.gov.in/files/Procedure_10+2_B.Tech_cadet_entry_application.pdf',
  home: 'https://www.joinindiannavy.gov.in/',
  login: 'https://www.joinindiannavy.gov.in/account/login',
  advertJan27: 'https://www.joinindiannavy.gov.in/files/Advertisement_10+2_B.Tech_Jan_27.pdf',
  extensionJan27:
    'https://www.joinindiannavy.gov.in/en/event/online-application-window-for-10-2-b-tech-cadet-entry-for-jan-27-course-is-extended-upto-29-jun-26-login-to-apply-closed.html',
  extensionSscJun27:
    'https://www.joinindiannavy.gov.in/en/event/online-application-window-for-ssc-various-entries-jun-27-course-is-extended-upto-03-aug-26-login-to-apply-closed.html',
};

/** Para 2: one birth window for both branches. */
export const BIRTH: BirthWindow[] = [
  {
    label: 'Mechanical Engineering or Electronics & Communication Engineering',
    from: '2008-01-02',
    to: '2010-07-01',
    note: 'Unmarried men and women; 70% in PCM and 50% in English (Class X or XII).',
  },
];

export const SEATS = { ME: 30, ECE: 30, womenMax: 8 };

/** The Jan 2027 course, from its own advertisement and the site's events list. */
export const JAN27 = {
  opened: '2026-05-29',
  lastDate: '2026-06-18',
  extendedTo: '2026-06-29',
  bornFrom: '2007-07-02',
  bornTo: '2010-01-01',
};

/** Line-by-line differences between the two advertisements. */
export const DIFFS = [
  { what: 'Branch choice', jan: '"give their preference"', jul: '"choose one option"' },
  { what: 'SSB cut-off', jan: 'One cut-off', jul: 'Separate cut-offs for ME and ECE' },
  {
    what: 'Naval Architecture',
    jan: '7 cadets streamed to NCW Kochi',
    jul: 'Not mentioned',
  },
  { what: 'JEE score card in the upload list', jan: 'Listed', jul: 'Not listed' },
];

export const FAQ = [
  {
    q: 'I took JEE (Main) in 2025, not 2026. Can I apply for the July 2027 course?',
    a: 'No. Para 4 opens the entry only to those who appeared for JEE (Main) 2026. Shortlisting uses the 2026 Common Rank List.',
  },
  {
    q: 'I applied for the Jan 2027 course in June. Can I apply again now?',
    a: 'Note 1.1 bars more than one application for this course. It says nothing about the Jan 2027 course. Your birth date must still fall inside the new window.',
  },
  {
    q: 'At what time does the form close on 11 January?',
    a: 'The advertisement prints no time. Our countdown runs to 11:59 PM, but submit well before that day ends.',
  },
  {
    q: 'I was declared medically fit for NDA/INA Jun 27. Do I need another medical?',
    a: 'No. Para 5 says those candidates need not repeat the medical exam.',
  },
  {
    q: 'Can I switch from Mechanical to ECE after I submit?',
    a: 'No. You choose one branch in the form, and para 10.4 says a submitted application is final.',
  },
];
