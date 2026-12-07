// Data for the J&K Bank apprentice page (ref. JKB/HR/Rectt/2026-523). Sources, all on jkb.bank.in and read on
// 7 Dec 2026: Annexure-B.pdf (7 pages, signed 02-12-2026), and from the April 2026 apprentice drive the
// 17-page notification (2026-182), the extension notice (2026-209), the exam notice (2026-262), the result
// notice (2026-369), the cut-off table and the document-verification notice (2026-378).
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const FILES = 'https://jkb.bank.in/sites/default/files/';

export const APRIL = {
  notification: `${FILES}2026-04/Apprenticeship%20Notification%202026-27%20new%20%28002%29.pdf`,
  extension: `${FILES}2026-04/Apply%20For%20%E2%80%93%20Apprenticeship%20Training%20Extention%20Notice%20%288x9%20Cms%29_0.pdf`,
  exam: `${FILES}2026-05/Apprenticeship%20Examination%20Notification%2031012025.pdf`,
  result: `${FILES}2026-08/Result%20Notification%20%E2%80%93%20Engagement%20of%20Apprentices%288X7cms%29%20%281%29.pdf`,
  cutoff: `${FILES}2026-08/CUTOFF_TABLE.pdf`,
  dv: `${FILES}2026-08/Apprenticeship%20DV%20Notification%20new.pdf`,
};

export const FILTER_URL = 'https://jkb.bank.in/career?title=&field_job_location_target_id=1404';
export const NAPS_LOGIN = 'https://www.apprenticeshipindia.gov.in/candidate-login';
export const HELPDESK = 'apprenticeship@jkbmail.com';

// Step A and Step B, notice page 5.
export const STEPS = [
  {
    step: 'A',
    where: 'NAPS portal (apprenticeshipindia.gov.in)',
    from: '2026-12-07',
    to: '2026-12-21',
    what: 'Complete the candidate profile, search the establishment name "JAMMU AND KASHMIR BANK LIMITED" and apply to "Customer Service Associate - Financial Services v2.0". Domicile and category certificates go up together as one PDF under Supporting Document.',
  },
  {
    step: 'B',
    where: 'Additional Application Form (link arrives by email)',
    from: '2026-12-22',
    to: '2026-12-26',
    what: 'Sent only to the registered email of people who applied in Step A. Use the same email ID and mobile number as on NAPS.',
  },
];

// UT of J&K, by district: this notice (page 1) against April's notification (page 1).
export const JK_DISTRICTS: { name: string; dec: number; apr: number }[] = [
  { name: 'Anantnag', dec: 55, apr: 30 },
  { name: 'Bandipora', dec: 13, apr: 10 },
  { name: 'Baramulla', dec: 38, apr: 35 },
  { name: 'Budgam', dec: 35, apr: 30 },
  { name: 'Doda', dec: 32, apr: 15 },
  { name: 'Ganderbal', dec: 16, apr: 12 },
  { name: 'Jammu', dec: 22, apr: 75 },
  { name: 'Kathua', dec: 28, apr: 20 },
  { name: 'Kishtwar', dec: 17, apr: 10 },
  { name: 'Kulgam', dec: 18, apr: 14 },
  { name: 'Kupwara', dec: 26, apr: 18 },
  { name: 'Poonch', dec: 23, apr: 14 },
  { name: 'Pulwama', dec: 42, apr: 20 },
  { name: 'Rajouri', dec: 29, apr: 19 },
  { name: 'Ramban', dec: 12, apr: 9 },
  { name: 'Reasi', dec: 22, apr: 11 },
  { name: 'Samba', dec: 18, apr: 13 },
  { name: 'Shopian', dec: 15, apr: 15 },
  { name: 'Srinagar', dec: 98, apr: 75 },
  { name: 'Udhampur', dec: 20, apr: 16 },
];

// UT of Ladakh clusters.
export const LADAKH: { name: string; dec: number; apr: number }[] = [
  { name: 'Kargil', dec: 15, apr: 8 },
  { name: 'Leh', dec: 20, apr: 10 },
];

// April's "rest of India" clusters (notification page 2). None of these appear in the December notice.
export const ROI_APRIL: { name: string; seats: number }[] = [
  { name: 'Delhi', seats: 42 },
  { name: 'Mumbai / Greater Mumbai', seats: 26 },
  { name: 'Lucknow', seats: 20 },
  { name: 'Bangalore', seats: 19 },
  { name: 'Mohali', seats: 28 },
];

// Stipend per month (notice clause 03-V; April clause 02-IV).
export const STIPEND = {
  dec: { bank: 10800, govt: 1500 },
  apr: { bank: 9000, govt: 4500 },
  conveyance: 1250,
};

// April 2026 drive, from its own notices. Dates only; gaps are computed on the page.
export const APRIL_DATES = {
  notice: '2026-04-17',
  open: '2026-04-20',
  close: '2026-04-26',
  extensionIssued: '2026-04-28',
  extendedTo: '2026-05-03',
  examNotice: '2026-05-22',
  exam: '2026-05-31',
  result: '2026-07-31',
  dvNotice: '2026-08-06',
  dvFrom: '2026-08-10',
  dvTo: '2026-08-11',
};

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-21',
    label: 'Step A on NAPS, by Mon 21 Dec',
    items: [
      { id: 'jkb-dbt', text: 'Aadhaar, mobile and bank account linked to each other, with DBT enabled on the account (page 6)' },
      { id: 'jkb-profile', text: 'NAPS profile at 100% and a Beneficiary ID created on the portal' },
      { id: 'jkb-percent', text: 'Graduation percentage typed in the "Percentage" field; CGPA converted using your university’s rule' },
      { id: 'jkb-marks', text: 'Uploads on NAPS: consolidated graduation marks sheet (or every semester’s), Class X certificate, domicile, category if any' },
      { id: 'jkb-single-pdf', text: 'Domicile + category certificate merged into one PDF for the Supporting Document tab' },
      { id: 'jkb-apply', text: 'Applied to "Customer Service Associate - Financial Services v2.0" under JAMMU AND KASHMIR BANK LIMITED, for your domicile district' },
    ],
  },
  {
    by: '2026-12-26',
    label: 'Step B form, 22–26 Dec',
    items: [
      { id: 'jkb-mail', text: 'Watch the NAPS-registered inbox (and spam) for the Additional Application Form link from 22 Dec' },
      { id: 'jkb-same', text: 'Same email ID and mobile number as on NAPS; category entered here cannot be changed later' },
      { id: 'jkb-submit', text: 'Form submitted and a printout kept: a "system generated printout of online application" is item I of the documents asked for at engagement (clause 07)' },
    ],
  },
];

export const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I applied on NAPS. It is 22 December and no form link has come. What now?',
    a: (
      <>
        The notice says only that the link &quot;shall be shared subsequently&quot; to the registered emails of NAPS
        applicants (page 5). The address it gives for queries is{' '}
        <a href={`mailto:${HELPDESK}`} className="text-blue-700 underline">
          {HELPDESK}
        </a>
        . Write from the same email you used on NAPS and quote the opportunity name, so the bank can match you.
      </>
    ),
  },
  {
    q: 'I finished an apprenticeship somewhere else in 2025. Can I still apply?',
    a: 'The notice does not bar you outright, but it says the Government’s ₹1,500 DBT share is only for first-time apprentices (clause 03-VII). Two things do bar you: one year or more of training or job experience after graduating, and an earlier apprenticeship ended for your own misconduct.',
  },
  {
    q: 'My domicile is Budgam but Srinagar has 98 seats. Can I pick Srinagar?',
    a: 'No. Clause 03-VII says apply only for your domicile district, and the merit list is drawn up district by district. The bank keeps the right to place a selected apprentice in another district.',
  },
  {
    q: 'In April there were Delhi and Mumbai seats. Are there any this time?',
    a: 'No. April’s notice had 135 seats in five clusters outside J&K and Ladakh. This one invites only domiciles of the two UTs, and every one of its 614 seats is in a J&K district or a Ladakh cluster.',
  },
  {
    q: 'Does this apprenticeship help in J&K Bank’s Banking Associate recruitment?',
    a: 'The notice promises two things to anyone holding the completion certificate: one extra year in the upper age limit for the Banking Associate cadre, and 2.5 bonus marks out of 100 in its online written test. The total cannot exceed the maximum, and any subject-wise cut-offs still apply (page 4).',
  },
];
