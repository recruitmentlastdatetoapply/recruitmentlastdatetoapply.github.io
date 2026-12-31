// ============================================
// Recruitment last dates shown on the homepage.
//
// Rules (see "How we check dates" on the homepage):
// 1. A date enters this file only from the recruiting organisation's own notice,
//    corrigendum, careers page or the official application form it links to.
// 2. Every row keeps its proof: notice link, where it was checked, and when.
// 3. Status (open, closes today, closed...) is worked out from the dates in the
//    visitor's browser, never typed by hand.
// 4. An extension is added only with the corrigendum link (extendedFrom + changes).
// 5. Update `SITE_CHECKED_AT` only after actually re-checking the sources.
// ============================================

export type OrgType =
  'Bank' | 'Central government' | 'PSU' | 'Railways' | 'Defence' | 'State government' | 'Cooperative';
export type Qualification = '10th' | '12th' | 'Graduate' | 'Postgraduate' | 'Engineering' | 'Professional';

export interface Recruitment {
  id: string;
  organisation: string;
  orgShort: string;
  orgType: OrgType;
  post: string;
  advtNo: string;
  noticeDate?: string;
  vacancies?: number;
  qualifications: Qualification[];
  /** 'All India' or a state name. */
  location: string;
  /** First day of online registration (YYYY-MM-DD, IST). */
  start: string;
  /** Last date to apply (YYYY-MM-DD, IST). */
  end: string;
  /** Closing time as printed in the notice (HH:mm, 24h), or null when the notice gives none. */
  endTime: string | null;
  /** Last date for fee payment, when the notice gives one separately. */
  feeEnd?: string;
  /** Last date to edit submitted application details, as printed on the official form page. */
  editEnd?: string;
  /** Last date to print the application, as printed on the official form page. */
  printEnd?: string;
  /** Next official step after the last date, only if the notice states it. */
  nextStep?: string;
  /** Set only when an official corrigendum moved the last date. */
  extendedFrom?: string;
  noticeUrl: string;
  applyUrl?: string;
  /** This site's own last-date page for the recruitment, if one exists. */
  pageUrl?: string;
  /** Short post name for compact lists (calendar, boards), when the full post is long. */
  shortPost?: string;
  /** Date on which the notice judges age and eligibility (YYYY-MM-DD), taken from the notice. */
  eligibilityOn?: string;
  /** Short qualifier when the notice uses more than one cut-off. */
  eligibilityNote?: string;
  /** Post name in Hindi, when aspirants commonly search for it that way. */
  hindiName?: string;
  /** The official page where the row was checked. */
  sourcePage: string;
  checkedOn: string;
  /** Plain-language notes taken from the notice, including what it does NOT say. */
  notes: string[];
  changes: { date: string; text: string }[];
}

/** Notices found on an official site whose dates we could not yet confirm from the notice itself. */
export interface PendingCheck {
  id: string;
  organisation: string;
  title: string;
  officialPage: string;
  foundOn: string;
  note: string;
}

/** When the sources behind this page were last checked (IST). */
export const SITE_CHECKED_AT = '2026-12-03T08:15';

export const RECRUITMENTS: Recruitment[] = [
  {
    id: 'sbi-rajbhasha-adhikari-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Rajbhasha Adhikari (Specialist Cadre Officer, JMGS-I)',
    advtNo: 'CRPD/SCO/2026-27/32',
    noticeDate: '2026-11-30',
    vacancies: 21,
    qualifications: ['Postgraduate'],
    location: 'All India',
    start: '2026-11-30',
    end: '2026-12-20',
    endTime: null,
    feeEnd: '2026-12-20',
    editEnd: '2026-12-20',
    printEnd: '2027-01-04',
    nextStep: 'Online written test, tentatively January 2027 (as per the notice).',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598',
    applyUrl: 'https://ibpsreg.ibps.in/sbirajmoct26/',
    pageUrl: '/sbi-rajbhasha-adhikari-last-date-2026/',
    hindiName: 'राजभाषा अधिकारी',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    eligibilityOn: '2026-10-31',
    checkedOn: '2026-12-03',
    notes: [
      'Registration, fee payment and editing of application details all close on the same day.',
      'The official application page lists 4 Jan 2027 as the last date for printing your application.',
      'Neither the notice nor the application page gives a closing time.',
    ],
    changes: [
      { date: '2026-12-02', text: 'Listed after reading the official advertisement.' },
      {
        date: '2026-12-02',
        text: 'Re-checked the SBI careers page at 5:30 PM IST: no corrigendum or extension listed.',
      },
      {
        date: '2026-12-02',
        text: 'Correction, 6 PM IST: added the print deadline (4 Jan 2027) and editing closure (20 Dec 2026) from the official application page. Earlier this page said no print deadline was given.',
      },
      {
        date: '2026-12-03',
        text: 'Re-checked the SBI careers page and the official application page at 8:15 AM IST: dates unchanged, no corrigendum. Added the eligibility summary from the advertisement.',
      },
      {
        date: '2026-12-03',
        text: 'Re-checked again at 10:40 AM IST: dates unchanged, no corrigendum. Read the How to Apply, FAQ and Points to be Noted documents on the application page.',
      },
    ],
  },
  {
    id: 'exim-bank-mt-manager-2026',
    organisation: 'Export-Import Bank of India',
    orgShort: 'Exim Bank',
    orgType: 'Bank',
    post: 'Management Trainees (90) and Managers (30)',
    advtNo: 'HRM/MT/M/2026-27/05',
    vacancies: 120,
    qualifications: ['Graduate', 'Postgraduate', 'Professional'],
    location: 'All India',
    start: '2026-11-27',
    end: '2026-12-11',
    endTime: null,
    feeEnd: '2026-12-11',
    editEnd: '2026-12-11',
    printEnd: '2026-12-26',
    nextStep: 'Written examination, tentatively December 2026 (as per the notice).',
    noticeUrl:
      'https://www.eximbankindia.in/sites/default/files/2026-11/MT%20%20M%20Recruitment%20Advertisement%2012-11-2026.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/iebmtmnov26/',
    pageUrl: '/exim-bank-mt-manager-last-date-2026/',
    sourcePage: 'https://www.eximbankindia.in/careers',
    eligibilityOn: '2026-11-01',
    shortPost: 'Management Trainee and Manager',
    checkedOn: '2026-12-03',
    notes: [
      'Last day for applying and paying the exam fee is the same day.',
      'The official application page lists 26 Dec 2026 as the last date for printing your application.',
      'An addendum dated 20 Nov 2026 changes the Management Trainee (Banking Operations) posts. Read it with the advertisement.',
    ],
    changes: [
      { date: '2026-12-02', text: 'Entered from Exim’s advertisement and the IBPS application page.' },
      {
        date: '2026-12-03',
        text: 'Morning check, 8:15 AM IST, of the Exim careers list and the IBPS form: no date moved. The 20 Nov 2026 addendum is still the only notice for this drive and leaves every date as printed.',
      },
      {
        date: '2026-12-03',
        text: 'Re-checked both pages again at 9:40 PM IST: the IBPS table still shows 11/12/2026 for registration and editing and 26/12/2026 for printing; no new notice under this advertisement on the careers page.',
      },
    ],
  },
  {
    id: 'uco-bank-cro-2026',
    organisation: 'UCO Bank',
    orgShort: 'UCO Bank',
    orgType: 'Bank',
    post: 'Chief Risk Officer (CRO), fixed term',
    advtNo: 'HO/HRM/RECR/2026-27/COM-03',
    noticeDate: '2026-12-03',
    vacancies: 1,
    qualifications: ['Graduate', 'Professional'],
    location: 'All India',
    start: '2026-12-03',
    end: '2026-12-24',
    endTime: '23:59',
    feeEnd: '2026-12-24',
    nextStep:
      'Shortlisting by a screening committee, then a personal interview and/or other method; dates not announced.',
    noticeUrl:
      'https://www.uco.bank.in/documents/20120/1431577/Advertisement+Chief+Risk+Officer+%28CRO%29+dated+03.12.2026.pdf/f7dfd1d5-3746-5d5b-7462-e11b37d18047?t=1796225452827',
    applyUrl: 'https://onlineappl.ucoonline.bank.in/CRO_RCER/',
    pageUrl: '/uco-bank-cro-recruitment-last-date-2026/',
    sourcePage: 'https://www.uco.bank.in/job-opportunities',
    eligibilityOn: '2026-12-01',
    checkedOn: '2026-12-05',
    notes: [
      'Online registration and fee payment run 03-12-2026 to 24-12-2026; the application form gives 11:59 PM as the closing time.',
      'Eligibility, including age 40 to 57, is counted on 01-12-2026.',
      'No change is possible after the online form is submitted.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Taken from the 03-12-2026 advertisement and the UCO Bank careers list. At 2:45 PM IST the careers row’s “Click Here to Apply Online” link (onlineappl.ucoonline.bank.in/CRO_RCER/) returned “HTTP Status 404 – Not Found”, while other UCO forms on the same server loaded. Still the same at 2:50 PM IST.',
      },
      {
        date: '2026-12-04',
        text: 'At 6:00 PM IST the same link opened the live CRO application form. It shows “Last date to submit & pay 24-12-2026, 11:59 PM” and labels the recruitment HO/HRM/RECR/2026-27/COM-02, though the advertisement and careers row say COM-03.',
      },
      {
        date: '2026-12-05',
        text: 'Careers page re-checked at 7:57 AM IST: same COM-03 row, no corrigendum or extension. The row for the November 2023 CRO drive carries a notice that it was cancelled. The form was last opened on 4 Dec at 6:00 PM.',
      },
    ],
  },
  {
    id: 'rbi-grade-a-general-2026',
    organisation: 'Reserve Bank of India',
    orgShort: 'RBI',
    orgType: 'Bank',
    post: 'Officers in Grade ‘A’ (DR) (General), CSG Cadre, PY 2026',
    advtNo: 'RBISB/DA/03/2026-27',
    noticeDate: '2026-12-04',
    vacancies: 40,
    qualifications: ['Graduate', 'Postgraduate'],
    location: 'All India',
    start: '2026-12-04',
    end: '2026-12-24',
    endTime: '18:00',
    feeEnd: '2026-12-24',
    editEnd: '2026-12-24',
    printEnd: '2027-01-10',
    nextStep:
      'Online/CBT examination on 18 Jan 2027 (Monday), as per the notice; a paid two-day edit window comes first, dates to be notified.',
    noticeUrl: 'https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DARODR04122026A37D848FD2444868BB31132061902C99.PDF',
    applyUrl: 'https://ibpsreg.ibps.in/rbiocsgaug26/',
    pageUrl: '/rbi-grade-a-recruitment-last-date-2026/',
    sourcePage: 'https://opportunities.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5241',
    eligibilityOn: '2026-12-01',
    shortPost: 'Grade A Officers',
    checkedOn: '2026-12-19',
    notes: [
      'Registration and fee payment close at 6:00 PM IST on 24 Dec 2026, not at midnight.',
      'Reserved-category certificates must be held, in the prescribed format, by the same closing date.',
      'A two-day paid edit window follows the closing date; its dates will be notified.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Dates come from the RBI notice dated Dec 04, 2026 (Advt. No. RBISB/DA/03/2026-27), Appendix I and II, and the IBPS-hosted form, which lists printing until 10/01/2027.',
      },
      {
        date: '2026-12-19',
        text: 'At 2:19 PM IST the form still showed 24/12/2026 (06:00 PM) and offered new registration; RBI\'s Vacancies list had no extension notice above the 4 Dec entry. Appendix III (training by email by 24 Dec) and the Panel Year 2027 calendar were read too.',
      },
    ],
  },
  {
    id: 'sbi-sco-data-scientist-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Data Scientist posts (Chief Manager, Manager, Deputy Manager)',
    advtNo: 'CRPD/SCO/2026-27/31',
    vacancies: 20,
    qualifications: ['Engineering', 'Postgraduate'],
    location: 'All India',
    start: '2026-11-20',
    end: '2026-12-10',
    endTime: null,
    feeEnd: '2026-12-10',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/20112026_Final_ADV_CRPD_SCO_2026-27_31.pdf/30ed8874-9669-c1eb-17bd-e8e4dfe534bb?t=1795161793708',
    applyUrl: 'https://ibpsreg.ibps.in/sbifteoct26/',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    shortPost: 'Data Scientist posts',
    checkedOn: '2026-12-03',
    notes: [
      'Registration and fee payment close together.',
      'On the SBI careers page this card has the same title as the Rajbhasha Adhikari card. Match the advertisement number.',
    ],
    changes: [{ date: '2026-12-03', text: 'Row created from the advertisement on the SBI careers page.' }],
  },
  {
    id: 'psb-so-lateral-2026',
    organisation: 'Punjab & Sind Bank',
    orgShort: 'Punjab & Sind Bank',
    orgType: 'Bank',
    post: 'Specialist Officers (lateral) in MMGS II, MMGS III and SMGS IV',
    advtNo: 'Advertisement dated 30.11.2026',
    noticeDate: '2026-11-30',
    vacancies: 171,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering', 'Professional'],
    location: 'All India',
    start: '2026-12-01',
    end: '2026-12-15',
    endTime: null,
    feeEnd: '2026-12-15',
    editEnd: '2026-12-15',
    printEnd: '2026-12-30',
    nextStep: 'Online written test (date not announced), shortlisting, then interview at New Delhi.',
    noticeUrl: 'https://punjabandsind.bank.in/system/uploads/recruitment/7932_2026113023010497554.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/psbltoct26/',
    pageUrl: '/punjab-sind-bank-so-recruitment-last-date-2026/',
    sourcePage: 'https://punjabandsind.bank.in/content/recruitment',
    eligibilityOn: '2026-12-01',
    eligibilityNote: 'Age on 1 Dec; experience counted to 15 Dec',
    checkedOn: '2026-12-04',
    notes: [
      'Online application, edits and fee payment all close on 15.12.2026; no closing hour is printed.',
      'Age is counted on 01.12.2026, but qualification and experience on 15.12.2026.',
      'Each post needs its own application and fee.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Source documents: the 46-page advertisement of 30.11.2026, plus the IBPS-hosted form, where a printout is allowed up to 30/12/2026. No corrigendum on the recruitment page at 3:30 PM IST.',
      },
    ],
  },
  {
    id: 'nsc-trainee-2026',
    organisation: 'National Seeds Corporation Limited',
    orgShort: 'NSC',
    orgType: 'PSU',
    post: 'Trainee (Agriculture, QC, Marketing, Accounts), Diploma Trainee and other posts: 177 in all',
    advtNo: 'RECTT/2/NSC/2026',
    noticeDate: '2026-12-04',
    vacancies: 177,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering'],
    location: 'All India',
    start: '2026-12-09',
    end: '2027-01-08',
    endTime: null,
    feeEnd: '2027-01-08',
    nextStep:
      'Computer Based Test, tentatively on 21 Feb 2027; Trainees then go to document verification on CBT merit.',
    noticeUrl: 'https://www.indiaseeds.com/career/2026Rec/RecAdv2026.pdf',
    pageUrl: '/national-seeds-corporation-trainee-last-date-2026/',
    sourcePage: 'https://www.indiaseeds.com/current-vacancy',
    eligibilityOn: '2027-01-08',
    eligibilityNote: 'The last date itself',
    checkedOn: '2026-12-05',
    notes: [
      'Online application and fee payment run 09.12.2026 to 08.01.2027; no closing hour is printed.',
      'Age and qualifications are counted on the last date, 08.01.2027.',
      'As of 5 Dec 2026 the online application link was not yet on the site.',
    ],
    changes: [
      {
        date: '2026-12-05',
        text: 'Read for this page at 1:40 PM IST: the 29-page advertisement (uploaded 04.12.2026) and the NSC current-vacancy page. The page says the online application link “will be Provided soon”.',
      },
    ],
  },
  {
    id: 'upsc-cds-1-2027',
    organisation: 'Union Public Service Commission',
    orgShort: 'UPSC',
    orgType: 'Defence',
    post: 'Combined Defence Services Examination (I), 2027: IMA, INA, AFA, OTA (SSC men and women) — 451 vacancies',
    shortPost: 'CDS (I) 2027',
    hindiName: 'सीडीएस (I) 2027',
    advtNo: 'Examination Notice No. 4/2027-CDS-I',
    noticeDate: '2026-12-02',
    vacancies: 451,
    qualifications: ['Graduate', 'Engineering'],
    location: 'All India',
    start: '2026-12-02',
    end: '2026-12-22',
    endTime: '18:00',
    eligibilityNote: 'Printed as birth-date ranges per academy; AFA counts age on 1 Jan 2028.',
    nextStep: 'Written examination on 11 April 2027; the notice expects the written result in May 2027.',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/09/Notif-CDSE-I-27-Engl-02122027.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    pageUrl: '/upsc-cds-1-recruitment-last-date-2027/',
    sourcePage: 'https://www.upsc.gov.in/exam-notification/',
    checkedOn: '2026-12-08',
    notes: [
      'The form closes at 6:00 PM on 22.12.2026, and the Commission has said it will not open any correction facility after that.',
      'Academy preferences cannot be added or altered after submission; AFA counts only as first choice and OTA is always treated as last.',
      'Fee ₹200; women and SC/ST candidates pay nothing, OBC/EWS pay in full.',
    ],
    changes: [
      {
        date: '2026-12-08',
        text: 'All 42 pages of Notice 4/2027-CDS-I read against the four previous CDS notices in UPSC’s archive (I and II of 2025 and 2026). The upsc.gov.in notification row (3:26 PM IST) and the upsconline Examination Notices list (3:25 PM IST) both give 22 Dec 2026; only upsc.gov.in adds 06:00 PM.',
      },
    ],
  },
  {
    id: 'upsc-nda-na-1-2027',
    organisation: 'Union Public Service Commission',
    orgShort: 'UPSC',
    orgType: 'Defence',
    post: 'National Defence Academy and Naval Academy Examination (I), 2027: NDA 159th course and 121st INAC — 394 vacancies (24 for women)',
    shortPost: 'NDA & NA (I) 2027',
    hindiName: 'एनडीए (I) 2027',
    advtNo: 'Examination Notice No. 3/2027 NDA-I',
    noticeDate: '2026-12-02',
    vacancies: 394,
    qualifications: ['12th'],
    location: 'All India',
    start: '2026-12-02',
    end: '2026-12-22',
    endTime: '18:00',
    eligibilityNote: 'Born 1 July 2008 to 1 July 2011, both days included; unmarried.',
    nextStep: 'Written examination on 11 April 2027 (Mathematics 300 + GAT 600); written result expected in May 2027.',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    pageUrl: '/upsc-nda-na-1-recruitment-last-date-2027/',
    sourcePage: 'https://www.upsc.gov.in/exam-notification/',
    checkedOn: '2026-12-08',
    notes: [
      'Applications close at 6:00 PM on 22.12.2026; no correction of any field is offered after the window shuts.',
      'Class 12 students may apply but must show the pass certificate by 24 December 2027.',
      'Fee ₹100, waived for women, SC/ST and wards of JCOs/NCOs/ORs studying at Sainik or Military Schools.',
    ],
    changes: [
      {
        date: '2026-12-08',
        text: 'Notice 3/2027 NDA-I (42 pages) gone through and set beside UPSC’s NDA notices for I and II of 2025 and 2026 to track the birth-date range and the seat table. Its row on upsc.gov.in and row 3 of upsconline’s notice list were both on 22 Dec 2026 at 3:26 PM IST.',
      },
    ],
  },
  {
    id: 'ssc-steno-c-ldce-2026',
    organisation: 'Staff Selection Commission',
    orgShort: 'SSC',
    orgType: 'Central government',
    post: 'Grade ‘C’ Stenographers Limited Departmental Competitive Examination, 2026 (for regular Grade ‘D’ stenographers of CSSS, RBSSS, AFHQ, IFS(B), ECI and CVC): 320 vacancies',
    shortPost: 'Grade C Steno LDCE 2026',
    hindiName: 'ग्रेड सी स्टेनोग्राफर एलडीसीई 2026',
    advtNo: 'F. No. 4/12/2026-CONF-5',
    noticeDate: '2026-11-17',
    vacancies: 320,
    qualifications: ['12th'],
    location: 'All India',
    start: '2026-11-17',
    end: '2026-12-22',
    endTime: '23:00',
    extendedFrom: '2026-12-08',
    eligibilityNote:
      'Approved service counted to 1 Jul 2026 for five cadres (AFHQ moved there by the corrigendum); CVC still counts to 1 Jan 2026.',
    nextStep:
      'Printed application, forwarded by the Head of Department, must reach SSC (NR), New Delhi by 05.01.2027 (1800 hrs); CBE in Feb–Mar 2027, Delhi-NCR only.',
    noticeUrl: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_STENO-LDC_2026.pdf',
    applyUrl: 'https://ssc.gov.in/',
    pageUrl: '/ssc-grade-c-stenographer-ldce-recruitment-last-date-2026/',
    sourcePage: 'https://ssc.gov.in/home/notice-board',
    checkedOn: '2026-12-08',
    notes: [
      'Corrigendum of 04.12.2026 moved the online close from 08.12.2026 to 22.12.2026, 2300 hrs.',
      'The printed copy, forwarded through the Head of Department, now has until 05.01.2027 (1800 hrs); 12.01.2027 from abroad, A&N Islands and Lakshadweep.',
      'Open only to regularly appointed Stenographers Grade ‘D’ of the six listed cadres; ECI and CVC subject to their recruitment rules.',
    ],
    changes: [
      {
        date: '2026-12-08',
        text: 'Notice (39 pages, 17.11.2026) and the 04.12.2026 corrigendum read, along with SSC’s 2025 LDCE papers: notice, addendum, corrigendum, CBE result, skill-test notice and revised vacancies. On the ssc.gov.in Notice Board at 3:52 PM IST the corrigendum heads the Departmental Exams tab, while the STENOLDC tab (opened at 3:49 PM) showed no entries.',
      },
    ],
  },
  {
    id: 'esic-imo-gr2-cmse-2025',
    organisation: "Employees' State Insurance Corporation",
    orgShort: 'ESIC',
    orgType: 'Central government',
    post: 'Insurance Medical Officer Grade-II (IMO Gr.-II), Level 10, from the UPSC CMSE-2025 list on PRATIBHA Setu: 871 vacancies (139 backlog)',
    shortPost: 'IMO Grade-II via CMSE-2025',
    hindiName: 'ईएसआईसी आईएमओ ग्रेड II',
    advtNo: 'Console Sl. No. 12827/2026',
    noticeDate: '2026-12-03',
    vacancies: 871,
    qualifications: ['Professional'],
    location: 'All India',
    start: '2026-12-08',
    end: '2027-02-01',
    endTime: null,
    eligibilityOn: '2025-08-01',
    eligibilityNote:
      'Age not above 35 on 01.08.2025; other eligibility tied to 11.03.2025, the CMSE-2025 closing date; name must be on the PRATIBHA Setu list on 01.02.2027.',
    nextStep: 'Merit list from CMSE-2025 marks (shared by UPSC with your consent), then dossier verification.',
    noticeUrl:
      'https://esic.gov.in/attachments/recruitmentfile/Advertisement_for_Recruitment_of_Insurance_Medical_Officers_Grade_II_IMO_Gr_II_in_ESI_Corporation_quot_and_quot_Details_of_candidates_of_Combined_Medical_Services_Examination_2025_on_the_PRATIBHA_Setu_portal_of_UPSC_1796709134.pdf',
    pageUrl: '/esic-imo-grade-2-recruitment-last-date-2027/',
    sourcePage: 'https://esic.gov.in/recruitments',
    checkedOn: '2026-12-08',
    notes: [
      'Paper application by Speed Post, to reach the Joint Director (Recruitment), ESIC HQ, New Delhi by 01.02.2027; 08.02.2027 from the North-East, Ladakh, A&N, Lakshadweep and named HP areas. No hour is printed.',
      'Only doctors on UPSC’s CMSE-2025 PRATIBHA Setu list can apply; ESIC’s copy of that list has 764 names.',
      'Email applications are not accepted.',
    ],
    changes: [
      {
        date: '2026-12-08',
        text: 'Read the 26-page advertisement (signed 03.12.2026) and the 44-page CMSE-2025 candidate list ESIC posted with it, then the January 2026 round (CMSE-2024 list, 225 seats) and its dossier-verification notice. The esic.gov.in Recruitments row, checked at 4:06 PM IST, shows publish date 2026-12-08 and last date 2027-02-01.',
      },
    ],
  },
  {
    id: 'upsc-advt-13-2026',
    organisation: 'Union Public Service Commission',
    orgShort: 'UPSC',
    orgType: 'Central government',
    post: 'Dental Surgeon, Ayurveda & Homeopathic Physician, Scientist B',
    advtNo: '13/2026',
    vacancies: 13,
    qualifications: ['Professional', 'Postgraduate'],
    location: 'All India',
    start: '2026-11-14',
    end: '2026-12-04',
    endTime: '18:00',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/11/AdvtNo-13-2026-Engl-131126_0.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    sourcePage: 'https://www.upsc.gov.in/advertisements/',
    shortPost: 'Dental Surgeon, Physician, Scientist B',
    checkedOn: '2026-12-03',
    notes: [
      'The advertisement gives a closing time: 6 PM (1800 hrs) on the last date, not midnight.',
      'Eligibility is decided as on the closing date.',
      'Posts: 5 Dental Surgeon (Health Ministry), 2 Ayurveda Physician and 1 Homeopathic Physician (NDMC), 5 Scientist B (Botanical Survey of India).',
    ],
    changes: [
      { date: '2026-12-02', text: 'Found on the UPSC advertisements page; dates not shown until the PDF was read.' },
      { date: '2026-12-03', text: 'Dates added from the advertisement PDF.' },
    ],
  },
  {
    id: 'union-bank-cro-2026',
    organisation: 'Union Bank of India',
    orgShort: 'Union Bank',
    orgType: 'Bank',
    post: 'Chief Risk Officer (CRO), contractual',
    advtNo: 'Notification dated 30.11.2026',
    noticeDate: '2026-11-30',
    vacancies: 1,
    qualifications: ['Graduate', 'Professional'],
    location: 'Mumbai',
    start: '2026-12-01',
    end: '2026-12-21',
    endTime: '23:59',
    feeEnd: '2026-12-21',
    nextStep: 'Shortlisting and/or assessment and/or personal interview; dates not announced.',
    noticeUrl: 'https://www.unionbankofindia.bank.in/pdf/CRO-Notification-nov-26.pdf',
    applyUrl: 'https://ekam.unionbankofindia.bank.in/career/',
    pageUrl: '/union-bank-of-india-cro-recruitment-last-date-2026/',
    sourcePage: 'https://www.unionbankofindia.bank.in/en/common/recruitment',
    eligibilityOn: '2026-12-01',
    checkedOn: '2026-12-04',
    notes: [
      'Applications and fee payment close at 23:59:59 hrs on 21.12.2026.',
      'Age, qualification, certification and experience are all counted as of 01.12.2026.',
      'No change is permitted after the application fee is paid.',
    ],
    changes: [
      {
        date: '2026-12-04',
        text: 'Built from the notification dated 30.11.2026 and the Union Bank recruitment page. At 3:40 PM IST the ekam career portal listed the post with “Last date to apply 21/12/2026”; its opportunity card read “16 days to apply”.',
      },
      {
        date: '2026-12-04',
        text: 'Re-checked at 6:25 PM IST: the job page still shows “Last date to apply 21/12/2026”, and the recruitment page has no corrigendum.',
      },
    ],
  },
  {
    id: 'ippb-cyber-security-expert-2026',
    organisation: 'India Post Payments Bank',
    orgShort: 'IPPB',
    orgType: 'Bank',
    post: 'Cyber Security Expert, on contract (3 years, extendable by 2)',
    advtNo: 'IPPB/CO/HR/RECT/2026-27/02',
    noticeDate: '2026-12-01',
    vacancies: 7,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering'],
    location: 'New Delhi',
    start: '2026-12-05',
    end: '2026-12-25',
    endTime: '23:59',
    feeEnd: '2026-12-25',
    editEnd: '2026-12-25',
    printEnd: '2027-01-09',
    nextStep:
      'Screening of applications, then an online or offline interview for 100 marks and a CTC negotiation meeting; no dates announced.',
    noticeUrl: 'https://ippbonline.bank.in/documents/20133/133019/1796453898725.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/ippbcsenov26/',
    pageUrl: '/ippb-cyber-security-expert-recruitment-last-date-2026/',
    sourcePage: 'https://ippbonline.bank.in/web/ippb/current-openings',
    eligibilityOn: '2026-10-01',
    checkedOn: '2026-12-05',
    notes: [
      'Online registration and fee payment close at 11:59 PM on 25.12.2026, Christmas Day.',
      'Age, qualification and experience are counted as on 01.10.2026.',
      'The IBPS form allows printing the application until 09.01.2027.',
    ],
    changes: [
      {
        date: '2026-12-05',
        text: 'IPPB’s scanned advertisement (20 pages, dated 01.12.2026), its current-openings row and the IBPS form, all opened at 3:49 PM IST. Registration was live and the form’s Important Events agree with clause 1.',
      },
    ],
  },
  {
    id: 'upsc-advt-14-2026',
    organisation: 'Union Public Service Commission',
    orgShort: 'UPSC',
    orgType: 'Central government',
    post: 'Specialist Grade-III (Microbiology) and Grade-II (Radio-diagnosis)',
    advtNo: '14/2026',
    vacancies: 8,
    qualifications: ['Professional', 'Postgraduate'],
    location: 'All India',
    start: '2026-11-28',
    end: '2026-12-18',
    endTime: '18:00',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/11/AdvtNo-14-2026-Engl-271126.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    sourcePage: 'https://www.upsc.gov.in/advertisements/',
    checkedOn: '2026-12-03',
    notes: [
      'The advertisement gives a closing time: 6 PM (1800 hrs) on the last date, not midnight.',
      'Eligibility is decided as on the closing date.',
      'Posts: 6 Specialist Grade-III (Microbiology or Bacteriology, Health Ministry), 2 Specialist Grade-II Radio-diagnosis (NDMC).',
    ],
    changes: [
      { date: '2026-12-02', text: 'Found on the UPSC advertisements page; dates not shown until the PDF was read.' },
      { date: '2026-12-03', text: 'Dates added from the advertisement PDF.' },
    ],
  },
  {
    id: 'nlc-nurse-paramedics-2026',
    organisation: 'NLC India Limited',
    orgShort: 'NLC',
    orgType: 'PSU',
    post: 'Nurse, Nursing Assistants, Maternity Assistant and five paramedical posts on Fixed Term Employment: 56 in all',
    advtNo: '09/2026',
    noticeDate: '2026-12-04',
    vacancies: 56,
    qualifications: ['10th', '12th', 'Graduate', 'Professional'],
    location: 'Tamil Nadu',
    start: '2026-12-05',
    end: '2027-01-04',
    endTime: '17:00',
    feeEnd: '2027-01-04',
    nextStep:
      'Computer Based Test at a date and venue to be announced on the NLC careers page; final submission for those already registered and paid closes 6 Jan 2027, 5 PM.',
    noticeUrl: 'https://www.nlcindia.in/nlcilapi/cmp/static/downloadfile/99406',
    applyUrl: 'https://web.nlcindia.in/rec092026/index.php',
    pageUrl: '/nlc-nurse-paramedics-recruitment-last-date-2026/',
    sourcePage: 'https://www.nlcindia.in/website/en/careers/jobs/currentopenings.html',
    eligibilityOn: '2026-12-01',
    eligibilityNote: 'Also qualification and council registration',
    shortPost: 'Nurse and Paramedics',
    checkedOn: '2026-12-05',
    notes: [
      'Online registration closes at 17:00 hrs on 04.01.2027; fee payment closes at 23:45 hrs the same day.',
      'Candidates who registered and paid in time may submit the application until 17:00 hrs on 06.01.2027.',
      'Age, qualification and registration are counted as on 01.12.2026, not on the last date.',
    ],
    changes: [
      {
        date: '2026-12-05',
        text: 'Sources opened at 3:04 PM IST: the 17-page detailed advertisement (04-12-2026), the corrigendum to the press advertisement (03-12-2026) and the application portal. The portal was open, and its Important Dates table matches clause 19 of the advertisement.',
      },
    ],
  },
  {
    id: 'jkb-apprentices-2026-dec',
    organisation: 'Jammu & Kashmir Bank',
    orgShort: 'J&K Bank',
    orgType: 'Bank',
    post: 'Apprentices under the Apprentices Act, 1961 (NAPS, one year, graduates): 614 seats in J&K and Ladakh',
    shortPost: 'Apprentices (NAPS)',
    advtNo: 'JKB/HR/Rectt/2026-523',
    noticeDate: '2026-12-02',
    vacancies: 614,
    qualifications: ['Graduate'],
    location: 'Jammu & Kashmir and Ladakh',
    start: '2026-12-07',
    end: '2026-12-26',
    endTime: null,
    eligibilityOn: '2026-10-01',
    eligibilityNote:
      'Age 20–28 on 01.10.2026; with relaxation the ceiling is 35 on the day the NAPS contract is generated.',
    nextStep:
      'District-wise merit list on graduation percentage; shortlisted candidates are emailed for document verification.',
    noticeUrl: 'https://jkb.bank.in/sites/default/files/2026-12/Annexure-B.pdf',
    pageUrl: '/jk-bank-apprentice-recruitment-last-date-2026/',
    sourcePage: 'https://jkb.bank.in/career',
    checkedOn: '2026-12-07',
    notes: [
      'Two steps: apply to the opportunity on the NAPS portal from 07.12.2026 to 21.12.2026, then fill the Additional Application Form from 22.12.2026 to 26.12.2026. The form link is emailed only to NAPS applicants.',
      'The notice prints no closing hour for either step.',
      'No written test and no application fee are mentioned; merit is the graduation percentage, district by district.',
      'Open only to domiciles of the UT of J&K and the UT of Ladakh, each applying for their own district.',
    ],
    changes: [
      {
        date: '2026-12-07',
        text: 'Read the seven pages of Annexure-B.pdf (ref. 2026-523, signed 02-12-2026, uploaded 4 December) at 3:16 PM IST, then set them against April 2026’s apprentice notification, its extension notice, exam notice, result, cut-off table and DV schedule from the same careers tab. The careers tab was rechecked at 3:29 PM IST; this drive has a Know More card and no Apply Online card.',
      },
    ],
  },
  {
    id: 'rcf-unionised-2026',
    organisation: 'Rashtriya Chemicals and Fertilizers Limited',
    orgShort: 'RCF',
    orgType: 'PSU',
    post: 'Technician Trainee (Mechanical, Electrical, Instrumentation) and Equipment Attendant Grade II, unionised category: 56 posts',
    shortPost: 'Technician Trainee, Equipment Attendant',
    advtNo: '15072026',
    noticeDate: '2026-12-04',
    vacancies: 56,
    qualifications: ['10th', 'Engineering', 'Graduate'],
    location: 'Maharashtra',
    start: '2026-12-05',
    end: '2026-12-21',
    endTime: '17:00',
    feeEnd: '2026-12-21',
    editEnd: '2026-12-21',
    printEnd: '2027-01-05',
    eligibilityOn: '2026-02-01',
    nextStep: 'Online test in Mumbai and Nagpur; the date will be on the admit card.',
    noticeUrl: 'https://www.rcfltd.com/files/Revised%20Detailed%20Advertisement%2004%2012%202026(1).pdf',
    applyUrl: 'https://ibpsreg.ibps.in/rcfvpjul26/',
    pageUrl: '/rcf-technician-trainee-equipment-attendant-recruitment-last-date-2026/',
    sourcePage: 'https://www.rcfltd.com/hrrecruitment/recruitment-1',
    checkedOn: '2026-12-07',
    notes: [
      'Registration, editing and fee payment close at 5:00 pm on 21.12.2026; the IBPS form allows printing until 05.01.2027, 5:00 pm.',
      'Eligibility (age, qualification, experience) is reckoned on 01.02.2026.',
      'The Junior Fireman Grade-II post was withdrawn by corrigendum dated 04.12.2026.',
      'An older card on the same RCF page still shows the 81-post version closing 19.12.2026.',
    ],
    changes: [
      {
        date: '2026-12-07',
        text: 'Compared both versions of advertisement 15072026 (the 81-post file dated 27-11-2026 and the revised 56-post file of 04-12-2026), the 04.12.2026 corrigendum, RCF’s recruitment page and the IBPS form, between 2:49 and 2:54 PM IST. The form and the revised advertisement agree on 21.12.2026, 5:00 pm.',
      },
    ],
  },
  {
    id: 'sbi-sco-security-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Manager (Security) / Deputy Manager (Security)',
    advtNo: 'CRPD/SCO/2026-27/28',
    vacancies: 60,
    qualifications: ['Graduate'],
    location: 'All India',
    start: '2026-11-04',
    end: '2026-12-02',
    endTime: null,
    extendedFrom: '2026-11-25',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/03112026_1_ADV_Security+Officer.pdf/69e017fe-5e1c-6312-c285-8855f9882102?t=1793713497818',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-03',
    notes: ['The advertisement gave 25 Nov 2026; the SBI careers page shows registration extended till 02.12.2026.'],
    changes: [
      {
        date: '2026-12-03',
        text: 'Added after closing, for the record: the SBI careers page shows “Online Registration Extended till 02.12.2026”.',
      },
    ],
  },
  {
    id: 'bob-contract-advt-21-2026',
    organisation: 'Bank of Baroda',
    orgShort: 'Bank of Baroda',
    orgType: 'Bank',
    post: 'Deputy Manager, AVP I and Deputy Vice President on contract (27 posts: digital banking, AI, information security, cash management)',
    shortPost: '138 contract posts (Advt 21)',
    hindiName: 'बैंक ऑफ बड़ौदा भर्ती',
    advtNo: 'BOB/HRM/REC/ADVT/2026/21',
    noticeDate: '2026-12-08',
    vacancies: 138,
    qualifications: ['Graduate', 'Engineering', 'Postgraduate'],
    location: 'All India',
    start: '2026-12-08',
    end: '2026-12-28',
    endTime: null,
    feeEnd: '2026-12-28',
    eligibilityOn: '2026-12-01',
    noticeUrl:
      'https://bankofbaroda.bank.in/-/media/Project/BOB/CountryWebsites/India/Career/2026/26-12/Detailed-Advertisement-07-25.pdf',
    applyUrl: 'https://bankappsweb.bankofbaroda.bank.in/Prof_Recruit_Cont/',
    pageUrl: '/bank-of-baroda-contract-recruitment-last-date-2026/',
    sourcePage: 'https://bankofbaroda.bank.in/career/current-opportunities',
    checkedOn: '2026-12-08',
    notes: [
      'One date, 28-12-2026, covers both the form and the fee; page 1 prints no hour.',
      '75 of the 138 vacancies are marked as unfilled from previous recruitment exercises (page 7).',
      'Upper-age relaxation applies only to posts that have reservation roster points (page 8).',
      'Advt 22, for 105 regular posts, opened and closes on the same dates but uses a different form.',
    ],
    changes: [
      {
        date: '2026-12-08',
        text: 'Opening day. All 33 pages of Advt 21 gone through, alongside Advt 22 and the bank’s 2024–2026 contract notices, addenda and select lists. By 2:11 PM IST the careers entry for Advt 21 held one file, the advertisement, and gave 28 Dec 2026; its registration screen was open.',
      },
    ],
  },
  {
    id: 'bob-regular-advt-22-2026',
    organisation: 'Bank of Baroda',
    orgShort: 'Bank of Baroda',
    orgType: 'Bank',
    post: 'Manager – AI Engineer (MMG/S-II, 103 seats) and two Company Secretariat officers (JMG/S-I and MMG/S-II), regular basis',
    shortPost: 'AI Engineer + CS, 105 regular posts (Advt 22)',
    hindiName: 'बैंक ऑफ बड़ौदा एआई इंजीनियर भर्ती',
    advtNo: 'BOB/HRM/REC/ADVT/2026/22',
    noticeDate: '2026-12-08',
    vacancies: 105,
    qualifications: ['Engineering', 'Postgraduate', 'Professional'],
    location: 'All India',
    start: '2026-12-08',
    end: '2026-12-28',
    endTime: null,
    feeEnd: '2026-12-28',
    eligibilityOn: '2026-12-01',
    eligibilityNote:
      'Age and experience counted on 01.12.2026: AI Engineer 23–33, Company Secretariat 24–36 (JMG/S-I) and 25–37 (MMG/S-II).',
    noticeUrl:
      'https://bankofbaroda.bank.in/-/media/Project/BOB/CountryWebsites/India/Career/2026/26-12/Detailed-Advertisement-08-08.pdf',
    applyUrl: 'https://bankappsweb.bankofbaroda.bank.in/Professional_Recruitment/',
    pageUrl: '/bank-of-baroda-ai-engineer-recruitment-last-date-2026/',
    sourcePage:
      'https://bankofbaroda.bank.in/career/current-opportunities/recruitment-of-professionals-on-regular-basis-in-various-departments-28-12',
    checkedOn: '2026-12-08',
    notes: [
      '18 of the 103 AI Engineer seats are "unfilled vacancies" from earlier exercises; the footnote saying so exists only in the file uploaded on 8 December.',
      'Fee ₹850 for General, EWS and OBC; ₹175 for SC, ST, PwBD, ex-servicemen and women. Neither the PDF nor the Know More page gives a closing hour.',
      'The two Company Secretariat posts are unreserved with no roster points, so para 3.1 allows them no upper-age relaxation.',
    ],
    changes: [
      {
        date: '2026-12-08',
        text: 'Two uploads of the 18-page advertisement compared line by line (07-26, saved 7 Dec 6:49 PM; 08-08, saved 8 Dec 5:22 AM). The Know More page and the Professional_Recruitment gateway were opened at 2:57 PM IST. January 2026’s IT advertisement and its May–August shortlists and AI result were also read, with the five 2026 regular-basis addenda.',
      },
    ],
  },
  {
    id: 'icg-assistant-commandant-2028',
    organisation: 'Indian Coast Guard',
    orgShort: 'ICG',
    orgType: 'Defence',
    post: 'Assistant Commandant (General Duty and Technical), 2028 course: 119 permanent and 51 short-service seats, men and women',
    shortPost: 'Assistant Commandant 2028',
    hindiName: 'भारतीय तटरक्षक सहायक कमांडेंट',
    advtNo: 'CBC 10119/11/0003/2627 (PA) and 10119/11/0011/2627 (SSA)',
    noticeDate: '2026-12-12',
    vacancies: 170,
    qualifications: ['Graduate', 'Engineering'],
    location: 'All India',
    start: '2026-12-14',
    end: '2026-12-27',
    endTime: '23:30',
    eligibilityOn: '2027-07-01',
    eligibilityNote: 'Age on 1 Jul 2027; degree proof by 31 Oct 2027',
    nextStep: 'Stage-I CGCAT on 16 Jan 2027 (tentative schedule), Stage-II PSB in Feb 2027.',
    noticeUrl: 'https://joinindiancoastguard.cdac.in/cgcat/upcoming',
    pageUrl: '/indian-coast-guard-assistant-commandant-recruitment-last-date-2026/',
    sourcePage: 'https://joinindiancoastguard.cdac.in/cgcat/',
    checkedOn: '2026-12-07',
    notes: [
      'Both advertisements give 14 Dec 2026 (1100 hr) to 27 Dec 2026 (2330 hr) for online applications.',
      'Age is counted on 01 Jul 2027: born 02 Jul 2002 to 01 Jul 2006, both dates inclusive.',
      'The newspaper text is for guidance; the advertisements say the joinindiancoastguard.cdac.in version prevails.',
      'No registration link for the 2028 course was on the ICG portal when checked.',
    ],
    changes: [
      {
        date: '2026-12-07',
        text: 'Two scanned advertisements from the Employment News issue of 12–18 Dec 2026 (pages 36–40 for short service, 41–45 for permanent) were read alongside ICG’s sites at 2:20–2:24 PM IST. indiancoastguard.gov.in/recruitment and the CGCAT portal’s Upcoming Opportunities still listed only the 2026 and 2027 batches.',
      },
    ],
  },
  {
    id: 'bel-milcom-sae-ft-2026',
    organisation: 'Bharat Electronics Limited',
    orgShort: 'BEL',
    orgType: 'PSU',
    post: 'Senior Assistant Engineer (FT), E-I Grade on 5-year Fixed Tenure, Military Communication SBU, Bengaluru Complex: 33 posts (IND01 27, PBL01 4, LKS01 2)',
    shortPost: 'Sr. Asst. Engineer (Mil Com, fixed tenure)',
    hindiName: 'बीईएल सीनियर असिस्टेंट इंजीनियर',
    advtNo: '383/HR/MIL.COM.&NWCS',
    noticeDate: '2026-12-09',
    vacancies: 33,
    qualifications: ['Engineering'],
    location: 'All India',
    start: '2026-12-09',
    end: '2026-12-29',
    endTime: '23:59',
    feeEnd: '2026-12-29',
    eligibilityOn: '2026-12-01',
    eligibilityNote: 'Upper age (28 for UR) and the one year of post-B.E. experience are both counted on 01.12.2026.',
    nextStep:
      'Written test (85 marks) for shortlisted applicants, then an interview (15 marks) for 1 in 5 by category; dates by email and on bel-india.in.',
    noticeUrl: 'https://bel-india.in/wp-content/uploads/2026/12/CS-FTE-Web-Advt-Final.pdf',
    applyUrl: 'https://jobapply.in/bel2026milcomsae/',
    pageUrl: '/bel-senior-assistant-engineer-recruitment-last-date-2026/',
    sourcePage: 'https://bel-india.in/job-notifications/',
    checkedOn: '2026-12-09',
    notes: [
      'The advertisement gives 29.12.2026 with no hour; the jobapply.in portal prints 29-Dec-2026 23:59, and its Schedule page applies that to the fee payment as well.',
      'B.E./B.Tech in Electronics & Communication (or Electronics, Telecommunication, E&T, Communication), 55% for GEN/EWS/OBC, pass class for SC/ST/PwBD.',
      'A separate Mil Com advertisement for ex-servicemen (7 posts, diploma, 15 years) closes the same day by post, not online.',
    ],
    changes: [
      {
        date: '2026-12-09',
        text: 'Checked on the day the form opened, between 12:05 and 12:10 PM IST. We read the 7-page notice 383/HR/MIL.COM.&NWCS (dated 09.12.2026), the ex-servicemen notice just above it, and the jobapply.in pages: the form page, the schedule, the help page and the 12-page guide. The form page gives the 23:59 closing time that the PDF leaves out. Its schedule page still says applications began on 25-Nov-2026.',
      },
    ],
  },
  {
    id: 'ipa-alhw-je-2026',
    organisation: 'Indian Ports Association',
    orgShort: 'IPA',
    orgType: 'Central government',
    post: 'Junior Engineer (Civil) 20 and Junior Engineer (Mechanical) 8 for Andaman Lakshadweep Harbour Works (ALHW), Pay Level 6, Group B, island posting',
    shortPost: 'ALHW Junior Engineer (Civil/Mechanical)',
    hindiName: 'एएलएचडब्ल्यू जूनियर इंजीनियर',
    advtNo: '2026/ALHW/01',
    noticeDate: '2026-11-27',
    vacancies: 28,
    qualifications: ['Engineering'],
    location: 'Andaman & Nicobar Islands and Lakshadweep',
    start: '2026-12-07',
    end: '2027-01-07',
    endTime: null,
    feeEnd: '2027-01-07',
    eligibilityOn: '2027-01-07',
    eligibilityNote:
      'Maximum age 30 is taken on the last date of filing the application; certificates must be valid on the closing date.',
    nextStep: 'Computer Based Test of 100 marks; IPA says it will announce the test date about 21 days ahead.',
    noticeUrl: 'https://ipa.org.in/upload/media/media-2026112810443561743639.pdf',
    applyUrl: 'https://jobapply.in/IPA2026ALHW/',
    pageUrl: '/ipa-alhw-junior-engineer-recruitment-last-date-2027/',
    sourcePage: 'https://ipa.org.in/recruitment-view/87/je-civil-20-posts-je-mechanical-08-posts',
    checkedOn: '2026-12-09',
    notes: [
      'The advertisement marks 7 December 2026 and 7 January 2027 as "(tentative)"; the IPA listing and the jobapply.in schedule both show 07-Jan-2027 as the last date. No closing hour is printed anywhere.',
      'Diploma in Civil or Mechanical Engineering; B.E./B.Tech or M.E./M.Tech in the same branch is also accepted, with no extra weight.',
      'Fee per the advertisement: UR Rs 400, OBC/EWS Rs 300, SC/ST/women/PwBD nil. The portal guide and FAQ charge SC/ST/women Rs 200.',
    ],
    changes: [
      {
        date: '2026-12-09',
        text: 'Day three of the form (2:20–2:25 PM IST). Sources opened: the 15-page job notice dated 27.11.2026, IPA’s openings list and job page, and on jobapply.in the form page, schedule, 14-page guide and 18-page FAQ. IPA’s Chennai Port hiring of February 2026 and its date-change notice were opened for comparison.',
      },
    ],
  },
  {
    id: 'midhani-srd-2026',
    organisation: 'Mishra Dhatu Nigam Limited',
    orgShort: 'MIDHANI',
    orgType: 'PSU',
    post: 'Special Recruitment Drive for SC/ST/OBC backlog vacancies: 17 posts in 10 roles, from Senior Manager to Refractory Mason',
    shortPost: 'SC/ST/OBC backlog drive (17 posts)',
    hindiName: 'मिधानि भर्ती',
    advtNo: 'MDN/HR/E/NE/2/26',
    noticeDate: '2026-12-09',
    vacancies: 17,
    qualifications: ['10th', 'Engineering', 'Postgraduate'],
    location: 'Hyderabad (posting anywhere in India; one post at Rohtak)',
    start: '2026-12-09',
    end: '2027-01-08',
    endTime: null,
    eligibilityOn: '2026-12-09',
    eligibilityNote:
      'Age, qualification and experience are all judged on 09 Dec 2026, the advertisement date, not on the last date.',
    nextStep:
      'Shortlisting from the paper applications; interview (sometimes a written test) for posts 1–5, written test and trade test for posts 6–10. Dates by email and on the careers page.',
    noticeUrl:
      'https://midhani-india.in/WordPress-content/uploads/2018/11/Detailed-Advertisement_SRD_Final_English.pdf',
    applyUrl: 'https://midhani-india.in/WordPress-content/uploads/2018/11/Application-Format_Backlog-Posts_Final.doc',
    pageUrl: '/midhani-recruitment-last-date-2027/',
    sourcePage: 'https://midhani-india.in/department_hrd/career-at-midhani/',
    checkedOn: '2026-12-09',
    notes: [
      'Paper application only: the filled form, document copies and (if payable) a Rs 500 demand draft must reach Manager (HR), Corporate Office, MIDHANI, Kanchanbagh, Hyderabad 500 058 by 08 Jan 2027, by post or courier. Hand delivery is not accepted. No closing hour is printed.',
      'Only SC, ST and OBC (non-creamy layer) candidates can fill these backlog posts.',
      'The careers page describes the application format as a 75 KB PDF; the link opens a Word (.doc) file.',
    ],
    changes: [
      {
        date: '2026-12-09',
        text: 'Opened on the advertisement’s own date, 2:50–2:52 PM IST: the 5-page advertisement, the 3-page Word application form and the careers table, plus MIDHANI’s GM/GGM drive of May 2026 with its corrigendum and its result note of 30 Sep 2026.',
      },
    ],
  },
  {
    id: 'itat-member-2026',
    organisation: 'Income Tax Appellate Tribunal',
    orgShort: 'ITAT',
    orgType: 'Central government',
    post: 'Member (Judicial) 10 and Member (Accountant) 11, selected by a Search-cum-Selection Committee (Department of Legal Affairs circular)',
    shortPost: 'ITAT Member (Judicial / Accountant)',
    hindiName: 'आयकर अपीलीय अधिकरण सदस्य',
    advtNo: 'A-22011/2/2025-ADMIN-III/(E.155717)',
    noticeDate: '2026-11-27',
    vacancies: 21,
    qualifications: ['Professional'],
    location: 'All India (any ITAT bench)',
    start: '2026-11-27',
    end: '2026-12-27',
    endTime: null,
    nextStep:
      'The Search-cum-Selection Committee shortlists applicants for a personal interaction; final choice on qualification, experience and that interaction.',
    noticeUrl: 'https://itat.gov.in/public/files/upload/1796733344-dhUGZj4H-CMS.pdf',
    applyUrl: 'https://limbs.gov.in/ITAT/',
    pageUrl: '/itat-member-recruitment-last-date-2026/',
    sourcePage: 'https://itat.gov.in/page/recruitment_news',
    checkedOn: '2026-12-09',
    notes: [
      'Online applications on limbs.gov.in/ITAT by 27.12.2026, a Sunday; no closing hour is printed.',
      'Serving ITAT Members, judicial officers and government servants who apply online by 27.12.2026 get two more weeks for the proper-channel papers (Annexures II and III, APARs, vigilance clearance).',
      'The 7-page circular on itat.gov.in includes Annexures I–III; the copy on limbs.gov.in has only the 2-page circular, with the annexures as a separate file.',
    ],
    changes: [
      {
        date: '2026-12-09',
        text: 'Looked at between 3:11 and 3:15 PM IST. Sources used: the 7-page scan on itat.gov.in. From limbs.gov.in: the 2-page circular, the newspaper notice, the FAQ and the help panel. Pay figures come from the 2026 Tribunal rules. itat.gov.in says the circular went up on 08-Dec-2026.',
      },
    ],
  },
  {
    id: 'aiesl-aviation-technician-2026',
    organisation: 'AI Engineering Services Limited',
    orgShort: 'AIESL',
    orgType: 'PSU',
    post: 'Junior Aviation Technician / Aviation Technician or higher grade (B1, B2, ancillary sheet metal), Northern Region, on a 5-year fixed-term contract',
    shortPost: 'AIESL Aviation Technician (Northern Region)',
    hindiName: 'एआई इंजीनियरिंग सर्विसेज एविएशन टेक्नीशियन',
    advtNo: 'AIESL/HR-HQ/2026/ (number left blank)',
    noticeDate: '2026-12-02',
    vacancies: 60,
    qualifications: ['12th', 'Engineering'],
    location: 'New Delhi',
    start: '2026-12-03',
    end: '2026-12-18',
    endTime: null,
    eligibilityOn: '2026-12-01',
    nextStep:
      'Shortlisted applicants are called by email or phone for a written exam, skill or trade test and interview in Delhi, as each level requires.',
    noticeUrl: 'https://aiesl.in/public/storage/careers/documents/1796303332_6b1169e465dd5.pdf',
    applyUrl: 'https://forms.gle/zkb9PzD7Lf56Eipt7',
    pageUrl: '/aiesl-aviation-technician-recruitment-last-date-2026/',
    sourcePage: 'https://aiesl.in/careers',
    checkedOn: '2026-12-09',
    notes: [
      'Three Google Forms (B1/B2, ancillary sheet metal, retired defence personnel); the notice says apply on or before 18 December 2026 (Friday) and prints no closing hour.',
      'Age and eligibility are judged as on 1 December 2026, a day before the notice date.',
      'Fee Rs 1,000 for General, EWS and OBC, paid by UPI or net banking to an HDFC Bank account; SC, ST and ex-servicemen pay nothing.',
    ],
    changes: [
      {
        date: '2026-12-09',
        text: 'At 3:45 PM IST the AIESL careers table showed this drive as row 1, start 03 Dec 2026, last date 18 Dec 2026, with the 13-page notice and three Google Form buttons. All three forms asked for a Google sign-in before showing any question. The February 2024 Northern Region notice from the archive tab was read for comparison.',
      },
    ],
  },
  {
    id: 'moef-ifs-css-2027',
    organisation: 'Ministry of Environment, Forest and Climate Change',
    orgShort: 'MoEFCC',
    orgType: 'Central government',
    post: 'Indian Forest Service officers for ADGF, DDGF, IGF, DIGF and AIGF posts on tenure deputation under the Central Staffing Scheme (vacancy year 2027)',
    shortPost: 'MoEFCC IFS deputation (CSS, vacancy year 2027)',
    hindiName: 'पर्यावरण, वन और जलवायु परिवर्तन मंत्रालय भारतीय वन सेवा प्रतिनियुक्ति',
    advtNo: '12026/02/2026-IFS-I [E-311076]',
    noticeDate: '2026-10-13',
    vacancies: 81,
    qualifications: ['Professional'],
    location: 'New Delhi, Dehradun and 15 other stations',
    start: '2026-10-13',
    end: '2027-01-01',
    endTime: null,
    extendedFrom: '2026-12-01',
    eligibilityOn: '2027-01-01',
    nextStep:
      'The Ministry prepares an offer list for vacancy year 2027 from the nominations its State and UT governments send to ifs@nic.in.',
    noticeUrl: 'https://moef.gov.in/storage/tender/1796116370.pdf',
    pageUrl: '/moef-ifs-deputation-recruitment-last-date-2027/',
    sourcePage: 'https://moef.gov.in/recruitment/update',
    checkedOn: '2026-12-10',
    notes: [
      'First Vacancy Circular dated 13 October 2026 gave 1 December 2026; a letter dated 30 November 2026 moved it to 1 January 2027 with other terms unchanged.',
      'Applications go by email to ifs@nic.in with State/UT consent, vigilance clearance, attested APARs and the Executive Record Sheet; no closing hour is printed.',
      'Minimum service and service left before retirement are both counted from 1 January 2027.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'Opened moef.gov.in/recruitment in English at 10:17 AM IST. Active Tenders row 2 is the 30-11-2026 letter, opening 2026-12-01, closing 2027-01-01. The 13-10-2026 circular now sits in the Archive tab with closing date 2026-12-01. Both scanned PDFs were run through OCR and checked against the page images.',
      },
    ],
  },
  {
    id: 'bel-gzb-te-to-2026',
    organisation: 'Bharat Electronics Limited',
    orgShort: 'BEL',
    orgType: 'PSU',
    post: 'Trainee Engineer-I (Electronics, Computer Science, Mechanical, Electrical) and Trainee Officer-I (Finance, HR, Hindi, MSW), BEL Ghaziabad unit, temporary',
    shortPost: 'BEL Ghaziabad Trainee Engineer-I / Trainee Officer-I',
    hindiName: 'भारत इलेक्ट्रॉनिक्स लिमिटेड गाज़ियाबाद ट्रेनी इंजीनियर',
    advtNo: '12949/HR/GAD/TE/09',
    noticeDate: '2026-12-10',
    vacancies: 155,
    qualifications: ['Engineering', 'Postgraduate'],
    location: 'Ghaziabad unit; posting at customer sites anywhere in India',
    start: '2026-12-10',
    end: '2026-12-20',
    endTime: '23:59',
    feeEnd: '2026-12-20',
    eligibilityOn: '2026-12-01',
    nextStep:
      'Walk-in written test on Sunday 27 December 2026 at Indraprastha Engineering College, Sahibabad; report by 8:30 AM, gate shuts at 9:00 AM.',
    noticeUrl: 'https://bel-india.in/wp-content/uploads/2026/12/DETAIL-ADVERTISEMENT-1.pdf',
    applyUrl: 'https://jobapply.in/bel2026gzbteto/',
    pageUrl: '/bel-ghaziabad-trainee-engineer-recruitment-last-date-2026/',
    sourcePage: 'https://bel-india.in/job-notifications/',
    checkedOn: '2026-12-10',
    notes: [
      'Pre-registration for the walk-in written test runs from 10 December 2026 to 20 December 2026, 23:59; the fee must also be paid by then.',
      '155 posts: 146 Trainee Engineer-I (110 Electronics) and 9 Trainee Officer-I; age and experience counted on 1 December 2026.',
      'Fee Rs 150 + 18% GST through SBI Collect under "Recruitment of Trainee Engineer-I BEL-GAD"; SC, ST and PwBD exempt.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'Read the 7-page advertisement dated 10.12.2026 (its server copy is time-stamped 10:45 AM IST today). At 12:12 PM IST the BEL Job Notifications page listed it first, with Last Date to Apply 20-12-2026. At 12:13 PM the jobapply.in form showed 20-Dec-2026 23:59 for both form filling and fee payment.',
      },
    ],
  },
  {
    id: 'balmer-lawrie-ftc-0004-2026',
    organisation: 'Balmer Lawrie & Co. Ltd.',
    orgShort: 'Balmer Lawrie',
    orgType: 'PSU',
    post: '13 fixed-term posts (Deputy Manager, Assistant Manager, Officer, Junior Officer) on a 3-year contract, Ref BL/HR/CHR/RECT/RECFT/202627/0004',
    shortPost: 'Balmer Lawrie fixed-term posts (13)',
    hindiName: 'बामर लॉरी एंड कं. लिमिटेड',
    advtNo: 'BL/HR/CHR/RECT/RECFT/202627/0004',
    noticeDate: '2026-12-02',
    vacancies: 13,
    qualifications: ['Graduate', 'Engineering', 'Postgraduate'],
    location: 'Hyderabad, Okhla, Kolkata, Chittoor, Chennai, Mumbai, Bengaluru',
    start: '2026-12-02',
    end: '2026-12-25',
    endTime: '23:59',
    eligibilityOn: '2026-12-25',
    nextStep:
      'Shortlisted applicants get an email for a written test and/or interview; outstation candidates get travel fare.',
    noticeUrl: 'https://www.balmerlawrie.com/storage/CareerDocument//Career_1796812192.pdf',
    applyUrl: 'https://careers.balmerlawrie.com/sap/bc/webdynpro/sap/hrrcf_a_startpage_ext_cand?sap-client=100',
    pageUrl: '/balmer-lawrie-fixed-term-recruitment-last-date-2026/',
    sourcePage: 'https://www.balmerlawrie.com/careers/current-openings',
    checkedOn: '2026-12-10',
    notes: [
      'Online applications from 10:00 on 2 December 2026 to 23:59 on 25 December 2026 (Christmas Day) on the SAP e-recruitment portal.',
      'Age and experience are both counted on 25 December 2026, the last date itself.',
      'No application fee is mentioned in the 12-page advertisement.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'At 12:39 PM IST the Current Openings table had 18 rows; 13 of them, marked FTC, each link the same 12-page file (identical checksums) and show December 25, 2026, with the Corrigendum column empty. The file was made on 9 December at 3:49 PM, though the advertisement is dated 2 December.',
      },
    ],
  },
  {
    id: 'npl-mts-rectt-05-2026',
    organisation: 'CSIR-National Physical Laboratory',
    orgShort: 'CSIR-NPL',
    orgType: 'Central government',
    post: 'Multi Tasking Staff (MTS), Pay Level 1, 25 posts, Advt Rectt./05/2026',
    shortPost: 'CSIR-NPL Multi Tasking Staff (25 posts)',
    hindiName: 'सीएसआईआर-राष्ट्रीय भौतिक प्रयोगशाला मल्टी टास्किंग स्टाफ',
    advtNo: 'Rectt./05/2026',
    vacancies: 25,
    qualifications: ['10th'],
    location: 'New Delhi (transferable to any CSIR lab)',
    start: '2026-11-13',
    end: '2026-12-23',
    endTime: null,
    eligibilityOn: '2026-12-23',
    nextStep:
      'A screening committee checks the posted forms and publishes a list on nplindia.in of those called for a 150-question OMR written exam.',
    noticeUrl: 'https://www.nplindia.in/wp-content/uploads/2026/11/advt_MTS_2026.pdf',
    applyUrl: 'https://www.nplindia.in/wp-content/uploads/2026/11/application_MTS.pdf',
    pageUrl: '/npl-mts-recruitment-last-date-2026/',
    sourcePage: 'https://www.nplindia.in/index.php/recruitments/',
    checkedOn: '2026-12-10',
    notes: [
      'Paper application by post: it must reach the Senior Controller of Administration, CSIR-NPL, New Delhi-110012 by 23 December 2026; no hour is printed and far-flung areas get no extra time.',
      'Age 18 to 25 on 23 December 2026; the 25 posts have no SC seat, so SC applicants get no age relaxation.',
      'Fee Rs 500 by demand draft; SC, ST, PwBD, women, abroad and transgender applicants exempt, and ex-servicemen too after the 1 December 2026 corrigendum.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'Opened nplindia.in Careers at 2:05 PM IST: the MTS advertisement and form sit under Job Posting, with a corrigendum row above them. Read the 27-page PDF (11 pages of advertisement plus formats), the 5-page form, and the corrigendum No. 20/7(257)/2026-R&A of 1 December 2026, which adds ex-servicemen to the fee exemption and keeps 23.12.2026.',
      },
    ],
  },
  {
    id: 'crpf-asi-steno-hcmin-compassionate-2027',
    organisation: 'Central Reserve Police Force',
    orgShort: 'CRPF',
    orgType: 'Central government',
    post: 'Assistant Sub Inspector (Stenographer) and Head Constable (Ministerial) on compassionate ground: special recruitment drive for dependants of CRPF personnel',
    shortPost: 'CRPF ASI (Steno) & HC (Ministerial), compassionate',
    hindiName: 'केन्द्रीय रिजर्व पुलिस बल सहायक उप निरीक्षक (आशुलिपिक) और हेड कांस्टेबल (मंत्रालयिक) अनुकंपा',
    advtNo: 'Advertisement Notice of 03/12/2026 (DIG Recruitment, Directorate General CRPF)',
    noticeDate: '2026-12-03',
    vacancies: 30,
    qualifications: ['12th'],
    location: 'All India; tests at GCs Delhi, Guwahati, Lucknow and Hyderabad',
    start: '2026-12-07',
    end: '2027-01-07',
    endTime: null,
    nextStep:
      'Unit to Group Centre to Sector IG to the Recruitment Directorate; then 15 days of pre-assessment training, PST/PET, document check, skill test, written test and medical at Delhi, Guwahati, Lucknow or Hyderabad.',
    noticeUrl:
      'https://rect.crpf.gov.in/Upload/Recruitment/ADVERTISEMENT_NOTICE_360122026_ASSISTANT_SUB_INSPECTOR_STENOGRAPHER_AND_HEAD_CONSTABLE_MINISTERIAL_ON_COMPASSIONATE_GROUND-715.pdf',
    pageUrl: '/crpf-asi-steno-hc-ministerial-compassionate-recruitment-last-date-2027/',
    sourcePage: 'https://rect.crpf.gov.in/',
    checkedOn: '2026-12-10',
    notes: [
      'Only for dependants of CRPF personnel killed in action, died in service, invalidated out before 55, or missing.',
      'Paper application (Annexure A, Part A) to the unit or office where the employee last served, by registered/speed post or by hand, received by 07/01/2027.',
      'Age 18 to 25, counted on the date you apply; relaxable up to 38, or 40 for a widow.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'rect.crpf.gov.in, opened at 2:24 PM IST, lists this notice first under "Compassionate Appointment in CRPF 2026", dated 03-Dec-2026 (464 KB). The 11-page PDF was read in full; its file was made on 4 December. The 2024 HC (Ministerial) drive, its two corrigenda and its result were read from the Archived page.',
      },
    ],
  },
  {
    id: 'bel-up112-hlsscb-2026',
    organisation: 'Bharat Electronics Limited',
    orgShort: 'BEL',
    orgType: 'PSU',
    post: 'Senior Field Operation Engineer, Field Operation Engineer and Project Engineer-I (temporary), HLS & SCB SBU, NexGen UP 112 project',
    shortPost: 'BEL UP 112 Field Operation Engineer / Project Engineer-I',
    hindiName: 'भारत इलेक्ट्रॉनिक्स लिमिटेड यूपी 112 फील्ड ऑपरेशन इंजीनियर',
    advtNo: '6050/HR/HLS&SCB2026-27',
    noticeDate: '2026-11-24',
    vacancies: 23,
    qualifications: ['Engineering', 'Postgraduate'],
    location: 'Uttar Pradesh (NexGen UP 112 project); must be willing to travel across India',
    start: '2026-11-24',
    end: '2026-12-19',
    endTime: '23:59',
    feeEnd: '2026-12-19',
    extendedFrom: '2026-12-09',
    eligibilityOn: '2026-11-01',
    nextStep:
      'Written test, then an interview for about 10 candidates per seat in each category; test date and admit cards to be announced by email.',
    noticeUrl: 'https://bel-india.in/wp-content/uploads/2026/12/WEB_Advt_UP112_23Posts-Extended-compressed.pdf',
    applyUrl: 'https://jobapply.in/BEL2026BNGHLSSCB/',
    pageUrl: '/bel-up-112-recruitment-last-date-2026/',
    sourcePage: 'https://bel-india.in/job-notifications/',
    checkedOn: '2026-12-10',
    notes: [
      'Online registration opened 24 November 2026; the last date was 9 December 2026 and is now extended till 19 December 2026, 23:59.',
      '23 posts: 8 Senior Field Operation Engineer, 7 Field Operation Engineer, 8 Project Engineer-I; age and experience still counted on 1 November 2026.',
      'Fee Rs 450 + 18% GST (Sr FOE, FOE) or Rs 400 + 18% GST (PE-I) per post through SBI Collect; SC, ST and PwBD exempt.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'Compared the 12-page advertisement of 24.11.2026 (last date 09.12.2026) with the 11-page extended copy, which reached BEL\'s server at 11:57 AM IST. When we opened bel-india.in at 2:51 PM, the UP 112 row showed "Last Date to Apply: 19-12-2026" and linked only the extended copy. At 2:54 PM the jobapply.in schedule showed "19-Dec-2026 23:59 PM (Extended)".',
      },
    ],
  },
  {
    id: 'army-sports-de-hav-nsub-07-2026',
    organisation: 'Indian Army (Army Sports Control Board)',
    orgShort: 'Indian Army',
    orgType: 'Defence',
    post: 'Direct Entry Havildar and Naib Subedar (Sports), sports quota, unmarried men and women',
    shortPost: 'Army Sports Quota Havildar / Naib Subedar',
    hindiName: 'भारतीय सेना खेल कोटा हवलदार नायब सूबेदार',
    advtNo: 'Intake Ser No 07/2026',
    qualifications: ['10th'],
    location: 'Trials at Army centres named in the call letter; service anywhere',
    start: '2026-11-30',
    end: '2026-12-31',
    endTime: '17:00',
    nextStep:
      'Shortlisted players get a call letter and admit card by email for trials (fitness, skill test and medical) at an Army centre; no dates printed.',
    noticeUrl:
      'https://www.joinindianarmy.nic.in/writereaddata/Portal/Images/pdf/DIRECT_ENTRY_HAVILDAR_AND_NAIB_SUBEDAR_(SPORTS)_INTAKE_SER_NO_07_2026.pdf',
    pageUrl: '/indian-army-sports-quota-recruitment-last-date-2026/',
    sourcePage: 'https://joinindianarmy.nic.in/Default.aspx?id=156&lg=eng&',
    checkedOn: '2026-12-10',
    notes: [
      'Paper form by Registered post to the Army Sports Control Board, Delhi Cantt; submission closes 1700h on 31 December 2026 (para 4). Speed Post is refused.',
      'Born 31 March 2002 to 1 April 2009, both days included; unmarried; Class 10 pass; sports results from 1 October 2024 onward.',
      'The notice prints no advertisement date; the PDF file was created and uploaded on 30 November 2026.',
    ],
    changes: [
      {
        date: '2026-12-10',
        text: 'Opened the Intake 07/2026 PDF at 3:11 PM IST and read its 15 pages, the form included. Para 4 closes submission at 1700h on 31 Dec 2026. The file carries a creation stamp of 30 Nov 2026, 4:07 PM, and the server shows it uploaded at 4:16 PM that day. The Join Indian Army pages open only after a CAPTCHA, which we do not fill in.',
      },
    ],
  },
  {
    id: 'iffco-mt-fa-2026',
    organisation: 'Indian Farmers Fertiliser Cooperative Limited (IFFCO)',
    orgShort: 'IFFCO',
    orgType: 'Cooperative',
    post: 'Management Trainee (F&A)',
    shortPost: 'IFFCO Management Trainee (F&A)',
    hindiName: 'इफको मैनेजमेंट ट्रेनी (वित्त एवं लेखा)',
    advtNo: 'Advertisement-MT-FA-11-12-2026 (file name; no number printed)',
    noticeDate: '2026-12-11',
    qualifications: ['Professional', 'Graduate'],
    location: 'Anywhere in India, in IFFCO or its subsidiaries (transferable)',
    start: '2026-12-11',
    end: '2026-12-25',
    endTime: null,
    eligibilityOn: '2026-11-01',
    nextStep: 'Computer-based online test, interview for those shortlisted, then IFFCO medical; no dates printed.',
    noticeUrl:
      'https://iffco-public-assets.s3.ap-south-1.amazonaws.com/s3fs-public/2026-12/Advertisement-MT-FA-11-12-2026.pdf?VersionId=OQmlPuZwti_TJ5SdCuDuokV6BD9sJMWr',
    applyUrl: 'https://careers.iffco-recruitments.in/jobs/management-trainee-fa-2026',
    pageUrl: '/iffco-management-trainee-fa-recruitment-last-date-2026/',
    sourcePage: 'https://www.iffco.in/en/careers#careers',
    checkedOn: '2026-12-14',
    notes: [
      'Apply online "latest by 25th December, 2026" (Christmas Day); no hour printed. The careers site ends the job at 00:00 IST on 26 December.',
      'CA (Final) from ICAI + graduation with 60% (no relief by category); age 30 on 1 November 2026, OBC +3, SC/ST +5.',
      'CA Intermediate and CA Final mark sheets (both groups) must be uploaded; this rule is on the job page, not in the PDF.',
    ],
    changes: [
      {
        date: '2026-12-14',
        text: "Opened the one-page advertisement (uploaded 11 Dec, 1:55 PM IST) and, at 1:47 PM IST, the job page on careers.iffco-recruitments.in. Both give 25 December 2026 with no hour; the job's own setting ends at midnight IST that night. Also read the April 2026 Trainee (Accounts) and MT (HR) notices from Archived Jobs for comparison.",
      },
    ],
  },
  {
    id: 'upsc-alc-advt15-2026',
    organisation: 'Union Public Service Commission (UPSC)',
    orgShort: 'UPSC',
    orgType: 'Central government',
    post: 'Assistant Legislative Counsel (Grade IV of Indian Legal Service), Legislative Department, Ministry of Law and Justice',
    shortPost: 'UPSC Assistant Legislative Counsel',
    hindiName: 'संघ लोक सेवा आयोग सहायक विधायी परामर्शी',
    advtNo: '15/2026 (Vacancy No. 26121501212)',
    noticeDate: '2026-12-11',
    vacancies: 8,
    qualifications: ['Graduate', 'Professional'],
    location: 'New Delhi (headquarters)',
    start: '2026-12-12',
    end: '2027-01-01',
    endTime: '18:00',
    eligibilityOn: '2027-01-01',
    nextStep: 'Shortlisting, possibly a Recruitment Test, then interview; dates to be sent by email.',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/12/AdvtNo-15-2026-Engl-111226.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    pageUrl: '/upsc-assistant-legislative-counsel-recruitment-last-date-2027/',
    sourcePage: 'https://www.upsc.gov.in/advertisements/',
    checkedOn: '2026-12-14',
    notes: [
      'Online on upsconline.nic.in from 12-12-2026; closes 1800 hrs on 01-01-2027. Eligibility in every respect is judged on the closing date.',
      'Re-advertises the 8 vacancies (UR 4, EWS 1, OBC 2, SC 1; PwBD 1) of Advt 12/2026 item 2, which was cancelled; earlier applicants must apply again.',
      'Fee Rs 25; no fee for women, SC, ST and PwBD. Age 40 (UR/EWS), 43 (OBC), 45 (SC), PwBD up to 10 more.',
    ],
    changes: [
      {
        date: '2026-12-14',
        text: 'Put Advertisement 15/2026 (22 pages) side by side with the cancelled Advertisement 12/2026. At 2:24 PM IST upsc.gov.in listed Advt 15 as uploaded 11/12/2026; at 2:27 PM the upsconline Recruitment Notices list showed Vacancy No. 26121501212 ending "Jan 1, 2027", with the 1800 hrs close printed only in the PDF.',
      },
    ],
  },
  {
    id: 'echs-bhubaneswar-dec-2026',
    organisation: 'Ex-Servicemen Contributory Health Scheme (ECHS), Station HQ Bhubaneswar',
    orgShort: 'ECHS Bhubaneswar',
    orgType: 'Defence',
    post: 'Contractual medical, para-medical and non-medical staff, ECHS Polyclinic Bhubaneswar (and one Clerk at MH Gopalpur)',
    shortPost: 'ECHS Polyclinic Bhubaneswar contract staff',
    hindiName: 'पूर्व सैनिक अंशदायी स्वास्थ्य योजना भुवनेश्वर',
    advtNo: 'Employment notice, Station HQ (ECHS Cell) Bhubaneswar',
    vacancies: 25,
    qualifications: ['10th', 'Graduate', 'Professional'],
    location: 'ECHS Polyclinic Bhubaneswar; one Clerk at MH Gopalpur',
    start: '2026-12-14',
    end: '2026-12-29',
    endTime: null,
    nextStep: 'Shortlisted candidates are told the interview date, time and venue by phone; no TA/DA.',
    noticeUrl: 'https://www.echs.gov.in/assets/advertisement/Advt%20of%20bhuvneswar.pdf',
    pageUrl: '/echs-bhubaneswar-recruitment-last-date-2026/',
    sourcePage: 'https://www.echs.gov.in/advertisement.php',
    checkedOn: '2026-12-14',
    notes: [
      'Paper form to the Administrative Commandant, Station HQ Bhubaneswar, Unit-04, Bidyut Marg, Bhubaneswar-751001, received by 29 Dec 2026; received on or after 30 Dec 2026 is refused (para 3).',
      'The echs.gov.in row shows 30 Dec 2026 as the last date of receipt, one day later than the notice.',
      'Contract of two years for ex-servicemen, 11 months for civilians; fixed pay Rs 21,800 to Rs 1,30,000 a month.',
    ],
    changes: [
      {
        date: '2026-12-14',
        text: 'Read the three scanned pages of the notice (on echs.gov.in since 11:08 AM IST today) from their images, and the ECHS application form. At 2:42 PM IST the echs.gov.in BHUBANESWAR row gave 30 Dec 2026, while para 3 of the notice it links to says received by 29 Dec 2026.',
      },
    ],
  },
  {
    id: 'cbri-project-staff-07-2026',
    organisation: 'CSIR-Central Building Research Institute (CBRI), Roorkee',
    orgShort: 'CSIR-CBRI',
    orgType: 'Central government',
    post: 'Project staff (PA-I/II, PAT-I/II, Senior and Principal PAT, PS-I) in 58 post codes, by walk-in interview',
    shortPost: 'CSIR-CBRI Project Staff (walk-in)',
    hindiName: 'सीएसआईआर-केन्द्रीय भवन अनुसंधान संस्थान परियोजना स्टाफ',
    advtNo: 'CSIR-CBRI Project Staff-07/2026',
    noticeDate: '2026-12-02',
    vacancies: 83,
    qualifications: ['10th', 'Graduate', 'Postgraduate', 'Engineering'],
    location: 'CSIR-CBRI Roorkee; some posts placed at New Delhi, Goa or project sites',
    start: '2026-12-02',
    end: '2026-12-23',
    endTime: '10:00',
    nextStep:
      "Walk-in interview on the post code's own day (16, 17, 21, 22 or 23 Dec 2026), possibly with an MCQ test first; results posted on the CBRI advertisement page.",
    noticeUrl: 'https://cbri.res.in/wp-content/uploads/2026/12/Advt-07-2026.pdf',
    applyUrl: 'https://cbri.res.in/wp-content/uploads/2026/12/Application-Foam-07.pdf',
    pageUrl: '/cbri-project-staff-recruitment-last-date-2026/',
    sourcePage: 'https://cbri.res.in/notifications/recruitments/',
    checkedOn: '2026-12-14',
    notes: [
      'Walk-in interviews at CSIR-CBRI Roorkee: codes 001-013 on 16 Dec, 014-028 on 17 Dec, 029-038 on 21 Dec, 039-053 on 22 Dec, 054-058 on 23 Dec 2026; report 08:00-10:00 AM.',
      '83 seats; pay Rs 18,000 (PA-I) to Rs 56,000 (PS-I) a month plus HRA; age 35 or 40 as on the interview day.',
      'Candidates whose qualifying result is awaited are not eligible; no online interviews.',
    ],
    changes: [
      {
        date: '2026-12-14',
        text: 'Turned the six sideways-scanned pages upright and read every row, codes 001 to 058, plus the 4-page form. At 3:00 PM IST the CBRI Recruitments page dated the post 2 Dec 2026 and its post held only the advertisement and the form.',
      },
    ],
  },
  {
    id: 'rlbcau-teaching-advt09-2026',
    organisation: 'Rani Lakshmi Bai Central Agricultural University (RLBCAU), Jhansi',
    orgShort: 'RLBCAU',
    orgType: 'Central government',
    post: 'Comptroller, Professor, Associate Professor and Assistant Professor (regular posts)',
    shortPost: 'RLBCAU Comptroller and Faculty',
    hindiName: 'रानी लक्ष्मी बाई केंद्रीय कृषि विश्वविद्यालय, झाँसी',
    advtNo: 'RLBCAU/09/2026',
    noticeDate: '2026-11-17',
    vacancies: 82,
    qualifications: ['Postgraduate', 'Professional'],
    location: 'Jhansi, Uttar Pradesh, and other RLBCAU institutions',
    start: '2026-11-18',
    end: '2026-12-24',
    endTime: '17:00',
    nextStep:
      'Post the signed printout with all uploaded documents by India Post so it reaches the Registrar, RLBCAU, Gwalior Road, Jhansi-284003 by 31 Dec 2026; then score-card screening and interview calls by email.',
    noticeUrl: 'https://rlbcau.ac.in/wp-content/uploads/2026/11/Advt_09_26.pdf',
    applyUrl: 'https://rlbcaurec.samarth.edu.in/',
    pageUrl: '/rlbcau-recruitment-last-date-2026/',
    sourcePage: 'https://rlbcau.ac.in/recruitment/regular/',
    checkedOn: '2026-12-15',
    notes: [
      'Online 18.11.2026 (10:00 AM) to 24.12.2026 (till 05:00 PM); the signed printout must reach the university by 31.12.2026 through Indian postal service only.',
      '82 posts: Comptroller (1), Professor (33), Associate Professor (27), Assistant Professor (21); age preferably below 57, 47 or 40 on the last date.',
      'Fee Rs 1,000; Rs 500 for SC/ST/PwBD; women and Comptroller applicants exempt.',
    ],
    changes: [
      {
        date: '2026-12-14',
        text: 'Went through all 31 pages, including the three score cards, and set the posts table against Advt 01/2026. At 3:17 PM IST the Regular list on rlbcau.ac.in gave 24-12-2026 as the last date, and both Samarth links opened a sign-in page.',
      },
      {
        date: '2026-12-15',
        text: 'Second look at 8:31 AM IST: the Regular list still gave 24-12-2026, no corrigendum had appeared, and the Advt 09/2026 PDF was the 18 November file. Page cut down to the two deadlines and the rules they fix.',
      },
    ],
  },
  {
    id: 'bom-generalist-officer-scale2-2026-27',
    organisation: 'Bank of Maharashtra',
    orgShort: 'Bank of Maharashtra',
    orgType: 'Bank',
    post: 'Generalist Officer in Scale II (Project 2026-27, Phase II)',
    shortPost: 'Generalist Officer Scale II',
    hindiName: 'बैंक ऑफ महाराष्ट्र',
    advtNo: 'AX1/HRM/Generalist Officer/Phase II/2026-27',
    noticeDate: '2026-12-15',
    vacancies: 500,
    qualifications: ['Graduate', 'Professional'],
    location: 'Anywhere in India',
    start: '2026-12-16',
    end: '2026-12-31',
    endTime: null,
    feeEnd: '2026-12-31',
    eligibilityOn: '2026-10-31',
    nextStep:
      'Online written test (150 marks) through a recruitment agency, then screening and interview (100 marks), weighted 75:25. Test and interview dates "will be informed separately".',
    noticeUrl:
      'https://bankofmaharashtra.bank.in/writereaddata/documentlibrary/fab52346-67ac-440d-9e30-d841432bd9bd.pdf',
    pageUrl: '/bank-of-maharashtra-generalist-officer-recruitment-last-date-2026/',
    sourcePage: 'https://bankofmaharashtra.bank.in/current-openings',
    checkedOn: '2026-12-15',
    notes: [
      'Online application and fee payment from 16.12.2026 to 31.12.2026; no closing time printed (notice page 14).',
      'Eligibility (age 22–35, degree, 3 years as an officer in a scheduled bank) counted on 31.10.2026 (note C.4, page 2).',
      'Fee Rs 1,180 for UR/EWS/OBC and Rs 118 for SC/ST/PwBD, GST included (page 13).',
    ],
    changes: [
      {
        date: '2026-12-15',
        text: 'Read all 23 pages of the 15.12.2026 notice, plus the August 2025 Scale II notice and its three result notices. At 10:45 AM IST the Current Openings row held only "Recruitment Notification (NEW)": no application link yet, since the form opens on 16 December.',
      },
    ],
  },
  {
    id: 'upsc-cbi-dsp-ldce-2027',
    organisation: 'Union Public Service Commission (UPSC), for the Central Bureau of Investigation (CBI)',
    orgShort: 'UPSC',
    orgType: 'Central government',
    post: 'Deputy Superintendent of Police in CBI, through the Limited Departmental Competitive Examination (LDCE), 2027',
    shortPost: 'CBI DSP LDCE 2027',
    hindiName: 'संघ लोक सेवा आयोग',
    advtNo: 'F. No. 15/01/2026-E.I(B)',
    noticeDate: '2026-12-16',
    vacancies: 14,
    qualifications: [],
    location: 'New Delhi (only exam centre); open only to certain departmental candidates of CBI',
    start: '2026-12-16',
    end: '2027-01-05',
    endTime: '18:00',
    nextStep:
      'Route the hard copy through proper channel so it reaches CBI HQ, CGO Complex, Lodi Road, New Delhi by 20.01.2027; CBI HQ sends it to UPSC by 11.02.2027. Exam on 27 and 28 February 2027 in New Delhi.',
    noticeUrl: 'https://www.upsc.gov.in/uploads/2026/11/Notif-CBI-DSP-LDCE-2027-Engl-161226.pdf',
    applyUrl: 'https://upsconline.nic.in/',
    pageUrl: '/upsc-cbi-dsp-ldce-recruitment-last-date-2027/',
    sourcePage: 'https://www.upsc.gov.in/active-examinations/cbi-dsp-ldce-3/',
    checkedOn: '2026-12-19',
    notes: [
      'Online application 16.12.2026 to 05.01.2027 till 06:00 PM (para 4.1).',
      'Hard copy through proper channel: at CBI HQ by 20.01.2027, from CBI HQ to UPSC by 11.02.2027 (para 4.2).',
      '14 tentative vacancies (UR 12, SC 1, ST 1); eligibility is in the DoPT Rules in the Gazette of 16.12.2026, not in the notice.',
    ],
    changes: [
      {
        date: '2026-12-19',
        text: 'Went through the 7-page notice, the 2023 recommendation and cut-off sheet, and UPSC Annual Report 2023-24. At 12:07 PM IST the exam page gave "5 Jan 2027, 06:00 PM", showed "Examination Notice No: NA", and its Documents box was still empty.',
      },
    ],
  },
  {
    id: 'navy-btech-cadet-entry-jul-2027',
    organisation: 'Indian Navy',
    orgShort: 'Indian Navy',
    orgType: 'Defence',
    post: '10+2 (B.Tech) Cadet Entry Scheme, Permanent Commission, course commencing July 2027 (Mechanical and Electronics & Communication Engineering)',
    shortPost: '10+2 B.Tech Cadet Entry Jul 2027',
    hindiName: 'भारतीय नौसेना',
    advtNo: '10+2 (B.Tech) Cadet Entry, course commencing Jul 2027',
    vacancies: 60,
    qualifications: ['12th'],
    location: 'Indian Naval Academy, Ezhimala (4-year B.Tech); SSB at Bengaluru, Bhopal, Kolkata or Visakhapatnam',
    start: '2026-12-18',
    end: '2027-01-11',
    endTime: null,
    nextStep:
      'Shortlisting on the JEE (Main) 2026 Common Rank List, with separate cut-offs for ME and ECE; SSB interviews from March 2027, then medicals and a merit list.',
    noticeUrl: 'https://www.joinindiannavy.gov.in/files/10+2_B.Tech_Jul_27_Notification.pdf',
    applyUrl: 'https://www.joinindiannavy.gov.in/account/login',
    pageUrl: '/indian-navy-10-2-btech-cadet-entry-recruitment-last-date-2027/',
    sourcePage: 'https://www.joinindiannavy.gov.in/',
    checkedOn: '2026-12-19',
    notes: [
      'Date of Opening 18 Dec 2026; Last Date for Online Application 11 Jan 2027; no closing time printed.',
      'Born between 02 Jan 2008 and 01 Jul 2010 (both dates inclusive); unmarried; 70% in PCM and 50% in English (Class X or XII).',
      '60 vacancies: 30 Mechanical Engineering, 30 Electronics & Communication Engineering; at most 8 for women (4 in each).',
    ],
    changes: [
      {
        date: '2026-12-19',
        text: 'Read the single-page Jul 2027 advertisement and the Jan 2027 one on the Navy site, and compared them line by line. At 12:34 PM IST the "Upcoming Events" box gave the window as 18 Dec 26 to 11 Jan 27; the login page lists no entries without signing in.',
      },
    ],
  },
  {
    id: 'gssc-advt5-group-c-2026',
    organisation: 'Goa Staff Selection Commission',
    orgShort: 'GSSC',
    orgType: 'State government',
    post: 'Multi-Tasking Staff and 25 other Group ‘C’ posts, Advertisement No. 5 of 2026',
    advtNo: 'Advertisement No. 5 of 2026 (No.1/198/2026-GSSC/1231)',
    noticeDate: '2026-12-14',
    vacancies: 676,
    qualifications: ['10th'],
    location: 'Goa',
    start: '2026-12-14',
    end: '2027-01-04',
    endTime: null,
    nextStep: 'Exam date to be announced on gssc.goa.gov.in and in a local daily, as the advertisement says.',
    noticeUrl: 'https://gssc.goa.gov.in/docs/recruitment/candidates/advertisements/advt-no-5-year-2026-dated-14-12-2026.pdf',
    applyUrl: 'https://cbes.goa.gov.in/landing',
    pageUrl: '/gssc-mts-recruitment-last-date-2026/',
    sourcePage: 'https://gssc.goa.gov.in/recruitment/candidates/advertisements/',
    shortPost: 'MTS, drivers, Sailor and 23 more Group C posts',
    eligibilityOn: '2027-01-04',
    eligibilityNote: 'Age, qualification, experience and documents are all judged on the last date.',
    checkedOn: '2026-12-19',
    notes: [
      'The advertisement gives 04/01/2027 as the last date and prints no closing hour.',
      'The opening date, 14-12-2026, appears only on the cbes.goa.gov.in post page.',
      'Each post needs its own form and its own fee; one CBT-I covers all the posts applied for.',
    ],
    changes: [
      {
        date: '2026-12-19',
        text: 'Read the 44-page detailed advert and the 2-page brief advert of 14/12/2026, the Instructions to Candidates (28/04/25) and every advert and notice on the GSSC list since Dec 2023. From 2:46 to 2:54 PM IST the list held no notice for Advt 5, and all 26 post pages on cbes.goa.gov.in gave 14-12-2026 to 04-01-2027.',
      },
    ],
  },
  {
    id: 'rrc-er-act-apprentice-2026-27',
    organisation: 'Railway Recruitment Cell, Eastern Railway',
    orgShort: 'RRC ER',
    orgType: 'Railways',
    post: 'Act Apprentices, 3,304 training slots in nine Eastern Railway units (2026-27)',
    advtNo: 'RRC/ER/Act Apprentices/2026-27',
    noticeDate: '2026-12-15',
    vacancies: 3304,
    qualifications: ['10th'],
    location: 'West Bengal and Bihar',
    start: '2026-12-22',
    end: '2027-01-21',
    endTime: '18:00',
    nextStep: 'A merit list from 10th and ITI marks, then document verification for 1.5 times the slots; no date is given.',
    noticeUrl: 'https://www.rrcer.org/Notification%20of%20Act%20Apprentices%202026-27_Final.pdf',
    pageUrl: '/rrc-er-act-apprentice-recruitment-last-date-2026/',
    sourcePage: 'https://www.rrcer.org/notice_board.html',
    shortPost: 'Act Apprentices (3,304 slots)',
    eligibilityOn: '2027-01-21',
    eligibilityNote: 'The notice says “cut-off date for receiving application”; read here as the closing date.',
    checkedOn: '2026-12-21',
    notes: [
      'The online link opens at 10:00 hrs on 22.12.2026 and closes at 18:00 hrs on 21.01.2027.',
      'No exam: merit is the average of the 10th and ITI percentages.',
      'One application only; the fee of Rs 100 is waived for SC, ST, PwBD and women.',
    ],
    changes: [
      {
        date: '2026-12-19',
        text: 'Notice board opened at 3:07 PM IST: the 2026-27 notification row was there, with no application-link row yet. The 26-page notification (file made 15.12.2026, 1:33 PM) was compared with the 2021-22 to 2025-26 editions, their extension and fix notices and two DV cut-off lists.',
      },
      {
        date: '2026-12-21',
        text: 'Board re-read at 9:44 AM IST, the day before opening. The apprentice notification is now the fourth row, below a CEN 08/2024 notice and two Cultural Quota rows. Still no 2026-27 link row, and nothing that corrects this notice.',
      },
    ],
  },
  {
    id: 'sbi-sco-fire-engineer-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Assistant Manager – Engineer (Fire)',
    advtNo: 'CRPD/SCO/2026-27/29',
    vacancies: 17,
    qualifications: ['Engineering'],
    location: 'All India',
    start: '2026-11-04',
    end: '2026-12-02',
    endTime: null,
    extendedFrom: '2026-11-25',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/04112026_FINAL+DRAFT+ADVERTISEMENT+CRPD-SCO_29_ENGINEER.pdf/4d1be5a0-727d-61b5-1ea4-85570f437345?t=1793788834905',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-03',
    notes: ['The advertisement gave 25 Nov 2026; the SBI careers page shows registration extended till 02.12.2026.'],
    changes: [
      {
        date: '2026-12-03',
        text: 'Added after closing, for the record: the SBI careers page shows “Online Registration Extended till 02.12.2026”.',
      },
    ],
  },
  {
    id: 'pspcl-clerk-cra-319-2026',
    organisation: 'Punjab State Power Corporation Limited',
    orgShort: 'PSPCL',
    orgType: 'PSU',
    post: 'Clerk (Post Code 11, CLK)',
    advtNo: 'CRA 319/2026',
    noticeDate: '2026-12-23',
    vacancies: 450,
    qualifications: ['Graduate'],
    location: 'Punjab',
    start: '2026-12-29',
    end: '2027-01-18',
    endTime: null,
    feeEnd: '2027-01-23',
    nextStep: 'Two-part online CBT (Part-I Punjabi qualifying + Part-II 100-MCQ test); exam date TBA on www.pspcl.in.',
    noticeUrl: 'https://www.pspcl.in',
    applyUrl: 'https://www.pspcl.in',
    pageUrl: '/pspcl-clerk-recruitment-last-date-2026/',
    sourcePage: 'https://www.pspcl.in',
    shortPost: 'Clerk (450 posts)',
    eligibilityOn: '2026-01-01',
    eligibilityNote: 'Age 18–37 is counted on 1 January 2026; qualification and Matric Punjabi run up to 31 January 2027.',
    checkedOn: '2026-12-29',
    notes: [
      'Registration closes 18 January 2027; online fee deposit closes 5 days later on 23 January 2027.',
      'The 30-page PDF prints no closing hour or timezone on either date.',
      'Essential qualification and Matric-level Punjabi crucial date is 31 January 2027 (Punjabi locked by Note 5 even if registration extends).',
    ],
    changes: [
      {
        date: '2026-12-29',
        text: 'Added on opening day after reading the 30-page official CRA 319/2026 advertisement PDF (metadata created 23 Dec 2026, 07:18 UTC).',
      },
    ],
  },
  {
    id: 'ntpc-ao-corp-comm-20-26',
    organisation: 'NTPC Limited',
    orgShort: 'NTPC',
    orgType: 'PSU',
    post: 'Assistant Officer (Corporate Communication), E0 Grade',
    advtNo: '20/26',
    noticeDate: '2026-12-22',
    vacancies: 20,
    qualifications: ['Postgraduate'],
    location: 'All India',
    start: '2026-12-29',
    end: '2027-01-12',
    endTime: '18:00',
    nextStep: 'Multi-stage selection (written test SKT+EAT 85% and interview 15%); dates TBA on careers.ntpc.co.in.',
    noticeUrl: 'https://careers.ntpc.co.in',
    applyUrl: 'https://careers.ntpc.co.in',
    pageUrl: '/ntpc-assistant-officer-corporate-communication-last-date-2027/',
    sourcePage: 'https://careers.ntpc.co.in',
    shortPost: 'Assistant Officer (Corp. Comm.)',
    eligibilityOn: '2027-01-12',
    eligibilityNote: 'Age (max 29 yrs) and qualification are judged on the last date, 12 January 2027.',
    checkedOn: '2026-12-29',
    notes: [
      'Closes at 6:00 PM on 12 January 2027 (timezone not printed in PDF; read as IST).',
      'All 8 document groups (including CGPA conversion formula for UG+PG and UDID/OBC-NCL/EWS FY 2026-27) must be uploaded online while applying.',
      'Offline SBI pay-in-slip (A/C 30987919993, Branch Code 09996) requires entering Journal Number & Branch Code online before 6:00 PM on 12 Jan 2027.',
    ],
    changes: [
      {
        date: '2026-12-29',
        text: 'Added on opening day after reading the 1-page rasterized NTPC Advt. No. 20/26 print PDF (20×38 cm) at 250 DPI (embedded title date 22 Dec 2026; metadata created 28 Dec 2026, 06:18 UTC).',
      },
    ],
  },
  {
    id: 'oicl-ao-2026',
    organisation: 'The Oriental Insurance Company Limited',
    orgShort: 'OICL',
    orgType: 'PSU',
    post: 'Administrative Officer (Scale-I — Generalist & Specialist)',
    advtNo: 'OICL/RECRT/DR-AO 2026',
    noticeDate: '2026-12-29',
    vacancies: 596,
    qualifications: ['Graduate', 'Postgraduate', 'Engineering', 'Professional'],
    location: 'All India',
    start: '2026-12-29',
    end: '2027-01-12',
    endTime: null,
    feeEnd: '2027-01-12',
    nextStep: 'Tentative Prelims (Tier I) on 25 January 2027 and Mains (Tier II) on 7 March 2027.',
    noticeUrl: 'https://www.orientalinsurance.org.in',
    applyUrl: 'https://www.orientalinsurance.org.in',
    pageUrl: '/oicl-ao-recruitment-2026/',
    sourcePage: 'https://www.orientalinsurance.org.in',
    shortPost: 'AO Scale-I (596 posts)',
    eligibilityOn: '2026-11-30',
    eligibilityNote: 'Age (21–30 yrs) and educational qualifications are judged on 30 November 2026 (ignore 30.11.2025 typo on p. 13).',
    checkedOn: '2026-12-30',
    notes: [
      'Online registration runs 29 December 2026 to 12 January 2027; online fee payment runs 29 Dec 2026 (6:30 PM) to midnight of 12 Jan 2027 (ignore the 12.01.2026 year typo on p. 19).',
      '596 Scale-I posts across 14 streams (200 Generalist + 396 Specialist); apply for one discipline only.',
      'Requires scanned photo/signature/thumb/handwritten declaration plus live webcam or mobile QR photo capture.',
    ],
    changes: [
      {
        date: '2026-12-30',
        text: 'Added after reading all 27 pages of the official OICL/RECRT/DR-AO 2026 PDF (dated 29 Dec 2026; SHA-256 8d2403555c77…). Audited 9 print-sheet contradictions and missing annexures.',
      },
    ],
  },
  {
    id: 'uiic-assistant-2026',
    organisation: 'United India Insurance Company Limited',
    orgShort: 'UIIC',
    orgType: 'PSU',
    post: 'Assistant (Clerical Cadre)',
    advtNo: 'HO:HRM:REC:ASST:1:2026',
    noticeDate: '2026-12-24',
    vacancies: 400,
    qualifications: ['Graduate'],
    location: 'All India',
    start: '2026-12-26',
    end: '2027-01-14',
    endTime: null,
    feeEnd: '2027-01-14',
    nextStep: 'Tentative Tier-I Prelims on 20 February 2027 (call letters ~7 days prior); Tier-II Mains & RLT TBA.',
    noticeUrl: 'https://uiic.co.in',
    applyUrl: 'https://uiic.co.in',
    pageUrl: '/uiic-assistant-recruitment-2026/',
    sourcePage: 'https://uiic.co.in',
    shortPost: 'Assistant (400 posts)',
    eligibilityOn: '2026-11-30',
    eligibilityNote: 'Age (21–30 yrs; born 30.11.1996–30.11.2005) and graduation are judged on 30 November 2026.',
    checkedOn: '2026-12-30',
    notes: [
      'Registration and fee payment run 26 December 2026 to 14 January 2027 (no closing hour or timezone printed in PDF).',
      'Fee is ₹1,000 + GST (others) and ₹250 + GST (SC/ST/PwBD/permanent UIIC staff); GST percentage is not printed.',
      'Selection is Tier-I Prelims, Tier-II Mains (200 Q / 250 marks, −0.3125 negative marking), and qualifying Regional Language Test — no interview.',
    ],
    changes: [
      {
        date: '2026-12-30',
        text: 'Added after reading all 24 pages of the official HO:HRM:REC:ASST:1:2026 PDF (dated 24 Dec 2026; SHA-256 047aa56781a0…). Flagged missing closing hour, omitted signature pixel/KB caps, and declaration ink discrepancy.',
      },
    ],
  },
  {
    id: 'nabfid-senior-analyst-2026',
    organisation: 'National Bank for Financing Infrastructure and Development',
    orgShort: 'NaBFID',
    orgType: 'Bank',
    post: 'Officers (Senior Analyst Grade) — Full Term (Regular Basis), 8 Streams',
    advtNo: 'NaBFID/REC/SNA/2026-27/01',
    noticeDate: '2026-12-31',
    vacancies: 19,
    qualifications: ['Postgraduate', 'Engineering', 'Professional'],
    location: 'All India',
    start: '2026-12-31',
    end: '2027-01-21',
    endTime: null,
    feeEnd: '2027-01-21',
    nextStep: 'Tentative Online Exam in February/March 2027 (call letters 10 days prior); Mumbai-only interviews (30% weightage).',
    noticeUrl: 'https://nabfid.org/careers',
    applyUrl: 'https://nabfid.org/careers',
    pageUrl: '/nabfid-senior-analyst-recruitment-2026/',
    sourcePage: 'https://nabfid.org/careers',
    shortPost: 'Senior Analyst (19 posts)',
    eligibilityOn: '2026-11-30',
    eligibilityNote: 'Age (21–40 yrs; born 01.12.1986–30.11.2005) and regular full-time degree cut-off is 30 Nov 2026; 4+ yrs experience required.',
    checkedOn: '2026-12-31',
    notes: [
      'Registration and fee payment run 31 December 2026 to 21 January 2027 (22 days; no closing hour or timezone printed in PDF).',
      'Fee is ₹800 + applicable taxes (GEN/EWS/OBC) and ₹100 + taxes (SC/ST/PwBD); UPI accepted; GST % not printed.',
      'Online Exam (50 Q / 100 marks, −0.50 negative marking, 70% weight) + Mumbai Interview (30% weight); fixed pay approx. ₹27.00 lakh/yr + up to 20% variable.',
    ],
    changes: [
      {
        date: '2026-12-31',
        text: 'Added after reading all 20 pages of the official NaBFID/REC/SNA/2026-27/01 PDF (dated 31 Dec 2026; SHA-256 8875c3a59d31…) and inspecting pp. 1, 3, and 20 visually.',
      },
    ],
  },
  {
    id: 'rrc-ser-act-apprentice-2026-27',
    organisation: 'Railway Recruitment Cell, South Eastern Railway',
    orgShort: 'RRC SER',
    orgType: 'Railways',
    post: 'Act Apprentices — 3,565 training slots across 34 units (2026-27)',
    advtNo: 'SER/P-HQ/RRC/PERS/ACT APPRENTICES/2026-27',
    noticeDate: '2026-12-30',
    vacancies: 3565,
    qualifications: ['10th'],
    location: 'West Bengal, Jharkhand & Odisha (SER)',
    start: '2026-12-30',
    end: '2027-01-29',
    endTime: '23:59',
    nextStep: 'Trade-wise merit list from Class 10 marks only, then Document Verification for 1.5× slots (~5,348) and medical check; dates TBA.',
    noticeUrl: 'https://www.rrcser.co.in',
    applyUrl: 'https://www.rrcser.co.in',
    pageUrl: '/rrc-ser-act-apprentice-recruitment-2026-27/',
    sourcePage: 'https://www.rrcser.co.in',
    shortPost: 'Act Apprentices (3,565 slots)',
    eligibilityOn: '2027-01-01',
    eligibilityNote: 'Age 15 completed to under 24 completed on 1 Jan 2027 (born 02.01.2003–01.01.2012); Class 10 (50%+) + NCVT/SCVT ITI.',
    checkedOn: '2026-12-31',
    notes: [
      'Closes 29 January 2027 at 23:59 Hrs (timezone not printed; IST implied). Fee ₹100 (SC/ST/PwD/Women ₹0); UPI accepted.',
      'Merit uses Class 10 marks only (no exam, ITI pass-only). Distinct from Eastern Railway (RRC/ER, rrcer.org).',
      'Unit 18 (ROU) and Unit 29 (P.Way/KGP) contain ST ±1 print errors (3,565 unit totals vs 3,564 category sum vs 3,566 raw rows); PwD totals 142 (4% rounded) despite Cl. 4.8 saying 3%.',
    ],
    changes: [
      {
        date: '2026-12-31',
        text: 'Added after auditing all 20 pages (34 units, 178 trade rows, and 7 image-only annexures on pp. 14–20; SHA-256 e86ab26cefa3…). Flagged Unit 18/29 math errors, 3% vs 4% PwD mismatch, and unreferenced EWS/EBC forms.',
      },
    ],
  },
];

export const PENDING_CHECKS: PendingCheck[] = [
  {
    id: 'lic-hfl-junior-assistant-2026',
    organisation: 'LIC Housing Finance Limited',
    title: 'Junior Assistant Recruitment 2026 (16 city-wise posts, notice dated 23 Dec 2026)',
    officialPage: 'https://www.lichousing.com',
    foundOn: '2026-12-30',
    note: 'Official 5-page PDF omits online start date, last date, closing time, fee amount, and reservation split. Verify live dates on www.lichousing.com before adding to active deadlines.',
  },
];

// ---------------------------------------------
// Date helpers (IST)
// ---------------------------------------------

const IST_OFFSET_MS = 330 * 60_000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Today's date in IST as YYYY-MM-DD. */
export function istToday(nowMs: number): string {
  return new Date(nowMs + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  const a = Date.UTC(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8, 10));
  const b = Date.UTC(+to.slice(0, 4), +to.slice(5, 7) - 1, +to.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

/** Epoch ms of the deadline: the printed closing time, or 11:59 PM IST when the notice gives none. */
export function deadlineMs(r: Recruitment): number {
  const [h, m] = (r.endTime ?? '23:59').split(':').map(Number);
  return Date.UTC(+r.end.slice(0, 4), +r.end.slice(5, 7) - 1, +r.end.slice(8, 10), h, m) - IST_OFFSET_MS;
}

export type Status = 'opening-soon' | 'open' | 'closes-today' | 'closed';

export function statusOf(r: Recruitment, nowMs: number): Status {
  const today = istToday(nowMs);
  if (today < r.start) return 'opening-soon';
  if (nowMs > deadlineMs(r)) return 'closed';
  if (today === r.end) return 'closes-today';
  return 'open';
}

/** Epoch ms of a 'YYYY-MM-DDTHH:mm' time in IST. */
export function istMs(isoLocal: string): number {
  const [d, t = '00:00'] = isoLocal.split('T');
  const [h, m] = t.split(':').map(Number);
  return Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10), h, m) - IST_OFFSET_MS;
}

/**
 * The moment the static HTML describes: our last check of the sources. Pages render statuses
 * as of this time, then the browser switches to the live clock.
 */
export const SNAPSHOT_MS = istMs(SITE_CHECKED_AT);

export function addDays(iso: string, days: number): string {
  const d = new Date(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) + days));
  return d.toISOString().slice(0, 10);
}

/** Google Calendar link for an all-day reminder. */
export function reminderLink(r: Recruitment, day: string, label: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${r.orgShort} ${r.post}: ${label}`,
    dates: `${day.replace(/-/g, '')}/${addDays(day, 1).replace(/-/g, '')}`,
    details: `Last date to apply: ${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}. Advt. ${r.advtNo}. Official notice: ${r.noticeUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
