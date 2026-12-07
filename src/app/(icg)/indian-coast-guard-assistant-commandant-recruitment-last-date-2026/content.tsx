// Data for the ICG Assistant Commandant 2028 course page. Sources: the two ICG advertisements printed in
// Employment News, 12–18 Dec 2026 (permanent appointment, pp. 41–45; short service appointment, pp. 36–40),
// and ICG's own advertisement for the 2027 batch on joinindiancoastguard.cdac.in. Read 7 Dec 2026.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const PORTAL = 'https://joinindiancoastguard.cdac.in/cgcat/';

// Para 4 of each advertisement.
export const SEATS = [
  { branch: 'General Duty', entry: 'Permanent (PA)', men: 69, women: 29 },
  { branch: 'Technical', entry: 'Permanent (PA)', men: 15, women: 6 },
  { branch: 'General Duty', entry: 'Short service (SSA)', men: 29, women: 13 },
  { branch: 'Technical', entry: 'Short service (SSA)', men: 6, women: 3 },
];

// Para 10, tentative schedule, identical in both advertisements.
export const STAGES = [
  { stage: 'I', what: 'CGCAT, online test in cities across India', when: '16 Jan 2027' },
  { stage: 'II', what: 'Preliminary Selection Board (CCBT and PP&DT), one day', when: 'Feb 2027' },
  { stage: 'III', what: 'Final Selection Board at CGSB Noida, 4–5 days', when: 'Mar–Sep 2027' },
  { stage: 'IV', what: 'Special Medical Board at an Armed Forces hospital', when: 'Apr–Oct 2027' },
  { stage: 'V', what: 'Merit list on the website; joining letters', when: 'Dec 2027' },
];

// The 2027-batch advertisement hosted on the CGCAT portal, against the 2028-course advertisements.
export const BATCHES = [
  { point: 'Who could apply (GD, Tech)', b27: 'Men only', b28: 'Men and women, in both branches' },
  { point: 'Kinds of commission', b27: 'One list', b28: 'Separate permanent (119) and short-service (51) lists' },
  { point: 'Seats', b27: '170: GD 140, Tech 30, split by category', b28: '170: no category split printed' },
  { point: 'Online window', b27: '8 Jul 2025, 4 PM to 27 Jul 2025, 11:30 PM', b28: '14 Dec 2026, 11 AM to 27 Dec 2026, 11:30 PM' },
  { point: 'Exam fee', b27: '₹300', b28: '₹550' },
  { point: 'Stage-I date', b27: '18 Sep 2025', b28: '16 Jan 2027' },
  { point: 'Age counted on', b27: '1 Jul 2026', b28: '1 Jul 2027' },
  { point: 'Medical board', b27: 'Base Hospital, New Delhi', b28: 'Designated Armed Forces hospitals' },
];
export const B27 = { close: '2025-07-27', stage1: '2025-09-18', url: `${PORTAL}assets/img/news/Advertisement_for_Asst_Comdt_2027_Batch.pdf` };

export const FAQ = [
  {
    q: 'Can a woman apply for the Technical branch this time?',
    a: 'Yes. Both advertisements list Technical seats for women: 6 permanent and 3 short service. The 2027-batch advertisement had opened GD and Technical to male candidates only.',
  },
  {
    q: 'If I miss the permanent merit list, do I move to short service automatically?',
    a: 'Not automatically. The permanent-appointment advertisement says candidates who are merit-out there "will be given a chance" at short service if SSA vacancies remain, and only if they are willing. (PA para 14, note 2)',
  },
  {
    q: 'My final-year result comes out in mid-2027. Is that too late?',
    a: 'No, if you are in the final year now. Proof of passing must reach ICG before 31 Oct 2027, and at PSB or FSB you show a bonafide certificate from the Registrar or Controller saying the result is pending. No extension is given for late university results. (Para 5.4)',
  },
  {
    q: 'I wear glasses. Which branch is open to me?',
    a: 'The printed limits differ by branch. GD needs 6/6 and 6/9 without glasses (6/6 both eyes with them); Technical allows 6/36 in each eye uncorrected, corrected to 6/6. (Para 12.5)',
  },
  {
    q: 'Who answers questions about the form?',
    a: 'Eligibility and selection: dte-rectofficer@indiancoastguard.nic.in. Registration, payment and e-admit cards: 9513252099, or the Helpdesk tab inside the recruitment portal. (Para 9)',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-13',
    label: 'Before 14 Dec: scans and certificates',
    items: [
      { id: 'photo', text: 'Recent colour photo, light clothes on a white background, JPG 100–200 KB' },
      { id: 'sign', text: 'Signature scan, JPG 80–150 KB' },
      { id: 'docs', text: 'Each document scanned from the original, JPG 100 KB–5 MB' },
      { id: 'obc', text: 'OBC (NCL) certificate dated 1 Apr 2026 or later, with a QR or bar code' },
      { id: 'ews', text: 'EWS income certificate for 2025–26 in the Government of India format' },
    ],
  },
  {
    by: '2026-12-27',
    label: '27 Dec, by 11:30 PM: one complete application',
    items: [
      { id: 'branch', text: 'Option-I and Option-II branches chosen (engineering graduates only)' },
      { id: 'cities', text: 'Three CGCAT city preferences entered' },
      { id: 'live', text: 'Live photo captured and matched to the uploaded photo' },
      { id: 'fee', text: 'Fee of ₹550 paid, unless SC or ST' },
    ],
  },
  {
    by: '2027-01-16',
    label: 'Stage-I, 16 Jan 2027 (tentative)',
    items: [
      { id: 'admit', text: 'E-admit card printed, photo and QR code clearly visible' },
      { id: 'id', text: 'Original photo ID named in the application, plus two photos' },
    ],
  },
  {
    by: '2027-10-31',
    label: 'Final-year students: degree proof by 31 Oct 2027',
    items: [{ id: 'degree', text: 'Proof of passing sent to ICG' }],
  },
];
