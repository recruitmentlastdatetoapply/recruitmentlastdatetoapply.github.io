// Data for the NDA & NA (I) 2027 page. Sources, read on 8 Dec 2026: Examination Notice No. 3/2027 NDA-I
// (42 pages, Notif-NDANA-I-27-Engl-02122027.pdf), its row on upsc.gov.in, row 3 of upsconline's Examination
// Notices list, and the four previous NDA & NA notices linked from UPSC's archive.
import type { BirthWindow } from '@/components/recruitment/BirthWindowCheck';
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const UP = 'https://www.upsc.gov.in/uploads';

export const LINKS = {
  notice: `${UP}/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf`,
  table: 'https://www.upsc.gov.in/exam-notification/',
  portal: 'https://upsconline.nic.in/',
  dgr: 'https://www.joinindianarmy.nic.in/',
};

// Seat table, notice page 5: [men, women].
export const WINGS: { wing: string; men: number; women: number; pcm: boolean }[] = [
  { wing: 'NDA Army', men: 198, women: 10, pcm: false },
  { wing: 'NDA Navy (Executive)', men: 37, women: 5, pcm: true },
  { wing: 'NDA Air Force, Flying', men: 90, women: 2, pcm: true },
  { wing: 'NDA Air Force, Ground Duties (Tech)', men: 16, women: 2, pcm: true },
  { wing: 'NDA Air Force, Ground Duties (Non-Tech)', men: 8, women: 2, pcm: true },
  { wing: 'Naval Academy, 10+2 Cadet Entry', men: 21, women: 3, pcm: true },
];

// The four previous cycles plus this one: birth range (para 3(b)) and seat totals.
export const CYCLES: { name: string; href?: string; from: string; to: string; total: number; naval: number }[] = [
  {
    name: '(I) 2025',
    href: `${UP}/2026/07/Notific-NDA-NA-I-2025-Engl-11122024F-1.pdf`,
    from: '2006-07-02',
    to: '2009-07-01',
    total: 406,
    naval: 36,
  },
  {
    name: '(II) 2025',
    href: `${UP}/2026/05/National-Defence-Academy-and-Naval-Academy-Examination-II-2025-Notice-E.pdf`,
    from: '2007-01-01',
    to: '2010-01-01',
    total: 406,
    naval: 36,
  },
  {
    name: '(I) 2026',
    href: `${UP}/2026/05/National-Defence-Academy-and-Naval-Academy-Examination-I-2026-Notice-E.pdf`,
    from: '2007-07-01',
    to: '2010-07-01',
    total: 394,
    naval: 24,
  },
  {
    name: '(II) 2026',
    href: `${UP}/2026/06/Notif-NDA-II-2026-Engl-200526-1.pdf`,
    from: '2008-01-01',
    to: '2011-01-01',
    total: 394,
    naval: 24,
  },
  { name: '(I) 2027', from: '2008-07-01', to: '2011-07-01', total: 394, naval: 24 },
];

export const WINDOW: BirthWindow[] = [
  {
    label: 'NDA & NA (I) 2027, men and women',
    from: '2008-07-01',
    to: '2011-07-01',
    note: 'Unmarried, and must stay unmarried until training ends',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-22',
    label: 'Before the 6 PM cut-off on 22 Dec',
    items: [
      { id: 'nda27-email', text: 'An email ID you will keep: the same one is needed on joinindianarmy.nic.in after the May 2027 result' },
      { id: 'nda27-id', text: 'Photo ID ready for the URN profile; a school photo ID is accepted for this exam' },
      { id: 'nda27-wings', text: 'Wings ranked 1 to 4 in the exam module; Air Force and Navy only if you study Physics, Chemistry and Maths' },
      { id: 'nda27-gd', text: 'Failed CPSS/PABT before? Tick willingness for Air Force Ground Duty branches in the same module' },
      { id: 'nda27-inform', text: 'Sainik/Military School or RIMC cadets: principal told in writing that you applied' },
      { id: 'nda27-fee', text: '₹100 paid online, or the exemption claimed (women, SC/ST, eligible JCO/NCO/OR wards)' },
    ],
  },
];

export const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I am in Class 11 now. Can I write this one?',
    a: 'No. Note 1 under para 3(c) bars Class 11 candidates. Class 12 students, including those taking the board exam in 2027, can apply.',
  },
  {
    q: 'I take Commerce in Class 12. Which wings are open to me?',
    a: 'Only the NDA Army wing, which accepts any Class 12 pass. The Navy and Air Force wings and the Naval Academy 10+2 Cadet Entry all ask for Physics, Chemistry and Mathematics.',
  },
  {
    q: 'My father is a serving Havildar and I study at a Sainik School. Do I pay?',
    a: 'No fee, under Note 2 of para 4, if you study at a Military School or a Sainik School run by the Sainik Schools Society. Get the principal’s certificate of eligibility for the exemption; it is checked at the SSB.',
  },
  {
    q: 'What happens if I marry after applying?',
    a: 'Note 5 of para 3(b): you will not be selected for training even if you pass. Marrying during training means discharge and repaying what the Government spent on you.',
  },
];
