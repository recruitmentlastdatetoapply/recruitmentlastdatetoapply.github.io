// Verified plain-English EAV content for LIC HFL Junior Assistant Recruitment 2026.
// Source: 5-page official notification PDF (LIC_HFL.pdf, dated 23 December 2026).
// SHA-256: 20e936e50240465cbbb35a38eaa68b8726fa3a2145541e71e9733db0fc9cd2d9
// Note: Application start date, closing date, and fee are NOT printed in this PDF.

export const PDF_META = {
  noticeDate: '23 December 2026',
  checkedDate: '2026-12-30',
  checkedDisplay: '30 December 2026',
  vacancies: 16,
  pages: 5,
  sha256: '20e936e50240465cbbb35a38eaa68b8726fa3a2145541e71e9733db0fc9cd2d9',
  portalUrl: 'https://www.lichousing.com',
};

export const CENTERPIECE_TEXT =
  'LIC Housing Finance Limited (LIC HFL) released a 5-page Junior Assistant recruitment notice dated 23 December 2026 for 16 city-wise posts across 14 cities in 9 states. Age (21–30 years) and graduation (55% regular degree; distance ineligible) are checked on 1 December 2026. Monthly CTC ranges from ₹39,163 to ₹41,963. This PDF omits start/last dates and fee—check lichousing.com.';

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'vacancies', label: '16 vacancies' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'salary', label: 'CTC & net pay' },
  { id: 'selection', label: 'Selection & rules' },
  { id: 'missing-details', label: 'Missing details' },
  { id: 'faq', label: 'FAQ' },
];

export const VACANCY_ROWS: [string, string, string, string][] = [
  ['1', 'Andhra Pradesh', 'Rajahmundry', '1'],
  ['2', 'Haryana', 'Sirsa', '1'],
  ['3', 'Karnataka', 'Tumakuru', '1'],
  ['4', 'Maharashtra', 'Amravati', '1'],
  ['5', 'Maharashtra', 'Pune–Pimpri-Chinchwad', '3'],
  ['6', 'Rajasthan', 'Jaipur', '1'],
  ['7', 'Uttar Pradesh', 'Gorakhpur', '1'],
  ['8', 'Uttar Pradesh', 'Jhansi', '1'],
  ['9', 'Uttar Pradesh', 'Mathura', '1'],
  ['10', 'Uttarakhand', 'Haldwani', '1'],
  ['11', 'Uttarakhand', 'Haridwar', '1'],
  ['12', 'Uttarakhand', 'Udham Singh Nagar', '1'],
  ['13', 'West Bengal', 'Kolkata–Howrah–Chinsurah (printed HOWARH)', '1'],
  ['14', 'Tamil Nadu (printed TAMILNADU)', 'Madurai', '1'],
  ['—', 'Total (9 States)', '14 City Groups', '16'],
];

export const ELIGIBILITY_ROWS: [string, string][] = [
  ['Nationality', 'Indian citizen only'],
  ['Age limit (on 1 Dec 2026)', '21 to 30 years — born 02.12.1996 to 01.12.2005 (both dates inclusive)'],
  ['Graduation degree', 'Regular Graduate, min. 55% aggregate in any discipline (no rounding: 54.99% < 55%)'],
  ['Disallowed degree modes', 'Correspondence, distance, and part-time courses are not eligible'],
  ['Computer literacy', 'Operating and working knowledge in computer systems required'],
  ['Work experience', 'Optional / preferred: 1 year in recovery operations (freshers may apply)'],
  ['Percentage entry format', 'Enter to nearest 2 decimals; convert CGPA/OGPA and carry university norms cert to Interview'],
  ['Result declaration rule', 'Final result declared on or before 1 Dec 2026 (web results need a signed university certificate)'],
];

export const CTC_ROWS: [string, string, string, string, string, string, string, string, string, string][] = [
  ['Cat I', '₹20,000', '₹4,400', '₹8,400', '₹5,520', '₹2,400', '₹1,110', '₹133', '₹41,963', '₹5,03,556'],
  ['Cat II', '₹20,000', '₹3,600', '₹7,600', '₹5,520', '₹2,400', '₹1,110', '₹133', '₹40,363', '₹4,84,356'],
  ['Cat III', '₹20,000', '₹3,000', '₹7,000', '₹5,520', '₹2,400', '₹1,110', '₹133', '₹39,163', '₹4,69,956'],
];

export const NET_PAY_ROWS: [string, string, string, string, string, string, string, string, string][] = [
  ['Cat I', '₹32,800', '₹2,400', '₹370', '₹267', '₹200', '₹3,237', '₹29,563', '₹5,520'],
  ['Cat II', '₹31,200', '₹2,400', '₹370', '₹267', '₹200', '₹3,237', '₹27,963', '₹5,520'],
  ['Cat III', '₹30,000', '₹2,400', '₹370', '₹267', '₹200', '₹3,237', '₹26,763', '₹5,520'],
];

export const MISSING_ROWS: [string, string][] = [
  ['Online start date & last date', 'Not printed in the 5-page PDF — check the live Careers page at www.lichousing.com.'],
  ['Application fee & payment modes', 'Not printed — check fee amount and gateway inside the live online form.'],
  ['Category reservation & age relaxation', 'No UR/SC/ST/OBC/EWS/PwBD seat split or relaxation table appears in this PDF.'],
  ['Exam date, marks, time & negative marking', 'Only the 5 section names are printed; exact schedule and venue come separately.'],
  ['City-to-Category I / II / III salary map', 'Notice does not map which of the 14 cities falls in Cat I, II, or III.'],
  ['Photo / signature KB & pixel limits', 'Not printed — check the live online upload screen before scanning.'],
  ['Service bond, transfer rules, ref. no. & helpline', 'None printed in this 5-page PDF.'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'LIC HFL Junior Assistant 2026 Last Date — Is the Deadline Printed in the PDF?',
    a: 'No. The 5-page official PDF (dated 23 December 2026) omits the online start date, last date, and closing time. Check www.lichousing.com directly for live dates.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Vacancies — How Many Posts Are Open?',
    a: '16 city-wise posts across 14 city groups in 9 states (Pune–Pimpri-Chinchwad has 3 posts; every other city group has 1 post each). No category split is printed.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Distance Degree — Are Correspondence Graduates Eligible?',
    a: 'No. Courses completed through correspondence, distance, or part-time mode are explicitly not eligible.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Rounding Rule — Does 54.99% Count as 55%?',
    a: 'No. Fractions are ignored, so 54.99% counts as less than 55%. You must enter your percentage to two decimal places in the online form.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Experience — Is Recovery Experience Mandatory?',
    a: 'No. One year of experience in recovery operations is preferred/desirable, not compulsory — freshers meeting the 55% degree and computer rules may apply.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Salary — What Is the Monthly Net Pay and CTC?',
    a: 'Monthly CTC is ₹41,963 (Cat I), ₹40,363 (Cat II), and ₹39,163 (Cat III). Monthly net pay (excluding meal coupon) is ₹29,563, ₹27,963, and ₹26,763, plus ₹230 per working day in meal coupons (₹5,520 at 24 days).',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Quarters — Is Lease or Staff Housing Provided?',
    a: 'No. Lease and staff-quarter facilities are not applicable for Junior Assistants, though a Staff Housing Loan scheme is available.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Multiple Forms — What Happens If I Apply Twice?',
    a: 'Only the latest valid (completed) registration with the higher registration number is retained.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Edit Window — Can I Fix Mistakes After Submitting?',
    a: 'No. Requests to change data provided during registration are not entertained, and submitted applications cannot be withdrawn.',
  },
  {
    q: 'LIC HFL Junior Assistant 2026 Probation — How Long Is Probation?',
    a: '6 months from the date of joining, extendable as per company rules.',
  },
];
