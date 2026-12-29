// Structured Tier-1 EAV+QPR content for RBI Grade 'A' (DR) (General) CSG Cadre PY 2026 Syllabus & Exam Pattern.
// Extracted verbatim from Advt. No. RBISB/DA/03/2026-27 (47-page official PDF; Appendix-II on pp. 31–32).
// PDF SHA-256: 1fd5e58fa368a9b577a4e16be4ba79ca411792e69555fcc4be0fc4657fb11c9d
// Written uniquely for this syllabus & exam pattern guide — do not duplicate onto last-date pages.

export const PDF_META = {
  advtNo: 'RBISB/DA/03/2026-27',
  pages: 47,
  checkedDate: '2026-12-29',
  checkedDisplay: '29 December 2026',
  createdUtc: '2026-12-03T14:06:13Z',
  sha256: '1fd5e58fa368a9b577a4e16be4ba79ca411792e69555fcc4be0fc4657fb11c9d',
  officialPdfUrl:
    'https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DARODR04122026A37D848FD2444868BB31132061902C99.PDF',
  rbiHome: 'https://www.rbi.org.in',
  grievanceUrl: 'http://cgrs.ibps.in',
};

export const CENTERPIECE_TEXT =
  "RBI Grade 'A' (DR) (General) CSG PY 2026 (RBISB/DA/03/2026-27) sets a 180-min CBT on 18 Jan 2027: 170 Paper-I objective questions (170 marks, 135 min, -1/3 penalty) and 3 Paper-II typed English tasks (30 marks, 45 min), totalling 173 items and 200 marks. With 40 Personal Interaction marks, final merit is 240; Appendix-II gives test titles only, not sub-topics. Applications closed 24 Dec 2026.";

export const JUMP_LINKS: { id: string; label: string }[] = [
  { id: 'selection-scheme', label: 'Selection & merit' },
  { id: 'exam-pattern', label: 'CBT exam pattern' },
  { id: 'syllabus', label: 'Syllabus & PDF gaps' },
  { id: 'marking-shortlisting', label: 'Negative marking & cut-offs' },
  { id: 'language-attempts-pwbd', label: 'Language, attempts & PwBD' },
  { id: 'centres-rules', label: 'Centres & exam rules' },
  { id: 'schedule-marks', label: 'Schedule & marks policy' },
  { id: 'clarifications', label: 'Refuted figures' },
  { id: 'faq', label: 'FAQ' },
];

export const MERIT_PILLARS: [string, string, string, string, string][] = [
  ['Reasoning', 'Paper-I (Objective)', '50', '25.00%', '20.83%'],
  ['Quantitative Aptitude incl. DA&I', 'Paper-I (Objective)', '50', '25.00%', '20.83%'],
  ['General Awareness', 'Paper-I (Objective)', '50', '25.00%', '20.83%'],
  ['Combined English Language', 'Paper-I (20) + Paper-II (30)', '50', '25.00%', '20.83%'],
  ['Group Activities (2 × 10 marks)', 'Personal Interaction — Part (a)', '20', '—', '8.33%'],
  ['Interview', 'Personal Interaction — Part (b)', '20', '—', '8.33%'],
  ['Final Merit Total', 'CBT (83.33%) + PI (16.67%)', '240', '100.00%', '100.00%'],
];

export const CBT_TESTS: {
  paper: string;
  test: string;
  items: string;
  marks: string;
  minutes: string;
  pace: string;
  rate: string;
  derived?: boolean;
  bold?: boolean;
}[] = [
  {
    paper: 'Paper-I (Objective)',
    test: 'Reasoning',
    items: '50',
    marks: '50',
    minutes: '45',
    pace: '54.0 sec (0.90 min)',
    rate: '1.11',
  },
  {
    paper: 'Paper-I (Objective)',
    test: 'Quantitative Aptitude including Data Analysis & Interpretation',
    items: '50',
    marks: '50',
    minutes: '45',
    pace: '54.0 sec (0.90 min)',
    rate: '1.11',
  },
  {
    paper: 'Paper-I (Objective)',
    test: 'English Language',
    items: '20',
    marks: '20',
    minutes: '15',
    pace: '45.0 sec (0.75 min)',
    rate: '1.33',
  },
  {
    paper: 'Paper-I (Objective)',
    test: 'General Awareness',
    items: '50',
    marks: '50',
    minutes: '30',
    pace: '36.0 sec (0.60 min)',
    rate: '1.67',
  },
  {
    paper: 'Derived Subtotal',
    test: 'Paper-I Objective Subtotal (sum of four rows; not printed separately in PDF)',
    items: '170',
    marks: '170',
    minutes: '135',
    pace: '47.6 sec avg',
    rate: '1.26',
    derived: true,
  },
  {
    paper: 'Paper-II (Descriptive)',
    test: 'English Language (typed with keyboard): 2 Short Essays (10 m each) + 1 Precis (10 m)',
    items: '3*',
    marks: '30',
    minutes: '45',
    pace: '15.0 min / task',
    rate: '0.67',
  },
  {
    paper: 'Printed Official Total',
    test: 'Combined CBT (Paper-I Objective + Paper-II Descriptive)',
    items: '173',
    marks: '200',
    minutes: '180',
    pace: '—',
    rate: '1.11',
    bold: true,
  },
];

export const OFFICIAL_SYLLABUS_ROWS: [string, string, string][] = [
  ['Paper-I: Reasoning', 'Test title “Reasoning” only (50 Qs, 50 marks, 45 min)', 'None listed (novalue)'],
  [
    'Paper-I: Quantitative Aptitude',
    '“Quantitative Aptitude including Data Analysis & Interpretation” (50 Qs, 50 marks, 45 min)',
    'None listed (novalue)',
  ],
  ['Paper-I: English Language', 'Test title “English Language” only (20 Qs, 20 marks, 15 min)', 'None listed (novalue)'],
  ['Paper-I: General Awareness', 'Test title “General Awareness” only (50 Qs, 50 marks, 30 min)', 'None listed (novalue)'],
  [
    'Paper-II: Descriptive English',
    '“English Language (Answers to be typed with the help of the keyboard)” — 2 Short Essays of 10 marks each and 1 Precis Writing of 10 marks',
    'Word limits & themes unstated (novalue)',
  ],
  [
    'Personal Interaction: Group Activities',
    '(1) Structured Group Discussion on a topic of current relevance to banking / economy / policy. (2) Group activity involving a case study. Group size: around six (06) candidates per group.',
    'Broad theme only; scoring rubric unstated',
  ],
  ['Personal Interaction: Interview', 'Component label “Interview” (20 marks)', 'Format & duration unstated (novalue)'],
];

export const MISSING_SPECS_ROWS: [string, string, string][] = [
  ['Chapter-wise micro-syllabus', 'novalue', 'Absent from PDF pp. 31–32; chapter lists on coaching portals are unofficial study aids.'],
  ['MCQ option count (4 vs. 5 choices)', 'novalue', 'Unstated in PDF; check the forthcoming Information Handout before applying blind-guess EV math.'],
  ['Paper-II essay & precis word limits', 'novalue', 'States “Short Essay Writing” and “Precis Writing” with marks only, no word targets.'],
  ['On-screen virtual calculator', 'novalue', 'Physical calculators are banned (Cl. 17(d), p. 14); on-screen calculator availability is unstated.'],
  ['Rough sheets & stationery policy', 'novalue', 'Unstated across pp. 1–47; confirm via Admit Card or Information Handout.'],
  ['Tie-breaking rule for equal scores', 'novalue', 'Absent in PDF; Board decision on merit and qualifying standards is final (Cl. 29(l), p. 22).'],
  ['p. 1 issue date & 6:00 PM timezone', 'novalue', 'PDF metadata Created 3 Dec 2026 (14:06 UTC); notice omits printed date and timezone label.'],
  ['Minimum sectional & aggregate cut-offs', 'somevalue', 'Prescribed post-exam by RBISB inside the 15× and 3× category bounds (PDF p. 32).'],
  ['Information Handout & Admit Card dates', 'somevalue', 'Released together on www.rbi.org.in (pp. 19, 32); exact date unannounced as of 29 Dec 2026.'],
  ['2-day post-closing Edit Window dates', 'somevalue', '“Notified on the Bank’s website in due course” (Cl. 15, p. 13).'],
  ['Personal Interaction & Final Result dates', 'somevalue', 'Shortlisted roll numbers posted on www.rbi.org.in “at appropriate time” (p. 32).'],
];

export const UNOFFICIAL_PREP_GUIDE: [string, string][] = [
  [
    'Reasoning (Paper-I)',
    'Puzzles & seating arrangements, syllogism, inequalities, coding-decoding, blood relations, direction sense, input-output, data sufficiency, and verbal/critical reasoning (statement–assumption, inference, course of action).',
  ],
  [
    'Quantitative Aptitude incl. DA&I (Paper-I)',
    'Data interpretation (tables, bar/line/pie charts, caselets), quadratic equations, number series, approximation/simplification, percentage, ratio, profit & loss, SI/CI, averages, mixtures, time–work, speed–distance, mensuration, permutation/combination, and probability.',
  ],
  [
    'English Language Objective (Paper-I)',
    'Reading comprehension (economy/banking passages), error spotting, sentence improvement, para-jumbles, cloze tests, fill-in-the-blanks, and vocabulary in context.',
  ],
  [
    'General Awareness (Paper-I)',
    'Current affairs (past 4–6 months), RBI circulars/monetary policy & banking terminology, Indian economy & Union Budget/Economic Survey highlights, financial regulators (SEBI, IRDAI, PFRDA, NABARD), government schemes, and static GK (institutions, summits, awards, reports).',
  ],
  [
    'Descriptive English (Paper-II, typed)',
    'Timed keyboard drafting: structured short essays on banking, digital payments, climate finance, financial inclusion, or governance, plus one-third length precis compression with an accurate title.',
  ],
  [
    'Group Activities & Interview (PI)',
    'Balanced, data-backed speaking for current banking/economy/policy group discussions, collaborative case-study prioritization within a ~6-candidate group, and personal profile/current-policy interview preparation.',
  ],
];

export const SHORTLIST_ROWS: [string, string, string, string][] = [
  ['GEN / UR', '17', '255', '51'],
  ['EWS', '4', '60', '12'],
  ['OBC (NCL)', '10', '150', '30'],
  ['SC', '6', '90', '18'],
  ['ST', '3', '45', '9'],
  ['Vertical Total (excl. horizontal PwBD overlap)', '40', '600', '120'],
];

export const PWBD_ROWS: [string, string, string, string][] = [
  [
    '≥40% — Blindness, Locomotor (both arms affected — BA), Cerebral Palsy',
    'Allowed if desired (Cl. 9(1)(a), p. 9)',
    'Own scribe details: Appendix-VIII',
    'Yes, whether using a scribe or not',
  ],
  [
    '≥40% — Low Vision',
    'Per Cl. 9(1)(b) if scribe requested',
    'Appendix-VII (if using scribe)',
    'Yes, regardless of scribe, self-writing, or magnifier (Note, p. 10)',
  ],
  [
    '≥40% — Other PwBD categories',
    'Only with physical limitation to write',
    'Medical cert: Appendix-VII + Scribe: Appendix-VIII',
    'Only on production of Appendix-VII certificate',
  ],
  [
    '<40% — Specified disability (Sec. 2(s)), writing difficulty',
    'Solely for difficulty in writing',
    'Medical cert: Appendix-IX + Scribe: Appendix-X',
    'Only if eligible for a scribe (Cl. 9(2)(III), p. 10)',
  ],
];

export const PWBD_SCALED_DURATIONS: [string, string, string, string][] = [
  ['Reasoning (Paper-I)', '45 min', '+15 min', '60 min'],
  ['Quantitative Aptitude incl. DA&I (Paper-I)', '45 min', '+15 min', '60 min'],
  ['English Language (Paper-I)', '15 min', '+5 min', '20 min'],
  ['General Awareness (Paper-I)', '30 min', '+10 min', '40 min'],
  ['Descriptive English (Paper-II)', '45 min', '+15 min', '60 min'],
  ['Combined CBT Total (illustrative)', '180 min (3 h)', '+60 min', '240 min (4 h)'],
];

export const EXAM_CENTRES: [string, string][] = [
  ['Andaman & Nicobar (UT)', 'Port Blair'],
  ['Andhra Pradesh', 'Guntur/Vijayawada, Kakinada, Tirupathi, Kurnool, Nellore, Rajahmundry, Vizianagaram, Visakhapatnam, Ongole'],
  ['Arunachal Pradesh', 'Naharlagun'],
  ['Assam', 'Dibrugarh, Guwahati, Jorhat, Silchar, Tezpur'],
  ['Bihar', 'Arrah, Bhagalpur, Darbhanga, Muzaffarpur, Patna, Gaya, Purnea, Samastipur'],
  ['Chandigarh (UT)', 'Mohali (SAS Nagar)'],
  ['Chhattisgarh', 'Raipur, Bhilai/ Bhilai Nagar, Bilaspur'],
  ['Goa', 'Mapusa'],
  ['Gujarat', 'Ahmedabad/Gandhinagar, Anand/Vadodara, Mehsana, Rajkot, Surat/Bardoli'],
  ['Haryana', 'Ambala, Kurukshetra, Faridabad, Gurugram'],
  ['Himachal Pradesh', 'Hamirpur, Bilaspur, Kangra, Mandi, Kullu, Solan, Shimla, Una'],
  ['Jammu & Kashmir (UT)', 'Jammu, Srinagar, Samba'],
  ['Jharkhand', 'Bokaro Steel City, Dhanbad, Hazaribagh, Jamshedpur, Ranchi'],
  ['Karnataka', 'Bengaluru, Kalaburagi (Gulbarga), Hubballi(Hubli)/Dharwad, Mangaluru(Mangalore), Mysuru(Mysore), Shivamogga(Shimoga), Udupi, Belgavi'],
  ['Keralam', 'Kannur, Ernakulam, Alappuzha, Kottayam, Kozhikode, Malappuram, Thrissur, Palakkad, Thiruvananthapuram, Kollam'],
  ['Ladakh (UT)', 'Leh, Kargil'],
  ['Madhya Pradesh', 'Bhopal, Gwalior, Indore, Jabalpur, Sagar, Ujjain, Satna'],
  ['Maharashtra', 'Amravati, Chhatrapati Sambhajinagar, Jalgoan, Kolhapur, Mumbai/ Navi Mumbai/Thane/MMR, Nagpur, Nasik, Pune, Satara, Sangli, Akola, Chandrapur, Solapur, Dhule, Nanded, Latur, Parbhani, Ahilyanagar, Ratnagiri'],
  ['Manipur', 'Imphal, Kakching, Churachandpur, Thoubal'],
  ['Meghalaya', 'Shillong'],
  ['Mizoram', 'Aizawl'],
  ['Nagaland', 'Kohima, Dimapur'],
  ['New Delhi', 'Delhi/NCR'],
  ['Odisha', 'Balasore, Berhampur (Ganjam), Bhubaneswar, Cuttack, Rourkela, Sambalpur, Dhenkanal'],
  ['Puducherry (UT)', 'Puducherry'],
  ['Punjab', 'Amritsar, Bathinda, Patiala, Phagwara, Mohali, Jalandhar, Pathankot'],
  ['Rajasthan', 'Ajmer, Bikaner, Jaipur, Jodhpur, Kota, Udaipur, Sikar'],
  ['Sikkim', 'Gangtok'],
  ['Tamil Nadu', 'Chennai, Coimbatore, Erode, Madurai, Virudhunagar, Salem, Namakkal, Thiruchirapalli, Tirunelvelli, Thanjavur, Vellore, Nagercoil/Kanyakumari, Viluppuram, Cuddalore, Ramanathapuram, Tirupur'],
  ['Telangana', 'Hyderabad, Karimnagar, Warangal, Khammam'],
  ['Tripura', 'Agartala'],
  ['Uttar Pradesh', 'Agra, Prayagraj, Aligarh, Gorakhpur, Jhansi, Kanpur, Lucknow, Moradabad, Muzaffarnagar, Varanasi, Meerut, Ghaziabad, Noida & Greater Noida, Bareilly, Mathura, Ayodhya'],
  ['Uttarakhand', 'Dehradun, Haldwani, Roorkee'],
  ['West Bengal', 'Asansol, Kolkata, Kalyani, Siliguri, Burdwan, Durgapur, Hooghly'],
];

export const SCHEDULE_ROWS: [string, string, string, string][] = [
  ['Online application & fee payment', 'CLOSED', '4 Dec – 24 Dec 2026, 6:00 PM (TZ unstated; read as IST)', 'No late fee or grace period (p. 2 Cl. 1; p. 13 Cl. 14).'],
  ['Pre-exam training email (SC/ST/OBC/PwBD)', 'CLOSED', 'On or before 24 Dec 2026', 'Free 6-day online training across 23 RBI offices; Hindi conditional (pp. 12, 33–34).'],
  ['Print application form with fee details', 'OPEN', 'Up to Sunday, 10 Jan 2027 (12 days from 29 Dec)', 'For applicants who completed payment (p. 26, App-I(C)(ix)).'],
  ['2-day Edit Window', 'TBA', 'Dates unannounced', '₹200 incl. GST (all categories, 1 submit). Editable: Exam Centre, Medium of Exam, Father’s/Mother’s Name, 10th/12th %. Locked: Name, Email, Mobile, State/UT, Post, Category, Nationality (pp. 13, 29–30).'],
  ['Admit Card & Information Handout', 'TBA', 'Unannounced', 'Download from www.rbi.org.in; SMS/email alert only (pp. 19, 32).'],
  ['Online / CBT Exam (Paper-I & II)', 'SCHEDULED', 'Monday, 18 Jan 2027 (20 days from 29 Dec)', 'Board may alter date or schedule multiple shifts (pp. 2, 31).'],
  ['Paper-II evaluation & PI shortlist', 'TBA', 'Post-CBT', 'Roll numbers posted on www.rbi.org.in (p. 32).'],
  ['Marks disclosure policy', 'ACTIVE POLICY', 'After final result only', 'No marksheet issued; CBT + PI marks shown in interactive mode on www.rbi.org.in (pp. 21–22, Cl. 29(j)).'],
];

export const REFUTED_CLAIMS: [string, string, string][] = [
  ['“173 objective questions” in Paper-I', 'REFUTED', 'Paper-I has 170 objective questions (50+50+20+50). Adding 3 Paper-II descriptive tasks yields 173 combined items (PDF p. 31).'],
  ['“150 + 50 marks” CBT pattern', 'REFUTED', 'Appendix-II specifies Paper-I 170 marks + Paper-II 30 marks = 200 marks (PDF p. 31).'],
  ['“Official chapter-wise syllabus inside the PDF”', 'UNSUPPORTED', 'PDF pp. 31–32 print test titles and task counts only; granular chapter lists are unofficial prep guides.'],
  ['“Applications remain open or late fee exists”', 'CLOSED / REFUTED', 'Window ended 24 Dec 2026 at 6:00 PM with no late-fee provision (pp. 2, 13). Only printout stays open until 10 Jan 2027.'],
  ['“RBI sends individual marksheets post-Paper-I”', 'REFUTED', 'No marksheet is furnished; CBT and PI scores appear in interactive mode only after final result (pp. 21–22, Cl. 29(j)).'],
  ['“Switched-off smart watches or calculators allowed”', 'REFUTED', 'Physical calculators are barred from premises; phones, smart watches and meta glasses (even off) risk bans (p. 14, Cl. 17).'],
  ['“Any graduate may act as a PwBD scribe”', 'REFUTED', 'Scribe qualification must be one step below the candidate’s qualification, at candidate’s own cost with prescribed forms (pp. 9–10, Cl. 9).'],
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'When is the RBI Grade A 2026 online exam held?',
    a: "The RBI Grade 'A' (DR) (General) CSG PY 2026 Online/CBT examination is scheduled for Monday, 18 January 2027, though the Board reserves the right to change the date or conduct multiple shifts on additional days (PDF p. 2, Cl. 2; p. 31, Appendix-II(i)).",
  },
  {
    q: 'Why does the official RBI Grade A 2026 PDF list 173 total questions instead of 170?',
    a: 'Appendix-II on PDF p. 31 sums 170 Paper-I objective questions (50 Reasoning + 50 Quant incl. DA&I + 20 English + 50 General Awareness) together with 3 Paper-II descriptive tasks (2 short essays + 1 precis), displaying 173 in the combined Total row for 200 marks and 180 minutes.',
  },
  {
    q: 'Does the official RBI Grade A 2026 PDF include a chapter-by-chapter syllabus?',
    a: "No. Although Appendix-II is titled 'Scheme of Selection and Syllabus', PDF pp. 31–32 list only the four Paper-I test titles, Paper-II's keyboard-typed format (2 short essays of 10 marks each and 1 precis of 10 marks), and Group Activities' broad format (banking/economy/policy GD + case study). Detailed exam instructions appear in the forthcoming Information Handout.",
  },
  {
    q: 'What is the negative marking rule in RBI Grade A 2026?',
    a: 'Negative marking applies at 1/3rd of the marks assigned to each question (−0.3333 marks per wrong answer) in Paper-I only (PDF p. 31, Appendix-II(i) Note). One correct answer (+1) offsets three wrong answers (−1). The PDF specifies no negative-marking clause for Paper-II descriptive tasks and does not state the MCQ option count (4 vs. 5).',
  },
  {
    q: 'Can candidates switch freely between sections during the 180-minute CBT?',
    a: 'No. While total answering time is 180 minutes, separate time is allotted to each test: 45 min Reasoning, 45 min Quant, 15 min Paper-I English, 30 min GA, and 45 min Paper-II descriptive English (PDF pp. 31–32).',
  },
  {
    q: 'How is Paper-II evaluated and how are candidates shortlisted for Personal Interaction?',
    a: 'Candidates must clear both sectional minimums in each Paper-I test and the Paper-I aggregate cut-off (15× vacancies per category, subject to availability) just to have Paper-II evaluated. Shortlisting for Personal Interaction (20 marks Group Activities + 20 marks Interview) uses the combined Paper-I + Paper-II aggregate at 3× vacancies per category (PDF p. 32).',
  },
  {
    q: 'How is the RBI Grade A 2026 final merit list calculated?',
    a: 'Final merit adds Paper-I (170) + Paper-II (30) + Group Activities (20) + Interview (20) = 240 marks (PDF pp. 31–32). Because Paper-I English (20) and Paper-II English (30) total 50, each of the four written subjects represents 20.83% of final merit, while Personal Interaction represents 16.67%.',
  },
  {
    q: 'What language options apply to the CBT and Personal Interaction?',
    a: 'Paper-I Reasoning, Quantitative Aptitude incl. DA&I, and General Awareness are set in both Hindi and English, while Paper-I objective English and Paper-II descriptive English are English only. Candidates may take the Personal Interaction (Group Activities and Interview) in either Hindi or English (PDF pp. 31–32).',
  },
  {
    q: 'Can I change my Exam Centre or Medium of Exam now that registration closed on 24 December 2026?',
    a: "Only paid applicants who submitted on time may change Exam Centre or Medium of Exam (plus parents' names and 10th/12th percentage) once during the upcoming 2-day Edit Window for ₹200 (inclusive of GST) (PDF p. 13, Cl. 15; pp. 29–30, Appendix-I(E)). Dates will be notified on www.rbi.org.in.",
  },
  {
    q: 'Will RBI issue a marksheet after the exam?',
    a: 'No. RBISB does not furnish marksheets. Marks obtained in the CBT and Personal Interaction appear on www.rbi.org.in in interactive mode only after declaration of the final result (PDF pp. 21–22, Cl. 29(j)).',
  },
];
