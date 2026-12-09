// Facts for the ITAT Member (Judicial / Accountant) page: vacancy circular A-22011/2/2025-ADMIN-III/(E.155717) of
// 27 Nov 2026 (Department of Legal Affairs), the limbs.gov.in/ITAT portal, its newspaper notice and FAQ, and the
// salary rules in the 2026 Tribunal rules, all read on 9 Dec 2026.

export const DOCS = {
  circular: 'https://itat.gov.in/public/files/upload/1796733344-dhUGZj4H-CMS.pdf',
  news: 'https://itat.gov.in/page/recruitment_news',
  portal: 'https://limbs.gov.in/ITAT/',
  register: 'https://limbs.gov.in/ITAT/register/member',
  shortAd: 'https://limbs.gov.in/ITAT/docs/short_advertisement_2026.pdf',
  portalCircular: 'https://limbs.gov.in/ITAT/docs/vacancy_circular_member_2026.pdf',
  annexures: 'https://limbs.gov.in/ITAT/docs/annexures_i_ii_iii.pdf',
  rules: 'https://limbs.gov.in/ITAT/docs/ntc_rules_2026.pdf',
  act: 'https://limbs.gov.in/ITAT/docs/tribunal_reforms_act_2026.pdf',
};

/** Who can be appointed, rule 25(XV)(c) and (d), as quoted in paragraph 3 of the circular. */
export const ROUTES = [
  {
    post: 'Member (Judicial)',
    seats: 10,
    ways: [
      'A District Judge and Additional District Judge for 10 years in total.',
      'An advocate for 10 years who has handled many income-tax cases in the ITAT, a High Court or the Supreme Court.',
      'A member of the Indian Legal Service, Grade I or above.',
    ],
  },
  {
    post: 'Member (Accountant)',
    seats: 11,
    ways: [
      'A practising chartered accountant for 10 years.',
      'A senior Income-tax officer (IRS), at the rank of Principal Commissioner or above. You must also have judged cases or disputes at work for 3 years.',
    ],
  },
];

/** What a serving officer's proper-channel bundle must hold, paragraph 5(b). */
export const BUNDLE = [
  'Annexure I: your bio-data form, the same one you fill online.',
  'Annexure II: a certificate from your employer or head of office.',
  'Copies of at least 5 years of yearly work reports (APARs), signed as true by a Group A officer.',
  'Clearance from your service (cadre).',
  'Annexure III: a form your office fills in for your vigilance check, which looks at your work record.',
  'A list of any penalty, big or small, in the last 10 years.',
];

/** Promises in the Annexure I declaration. */
export const DECLARATION = [
  'You will not withdraw after the Selection Committee meets.',
  'You will not refuse the job if the Appointments Committee of the Cabinet picks you.',
  'You will join within 30 days of the appointment order.',
  'If you break any of these three promises, the Government may bar you for 3 years. In that time you could not get a post outside your own service. That includes posts in public bodies set up by law.',
];

export const FAQ = [
  {
    q: 'Does the ITAT Member recruitment last date of 27 December apply to everyone?',
    a: 'Yes, for the online form. One group gets extra time: serving ITAT Members, judges and government staff who applied online by 27 December 2026. They get two more weeks, but only for the papers their office sends (paragraph 5(b)).',
  },
  {
    q: 'Is there an application fee?',
    a: 'The circular and the newspaper notice do not mention any fee.',
  },
  {
    q: 'Will I be paid travel costs for the interview?',
    a: 'No. Paragraph 6 says you get no travel or daily allowance for the interview. You pay your own costs.',
  },
  {
    q: 'I chose the wrong post when I registered. What now?',
    a: 'The portal FAQ says to contact the helpdesk, which can fix it after a check. For recruitment questions, write to admn3-dla@gov.in or call 011-24016099 or 011-24016108. For technical help, call 011-24016168.',
  },
];
