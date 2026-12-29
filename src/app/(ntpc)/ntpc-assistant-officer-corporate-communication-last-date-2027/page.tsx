// NTPC Limited Assistant Officer (Corporate Communication) E0 Grade — Advt. No. 20/26.
// Structured around the 300 deadline-focused Entity–Attribute blueprint with EAV (Entity — Attribute) headings.
// Visually verified at 250 DPI from the 1-page official print PDF (NTPC.pdf, 20x38cm).
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { NtpcTimelineSvg } from './NtpcTimelineSvg';
import {
  AGE_ROWS,
  CENTERPIECE_TEXT,
  CERT_CHECK_ROWS,
  DOCUMENT_ROWS,
  FAQ_ITEMS,
  FEE_ROWS,
  JUMP_LINKS,
  MYTHS_ROWS,
  NOT_IN_PDF,
  PDF_META,
  PDF_QUIRKS_ROWS,
  SAFEGUARDS_ROWS,
  SBI_ROWS,
  WINDOW_ROWS,
} from './content';

const ID = 'ntpc-ao-corp-comm-20-26';
const PATH = '/ntpc-assistant-officer-corporate-communication-last-date-2027/';
const H1 = 'NTPC AO (Corp. Comm.) 20/26 — Last Date to Apply: 12 Jan 2027, 6 PM';
const TITLE = 'NTPC AO Corp. Comm. 20/26 — Last Date: 12 Jan 2027, 6 PM';
const DESCRIPTION =
  'NTPC Assistant Officer (Corp. Comm.) Advt. No. 20/26 (20 posts) opened 29 Dec 2026 and closes 12 Jan 2027 at 6:00 PM. Complete deadline guide covering SBI 2nd Saturday holiday, 8 uploads, age DOB pairs, 15 myth checks, and unstated PDF details.';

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
const OL = 'mt-3 space-y-2.5 text-gray-800 list-decimal pl-5 leading-relaxed max-w-[74ch]';
const TABLE = 'mt-4 overflow-x-auto rounded-xl border border-gray-200';
const TH = 'p-3 border-b bg-gray-50 text-left font-semibold text-gray-700';
const TD = 'p-3 border-b border-gray-100 align-top text-gray-800';

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  const cls = s.includes('OPEN')
    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
    : s.includes('FALSE') || s.includes('CLOSED')
      ? 'bg-rose-50 text-rose-800 border-rose-200'
      : 'bg-amber-50 text-amber-800 border-amber-200';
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

export default function NtpcAoCorpCommLastDatePage() {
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
            name: `NTPC Limited Advt. No. ${PDF_META.advtNo}: Assistant Officer (Corporate Communication), E0 Grade (1-page print notice)`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'NTPC Limited',
              url: PDF_META.corpUrl,
            },
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: `Assistant Officer (Corporate Communication) — E0 Grade (Advt. No. ${PDF_META.advtNo})`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'NTPC Advt. No.',
          value: PDF_META.advtNo,
        },
        description:
          'NTPC Limited is hiring 20 Assistant Officers (Corporate Communication) in E0 Grade (₹30,000–₹1,20,000/month) under Advt. No. 20/26. Online applications run 29 December 2026 to 12 January 2027 (till 6:00 PM; read as IST) at careers.ntpc.co.in. Fee: ₹500 for General/EWS/OBC; ₹0 for SC/ST/PwBD/XSM/all women. Age (max 29 yrs) and degrees are judged on 12 January 2027; all 8 document groups must be uploaded online.',
        datePosted: '2026-12-29',
        validThrough: '2027-01-12T18:00+05:30',
        employmentType: 'FULL_TIME',
        totalJobOpenings: PDF_META.vacancies,
        hiringOrganization: {
          '@type': 'Organization',
          name: 'NTPC Limited',
          sameAs: PDF_META.corpUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'New Delhi',
            addressRegion: 'Delhi',
            postalCode: '110003',
            addressCountry: 'IN',
          },
        },
        baseSalary: {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: {
            '@type': 'QuantitativeValue',
            minValue: 30000,
            maxValue: 120000,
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
        data-names="NTPC|NTPC Limited|Advt. No. 20/26|20/26|Corporate Communication|E0 Grade|IDA|careers.ntpc.co.in|Swavalamban|UDID|CAG Branch|30987919993|09996|S.V.D.R. SANKAR"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'NTPC AO (Corp. Comm.) last date 2027', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<NtpcTimelineSvg />}
          figureCaption="NTPC opens online applications on 29 December 2026 and closes everything — form, fee, SBI bank details, and all 8 document scans — on Tuesday, 12 January 2027, at 6:00 PM."
          factsLabel="NTPC AO 20/26 — Core Deadline Facts"
          facts={[
            { label: 'Organisation', value: 'NTPC Limited (Govt. of India Enterprise)' },
            { label: 'Post & grade', value: 'Assistant Officer (Corporate Communication), E0 Grade' },
            { label: 'Advertisement no.', value: PDF_META.advtNo },
            { label: 'Posts covered', value: '20 projected (UR 10, EWS 1, OBC 5, SC 3, ST 1)' },
            { label: 'Form opens', value: '29 December 2026 (Tuesday)' },
            { label: 'Last date & time', value: <strong>12 January 2027, 6:00 PM (Tuesday — not midnight)</strong> },
            { label: 'Opening time / zone', value: 'Not written in PDF — read 6:00 PM as IST' },
            { label: 'Window length', value: '15 days (11 weekdays + 4 weekend days)' },
            { label: 'Age & degree cut-off', value: '12 January 2027 (single unified date)' },
            { label: 'Application fee', value: '₹500 (Gen/EWS/OBC) · ₹0 (SC/ST/PwBD/XSM/All Women)' },
          ]}
          listTitle="NTPC AO 20/26 — 4 Pre-Deadline Checks Before 6 PM"
          listItems={[
            <>Confirm Indian nationality, age (≤29 yrs General/EWS on <strong>12 January 2027</strong>), and full-time UG + 2-year PG (60% marks; 55% SC/ST/PwBD).</>,
            <>Scan all <strong>8 document groups</strong> first — including official CGPA-to-% formula (UG &amp; PG) and FY 2026–27 OBC-NCL / EWS or UDID certificate.</>,
            <>Pay ₹500 online (Net Banking / Card) — or deposit at SBI early before the <strong>9–10 Jan closure</strong> and enter Journal No. &amp; Branch Code before 6 PM.</>,
            <>Submit on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>, download your application slip, and send nothing by post.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                NTPC AO 20/26 — Milestone Status ({PDF_META.checkedDisplay})
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Milestone</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Status</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Application opens</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b">29 Dec 2026 (Tue)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">SBI 2nd Sat holiday</th>
                  <td className="p-2 border-b"><StatusBadge status="CLOSED" /></td>
                  <td className="p-2 border-b">9–10 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Safe personal target</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b">11 Jan 2027 (Mon)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Form, fee &amp; 8 scans lock</th>
                  <td className="p-2"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 font-semibold">12 Jan 2027, 6 PM</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`Advt. No. ${PDF_META.advtNo} · Checked visually from the 1-page NTPC PDF on ${PDF_META.checkedDisplay} by `}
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
              label="NTPC Advt. No. 20/26 form"
              heading="NTPC AO 20/26 Countdown — Time Left Until 12 Jan 2027, 6:00 PM"
            />
          </div>

          {/* 1. Closing Date & 6 PM Cutoff */}
          <section id="closing-time" className={CARD} aria-labelledby="closing-title">
            <h2 id="closing-title" className={H2}>
              NTPC AO 20/26 Online Application — Closing Date &amp; 6:00 PM Cutoff
            </h2>
            <p className={P}>
              <strong>Tuesday, 12 January 2027, at 6:00 PM</strong> is the sole closing deadline at{' '}
              <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>. That is <strong>6 hours before midnight</strong>,
              with <strong>no separate fee date</strong>, <strong>no separate upload date</strong>, and{' '}
              <strong>no late-form grace period</strong>.
            </p>
            <ul className={UL}>
              <li>Fill and submit the online application form.</li>
              <li>Pay <strong>₹500</strong> online — or complete SBI deposit and type both bank codes inside the form.</li>
              <li>Upload <strong>all 8 mandatory document groups</strong> (zero postal mail needed).</li>
              <li>Satisfy the <strong>age limit</strong> and <strong>final degree result date</strong> (0-day buffer).</li>
            </ul>
            <p className={P}>
              <strong>Extension status ({PDF_META.checkedDisplay}):</strong> No extension notice has been issued. Any
              corrigendum will appear only on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>.
            </p>
          </section>

          {/* 2. 15-Day Calendar & SBI Banking Days */}
          <section id="window" className={CARD} aria-labelledby="window-title">
            <h2 id="window-title" className={H2}>
              NTPC AO 20/26 Application Window — 15 Calendar Days &amp; SBI Banking Calendar
            </h2>
            <p className={P}>
              Counting both opening and closing days, candidates get <strong>15 calendar days</strong> spanning
              December 2026 into January 2027:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Calendar breakdown and banking days inside the NTPC 20/26 window</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Calendar attribute</th>
                    <th scope="col" className={TH}>Verified value</th>
                  </tr>
                </thead>
                <tbody>
                  {WINDOW_ROWS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 max-w-[74ch]">
              <p className="font-bold">SBI 2nd Saturday Closure — 9 &amp; 10 January 2027</p>
              <p className="mt-1 leading-relaxed">
                Saturday, <strong>9 January 2027</strong> is the 2nd Saturday bank holiday, and{' '}
                <strong>10 January</strong> is Sunday. Offline branch deposits close for both days before the final
                Monday (11 Jan). Use online payment over the weekend, or visit SBI by Friday 8 Jan / Monday 11 Jan.
              </p>
            </div>
          </section>

          {/* 3. Application Fee & Offline SBI */}
          <section id="fee" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              NTPC AO 20/26 Application Fee — ₹500 Payable, Exempt Groups &amp; Modes
            </h2>
            <p className={P}>
              General, EWS, and OBC non-exempt applicants pay a flat, non-refundable <strong>₹500</strong> (no extra
              GST printed). Check eligibility and medical norms <strong>before</strong> paying.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">NTPC AO 20/26 application fee and exemptions</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Applicant category</th>
                    <th scope="col" className={TH}>Fee amount</th>
                    <th scope="col" className={TH}>Refundable?</th>
                    <th scope="col" className={TH}>Listed payment modes</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, fee, ref, modes]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold whitespace-nowrap`}>{fee}</td>
                      <td className={TD}>{ref}</td>
                      <td className={TD}>{modes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>NTPC AO 20/26 Offline SBI Deposit — Account 30987919993 &amp; Journal Entry</h3>
            <p className={P}>
              If you pay offline instead of using Net Banking, Debit Card, or Credit Card (UPI is not listed), finish
              every step below before <strong>6:00 PM on 12 January 2027</strong>:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Offline SBI pay-in-slip details for NTPC AO 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>SBI payment attribute</th>
                    <th scope="col" className={TH}>Official requirement</th>
                  </tr>
                </thead>
                <tbody>
                  {SBI_ROWS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. All 8 Document Uploads */}
          <section id="documents" className={CARD} aria-labelledby="documents-title">
            <h2 id="documents-title" className={H2}>
              NTPC AO 20/26 Document Uploads — All 8 Mandatory Pre-Deadline Groups
            </h2>
            <p className={P}>
              Upload <strong>all 8 document groups online while applying</strong>. Incomplete or insufficient uploads
              are liable to be rejected. Send <strong>no paper documents by post</strong>.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="sr-only">Eight mandatory online upload groups for NTPC AO 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>#</th>
                    <th scope="col" className={TH}>Document group</th>
                    <th scope="col" className={TH}>Deadline / format rule</th>
                  </tr>
                </thead>
                <tbody>
                  {DOCUMENT_ROWS.map(([num, doc, rule]) => (
                    <tr key={num}>
                      <th scope="row" className={`${TD} text-left font-semibold whitespace-nowrap`}>{num}</th>
                      <td className={`${TD} font-semibold`}>{doc}</td>
                      <td className={TD}>{rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>NTPC AO 20/26 Certificate Rules — CGPA Formula, OBC-NCL, EWS &amp; UDID</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Certificate validity and edge-case rules before deadline</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Document risk / check</th>
                    <th scope="col" className={TH}>Rule before 12 Jan 2027, 6 PM</th>
                  </tr>
                </thead>
                <tbody>
                  {CERT_CHECK_ROWS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Eligibility Cut-Off & Age Boundary Pairs */}
          <section id="eligibility" className={CARD} aria-labelledby="eligibility-title">
            <h2 id="eligibility-title" className={H2}>
              NTPC AO 20/26 Eligibility Cut-Off — Unified 12 January 2027 Rule
            </h2>
            <p className={P}>
              NTPC checks nationality, age, degrees, and final marks strictly on <strong>12 January 2027</strong> — zero
              relaxation is granted on this date:
            </p>
            <ol className={OL}>
              <li><strong>Indian Nationals only.</strong></li>
              <li>
                <strong>Full-time degrees (India-approved):</strong> Bachelor’s in any subject (≥60%) plus a full-time
                2-year PG Degree / PG Diploma in Media Management, Mass Communication, Corporate Communication,
                Journalism, Advertising &amp; Communication, or Public Relations — or a combination (≥60%).{' '}
                <strong>SC, ST, and PwBD get 55%</strong> where a vacancy is identified (OBC needs 60%).
              </li>
              <li>
                <strong>Final result date:</strong> The date your final result is declared or final marksheet is issued
                counts as your completion date and must be on or before <strong>12 January 2027</strong>.
              </li>
            </ol>

            <h3 className={H3}>NTPC AO 20/26 Upper Age Limit — Derived Birth-Date Pairs (All 6 Tiers)</h3>
            <p className={P}>
              No minimum age or birth-date table is printed in the PDF. The exact-birthday boundary pairs below are
              worked out directly from the 29-year limit on <strong>12 January 2027</strong> (Ex-Servicemen follow
              Govt. of India guidelines; relaxations apply only where a vacancy is identified):
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Derived eligible and ineligible birth-date pairs for NTPC AO 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Max age</th>
                    <th scope="col" className={TH}>Earliest eligible DOB</th>
                    <th scope="col" className={TH}>First ineligible DOB</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, max, okDob, noDob]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold`}>{max}</td>
                      <td className={TD}>{okDob}</td>
                      <td className={TD}>{noDob}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Pre-Submit Locks & 4 Mistakes */}
          <section id="mistakes" className={CARD} aria-labelledby="mistakes-title">
            <h2 id="mistakes-title" className={H2}>
              NTPC AO 20/26 Pre-Submit Locks — Irreversible Choices &amp; 4 Mistakes
            </h2>
            <ol className={OL}>
              <li>
                <strong>Waiting past 6:00 PM on 12 January:</strong> The portal closes 6 hours before midnight. Aim to
                finish before <strong>4:00 PM</strong> to avoid final 2-hour rush.
              </li>
              <li>
                <strong>Missing the university CGPA conversion formula:</strong> Self-calculated percentages do not
                replace the official formula upload (needed for both UG and PG if GPA-based).
              </li>
              <li>
                <strong>Paying at SBI without typing Journal Number + Branch Code:</strong> Cash deposit alone leaves
                your form incomplete when the portal shuts at 6:00 PM.
              </li>
              <li>
                <strong>Locking the wrong category or test centre:</strong> Both lock immediately once filled and cannot
                be changed later (no benefit of another category allowed).
              </li>
            </ol>
          </section>

          {/* 7. 4-Step Workflow */}
          <section id="how-to-apply" className={CARD} aria-labelledby="steps-title">
            <h2 id="steps-title" className={H2}>
              NTPC AO 20/26 Filing Workflow — 4 Steps, Slip Download &amp; No-Post Rule
            </h2>
            <ol className={OL}>
              <li>
                <strong>Check before paying:</strong> Verify age, 60%/55% marks, full text conditions, and detailed
                medical norms on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out> before paying ₹500.
              </li>
              <li>
                <strong>Prepare all 8 scans &amp; active email:</strong> Confirm identical name and birth date on Class
                10, PAN, and Aadhar. Use a valid email ID (NTPC is not liable for bounced emails).
              </li>
              <li>
                <strong>Fill, upload &amp; pay on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>:</strong>{' '}
                Pick your category and test centre carefully, agree to all conditions, and complete online payment (or
                enter SBI Journal No. + Branch Code) before 6:00 PM.
              </li>
              <li>
                <strong>Download your application slip:</strong> Save the system-generated slip showing your unique
                application number (plus stamped SBI counterfoil if paid offline). <strong>Send nothing by post.</strong>
              </li>
            </ol>
          </section>

          {/* 8. Unstated Details & PDF Quirks */}
          <section id="notice-audit" className={CARD} aria-labelledby="audit-title">
            <h2 id="audit-title" className={H2}>
              NTPC AO 20/26 Notice Audit — Unstated Details &amp; Print-Sheet Quirks
            </h2>

            <h3 className={H3}>NTPC AO 20/26 Unstated Details — Hours, UPI, File Caps &amp; Helpline</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Items missing or unprinted in the 1-page NTPC 20/26 notice</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Unstated item</th>
                    <th scope="col" className={TH}>What to do</th>
                  </tr>
                </thead>
                <tbody>
                  {NOT_IN_PDF.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>NTPC AO 20/26 Drafting Quirks — Verbatim Print-Sheet &amp; File Check</h3>
            <details className="mt-4 rounded-xl border border-gray-200 bg-gray-50 px-4">
              <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">
                NTPC AO 20/26 Source PDF — Show Technical Fingerprint &amp; Print-Sheet Quirks
              </summary>
              <div className="pb-4 overflow-x-auto">
                <table className="w-full min-w-[540px] text-sm bg-white rounded-lg border border-gray-200">
                  <caption className="sr-only">Verbatim quirks and metadata from uploaded NTPC.pdf</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={TH}>PDF / drafting item</th>
                      <th scope="col" className={TH}>Verified observation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PDF_QUIRKS_ROWS.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                        <td className={TD}>{v}</td>
                      </tr>
                    ))}
                    <tr>
                      <th scope="row" className={`${TD} text-left font-semibold`}>PDF author &amp; producer</th>
                      <td className={TD}>{`${PDF_META.author} · ${PDF_META.producer} (${PDF_META.pageSize})`}</td>
                    </tr>
                    <tr>
                      <th scope="row" className={`${TD} text-left font-semibold`}>SHA-256 checksum</th>
                      <td className={`${TD} break-all font-mono text-xs`}>{PDF_META.sha256}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          {/* 9. 15 Myths vs Facts */}
          <section id="myths" className={CARD} aria-labelledby="myths-title">
            <h2 id="myths-title" className={H2}>
              NTPC AO 20/26 Deadline Claims — 15 Myths vs Official Position
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="sr-only">Fifteen verified deadline claims checked against NTPC Advt. 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Common claim</th>
                    <th scope="col" className={TH}>Verdict</th>
                    <th scope="col" className={TH}>Official NTPC 20/26 rule</th>
                  </tr>
                </thead>
                <tbody>
                  {MYTHS_ROWS.map(([belief, verdict, truth]) => (
                    <tr key={belief}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{belief}</th>
                      <td className={TD}><StatusBadge status={verdict} /></td>
                      <td className={TD}>{truth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. Legal Safeguards */}
          <section id="safeguards" className={CARD} aria-labelledby="safeguards-title">
            <h2 id="safeguards-title" className={H2}>
              NTPC AO 20/26 Legal Safeguards — Updates, Cancellation &amp; Jurisdiction
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Legal safeguards and update clauses for NTPC Advt. 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Clause attribute</th>
                    <th scope="col" className={TH}>Official position</th>
                  </tr>
                </thead>
                <tbody>
                  {SAFEGUARDS_ROWS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 11. EAV-Heading Yes/No FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              NTPC AO 20/26 Deadline FAQs — Direct Yes / No Answers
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
            organisation="NTPC Limited"
            sources={[
              {
                label: `NTPC Careers Portal (Advt. No. ${PDF_META.advtNo}, 1-page print notice)`,
                href: PDF_META.portalUrl,
              },
              {
                label: 'NTPC Limited corporate website',
                href: PDF_META.corpUrl,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: 'Expanded with the 300 deadline-focused Entity–Attribute reference (calendar math, 2nd Saturday SBI closure, all 6 DOB boundary pairs, certificate risk checks, 15 myth verdicts, unstated PDF items, and legal safeguards) using Entity — Attribute headings.',
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
