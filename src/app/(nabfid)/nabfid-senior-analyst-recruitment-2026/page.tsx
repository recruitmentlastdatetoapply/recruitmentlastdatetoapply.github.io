// National Bank for Financing Infrastructure and Development (NaBFID) — Senior Analyst Recruitment 2026 (19 posts).
// Built with Entity — Attribute headings and plain-English tables verified against the 20-page official PDF.
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { NabfidTimelineSvg } from './NabfidTimelineSvg';
import {
  AGE_ROWS,
  AUDIT_ROWS,
  CENTERPIECE_TEXT,
  DATES_ROWS,
  ELIGIBILITY_ROWS,
  EXAM_CENTRES,
  FAQ_ITEMS,
  FEE_ROWS,
  JUMP_LINKS,
  PATTERN_ROWS,
  PDF_META,
  SEVEN_PDFS,
  UPLOAD_ROWS,
  VACANCY_ROWS,
} from './content';

const ID = 'nabfid-senior-analyst-2026';
const PATH = '/nabfid-senior-analyst-recruitment-2026/';
const H1 = 'NaBFID Senior Analyst Recruitment 2026 — 19 Vacancies, Last Date 21 Jan 2027 & Pay';
const TITLE = 'NaBFID Senior Analyst Recruitment 2026 — 19 Posts, 21 Jan';
const DESCRIPTION =
  'NaBFID Senior Analyst 2026 (NaBFID/REC/SNA/2026-27/01, 19 regular posts across 8 streams) runs 31 Dec 2026 to 21 Jan 2027. Verified guide to ~₹27L fixed pay, −0.50 marking, 7 PDFs & PDF quirks.';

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
  const cls = s.includes('OPEN')
    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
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

export default function NabfidSeniorAnalyst2026Page() {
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
            name: `NaBFID — Recruitment of Officers (Senior Analyst Grade) Full Term (${PDF_META.advtNo}, ${PDF_META.pages} pages)`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'National Bank for Financing Infrastructure and Development',
              url: PDF_META.portalUrl,
            },
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: `Senior Analyst — Full Term Regular Basis (${PDF_META.advtNo})`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'NaBFID Advertisement No.',
          value: PDF_META.advtNo,
        },
        description:
          'National Bank for Financing Infrastructure and Development (NaBFID) invites online applications from Indian citizens for 19 regular Senior Analyst posts across 8 streams. Registration and fee payment run 31 December 2026 to 21 January 2027 (closing hour not printed). Fee: ₹800 + taxes (SC/ST/PwBD ₹100 + taxes). Cut-off: 30 November 2026 (age 21–40 yrs, regular full-time degree, 4+ yrs post-qualification experience). Fixed annual pay approx. ₹27.00 lakh plus up to 20% variable pay.',
        datePosted: '2026-12-31',
        validThrough: '2027-01-21',
        employmentType: 'FULL_TIME',
        totalJobOpenings: PDF_META.vacancies,
        hiringOrganization: {
          '@type': 'Organization',
          name: 'National Bank for Financing Infrastructure and Development (NaBFID)',
          sameAs: PDF_META.portalUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
        },
        baseSalary: {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: {
            '@type': 'QuantitativeValue',
            minValue: 2700000,
            maxValue: 3240000,
            unitText: 'YEAR',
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
        data-names="NaBFID|National Bank for Financing Infrastructure and Development|NaBFID/REC/SNA/2026-27/01|nabfid.org/careers|AIFI|Darwinbox|CISA|CISM|CISSP|CRISC|ICAI|IInd AC|Mumbai|New Delhi"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'NaBFID Senior Analyst Recruitment 2026', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<NabfidTimelineSvg />}
          figureCaption="NaBFID Senior Analyst 2026 (NaBFID/REC/SNA/2026-27/01) sets eligibility on 30 November 2026, opens online applications from 31 December 2026 to 21 January 2027 (closing hour unprinted), and schedules a tentative Online Exam in February/March 2027."
          factsLabel="NaBFID Senior Analyst 2026 — Quick Facts Card"
          facts={[
            { label: 'Recruiting body', value: 'National Bank for Financing Infrastructure and Development (NaBFID)' },
            { label: 'Advertisement No.', value: `${PDF_META.advtNo} (dated ${PDF_META.noticeDate})` },
            { label: 'Appointment type', value: 'Full Term (Regular Basis) — Senior Analyst Grade' },
            { label: 'Total vacancies', value: '19 across 8 streams (4 bank-wide PwBD: HI-2, LD-1, ID-1)' },
            { label: 'Apply & fee window', value: <strong>31 December 2026 – 21 January 2027 (22 days)</strong> },
            { label: 'Closing hour', value: 'Not printed in PDF — finish by 20 Jan 2027' },
            { label: 'Online Exam (tentative)', value: 'February / March 2027 (call letter 10d prior)' },
            { label: 'Age & degree cut-off', value: '30 November 2026 (21–40 yrs; 4+ yrs post-qual exp.)' },
            { label: 'Application fee', value: '₹800 + taxes (GEN/EWS/OBC) · ₹100 + taxes (SC/ST/PwBD)' },
            { label: 'Annual pay', value: '~₹27.00 lakh fixed + up to 20% variable + Group Insurance' },
          ]}
          listTitle="NaBFID Senior Analyst 2026 — 4 Key Actions Before 21 Jan 2027"
          listItems={[
            <>Confirm your regular full-time degree result is dated on or before <strong>30 November 2026</strong> and you hold <strong>4+ years</strong> of relevant post-qualification experience.</>,
            <>Select <strong>ONE stream only</strong> — submitting a second completed form forfeits earlier registration fees automatically.</>,
            <>Prepare 4 JPG/JPEG scans, a <strong>live webcam or mobile QR photo</strong>, and all <strong>7 A4 PDFs (≤ 500 KB each)</strong> before opening the portal.</>,
            <>Pay online (UPI accepted) at <Out href={PDF_META.portalUrl}>nabfid.org/careers</Out> by <strong>20 January 2027</strong> and save both e-Receipt and form printout.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                NaBFID Senior Analyst 2026 — Milestone Status ({PDF_META.checkedDisplay})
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
                  <th scope="row" className="p-2 border-b text-left font-normal">Registration &amp; fee</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">31 Dec – 21 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Call letters</th>
                  <td className="p-2 border-b"><StatusBadge status="UPCOMING" /></td>
                  <td className="p-2 border-b">10 days before exam</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Online Exam (70%)</th>
                  <td className="p-2 border-b"><StatusBadge status="TENTATIVE" /></td>
                  <td className="p-2 border-b">Feb / Mar 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Interview (Mumbai, 30%)</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">Notified via email</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`${PDF_META.advtNo} · Checked across all 20 pages on ${PDF_META.checkedDisplay} by `}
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
              label="NaBFID Senior Analyst 2026 online registration"
              heading="NaBFID Senior Analyst 2026 Countdown — Time Left Until 21 January 2027"
            />
          </div>

          {/* 1. Key Dates */}
          <section id="dates" className={CARD} aria-labelledby="dates-title">
            <h2 id="dates-title" className={H2}>
              NaBFID Senior Analyst 2026 — Key Dates &amp; Application Window
            </h2>
            <p className={P}>
              Online applications opened on <strong>Thursday, 31 December 2026</strong> and close on{' '}
              <strong>Thursday, 21 January 2027</strong> at <Out href={PDF_META.portalUrl}>nabfid.org/careers</Out>.
              Because none of the 20 pages prints a closing hour or timezone, complete payment and PDF uploads by{' '}
              <strong>Wednesday, 20 January 2027</strong>. Hard-copy applications are not accepted.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Important dates for NaBFID Senior Analyst Recruitment 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Milestone</th>
                    <th scope="col" className={TH}>Date / Timing</th>
                    <th scope="col" className={TH}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {DATES_ROWS.map(([ev, dt, nt]) => (
                    <tr key={ev}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{ev}</th>
                      <td className={`${TD} font-semibold whitespace-nowrap`}>{dt}</td>
                      <td className={TD}>{nt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Vacancies */}
          <section id="vacancies" className={CARD} aria-labelledby="vac-title">
            <h2 id="vac-title" className={H2}>
              NaBFID Senior Analyst 2026 — Vacancies Across 8 Streams
            </h2>
            <p className={P}>
              NaBFID is filling <strong>19 provisional regular posts</strong> across 8 specialist streams. Two streams
              — Lending Operations (6) and Risk Management (5) — account for <strong>57.9%</strong> of seats, while
              four streams hold one seat each. You may apply for <strong>only ONE position</strong>; submitting a
              second completed registration retains only the latest higher registration number and forfeits earlier fees.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[680px] text-xs sm:text-sm">
                <caption className="sr-only">Stream-wise vacancy distribution for NaBFID Senior Analyst 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stream</th>
                    <th scope="col" className={TH}>SC</th>
                    <th scope="col" className={TH}>ST</th>
                    <th scope="col" className={TH}>OBC</th>
                    <th scope="col" className={TH}>EWS</th>
                    <th scope="col" className={TH}>UR</th>
                    <th scope="col" className={TH}>Total</th>
                    <th scope="col" className={TH}>Share</th>
                    <th scope="col" className={TH}>PI Call (5–15×)</th>
                  </tr>
                </thead>
                <tbody>
                  {VACANCY_ROWS.map(([st, sc, stc, obc, ews, ur, tot, sh, pi]) => {
                    const isTotal = st.startsWith('Total');
                    return (
                      <tr key={st} className={isTotal ? 'bg-slate-50 font-bold' : undefined}>
                        <th scope="row" className={`${TD} text-left font-semibold`}>{st}</th>
                        <td className={TD}>{sc}</td>
                        <td className={TD}>{stc}</td>
                        <td className={TD}>{obc}</td>
                        <td className={TD}>{ews}</td>
                        <td className={TD}>{ur}</td>
                        <td className={`${TD} font-bold`}>{tot}</td>
                        <td className={TD}>{sh}</td>
                        <td className={TD}>{pi}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <h3 className={H3}>NaBFID PwBD &amp; Ex-Servicemen — Horizontal Reservation Split</h3>
            <p className={P}>
              On page 3 of the PDF, the <strong>4 horizontal PwBD seats (HI-2, LD-1, ID-1; 21.1% of 19)</strong> sit in
              a vertically merged cell spanning all 8 streams and the Total row — meaning they apply bank-wide rather
              than to a single stream. Visual Impairment (VI) has <strong>0 earmarked seats</strong>, though Blind and
              Low Vision applicants remain eligible to apply with magnified-font and extra-time support. Ex-Servicemen
              receive <strong>0 reserved seats</strong> in the Officers’ Cadre (p. 4), yet still qualify for{' '}
              <strong>+5 years upper-age relaxation</strong> (p. 6).
            </p>
          </section>

          {/* 3. Stream-wise Eligibility */}
          <section id="eligibility" className={CARD} aria-labelledby="elig-title">
            <h2 id="elig-title" className={H2}>
              NaBFID Senior Analyst 2026 — Stream-Wise Eligibility &amp; Experience
            </h2>
            <p className={P}>
              Only <strong>Indian citizens</strong> are eligible. All qualifications must be{' '}
              <strong>regular full-time</strong> from Government/AICTE/UGC-recognized institutions, with final results
              declared on or before <strong>30 November 2026</strong>. MBA/PG programs must span 2 years; MCA must span
              3 years (or 2 years if admitted from 2020-21 under UGC norms). No minimum percentage is printed.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[700px] text-xs sm:text-sm">
                <caption className="sr-only">Stream-wise degrees and 4-year experience criteria</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stream (Seats)</th>
                    <th scope="col" className={TH}>Mandatory Qualification</th>
                    <th scope="col" className={TH}>Mandatory Experience (4+ yrs)</th>
                    <th scope="col" className={TH}>Preferred / Note</th>
                  </tr>
                </thead>
                <tbody>
                  {ELIGIBILITY_ROWS.map(([s, q, ex, pr]) => (
                    <tr key={s}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{s}</th>
                      <td className={TD}>{q}</td>
                      <td className={TD}>{ex}</td>
                      <td className={TD}>{pr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Subtle cut-off wording: page 2 writes “Age, Educational Qualification etc. 30.11.2026”, while Section B
              (p. 6) names only Age and Educational Qualification. Meet the 4-year post-qualification experience bar by
              30 November 2026 to avoid verification disputes.
            </p>
          </section>

          {/* 4. Age & Certificates */}
          <section id="age-certs" className={CARD} aria-labelledby="age-title">
            <h2 id="age-title" className={H2}>
              NaBFID Senior Analyst 2026 — Age Limit &amp; Certificate Windows
            </h2>
            <p className={P}>
              General and EWS candidates must be <strong>21 to 40 years old on 30 November 2026</strong> — born from{' '}
              <strong>1 December 1986 through 30 November 2005</strong> (both dates inclusive). Relaxations are{' '}
              <strong>non-cumulative</strong> and cannot be stacked across categories.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Upper age relaxations and earliest eligible birth dates</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Relaxation</th>
                    <th scope="col" className={TH}>Max Age</th>
                    <th scope="col" className={TH}>Earliest DOB (from 01.12.1986)</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, rel, maxA, dob]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={TD}>{rel}</td>
                      <td className={`${TD} font-semibold`}>{maxA}</td>
                      <td className={TD}>{dob}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={H3}>NaBFID Category Certificates — Validity &amp; DoPT Dates</h3>
            <ul className={UL}>
              <li>
                <strong>OBC (Non-Creamy Layer):</strong> GoI format valid for 2026-27, issued{' '}
                <strong>between 1 April 2026 and the interview date</strong> (DoPT OM 36012/22/93-Estt.(SCT),
                8 September 1993).
              </li>
              <li>
                <strong>EWS:</strong> Income &amp; Asset Certificate in GoI format based on{' '}
                <strong>FY 2025-26</strong> gross annual income, valid for 2026-27 (DoPT OM 36039/1/2019-Estt(Res),
                31 January 2019).
              </li>
              <li>
                <strong>PwBD (RPwD Act 2016 Sec. 34):</strong> Temporary conditions marked “likely to improve” are
                ineligible; progressive, non-progressive, or “not likely to improve” conditions qualify.
              </li>
              <li>
                <strong>Serving Government / PSU / Bank / FI Staff:</strong> Bring an employer NOC at interview and an
                original relieving letter when joining.
              </li>
            </ul>
          </section>

          {/* 5. Pay & Fee */}
          <section id="pay-fee" className={CARD} aria-labelledby="pay-title">
            <h2 id="pay-title" className={H2}>
              NaBFID Senior Analyst 2026 — Compensation, Posting &amp; Fee
            </h2>
            <p className={P}>
              Fixed annual compensation is approximately <strong>₹27.00 lakh</strong> (~₹2.25 lakh/month), plus{' '}
              <strong>variable performance pay up to 20%</strong> (~₹5.40 lakh/year — taking maximum potential cash to
              roughly <strong>₹32.40 lakh/year</strong>). Medical, Accidental, and Term Life Group Insurance apply over
              and above that total. Postings cover <strong>Mumbai, New Delhi, or anywhere in India</strong>; neither a
              probation period nor a service bond is printed in the PDF.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Application fee and accepted payment modes for NaBFID 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Payable Amount</th>
                    <th scope="col" className={TH}>Accepted Modes &amp; Terms</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, amt, mode]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold`}>{amt}</td>
                      <td className={TD}>{mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Wait for the e-Receipt screen after paying — pressing Back or Refresh risks a double debit. Legal disputes
              fall solely under Mumbai courts and tribunals.
            </p>
          </section>

          {/* 6. Exam Pattern */}
          <section id="pattern" className={CARD} aria-labelledby="pat-title">
            <h2 id="pat-title" className={H2}>
              NaBFID Senior Analyst 2026 — Exam Pattern, −0.50 Penalty &amp; Selection
            </h2>
            <p className={P}>
              Because <strong>50 questions carry 100 marks (2.0 marks per question)</strong>, the stated quarter-mark
              penalty deducts <strong>−0.50 marks for every wrong answer</strong> — double the −0.25 cut in 1-mark
              Prelims exams. Final merit blends the Online Exam (<strong>70%</strong>) and the Mumbai-only Personal
              Interview (<strong>30%</strong>), with roughly 5–15× position-wise vacancies shortlisted.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">Selection stages, marks, timing, and weightage</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stage</th>
                    <th scope="col" className={TH}>Format</th>
                    <th scope="col" className={TH}>Marks</th>
                    <th scope="col" className={TH}>Duration</th>
                    <th scope="col" className={TH}>Weight / Floor</th>
                  </tr>
                </thead>
                <tbody>
                  {PATTERN_ROWS.map(([st, fmt, mk, dur, wt]) => (
                    <tr key={st}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{st}</th>
                      <td className={TD}>{fmt}</td>
                      <td className={TD}>{mk}</td>
                      <td className={TD}>{dur}</td>
                      <td className={TD}>{wt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              Outstation interviewees travelling to Mumbai receive actual expenses capped at{' '}
              <strong>IInd AC Mail/Express rail fare</strong> upon handing over to-and-fro ticket copies on or before
              the interview date. Candidates found ineligible lose both entry and reimbursement.
            </p>
          </section>

          {/* 7. Centres & Scribe */}
          <section id="centres-scribe" className={CARD} aria-labelledby="cen-title">
            <h2 id="cen-title" className={H2}>
              NaBFID Senior Analyst 2026 — Exam Centres, ID Rules &amp; Scribe Provisions
            </h2>
            <h3 className={H3}>NaBFID Online Exam — 20 Listed City Clusters</h3>
            <p className={P}>
              Choose your exam city carefully during registration — NaBFID accepts no centre change requests later:
            </p>
            <p className="mt-3 text-sm text-gray-800 leading-relaxed max-w-[74ch]">
              {EXAM_CENTRES.join(' · ')}
            </p>
            <h3 className={H3}>NaBFID Exam Day — Reporting, ID Proof &amp; Similarity Checks</h3>
            <p className={P}>
              Expect 2 hours or more inside the venue for the 1-hour test. Bring the call letter alongside an original
              and photocopy of a valid government photo ID matching your registered name exactly; Ration Cards and
              Learner’s Driving Licences are rejected. Applicants with changed names need an original Gazette notice,
              marriage certificate, or affidavit. Statistical response-similarity checks may withhold results and cancel
              candidature if sharing is detected.
            </p>
            <h3 className={H3}>NaBFID PwBD Scribe — Rules &amp; Compensatory Time</h3>
            <p className={P}>
              Eligible candidates arrange their own scribe (any academic stream, not another applicant in this exam,
              one-to-one) and must declare it online to unlock system-based{' '}
              <strong>+20 minutes per hour</strong> compensatory time (80 minutes total). Blind/Low Vision candidates
              (≥40%) may request magnified font. No scribe undertaking templates are bundled in this 20-page PDF.
            </p>
          </section>

          {/* 8. Uploads */}
          <section id="uploads" className={CARD} aria-labelledby="up-title">
            <h2 id="up-title" className={H2}>
              NaBFID Senior Analyst 2026 — Photo, Live Capture &amp; 7 PDF Uploads
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Upload specifications for images and supporting PDFs</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Item</th>
                    <th scope="col" className={TH}>Ink / Rule</th>
                    <th scope="col" className={TH}>Dimensions / Format</th>
                    <th scope="col" className={TH}>File Size</th>
                  </tr>
                </thead>
                <tbody>
                  {UPLOAD_ROWS.map(([f, ink, dim, sz]) => (
                    <tr key={f}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{f}</th>
                      <td className={TD}>{ink}</td>
                      <td className={TD}>{dim}</td>
                      <td className={`${TD} font-semibold`}>{sz}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-gray-900 max-w-[74ch]">
              <p className="font-bold">Handwritten Declaration Note (How to Apply, item d, p. 16)</p>
              <p className="mt-1 leading-relaxed">
                Transcribed personally in English using <strong>black ink</strong> (no block capitals), copy the brief
                two-sentence affirmation on page 16 inserting your full name and confirming truthful details plus
                document readiness. Use standard spacing (“submitted by”, fixing the missing space in the PDF print).
              </p>
            </div>
            <h3 className={H3}>NaBFID Supporting Documents — 7 Separate A4 PDFs (≤ 500 KB Each)</h3>
            <ul className={UL}>
              {SEVEN_PDFS.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </section>

          {/* 9. Audit */}
          <section id="audit" className={CARD} aria-labelledby="audit-title">
            <h2 id="audit-title" className={H2}>
              NaBFID Senior Analyst 2026 — PDF Quirks &amp; Unstated Items
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Drafting quirks and omissions in the 20-page NaBFID PDF</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Item</th>
                    <th scope="col" className={TH}>Observed in PDF</th>
                    <th scope="col" className={TH}>Safe action</th>
                  </tr>
                </thead>
                <tbody>
                  {AUDIT_ROWS.map(([it, ob, ac]) => (
                    <tr key={it}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{it}</th>
                      <td className={TD}>{ob}</td>
                      <td className={TD}>{ac}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              NaBFID Senior Analyst 2026 — Frequently Asked Questions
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
            organisation="National Bank for Financing Infrastructure and Development"
            sources={[
              {
                label: `NaBFID Careers Portal (${PDF_META.advtNo}, 20-page Senior Analyst notice)`,
                href: PDF_META.portalUrl,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published from full 20-page audit of ${PDF_META.advtNo} (SHA-256 ${PDF_META.sha256.slice(0, 12)}…) plus visual check of pp. 1, 3, and 20 — flagging missing closing hour, −0.50 exam penalty, bank-wide PwBD cell (VI = 0), missing Section D. heading, and inline Page 15 of 21 remnant.`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
