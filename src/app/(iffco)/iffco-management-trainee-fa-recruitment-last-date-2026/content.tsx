// Data for the IFFCO Management Trainee (F&A) page. Sources: the one-page advertisement dated 11-12-2026, the job
// page and its data on careers.iffco-recruitments.in, and two April 2026 IFFCO notices from the archived-jobs page.

export const DOCS = {
  advt: 'https://iffco-public-assets.s3.ap-south-1.amazonaws.com/s3fs-public/2026-12/Advertisement-MT-FA-11-12-2026.pdf?VersionId=OQmlPuZwti_TJ5SdCuDuokV6BD9sJMWr',
  job: 'https://careers.iffco-recruitments.in/jobs/management-trainee-fa-2026',
  careers: 'https://www.iffco.in/en/careers#careers',
  archive: 'https://www.iffco.in/en/archived-jobs',
  accounts:
    'https://iffco-assets.s3.ap-south-1.amazonaws.com/s3fs-public/2026-04/Website-Advertisement-Trainee-Accounts-2026.pdf?VersionId=34YHnMSVc3OaUzDye0jS16dqih14j9_P',
  hr: 'https://iffco-public-assets.s3.ap-south-1.amazonaws.com/s3fs-public/2026-04/Advertisement-new-2_0.pdf?VersionId=9rE0bkPzP6IhQbIwdUkDzRzPrZQGtCKm',
};

/**
 * Three IFFCO trainee drives of 2026. "posted" is the upload date of each PDF on IFFCO's server (Last-Modified),
 * "last" the date printed in the notice. Day gaps are computed on the page.
 */
export const DRIVES = [
  {
    post: 'Trainee (Accounts)',
    needs: 'CA (Intermediate) + graduation, 60%',
    stipend: 48000,
    scale: 'Rs 40,000–75,000',
    posted: '2026-04-06',
    last: '2026-04-15',
    form: 'aavedan.iffco.coop',
    href: 'accounts',
  },
  {
    post: 'Management Trainee (HR)',
    needs: 'MBA/PGDM in HR; 60%, or 55% for SC/ST',
    stipend: 55000,
    scale: 'not printed',
    posted: '2026-04-22',
    last: '2026-04-29',
    form: 'aavedan.iffco.coop',
    href: 'hr',
  },
  {
    post: 'Management Trainee (F&A)',
    needs: 'CA (Final) + graduation, 60%',
    stipend: 65000,
    scale: 'Rs 55,000–1,30,000',
    posted: '2026-12-11',
    last: '2026-12-25',
    form: 'careers.iffco-recruitments.in',
    href: 'advt',
  },
] as const;

/** Upload list read from the job's own settings on the careers site, 14 Dec 2026. */
export const UPLOADS = [
  'Aadhaar card',
  'Category certificate, only if you apply as SC, ST or OBC (a reserved category)',
  'A mark sheet for each education level you enter, graduation included',
  'CA Intermediate, Group 1 mark sheet',
  'CA Intermediate, Group 2 mark sheet',
  'CA Final, Group 1 mark sheet',
  'CA Final, Group 2 mark sheet',
];

export const FAQ = [
  {
    q: 'I cleared CA Final but my ICAI membership has not come yet. Can I still fill the IFFCO form?',
    a: 'The form asks for your "ICAI membership number (or registration number, if not yet a member)". So the student registration number is accepted in that box. The CA Final pass itself is still a must.',
  },
  {
    q: 'My graduation marks are 57% and I am SC. Is there any relief?',
    a: 'No. 60% is the bar for every category. The job settings on the careers site list a 0% marks relief for General, OBC, SC and ST alike. This differs from IFFCO’s April 2026 MT (HR) drive, which took 55% from SC/ST.',
  },
  {
    q: 'I have never used SAP. Will that stop my form?',
    a: 'The notice calls ERP/SAP a "key skill", not a must. The form asks a YES/NO question about it. Nothing printed says a NO answer rejects you, unlike the CA Final question.',
  },
  {
    q: 'Someone called asking for a fee to "confirm" my IFFCO seat. Is that real?',
    a: 'The notice names no fee. The careers site shows a banner saying IFFCO takes no money at any stage. IFFCO mails you from only two addresses. They are no-reply@iffco-recruitments.in and recruitment@iffco.in.',
  },
];
