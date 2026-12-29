// PSPCL Clerk CRA 319/2026 (Post Code 11, 450 posts) — Last Date to Apply page (Tier-1 EAV+QPR).
// Primary source: CRA_319-26_Clerk_advertisement_23.12.26_(website).pdf (30 pages; pp. 1–24 text, pp. 25–30 scanned Normalization Method).
// Layout matches the site-wide CenterpieceSection + max-w-[1120px] card architecture and Split Role #sources-trail.
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { PspclTimelineSvg } from './PspclTimelineSvg';
import {
  AGE_ROWS,
  CENTERPIECE_TEXT,
  DEADLINES_TABLE,
  FAQ_ITEMS,
  FEE_ROWS,
  FOUR_CUTOFFS,
  JUMP_LINKS,
  OPEN_POINTS,
  PDF_META,
  POST_DEADLINE_CLOCKS,
  REFUTED_CLAIMS,
  WINDOW_MEASURES,
} from './content';

const ID = 'pspcl-clerk-cra-319-2026';
const PATH = '/pspcl-clerk-recruitment-last-date-2026/';
const H1 = 'PSPCL Clerk Last Date to Apply 2026 (CRA 319/2026): 18 Jan 2027 Registration & 23 Jan Fee';
const TITLE = 'PSPCL Clerk Last Date to Apply 2026: 18 Jan 2027 (CRA 319/2026)';
const DESCRIPTION =
  'PSPCL Clerk CRA 319/2026 (450 posts) opens 29 Dec 2026. Registration closes 18 Jan 2027 (no time printed), fee closes 23 Jan 2027, qualification/Punjabi runs to 31 Jan 2027, and age counts on 1 Jan 2026.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: `${siteConfig.url}${PATH}`,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const H3 = 'mt-6 text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[74ch]';
const UL = 'mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed max-w-[74ch]';
const TABLE = 'mt-4 overflow-x-auto rounded-xl border border-gray-200';
const TH = 'p-3 border-b bg-gray-50 text-left font-semibold text-gray-700';
const TD = 'p-3 border-b border-gray-100 align-top text-gray-800';

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  const cls =
    s.includes('OPEN')
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : s.includes('FIXED')
        ? 'bg-blue-50 text-blue-800 border-blue-200'
        : s.includes('REFUTED')
          ? 'bg-rose-50 text-rose-800 border-rose-200'
          : s.includes('UNSUPPORTED')
            ? 'bg-amber-50 text-amber-800 border-amber-200'
            : 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-bold ${cls}`}>
      {status}
    </span>
  );
}

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

export default function PspclClerkLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: H1,
        description: CENTERPIECE_TEXT,
        inLanguage: 'en-IN',
        datePublished: PDF_META.checkedDate,
        dateModified: PDF_META.checkedDate,
        author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
        publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
        mainEntityOfPage: `${siteConfig.url}${PATH}`,
        citation: [
          {
            '@type': 'DigitalDocument',
            name: `PSPCL ${PDF_META.craNo}: Recruitment of ${PDF_META.vacancies} Vacancies of Clerk (${PDF_META.pages} pp., created 2026-12-23)`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'Punjab State Power Corporation Limited',
              url: PDF_META.portalUrl,
            },
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: `Clerk (Post Code ${PDF_META.postCode}, ${PDF_META.craNo})`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'PSPCL CRA',
          value: PDF_META.craNo,
        },
        description:
          'Direct recruitment of 450 Clerks (Post Code 11, CLK) in Punjab State Power Corporation Limited (PSPCL) under CRA 319/2026. Online registration: 29 December 2026 to 18 January 2027 (closing time not printed in PDF). Fee payment deadline: 23 January 2027. Essential qualification and Matric-level Punjabi crucial date: 31 January 2027 (Punjabi locked by Note 5). Age 18–37 years as on 1 January 2026. Application fee: ₹1,416 (₹885 SC/PwD) incl. 18% GST.',
        datePosted: '2026-12-29',
        validThrough: '2027-01-18',
        employmentType: 'FULL_TIME',
        totalJobOpenings: PDF_META.vacancies,
        hiringOrganization: {
          '@type': 'Organization',
          name: 'Punjab State Power Corporation Limited (PSPCL)',
          sameAs: PDF_META.portalUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Patiala',
            addressRegion: 'Punjab',
            postalCode: '147001',
            addressCountry: 'IN',
          },
        },
        baseSalary: {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: {
            '@type': 'QuantitativeValue',
            value: 19900,
            unitText: 'MONTH',
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="PSPCL|Punjab State Power Corporation Limited|CRA 319/2026|CRA 319/26|Post Code 11|CLK|Patiala|Punjab|SBI Payment Gateway|Director Sports"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'PSPCL Clerk last date to apply 2026', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<PspclTimelineSvg />}
          figureCaption="Timeline of key PSPCL Clerk (CRA 319/2026) dates: age is judged on 1 January 2026, registration runs 29 December 2026 to 18 January 2027, fee payment stays open through 23 January 2027, and qualification/Punjabi eligibility runs to 31 January 2027. Source: PDF pp. 1, 4–5, 14."
          factsLabel="PSPCL Clerk CRA 319/2026 at a glance"
          facts={[
            { label: 'Post & vacancies', value: 'Clerk (CLK, Code 11) — 450 posts (11 backlog + 439 new; 159 women)' },
            { label: 'Advertisement no.', value: PDF_META.craNo },
            { label: 'Portal status', value: <StatusBadge status="OPEN" /> },
            { label: 'Form opened', value: '29 December 2026 (Tuesday)' },
            { label: 'Last date to register', value: <><strong>18 January 2027</strong> (Monday · time unstated)</> },
            { label: 'Last date for fee', value: <><strong>23 January 2027</strong> (Saturday · +5 days)</> },
            { label: 'Qualification / Punjabi', value: <><strong>31 January 2027</strong> (Note 5 locks Punjabi)</> },
            { label: 'Age cut-off date', value: '1 January 2026 (18–37 years; 382 days earlier)' },
            { label: 'Fee (incl. 18% GST)', value: '₹1,416 (most) · ₹885 (SC / PwD) + bank charges' },
            { label: 'Post-submit edit', value: 'None — category locked permanently after SUBMIT' },
          ]}
          listTitle="Finish before 18 January 2027"
          listItems={[
            <>Check age on <strong>1 January 2026</strong> and Punjab domicile status (non-Punjab residents may apply only under Gen - General, 171 posts).</>,
            <>Scan JPG/JPEG photograph (150×200 px, 20–50 KB) and black-ink signature (140×60 px, 10–20 KB), plus Director Sports, Punjab Gradation Certificate if claiming Sportsperson.</>,
            <>Fill Step-I in English only on <Out href={PDF_META.portalUrl}>www.pspcl.in</Out>, verify category on Save and Preview, then click SUBMIT.</>,
            <>Pay immediately via SBI Payment Gateway (₹1,416 or ₹885 + bank charges), confirm Fee Status shows paid, and save the printed form and receipt.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                PSPCL Clerk CRA 319/2026 milestone summary ({PDF_META.checkedDisplay})
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Milestone</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Status</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Official date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Registration opens</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b">29 Dec 2026 (Tue)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Last date to register</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">18 Jan 2027 (Mon)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Last date for fee</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">23 Jan 2027 (Sat)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Degree &amp; Punjabi date</th>
                  <td className="p-2"><StatusBadge status="FIXED" /></td>
                  <td className="p-2 font-semibold">31 Jan 2027 (Sun)</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this deadline guide"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`${PDF_META.craNo} · Verified against uploaded ${PDF_META.pages}-page PSPCL PDF on ${PDF_META.checkedDisplay} by `}
              <Link href={MAINTAINER_URL} className={A}>
                {MAINTAINER}
              </Link>
              {' · '}
              <a href="#sources-trail" className={A}>
                Official sources &amp; update log ↓
              </a>
            </>
          }
        />

        <div className={`${WRAP} mt-5 space-y-8`}>
          <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
            <LastDateCountdown
              recruitmentId={ID}
              label="PSPCL Clerk CRA 319/2026 online registration"
              heading="PSPCL Clerk CRA 319/2026 Countdown: Time Left Until 18 January 2027"
            />
          </div>

          {/* 1. Split Deadlines */}
          <section id="deadlines" className={CARD} aria-labelledby="deadlines-title">
            <h2 id="deadlines-title" className={H2}>
              PSPCL Clerk 2026 Split Closing Dates: 18 Jan Registration vs. 23 Jan Fee
            </h2>
            <p className={P}>
              The <strong>PSPCL Clerk (CRA 319/2026) last date to submit the online application is Monday, 18 January
              2027</strong>, opening <strong>Tuesday, 29 December 2026</strong> exclusively on{' '}
              <Out href={PDF_META.portalUrl}>www.pspcl.in</Out> (PDF p. 1, Important Dates). Fee payment runs on a
              separate five-day trailing window through <strong>Saturday, 23 January 2027</strong>—meaning candidates
              who complete Step-I registration on or before 18 January may finish Step-II payment until 23 January,
              whereas <strong>no new registration can start after 18 January 2027</strong>.
            </p>
            <p className={P}>
              Two binding rules sit beside those dates: an application without the requisite fee is{' '}
              <strong>automatically cancelled/rejected</strong> (Note 1(I), p. 1; Cl. 4, p. 6; Cl. 17(n), p. 22), and
              PSPCL expressly advises paying <strong>at the same time as submitting Step-I</strong> rather than waiting
              for 23 January (Note 1(II), p. 1; Cl. 4, p. 7).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[640px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Verbatim Important Dates table from CRA 319/2026 (PDF p. 1)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Activity</th>
                    <th scope="col" className={TH}>Official date</th>
                    <th scope="col" className={TH}>Weekday</th>
                    <th scope="col" className={TH}>Days from 29 Dec</th>
                    <th scope="col" className={TH}>Closing time printed?</th>
                  </tr>
                </thead>
                <tbody>
                  {DEADLINES_TABLE.map(([act, dt, wk, days, tm]) => (
                    <tr key={act}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{act}</th>
                      <td className={`${TD} font-semibold`}>{dt}</td>
                      <td className={TD}>{wk}</td>
                      <td className={TD}>{days}</td>
                      <td className={TD}>{tm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 max-w-[74ch]">
              <p className="font-bold">Closing time warning (novalue in PDF)</p>
              <p className="mt-1 leading-relaxed">
                Although PSPCL writes “last date &amp; time” twice (pp. 1, 7) and “last hour rush” (p. 22),{' '}
                <strong>none of the 30 pages prints a closing hour (11:59 PM, 5:00 PM, or 6:00 PM) or timezone</strong>.
                Do not assume midnight—verify the live portal and finish at least one day early.
              </p>
            </div>
          </section>

          {/* 2. Window Measures */}
          <section id="window" className={CARD} aria-labelledby="window-title">
            <h2 id="window-title" className={H2}>
              PSPCL Clerk 2026 Window Length: 21 Days for Forms, 26 Days for Fees
            </h2>
            <p className={P}>
              Counting both opening and closing dates inclusively, PSPCL provides <strong>21 calendar days for online
              registration</strong> (29 Dec 2026 to 18 Jan 2027) and <strong>26 calendar days total for fee deposit</strong>{' '}
              (29 Dec 2026 to 23 Jan 2027). The uploaded PDF’s creation metadata and filename date (
              <code>23.12.26</code>, <code>2026-12-23T07:18:59Z</code>) fall <strong>6 days before</strong> today’s
              opening.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Derived window length and weekend measures</caption>
                <tbody>
                  {WINDOW_MEASURES.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Four Distinct Cut-off Dates */}
          <section id="four-dates" className={CARD} aria-labelledby="four-dates-title">
            <h2 id="four-dates-title" className={H2}>
              Four Separate Cut-Off Dates: 1 Jan 2026, 18 Jan, 23 Jan &amp; 31 Jan 2027
            </h2>
            <p className={P}>
              Applicants frequently assume every eligibility check in CRA 319/2026 points to 18 January 2027. Instead,
              PSPCL enforces <strong>four distinct reference dates</strong> alongside an EWS financial-year rule:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[620px] text-sm">
                <caption className="sr-only">Comparison of all four crucial dates in CRA 319/2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Eligibility / action item</th>
                    <th scope="col" className={TH}>Official crucial date</th>
                    <th scope="col" className={TH}>Gap vs. 18 Jan 2027</th>
                    <th scope="col" className={TH}>PDF clause</th>
                  </tr>
                </thead>
                <tbody>
                  {FOUR_CUTOFFS.map(([item, dt, gap, cl]) => (
                    <tr key={item}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{item}</th>
                      <td className={`${TD} font-semibold`}>{dt}</td>
                      <td className={TD}>{gap}</td>
                      <td className={TD}>{cl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={H3}>The 31 January 2027 Qualification Buffer and Note 5 Punjabi Lock</h3>
            <p className={P}>
              Under Note 3(i) (p. 4), Clause 3.2 (p. 5), and Note 4(ii) (p. 14), candidates must possess their essential
              qualification (Bachelor’s Degree + 120-hour PC/IT/DTP course or ‘O’ level, unless exempt via a CS/IT
              degree/PG or one computer semester) and Matric-level Punjabi <em>“upto last date of the month of
              registration/submission of online application”</em>—which resolves to <strong>Sunday, 31 January 2027</strong>{' '}
              (13 days after registration closes).
            </p>
            <ul className={UL}>
              <li>
                <strong>Final-year / ‘RESULT AWAITED’ applicants:</strong> Enter <code>RESULT AWAITED</code> in the Year
                of Passing column (Cl. 15.4.8, p. 19). If certificates are delayed, the <strong>date of declaration of
                result</strong> counts (Note 4(iii), p. 14)—so results must be declared on or before 31 January 2027.
              </li>
              <li>
                <strong>Note 5 Extension Lock (PDF p. 14):</strong> If registration is later extended into February 2027
                or beyond via corrigendum, the crucial date for <strong>knowledge/qualification of Punjabi remains
                locked to 31 January 2027</strong>. Note 5 does not separately repeat the non-Punjabi degree wording;
                check any future corrigendum verbatim if affected.
              </li>
            </ul>
          </section>

          {/* 4. Fee & SBI Gateway */}
          <section id="fee" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              PSPCL Clerk 2026 Application Fee Payable by 23 January 2027
            </h2>
            <p className={P}>
              PSPCL collects a non-refundable online application fee plus <strong>18% GST</strong> and applicable bank
              charges through the <strong>SBI Payment Gateway</strong> (PDF p. 6, Cl. 4; pp. 19–20, Cl. 15.5.2–15.5.3).
              No separate fee exemption is listed for Women, EWS, BC, or Ex-Servicemen applicants:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[620px] text-sm">
                <caption className="sr-only">PSPCL Clerk CRA 319/2026 application fees with 18% GST</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Base fee</th>
                    <th scope="col" className={TH}>GST @ 18%</th>
                    <th scope="col" className={TH}>Total payable</th>
                    <th scope="col" className={TH}>Mode &amp; gateway</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, base, gst, total, mode]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={TD}>{base}</td>
                      <td className={TD}>{gst}</td>
                      <td className={`${TD} font-semibold`}>{total}</td>
                      <td className={TD}>{mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                <strong>Payment modes listed (Cl. 15.5.3, p. 20):</strong> Internet Banking, Credit Card, and Debit
                Card only. <strong>UPI and mobile wallets are not listed</strong> in the PDF.
              </li>
              <li>
                <strong>No refunds or transfers:</strong> Fees paid on an earlier duplicate Application Number cannot be
                adjusted or refunded (Cl. 4, p. 6; Cl. 17(b), p. 21).
              </li>
              <li>
                <strong>Receipt check:</strong> Save the Payment Receipt (“Subject to Realization”) and log back in
                under REGISTERED APPLICANT to verify Fee Status shows <strong>paid</strong> (Cl. 15.5.4 &amp; 15.6.2,
                p. 20).
              </li>
            </ul>
          </section>

          {/* 5. Age Cut-off */}
          <section id="age" className={CARD} aria-labelledby="age-title">
            <h2 id="age-title" className={H2}>
              Age Cut-Off Date for CRA 319/2026: 1 January 2026 (382 Days Earlier)
            </h2>
            <p className={P}>
              Under Punjab Govt. Notification G.S.R.20/Const./Art.309/Amd.(10)/2010 dated 24 May 2010, PSPCL sets the
              Clerk age bracket at <strong>18 to 37 years as on 1 January 2026</strong>—a full <strong>382 days (1 year,
              17 days)</strong> before registration closes on 18 January 2027 (PDF p. 5, Cl. 3.3). Because the PDF prints
              no birth-date boundaries, the table below applies the standard exact-birthday reading:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="sr-only">Category-wise age relaxation and derived birth-date bounds</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category (PDF pp. 5–6)</th>
                    <th scope="col" className={TH}>Upper-age limit / relaxation</th>
                    <th scope="col" className={TH}>Derived DOB range (exact birthday)</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, lim, dob]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={TD}>{lim}</td>
                      <td className={TD}>{dob}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              Two edge cases stand out: candidates born <strong>2 January 2008 to 18 January 2009</strong> turn 18
              before closing yet remain ineligible (under 18 on 1 January 2026), whereas a candidate born{' '}
              <strong>1 January 1989</strong> turned 37 on 1 January 2026 and qualifies despite being{' '}
              <strong>38 years, 17 days old</strong> on 18 January 2027. Note (d) covers widows, legally
              separated/divorced women, court-maintenance recipients, women deserted over two years, women whose husbands
              remarried, and wives of serving or disabled military personnel.
            </p>
          </section>

          {/* 6. Uploads & No-Edit Traps */}
          <section id="traps" className={CARD} aria-labelledby="traps-title">
            <h2 id="traps-title" className={H2}>
              Uploads, Certificates, and No-Edit-Window Traps
            </h2>
            <ul className={UL}>
              <li>
                <strong>No post-submit edit window (Cl. 15.4.5–15.4.6, p. 18):</strong> Use Save Draft to adjust entries
                before submitting and verify everything on Save and Preview. Once you click <strong>SUBMIT</strong>, no
                further edits are allowed.
              </li>
              <li>
                <strong>Permanent category lock (Note 2(iii) p. 3; Cl. 5.1 p. 7):</strong> Category and sub-category
                cannot be changed later; selecting the wrong category triggers rejection without notice.
              </li>
              <li>
                <strong>Sports Gradation Certificate — online upload required (Cl. 5.7.2–5.7.3, p. 10):</strong> Only a
                certificate issued by <strong>Director Sports, Punjab</strong> is valid, and offline submission is not
                accepted—upload it while applying by 18 January 2027.
              </li>
              <li>
                <strong>Other reservation certificates (Cl. 5.6, 5.8, pp. 9–11):</strong> Checked in original at
                document checking (EWS requires FY 2025-26 income, valid FY 2026-27, family income under ₹8.00 lacs/yr;
                SC/BC, XSM Self/Dependent from District Sainik Welfare Officer, permanent PwD from Civil Surgeon Punjab,
                and FF from Deputy Commissioner).
              </li>
              <li>
                <strong>Non-Punjab domicile restriction (Cl. 5, p. 7):</strong> Every reserved category—including women
                reservation (159 of 450 posts, 35.33%)—requires Punjab domicile. Outside-state candidates may apply only
                under <strong>Gen - General (171 posts)</strong> and still need Matric-level Punjabi.
              </li>
              <li>
                <strong>File upload specs (Cl. 15.4.10, p. 19):</strong> Recent colour photograph (150×200 px, 20–50 KB
                JPG/JPEG) and self-signed black-ink signature on white paper (140×60 px, 10–20 KB JPG/JPEG). Note the
                literal PDF typo “<code>and (EC in PDF format</code>” (unclosed parenthesis)—check the live upload form
                rather than guessing what it refers to.
              </li>
              <li>
                <strong>Duplicate forms &amp; missing email copy (pp. 20–21):</strong> Only the latest Application
                Number counts; PSPCL emails no copy of your final form, so save the PDF printout and receipt manually.
              </li>
            </ul>
          </section>

          {/* 7. Steps & Helpdesk */}
          <section id="steps" className={CARD} aria-labelledby="steps-title">
            <h2 id="steps-title" className={H2}>
              Three-Step Submission Checklist &amp; Helpdesk Contact
            </h2>
            <p className={P}>
              Submit <strong>online in English only</strong> via <Out href={PDF_META.portalUrl}>www.pspcl.in</Out>{' '}
              (Recruitment → Recruitment of Clerks in PSPCL against CRA 319/2026; PDF pp. 18–20, Cl. 15.2–15.6):
            </p>
            <ol className="mt-4 list-decimal pl-5 space-y-2.5 text-gray-800 leading-relaxed max-w-[74ch]">
              <li>
                <strong>Step-I — Register &amp; submit (by 18 Jan 2027):</strong> Click NEW REGISTRATION, enter post,
                name and DoB, verify both email and mobile OTPs, upload photo/signature (and Sports Gradation Certificate
                if applicable), review via Save and Preview, accept T&amp;Cs, and click SUBMIT. Save the Registration
                Number received by SMS.
              </li>
              <li>
                <strong>Step-II — Pay fee (immediately; max 23 Jan 2027):</strong> Click Pay Fee to use the SBI
                Payment Gateway (Internet Banking / Credit Card / Debit Card). Save the transaction number and print the
                Payment Receipt (“Subject to Realization”).
              </li>
              <li>
                <strong>Step-III — Verify Fee Status &amp; print:</strong> Log back in via REGISTERED APPLICANT, confirm
                Fee Status reads <strong>paid</strong>, and click PRINT APPLICATION FORM. Keep both copies for document
                checking.
              </li>
            </ol>
            <p className={P}>
              <strong>Helpdesk &amp; in-person fallback (Cl. 17(o)–(p), p. 23):</strong> Email{' '}
              <a href={`mailto:${PDF_META.helpdeskEmail}`} className={A}>
                {PDF_META.helpdeskEmail}
              </a>{' '}
              quoting your Registration Number. Candidates unable to register online may visit the O/o Dy.
              Secy./Recruitment, PSPCL, PSEB Head Office, The Mall, Patiala.
            </p>
          </section>

          {/* 8. After the Last Date */}
          <section id="after" className={CARD} aria-labelledby="after-title">
            <h2 id="after-title" className={H2}>
              After the Last Date: Exam, Document Checking &amp; Joining Clocks
            </h2>
            <p className={P}>
              PSPCL has not yet announced the two-part CBT exam date (tentative centres in Punjab/Chandigarh; no centre
              change allowed, Cl. 7(a), pp. 12–13). Once announced, the notice enforces these timelines:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[620px] text-sm">
                <caption className="sr-only">Post-deadline timelines in CRA 319/2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stage / event</th>
                    <th scope="col" className={TH}>Official rule / timeline</th>
                    <th scope="col" className={TH}>PDF source</th>
                  </tr>
                </thead>
                <tbody>
                  {POST_DEADLINE_CLOCKS.map(([st, rule, src]) => (
                    <tr key={st}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{st}</th>
                      <td className={TD}>{rule}</td>
                      <td className={TD}>{src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Corrigenda and updates appear exclusively on <Out href={PDF_META.portalUrl}>www.pspcl.in</Out>; legal
              jurisdiction rests solely with the <strong>Local Courts at Patiala</strong> (Cl. 17(r)–(s), p. 23).
            </p>
          </section>

          {/* 9. Open Points & Refuted Claims */}
          <section id="open-points" className={CARD} aria-labelledby="open-title">
            <h2 id="open-title" className={H2}>
              Open Points Left Unstated &amp; Refuted Deadline Assumptions
            </h2>
            <h3 className={H3}>Unspecified Details in the 30-Page PDF</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">Items absent or pending in CRA 319/2026 PDF</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Unspecified item</th>
                    <th scope="col" className={TH}>Tag</th>
                    <th scope="col" className={TH}>Observed status in PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {OPEN_POINTS.map(([item, tag, note]) => (
                    <tr key={item}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{item}</th>
                      <td className={TD}>
                        <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-semibold text-gray-700">
                          {tag}
                        </code>
                      </td>
                      <td className={TD}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>Common Assumptions Clarified</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">Refuted or unsupported deadline assumptions</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Assumption / claim</th>
                    <th scope="col" className={TH}>Verdict</th>
                    <th scope="col" className={TH}>Verified CRA 319/2026 rule</th>
                  </tr>
                </thead>
                <tbody>
                  {REFUTED_CLAIMS.map(([claim, verdict, truth]) => (
                    <tr key={claim}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{claim}</th>
                      <td className={TD}><StatusBadge status={verdict} /></td>
                      <td className={TD}>{truth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. FAQ */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              PSPCL Clerk CRA 319/2026 Last Date FAQ
            </h2>
            <div className="mt-4 space-y-2">
              {FAQ_ITEMS.map((item) => (
                <details key={item.q} className="rounded-xl border border-gray-200 bg-white px-4">
                  <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{item.q}</summary>
                  <p className="pb-4 text-gray-800 leading-relaxed max-w-[74ch]">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <PageTrail
            organisation="Punjab State Power Corporation Limited"
            sources={[
              {
                label: `PSPCL ${PDF_META.craNo} official portal (30-page advertisement PDF)`,
                href: PDF_META.portalUrl,
              },
              {
                label: `Helpdesk email: ${PDF_META.helpdeskEmail}`,
                href: `mailto:${PDF_META.helpdeskEmail}`,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published on opening day from verbatim audit of uploaded ${PDF_META.pages}-page CRA 319/2026 PDF (metadata created ${PDF_META.createdUtc}; SHA-256 ${PDF_META.sha256.slice(0, 12)}…; pp. 25–30 scanned Normalization Method). Next review triggers: 18 Jan 2027 (remove JobPosting, close registration), 23 Jan 2027 (close fee), and 31 Jan 2027 (qualification/Punjabi date).`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
