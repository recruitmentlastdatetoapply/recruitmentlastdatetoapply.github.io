// Data for the RRC Eastern Railway Act Apprentices 2026-27 last-date page.
// Sources: Notice No. RRC/ER/Act Apprentices/2026-27 (26 pages, file dated 15.12.2026), the 2019-20 to 2025-26
// editions and notices on www.rrcer.org/notice_board.html, and the 2023-24 and 2024-25 DV cut-off lists, read 19 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.

export const DOCS = {
  notice: 'https://www.rrcer.org/Notification%20of%20Act%20Apprentices%202026-27_Final.pdf',
  board: 'https://www.rrcer.org/notice_board.html',
  n2526:
    'https://www.rrcer.org/Notification%20for%20Engagement%20of%20Act%20Apprentices%20for%20Training%20Slot%20in%20Eastern%20Railway%20Units,%20Notice%20No.%20RRCERAct%20Apprentices%202025-26.pdf',
  fix2526: 'https://www.rrcer.org/ACT%20APPRENTICE%202025-26%20NOTICE.pdf',
  n2425:
    'https://www.rrcer.org/Notification%20for%20Engagement%20of%20Act%20Apprentices%20for%20Training%20Slot%20in%20Eastern%20Railway%20Units,%20Notice%20No.%20RRC_ER_Act%20Apprentices_2024-25.pdf',
  cut2425:
    'https://www.rrcer.org/Cut%20off%20for%20Document%20Verification%20for%20engagement%20of%20Act%20Apprentices%20for%20training%202024-25%20against%20notification%20no.%20RRCERAct%20Apprentices2024-25..pdf',
  cut2324:
    'https://rrcer.org/Cut%20off%20for%20Document%20Verification%20for%20engagement%20of%20Act%20Apprentices%20for%20training%202023-24.pdf',
  ext2122: 'https://www.rrcer.org/Important%20Notice%20for%20Act%20Apprentices%202021-2022.pdf',
  win1920: 'https://www.rrcer.org/Notice%20-%20Act%20Appr.%202019-2020.pdf',
};

// Unit totals from the 2026-27 notification (sections A to I, pages 2-10) and the 2025-26 one.
// cats = UR, EWS, SC, ST, OBC from each unit's total row.
export const UNITS: { unit: string; now: number; before: number | null; cats: number[] }[] = [
  { unit: 'Jamalpur Workshop', now: 667, before: 667, cats: [268, 67, 100, 51, 181] },
  { unit: 'Howrah Division', now: 659, before: 659, cats: [267, 66, 99, 49, 178] },
  { unit: 'Liluah Workshop', now: 612, before: 612, cats: [249, 61, 92, 45, 165] },
  { unit: 'Sealdah Division', now: 440, before: 440, cats: [179, 43, 67, 33, 118] },
  { unit: 'Asansol Division', now: 412, before: 412, cats: [167, 41, 62, 30, 112] },
  { unit: 'Kanchrapara Workshop', now: 222, before: 187, cats: [90, 22, 34, 16, 60] },
  { unit: 'Malda Division', now: 131, before: 138, cats: [51, 14, 20, 10, 36] },
  { unit: 'IOH/KPA & CPOH/KPA (Civil Engg.)', now: 106, before: null, cats: [61, 6, 11, 4, 24] },
  { unit: 'Signal Workshop Howrah (S&T)', now: 55, before: null, cats: [29, 5, 6, 2, 13] },
];
export const CAT_NAMES = ['UR', 'EWS', 'SC', 'ST', 'OBC'];

// Fitter slots in each unit, in the order of UNITS.
export const FITTER = [251, 281, 240, 230, 151, 191, 47, 16, 25];

// Earlier editions: dates from each notification, and the notice that changed them, if any.
export const YEARS: { year: string; window: string; close: string; after: string; href: string }[] = [
  {
    year: '2019-20',
    window: '06.03.2020 → 05.04.2020',
    close: 'No hour printed',
    after: 'A 15-day extra window, 25.06.2020 to 09.07.2020, after the COVID-19 lockdown (notice of 23.06.2020).',
    href: 'https://www.rrcer.org/Notice%20-%20Act%20Appr.%202019-2020.pdf',
  },
  {
    year: '2021-22',
    window: '11.04.2022 → 10.05.2022',
    close: 'No hour printed',
    after:
      'Extended to 20.05.2022 by a notice dated 10.05.2022, the last day itself, for an Apprentice Mela on 12.05.2022.',
    href: 'https://www.rrcer.org/Important%20Notice%20for%20Act%20Apprentices%202021-2022.pdf',
  },
  {
    year: '2023-24',
    window: '27.09.2023 → 26.10.2023',
    close: 'No hour printed',
    after: 'DV cut-off list on 22.02.2024.',
    href: 'https://rrcer.org/Cut%20off%20for%20Document%20Verification%20for%20engagement%20of%20Act%20Apprentices%20for%20training%202023-24.pdf',
  },
  {
    year: '2024-25',
    window: '24.09.2024 → 23.10.2024',
    close: '17:00 hrs',
    after: 'DV cut-off list on 18.03.2025.',
    href: 'https://www.rrcer.org/Cut%20off%20for%20Document%20Verification%20for%20engagement%20of%20Act%20Apprentices%20for%20training%202024-25%20against%20notification%20no.%20RRCERAct%20Apprentices2024-25..pdf',
  },
  {
    year: '2025-26',
    window: '14.08.2025 → 13.09.2025',
    close: '23:59 hrs',
    after:
      'A 6-day window, 18.09.2025 to 23.09.2025, to fix unit choices, because one trade had two names in the form.',
    href: 'https://www.rrcer.org/ACT%20APPRENTICE%202025-26%20NOTICE.pdf',
  },
];

// 2024-25 DV cut-offs at Howrah, UR column (Annexure A of the notice dated 18/03/2025).
export const CUT_2425: [string, string][] = [
  ['Electrician', '87.46'],
  ['Fitter', '83.50'],
  ['Welder (G&E)', '80.67'],
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Do women pay the Rs 100 fee?',
    a: 'No. Para 6 waives the fee for women, as well as for SC, ST and PwBD candidates. Everyone else pays Rs 100 online, plus any bank charge.',
  },
  {
    q: 'Can I send one form for Howrah and another for Jamalpur?',
    a: 'No. Para 9(g) rejects more than one application from the same person. You send one form and rank the units in it (para 7v). You can be placed in only one unit (para 5ix).',
  },
  {
    q: 'Which date of birth does RRC ER accept?',
    a: 'Only the one in your Matriculation certificate or a government birth certificate. A horoscope, affidavit or municipal birth extract is not accepted (para 4A-i).',
  },
  {
    q: 'Can I fix a mistake after I submit?',
    a: 'No. Para 8(ii) allows no correction once the form is finally submitted. In 2025-26 RRC ER did open a short fix window, but only because its own form showed one trade under two names.',
  },
  {
    q: 'Does this training lead to a railway job?',
    a: 'Not by itself (para 10ii). But 20% of Level 1 posts in a railway recruitment go first to course-completed Act Apprentices trained in railway units, if they pass the written exam (para 10iii).',
  },
];
