// Data for the CDS (I) 2027 page. Sources, read on 8 Dec 2026: Examination Notice No. 4/2027-CDS-I (42 pages,
// Notif-CDSE-I-27-Engl-02122027.pdf), UPSC's notification table and archive table on upsc.gov.in, the
// upsconline "Examination Notices" list, and the four previous CDS notices linked from the archive.
import type { BirthWindow } from '@/components/recruitment/BirthWindowCheck';
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';

const UP = 'https://www.upsc.gov.in/uploads';

export const LINKS = {
  notice: `${UP}/2026/09/Notif-CDSE-I-27-Engl-02122027.pdf`,
  table: 'https://www.upsc.gov.in/exam-notification/',
  archive: 'https://www.upsc.gov.in/exam-notification/archives/',
  portal: 'https://upsconline.nic.in/',
};

// Para 1 of the notice (page 5).
export const COURSES: { academy: string; course: string; starts: string; seats: number; ncc?: number; note?: string }[] = [
  { academy: 'IMA Dehradun', course: '164th (DE) Course', starts: 'Jan 2028', seats: 100, ncc: 13 },
  { academy: 'INA Ezhimala', course: 'Executive (GS)/Hydro', starts: 'Jan 2028', seats: 26, ncc: 6, note: '2 Hydro seats: one CDSE, one NCC' },
  { academy: 'AFA Hyderabad', course: '223 F(P) Course', starts: 'Jan 2028', seats: 32, ncc: 3 },
  { academy: 'OTA Chennai, men', course: '127th SSC (NT)', starts: 'Apr 2028', seats: 275 },
  { academy: 'OTA Chennai, women', course: '127th SSC Women (NT)', starts: 'Apr 2028', seats: 18 },
];

// Earlier CDS notices: printed close (from each notice) and the last date UPSC's archive table now shows.
export const CYCLES: { name: string; href: string; total: number; ina: number; printed: string; listed: string; differs: boolean }[] = [
  {
    name: 'CDS (I) 2025',
    href: `${UP}/2026/05/Notifi-CDSE-I-2025-Engl-11122024F.pdf`,
    total: 457,
    ina: 32,
    printed: '31 Dec 2024, 6:00 PM',
    listed: '01/01/2025, 06:00 PM',
    differs: true,
  },
  {
    name: 'CDS (II) 2025',
    href: `${UP}/2026/05/Combined-Defence-Services-Examination-II-2025-Notice-E.pdf`,
    total: 453,
    ina: 26,
    printed: '17 Jun 2025, 11:59 PM',
    listed: '20/06/2025, 12:00 PM',
    differs: true,
  },
  {
    name: 'CDS (I) 2026',
    href: `${UP}/2026/05/Combined-Defence-Services-Examination-I-2026-Notice-E.pdf`,
    total: 451,
    ina: 26,
    printed: '30 Dec 2025, 6:00 PM',
    listed: '30/12/2025, 06:00 PM',
    differs: false,
  },
  {
    name: 'CDS (II) 2026',
    href: `${UP}/2026/06/Notif-CDS-II-2026-Engl-200526-1.pdf`,
    total: 451,
    ina: 26,
    printed: '9 Jun 2026, 6:00 PM',
    listed: '11/06/2026, 06:00 PM',
    differs: true,
  },
];

// Para 3(b), pages 8–9.
export const WINDOWS: BirthWindow[] = [
  { label: 'IMA and INA (unmarried men)', from: '2004-01-01', to: '2009-01-01' },
  { label: 'AFA', from: '2004-01-01', to: '2008-01-01', note: 'Age 20–24 on 1 Jan 2028; under 25 must be unmarried' },
  { label: 'AFA with a current DGCA Commercial Pilot Licence', from: '2002-01-01', to: '2008-01-01' },
  { label: 'OTA, SSC men (unmarried)', from: '2003-01-01', to: '2009-01-01' },
  {
    label: 'OTA, SSC women',
    from: '2003-01-01',
    to: '2009-01-01',
    note: 'Unmarried, or issueless widows/divorcees who have not remarried',
  },
];

// Para 3(c): proof of the degree for final-year applicants, by first choice.
export const DEGREE_PROOF: { who: string; by: string }[] = [
  { who: 'AFA', by: '2027-11-13' },
  { who: 'IMA and INA', by: '2028-01-01' },
  { who: 'OTA', by: '2028-04-01' },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: '2026-12-22',
    label: 'Done before 6 PM on Tue 22 Dec',
    items: [
      { id: 'cds27-urn', text: 'URN created and locked (one-time edit only; later edits do not reach submitted forms)' },
      { id: 'cds27-caf', text: 'CAF filled: uploaded photo plus a live photo, and three signatures in black ink on one sheet' },
      { id: 'cds27-id', text: 'Photo ID details entered (Aadhaar recommended) and the same card kept for the exam and SSB' },
      { id: 'cds27-pref', text: 'Academy order checked: AFA only as first choice, OTA last (or the only choice for women)' },
      { id: 'cds27-centre', text: 'Centre chosen early: all but Chennai, Dispur, Kolkata and Nagpur fill up and freeze' },
      { id: 'cds27-fee', text: '₹200 paid online (women and SC/ST: nil) and the application number saved with the URN' },
    ],
  },
];

export const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I put OTA first and IMA second. Which will UPSC use?',
    a: 'Neither order survives. N.B. (I)(b) says a man who lists OTA alongside IMA, INA or AFA must put it last, and that OTA will be treated as last even if ranked higher. Because nothing can be changed after submission, fix the order before you pay.',
  },
  {
    q: 'I am 25 and married. Is any CDS course open to me?',
    a: 'Only AFA. Its note lets married candidates aged 25 or above apply, without married accommodation during training. IMA, INA and OTA men must be unmarried, and a divorced or widowed man does not count as unmarried for any of the courses.',
  },
  {
    q: 'My final-year results come out in July 2027. Can I still apply?',
    a: 'Yes, if you are in the final year now. You must carry a principal’s certificate to the SSB, and the degree proof must reach the service HQ by the date for your first choice. The page lists those dates above, and the notice says late university results will not move them.',
  },
  {
    q: 'When can I challenge the answer key?',
    a: 'Para 7 gives five days: from the 3rd day, counted from the 11 April 2027 exam date, to 6 PM on the 7th day, under Examinations > Representations on upsconline. Nothing is accepted by email or post, or after those five days.',
  },
];
