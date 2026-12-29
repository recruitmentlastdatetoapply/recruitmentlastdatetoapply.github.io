// NTPC Limited Assistant Officer (Corporate Communication) E0 Grade — Advt. No. 20/26 Last Date to Apply page.
// Primary source: 1-page rasterized official print PDF (NTPC.pdf, 20x38cm) read visually verbatim at 250 DPI.
// Layout matches CenterpieceSection + max-w-[1120px] card architecture and Split Role #sources-trail.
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
  DOCUMENT_ROWS,
  FAQ_ITEMS,
  FEE_ROWS,
  JUMP_LINKS,
  OPEN_POINTS,
  PDF_META,
  REFUTED_CLAIMS,
  WINDOW_MEASURES,
} from './content';

const ID = 'ntpc-ao-corp-comm-20-26';
const PATH = '/ntpc-assistant-officer-corporate-communication-last-date-2027/';
const H1 = 'NTPC Assistant Officer (Corporate Communication) Last Date to Apply 2027: 12 Jan, 6:00 PM';
const TITLE = 'NTPC Assistant Officer Corp. Comm. Last Date 2027: 12 Jan, 6 PM';
const DESCRIPTION =
  'NTPC Assistant Officer (Corporate Communication) Advt. No. 20/26 (20 posts, E0 Grade) opens 29 Dec 2026 and closes 12 Jan 2027 at 6:00 PM. Check fee (₹500 / Nil), SBI A/C 30987919993, and 8 mandatory uploads.';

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
      : s.includes('REFUTED')
        ? 'bg-rose-50 text-rose-800 border-rose-200'
        : s.includes('UNSUPPORTED') || s.includes('TBA')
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
            name: `NTPC Limited Advt. No. ${PDF_META.advtNo}: Assistant Officer (Corporate Communication), E0 Grade (1 p., print layout 20x38cm)`,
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
          'NTPC Limited recruits 20 Assistant Officers (Corporate Communication) in E0 Grade/IDA (₹30,000–₹1,20,000) under Advt. No. 20/26. Online applications run 29 December 2026 to 12 January 2027 (till 6:00 PM, timezone unstated; read as IST) on careers.ntpc.co.in. Fee: ₹500 for General/EWS/OBC (SC/ST/PwBD/XSM/Female exempt). Age (max 29 years) and qualification (full-time UG ≥60% + 2-yr PG ≥60%; 55% SC/ST/PwBD) are judged on 12 January 2027. All 8 document groups must be uploaded online.',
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
        data-names="NTPC|NTPC Limited|Advt. No. 20/26|20/26|Corporate Communication|E0 Grade|IDA|careers.ntpc.co.in|Swavalamban|UDID|SKT|EAT"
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
          figureCaption="NTPC Limited Advt. No. 20/26 timeline: online applications open 29 December 2026 and close at 6:00 PM on Tuesday, 12 January 2027 (15 calendar days inclusive). The same date sets age, qualification, and upload deadlines. Source: NTPC.pdf, Important Dates & GC #3."
          factsLabel="NTPC Advt. No. 20/26 at a glance"
          facts={[
            { label: 'Post & grade', value: 'Assistant Officer (Corporate Communication), E0 Grade / IDA' },
            { label: 'Advertisement no.', value: PDF_META.advtNo },
            { label: 'Vacancies', value: '20 projected (UR 10, EWS 1, OBC 5, SC 3, ST 1; PwBD per Govt. guidelines)' },
            { label: 'Portal status', value: <StatusBadge status="OPEN" /> },
            { label: 'Commencement date', value: '29 December 2026 (Tuesday · opening hour unprinted)' },
            { label: 'Last date & time', value: <><strong>12 January 2027, 6:00 PM</strong> (Tuesday · TZ unstated, read as IST)</> },
            { label: 'Window length', value: '15 calendar days inclusive (11 weekdays, 4 weekend days)' },
            { label: 'Age & degree cut-off', value: '12 January 2027 (max 29 yrs UR/EWS; 60% UG + PG, 55% SC/ST/PwBD)' },
            { label: 'Application fee', value: '₹500 (Gen/EWS/OBC) · Nil (SC/ST/PwBD/XSM/Female)' },
            { label: 'Postal copy needed?', value: 'No — upload all 8 document groups online while applying' },
          ]}
          listTitle="Finish before 6:00 PM on 12 January 2027"
          listItems={[
            <>Verify full-time UG (≥60%) + 2-year PG (≥60%) in a listed communication field (55% SC/ST/PwBD where vacancy exists) and age ≤29 yrs as on <strong>12 January 2027</strong>.</>,
            <>Scan all <strong>8 mandatory document groups</strong> before starting — including university CGPA conversion formula (UG &amp; PG), OBC-NCL/EWS FY 2026-27 cert, or online Swavalamban/UDID cert.</>,
            <>Pay ₹500 online (Net Banking / Debit / Credit Card) if Gen/EWS/OBC — or complete offline SBI pay-in-slip (A/C 30987919993, Code 09996) early enough to enter Journal No. &amp; Branch Code before 6:00 PM.</>,
            <>Submit on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out> and download the system-generated application slip; send nothing by post.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                NTPC Advt. No. 20/26 milestone status ({PDF_META.checkedDisplay})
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
                  <th scope="row" className="p-2 border-b text-left font-normal">Online application opens</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b">29 Dec 2026 (Tue)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Last date &amp; closing time</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">12 Jan 2027, 6:00 PM</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Offline SBI Journal entry</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">By 12 Jan 2027, 6:00 PM</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Written test (SKT/EAT) &amp; Interview</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">Not announced in PDF</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this deadline guide"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`Advt. No. ${PDF_META.advtNo} · Verified visually from uploaded 1-page NTPC PDF (250 DPI) on ${PDF_META.checkedDisplay} by `}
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
              label="NTPC AO (Corporate Communication) Advt. 20/26"
              heading="NTPC Advt. No. 20/26 Countdown: Time Left Until 6:00 PM on 12 January 2027"
            />
          </div>

          {/* 1. Closing Time */}
          <section id="closing-time" className={CARD} aria-labelledby="closing-title">
            <h2 id="closing-title" className={H2}>
              NTPC Advt. No. 20/26 Closing Time: Tuesday, 12 January 2027 at 6:00 PM
            </h2>
            <p className={P}>
              The <strong>NTPC Assistant Officer (Corporate Communication) Advt. No. 20/26 last date to apply is
              Tuesday, 12 January 2027, at 6:00 PM</strong>, after opening on <strong>Tuesday, 29 December 2026</strong>{' '}
              exclusively at <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out> (NTPC.pdf, Important Dates Rows
              A–B). Unlike recruitments that separate registration, fee payment, and document uploads across multiple
              deadlines, NTPC places <strong>every step on that single cutoff</strong>: form submission, online or
              offline fee completion (including typing the SBI Journal Number), all eight document scans, and the
              eligibility cut-off for age and degrees.
            </p>
            <ul className={UL}>
              <li>
                <strong>Shuts six hours before midnight:</strong> Row B reads <code>12.01.2027 (till 6 PM)</code> — the
                portal stays open 18 of 24 hours on the closing day (<code>18:00</code> on the 24-hour clock).
              </li>
              <li>
                <strong>Timezone note (novalue):</strong> Neither <code>IST</code> nor an opening hour is printed in the
                PDF. Because NTPC Limited hires Indian Nationals exclusively (GC #1), this guide reads 6:00 PM as Indian
                Standard Time (IST).
              </li>
              <li>
                <strong>Extension status ({PDF_META.checkedDisplay}):</strong> No extension or corrigendum is issued as
                of opening day. Any future addendum appears exclusively on{' '}
                <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out> (HTA #5).
              </li>
            </ul>
          </section>

          {/* 2. 15-Day Window */}
          <section id="window" className={CARD} aria-labelledby="window-title">
            <h2 id="window-title" className={H2}>
              NTPC 20/26 Application Window: 15 Calendar Days (4 Weekend Days)
            </h2>
            <p className={P}>
              Counting both opening and closing dates inclusively, Advt. No. 20/26 provides a compact{' '}
              <strong>15-calendar-day application window</strong> (29 December 2026 through 12 January 2027). Candidates
              opting for offline SBI branch payment face even fewer banking days inside that stretch:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Derived window length and metadata gaps for NTPC 20/26</caption>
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
            <p className={P}>
              Because <strong>Monday, 11 January 2027</strong> is the final full day before Tuesday’s 6:00 PM cutoff,
              treat 11 January as your personal deadline—especially if you need a university CGPA conversion formula or
              an SBI branch visit.
            </p>
          </section>

          {/* 3. Fees & SBI Offline */}
          <section id="fee" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              Application Fee (₹500) &amp; Offline SBI Pay-in-Slip Rules
            </h2>
            <p className={P}>
              General, EWS, and OBC applicants pay a <strong>non-refundable fee of ₹500</strong>, while{' '}
              <strong>SC, ST, PwBD, XSM, and all female applicants are fully exempt (Nil)</strong> (NTPC.pdf, HOW TO
              APPLY #2–3). No GST surcharge is printed on top of ₹500:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="sr-only">NTPC Advt. No. 20/26 fee by category</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category (HTA #2)</th>
                    <th scope="col" className={TH}>Application fee</th>
                    <th scope="col" className={TH}>Refundable?</th>
                    <th scope="col" className={TH}>Accepted modes listed</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, fee, ref, mode]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold`}>{fee}</td>
                      <td className={TD}>{ref}</td>
                      <td className={TD}>{mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                <strong>Online mode (recommended):</strong> Net Banking, Debit Card, or Credit Card inside the form.{' '}
                <strong>UPI and mobile wallets are not listed</strong> in NTPC.pdf (<code>novalue</code>).
              </li>
              <li>
                <strong>Offline SBI branch trap (HTA #2):</strong> State Bank of India collects fees in{' '}
                <strong>A/C No. 30987919993</strong> at <strong>CAG Branch, New Delhi (Branch Code: 09996)</strong>.
                Print the portal-generated pay-in-slip, deposit ₹500 at an SBI branch during banking hours, collect the{' '}
                <strong>unique Journal Number and Branch Code</strong>, and enter both into your online form{' '}
                <strong>before 6:00 PM on 12 January 2027</strong>. Wrong-account deposits are the candidate’s risk.
              </li>
            </ul>
          </section>

          {/* 4. All 8 Mandatory Documents */}
          <section id="documents" className={CARD} aria-labelledby="documents-title">
            <h2 id="documents-title" className={H2}>
              All 8 Mandatory Document Groups to Upload Before 6:00 PM
            </h2>
            <p className={P}>
              Under HOW TO APPLY #6, NTPC requires uploading <strong>all eight document groups online while
              applying</strong> and warns that incomplete or insufficient uploads are liable to be rejected. Send{' '}
              <strong>nothing by post</strong> (HTA #4).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[620px] text-sm">
                <caption className="sr-only">Eight mandatory document uploads for NTPC Advt. No. 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Ref.</th>
                    <th scope="col" className={TH}>Document group (NTPC.pdf, HTA #6)</th>
                    <th scope="col" className={TH}>Deadline / format requirement</th>
                  </tr>
                </thead>
                <tbody>
                  {DOCUMENT_ROWS.map(([ref, doc, note]) => (
                    <tr key={ref}>
                      <th scope="row" className={`${TD} text-left font-semibold whitespace-nowrap`}>{ref}</th>
                      <td className={`${TD} font-medium`}>{doc}</td>
                      <td className={TD}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-600 max-w-[74ch]">
              Note: the printed notice literally uses uppercase “I.” followed by lowercase “ii.”–“viii.” and omits
              KB/pixel file-size caps—check live upload constraints on careers.ntpc.co.in.
            </p>
          </section>

          {/* 5. Age, Degree & Vacancies */}
          <section id="eligibility" className={CARD} aria-labelledby="eligibility-title">
            <h2 id="eligibility-title" className={H2}>
              Age, Qualification &amp; Vacancy Rules Linked to 12 January 2027
            </h2>
            <p className={P}>
              General Condition #3 computes <strong>all age, qualification, and eligibility rules with respect to 12
              January 2027</strong>, with no relaxation. The <strong>date of declaration of final result or issuance of
              final marksheet</strong> counts as the date of acquiring the qualification.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Projected vacancies — E0 Grade / IDA pay scale ₹30,000–₹1,20,000 (PwBD as per Govt. guidelines)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Post</th>
                    <th scope="col" className={TH}>Grade</th>
                    <th scope="col" className={TH}>UR</th>
                    <th scope="col" className={TH}>EWS</th>
                    <th scope="col" className={TH}>OBC</th>
                    <th scope="col" className={TH}>SC</th>
                    <th scope="col" className={TH}>ST</th>
                    <th scope="col" className={TH}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className={`${TD} text-left font-semibold`}>Assistant Officer (Corp. Comm.)</th>
                    <td className={TD}>E0</td>
                    <td className={TD}>10 (50%)</td>
                    <td className={TD}>1 (5%)</td>
                    <td className={TD}>5 (25%)</td>
                    <td className={TD}>3 (15%)</td>
                    <td className={TD}>1 (5%)</td>
                    <td className={`${TD} font-bold`}>20</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                <strong>Nationality &amp; degrees (GC #1, #2, #5):</strong> Indian Nationals only. Full-time Bachelor’s
                Degree in any discipline (≥60%) plus full-time 2-year PG Degree / PG Diploma in Media Management, Mass
                Communication, Corporate Communication, Journalism, Advertising &amp; Communication, or Public Relations
                (≥60%) from universities/institutes recognized and approved in India. SC/ST/PwBD receive a{' '}
                <strong>55% threshold</strong> where a vacancy is identified for their category.
              </li>
              <li>
                <strong>Category lock (GC #5):</strong> Category filled in the online form cannot be changed later.
              </li>
            </ul>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Upper age limits (no min age printed) and derived earliest birth dates on 12 January 2027
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category (GC #5)</th>
                    <th scope="col" className={TH}>Relaxation</th>
                    <th scope="col" className={TH}>Max age</th>
                    <th scope="col" className={TH}>Derived earliest DOB (exact birthday)</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, rel, max, dob]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={TD}>{rel}</td>
                      <td className={`${TD} font-semibold`}>{max}</td>
                      <td className={TD}>{dob}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-600 max-w-[74ch]">
              Ex-Servicemen receive age relaxation as per Govt. guidelines. NTPC prints no explicit birth-date bounds.
            </p>
          </section>

          {/* 6. Selection & Centres */}
          <section id="selection" className={CARD} aria-labelledby="selection-title">
            <h2 id="selection-title" className={H2}>
              Selection Process, Test Centres &amp; Key Service Terms
            </h2>
            <p className={P}>
              NTPC has not yet announced written-test or interview dates (<code>somevalue</code>). Under GC #7,
              management may shortlist applications, raise minimum criteria, or run a multi-stage selection. Where both
              written/CBT test and interview apply, final scoring weights the <strong>online written test at 85%</strong>{' '}
              and the <strong>interview at 15%</strong>. The written test has two sections—<strong>Subject Knowledge Test
              (SKT)</strong> and <strong>Executive Aptitude Test (EAT)</strong>—and candidates must qualify separately
              in SKT, EAT, the written test overall, and the interview.
            </p>
            <ul className={UL}>
              <li>
                <strong>Test centre lock (GC #7):</strong> Choose your test centre while applying; no change is
                permitted afterwards, though NTPC may cancel, add, or change any centre.
              </li>
              <li>
                <strong>Medical, posting &amp; disputes (HEALTH, GC #9–12):</strong> Joining requires clearing the NTPC
                Medical Board/Officer exam (no relaxation). Postings are transferable across any NTPC Office, Station,
                Project, JV, or Subsidiary. Disputes lie solely with <strong>Courts / Tribunals / Forums at Delhi</strong>,
                and the English version prevails.
              </li>
            </ul>
          </section>

          {/* 7. Open Points & Refuted Myths */}
          <section id="open-points" className={CARD} aria-labelledby="open-title">
            <h2 id="open-title" className={H2}>
              Gaps in the 1-Page NTPC Notice &amp; Disproved Claims
            </h2>
            <h3 className={H3}>Missing or TBA Fields on the NTPC 20/26 Print Sheet</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">Fields omitted or pending in NTPC Advt. No. 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Unspecified item</th>
                    <th scope="col" className={TH}>Tag</th>
                    <th scope="col" className={TH}>Observed status in 1-page PDF</th>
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

            <h3 className={H3}>Common Assumptions Refuted</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">Misleading claims refuted by NTPC Advt. No. 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Claim / assumption</th>
                    <th scope="col" className={TH}>Verdict</th>
                    <th scope="col" className={TH}>Official NTPC 20/26 position</th>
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

          {/* 8. FAQ */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              NTPC Advt. No. 20/26 Last Date FAQ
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
                label: `NTPC Careers Portal (Advt. No. ${PDF_META.advtNo}, 1-page print notice 20×38cm)`,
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
                text: `Published on opening day from 250 DPI visual audit of uploaded NTPC.pdf (embedded title: ${PDF_META.embeddedTitle}; metadata created ${PDF_META.createdUtc}; SHA-256 ${PDF_META.sha256.slice(0, 12)}…). Next review trigger: 12 Jan 2027, 6:00 PM IST (remove JobPosting, flip status to CLOSED).`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
