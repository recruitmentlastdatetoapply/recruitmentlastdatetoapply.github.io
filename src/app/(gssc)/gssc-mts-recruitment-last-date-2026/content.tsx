// Data for the GSSC Advertisement No. 5 of 2026 last-date page (Multi-Tasking Staff and 25 other Group 'C' posts).
// Sources: the 44-page detailed advert and 2-page brief advert dated 14/12/2026, the cbes.goa.gov.in post pages,
// GSSC's Instructions to Candidates (updated 28/04/25) and the earlier adverts and notices on GSSC's list, read 19 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.

export const DOCS = {
  advert: 'https://gssc.goa.gov.in/docs/recruitment/candidates/advertisements/advt-no-5-year-2026-dated-14-12-2026.pdf',
  brief:
    'https://gssc.goa.gov.in/docs/recruitment/candidates/advertisements/brief-advt-no-5-year-2026-dated-14-12-2026.pdf',
  list: 'https://gssc.goa.gov.in/recruitment/candidates/advertisements/',
  portal: 'https://cbes.goa.gov.in/landing',
  portalList: 'https://cbes.goa.gov.in/advertisement',
  instructions: 'https://gssc.goa.gov.in/docs/instruction/instructions-to-candidates-updated_28_04_25.pdf',
  advt4Notice: 'https://gssc.goa.gov.in/docs/advertisement/notice-with-respect-to-advertisement-no-4-of-year-2026.pdf',
  advt6: 'https://gssc.goa.gov.in/docs/recruitment/candidates/advertisements/advt-no-6-year-2026-dated-15-12-2026.pdf',
  advt6Brief:
    'https://gssc.goa.gov.in/docs/recruitment/candidates/advertisements/brief-advt-no-6-year-2026-dated-15-12-2026.pdf',
  advt3of2026: 'https://gssc.goa.gov.in/docs/shared/advertisement-no.-3-of-year-2026_compressed.pdf',
  advt2of2026: 'https://gssc.goa.gov.in/docs/advertisement/advertisement-no.-2-of-year-2026_compressed.pdf',
  advt3of2025: 'https://gssc.goa.gov.in/docs/advertisement/advertisement-no.3-of-year-2025.pdf',
};

// The 26 posts, in the advert's order (Sl. No.). Level 2 for Sl. 1–11, Level 1 for Sl. 12–26.
export const POSTS: { n: number; post: string; where?: string; seats: number; level: 1 | 2 }[] = [
  { n: 1, post: 'Light Vehicle Driver', where: '18 departments', seats: 52, level: 2 },
  { n: 2, post: 'Sailor', where: 'River Navigation', seats: 42, level: 2 },
  { n: 3, post: 'Heavy Vehicle Driver', seats: 5, level: 2 },
  { n: 4, post: 'Police Constable (Band)', seats: 5, level: 2 },
  { n: 5, post: 'Barber', where: 'Police HQ', seats: 4, level: 2 },
  { n: 6, post: 'Dhobi', where: 'Police HQ', seats: 3, level: 2 },
  { n: 7, post: 'Police Constable (Cook Helper)', seats: 3, level: 2 },
  { n: 8, post: 'Police Constable (Sweeper)', seats: 2, level: 2 },
  { n: 9, post: 'Motorcycle Rider', where: 'Lok Bhavan', seats: 1, level: 2 },
  { n: 10, post: 'Ticket Collector', where: 'River Navigation', seats: 1, level: 2 },
  { n: 11, post: 'Assistant Cook', where: 'Lok Bhavan', seats: 1, level: 2 },
  { n: 12, post: 'Multi-Tasking Staff', where: '47 departments', seats: 507, level: 1 },
  { n: 13, post: 'Milkman', where: 'Animal Husbandry', seats: 23, level: 1 },
  { n: 14, post: 'Mess Servant', where: 'Police HQ', seats: 8, level: 1 },
  { n: 15, post: 'Ahya', where: 'Women and Child Development', seats: 3, level: 1 },
  { n: 16, post: 'Library Attendant', where: 'Art and Culture', seats: 2, level: 1 },
  { n: 17, post: 'Field Worker', where: 'Social Welfare', seats: 2, level: 1 },
  { n: 18, post: 'Bailiff', where: 'Civil Supplies', seats: 2, level: 1 },
  { n: 19, post: 'Court Master', where: 'Civil Supplies', seats: 2, level: 1 },
  { n: 20, post: 'Library Attendant', where: 'Museums', seats: 1, level: 1 },
  { n: 21, post: 'Field Assistant', where: 'Legal Metrology', seats: 1, level: 1 },
  { n: 22, post: 'Field Khalasis', where: 'Captain of Ports', seats: 2, level: 1 },
  { n: 23, post: 'Maid Servant', where: 'Lok Bhavan', seats: 1, level: 1 },
  { n: 24, post: 'Waiter', where: 'Lok Bhavan', seats: 1, level: 1 },
  { n: 25, post: 'Assistant Dhobi-Cum-Helper', where: 'Lok Bhavan', seats: 1, level: 1 },
  { n: 26, post: 'Assistant Cook', where: 'Women and Child Development', seats: 1, level: 1 },
];

// Advertisement No. 5, para (5): fee per candidate for the post, Level 1 to 3.
export const FEE: [string, string][] = [
  ['UR (General)', 'Rs 200'],
  ['OBC', 'Rs 100'],
  ['EWS', 'Rs 100'],
  ['SC, ST', 'Rs 50'],
  ['PwD', 'Nil'],
];

// Earlier GSSC adverts: detailed-advert date, last date, and the notice that followed (from GSSC's list).
export const WINDOWS: { advt: string; dated: string; last: string; later: string; href: string }[] = [
  {
    advt: 'No. 3 of 2025',
    dated: '2025-12-05',
    last: '2025-12-31',
    later: 'Addendum on 9 Dec 2025 (a qualification for one post)',
    href: 'https://gssc.goa.gov.in/docs/advertisement/advertisement-no.3-of-year-2025.pdf',
  },
  {
    advt: 'No. 2 of 2026',
    dated: '2026-02-20',
    last: '2026-03-13',
    later: 'Addendum on 23 Feb 2026 (a swimming test)',
    href: 'https://gssc.goa.gov.in/docs/advertisement/advertisement-no.-2-of-year-2026_compressed.pdf',
  },
  {
    advt: 'No. 3 of 2026',
    dated: '2026-09-11',
    last: '2026-10-02',
    later: 'Supplementary note on 21 Sep 2026 (seats for one post)',
    href: 'https://gssc.goa.gov.in/docs/shared/advertisement-no.-3-of-year-2026_compressed.pdf',
  },
  {
    advt: 'No. 4 of 2026',
    dated: '2026-09-30',
    last: '2026-10-30',
    later: 'Withdrawn by a notice on 9 Oct 2026',
    href: 'https://gssc.goa.gov.in/docs/advertisement/notice-with-respect-to-advertisement-no-4-of-year-2026.pdf',
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Is there a closing time on 4 January 2027?',
    a: 'No. The advert, the brief advert and the cbes.goa.gov.in post page all give the date only. GSSC’s own instructions ask you to pay well before the closing date, because the site can slow down near the end.',
  },
  {
    q: 'I want Multi-Tasking Staff and Light Vehicle Driver. Do I pay twice?',
    a: 'Yes. GSSC’s instructions say to send a separate form for each post, and the advert charges the fee “for the post”. You still sit only one batch of CBT-I for all the posts you applied for (para 4.1).',
  },
  {
    q: 'My 46th birthday is 3 January 2027. Am I too old for the UR seats?',
    a: 'No. Age is judged on the last date, 4 January 2027, and the General limit is “not exceeding 45 years”. You would be 46 on that day.',
  },
  {
    q: 'Which Assistant Cook or Library Attendant form is which?',
    a: 'Each name appears twice. On cbes.goa.gov.in the rows carry the department in brackets, such as “Assistant Cook (Lok Bhavan)” and “Library Attendant (Dir. Museums)”. Choose by that bracketed department, not by the post name alone.',
  },
  {
    q: 'Is Advertisement No. 6 the same deadline?',
    a: 'No. Advertisement No. 6 (Food Safety Officer and Veterinary Assistant) closes a day later, on 5 January 2027. Its brief advert misprints the year as 05/01/2026; its detailed advert and the portal say 2027.',
  },
];
