// Facts for the UPSC CBI (Deputy Superintendent of Police) LDCE 2027 page. Notice F. No. 15/01/2026-E.I(B), dated
// 16.12.2026, 7 pages. Online 16.12.2026 to 05.01.2027 till 06:00 PM; hard copy through proper channel at CBI HQ by
// 20.01.2027, CBI HQ to UPSC by 11.02.2027; exam 27 and 28 February 2027 at New Delhi. History from the only earlier
// edition (2023): UPSC Annual Report 2023-24 and the 2023 recommendation and cut-off sheet.

export const DOCS = {
  notice: 'https://www.upsc.gov.in/uploads/2026/11/Notif-CBI-DSP-LDCE-2027-Engl-161226.pdf',
  examPage: 'https://www.upsc.gov.in/active-examinations/cbi-dsp-ldce-3/',
  portal: 'https://upsconline.nic.in/',
  gazette: 'https://egazette.gov.in',
  cutoff2023: 'https://www.upsc.gov.in/uploads/2026/07/cbi-dsp-ldce-2023-1.pdf',
  annualReport: 'https://www.upsc.gov.in/uploads/2026/06/74th-Annual-Report.pdf',
  previous: 'https://www.upsc.gov.in/previous-exam-details/',
};

/** Paper steps after the online form (para 4.2), and the exam days (page 1). */
export const STEPS = {
  hardCopyAtCbi: '2027-01-20',
  cbiToUpsc: '2027-02-11',
  examFrom: '2027-02-27',
  examTo: '2027-02-28',
  /** Para 5: "last working day of the preceding week of the date of the examination". Our reading. */
  admitCardRead: '2027-02-19',
};

export const SEATS = { UR: 12, SC: 1, ST: 1 };

/** The 2023 edition, the first ever (Annual Report 2023-24, pages 2, 12 and 83; 2023 cut-off sheet). */
export const Y2023 = {
  notified: '2023-12-20',
  examFrom: '2024-03-16',
  examTo: '2024-03-17',
  applied: 266,
  appeared: 195,
  rows: [
    { cat: 'General', seats: 18, recommended: 18, last: 411 },
    { cat: 'SC', seats: 3, recommended: 3, last: 356 },
    { cat: 'ST', seats: 2, recommended: 2, last: 346 },
  ],
};

export const FAQ = [
  {
    q: 'My office is in Kolkata. Do I post the hard copy to CBI HQ by 20 January?',
    a: 'No. Para 4.2 says the hard copy goes "through proper channel". You hand it to your own office, which certifies it and sends it up. 20 January is when CBI HQ must have it, so ask your office how early it needs your copy.',
  },
  {
    q: 'I spotted a wrong entry after submitting on 4 January. Can UPSC fix it?',
    a: 'No. Instruction 8 bars any change to the URN, the Common Application Form or the exam form once submitted. Even the one-time URN edit only helps applications you submit after it.',
  },
  {
    q: 'Will UPSC pay my fare to the New Delhi centre?',
    a: 'No. Instruction 7 says candidates get no travelling allowance from the Commission. New Delhi is the only centre.',
  },
  {
    q: 'On which day will the e-Admit Card come?',
    a: 'Para 5 gives a rule, not a date: the last working day of the week before the exam. With the exam on Saturday 27 February, we read that as Friday 19 February 2027. A holiday that week could move it.',
  },
  {
    q: 'How many people took the 2023 exam?',
    a: 'UPSC Annual Report 2023-24 lists 266 applications and 195 candidates who appeared, for 23 posts.',
  },
];
