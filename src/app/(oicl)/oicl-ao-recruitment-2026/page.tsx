// OICL Administrative Officer (Scale-I) — Ref. OICL/RECRT/DR-AO 2026 (596 posts).
// Built with EAV (Entity — Attribute) headings and plain-English EAV+EPV tables from the 27-page official PDF.
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { OiclTimelineSvg } from './OiclTimelineSvg';
import {
  AGE_ROWS,
  CENTERPIECE_TEXT,
  DATES_ROWS,
  FAQ_ITEMS,
  FEE_ROWS,
  JUMP_LINKS,
  PATTERN_ROWS,
  PDF_META,
  PDF_TRAPS_ROWS,
  QUAL_ROWS,
  UPLOAD_ROWS,
  VACANCY_ROWS,
} from './content';

const ID = 'oicl-ao-2026';
const PATH = '/oicl-ao-recruitment-2026/';
const H1 = 'OICL AO Recruitment 2026 — 596 Scale-I Vacancies, Dates, Eligibility & Pattern';
const TITLE = 'OICL AO Recruitment 2026 — 596 Posts, Last Date 12 Jan 2027';
const DESCRIPTION =
  'Oriental Insurance (OICL) AO Scale-I (OICL/RECRT/DR-AO 2026, 596 posts) opened 29 Dec 2026 and closes 12 Jan 2027. Verified guide to 14 streams, 30 Nov 2026 cut-off, ₹1,000/₹250 fee, bond, live photo, and 9 PDF traps.';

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

export default function OiclAoRecruitment2026Page() {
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
            name: `The Oriental Insurance Company Limited — ${PDF_META.refNo}: 596 Administrative Officers (Scale-I), ${PDF_META.pages} pages`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'The Oriental Insurance Company Limited',
              url: PDF_META.portalUrl,
            },
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: `Administrative Officer (Scale-I) — Generalist & Specialist (${PDF_META.refNo})`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'OICL Reference No.',
          value: PDF_META.refNo,
        },
        description:
          'The Oriental Insurance Company Limited (OICL) invites online applications for 596 Administrative Officers in Scale-I cadre (200 Generalist and 396 Specialist across 13 streams). Registration runs 29 December 2026 to 12 January 2027 (fee payment: 29 Dec 2026, 6:30 PM to midnight of 12 Jan 2027). Fee: ₹1,000 (SC/ST/PwBD ₹250) inclusive of GST. Age (21–30 yrs) and qualification cut-off: 30 November 2026. Pay scale ₹82,485–₹1,56,745 (~₹1,17,000/month metro gross).',
        datePosted: '2026-12-29',
        validThrough: '2027-01-12',
        employmentType: 'FULL_TIME',
        totalJobOpenings: PDF_META.vacancies,
        hiringOrganization: {
          '@type': 'Organization',
          name: 'The Oriental Insurance Company Limited (OICL)',
          sameAs: PDF_META.portalUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'New Delhi',
            addressRegion: 'Delhi',
            postalCode: '110023',
            addressCountry: 'IN',
          },
        },
        baseSalary: {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: {
            '@type': 'QuantitativeValue',
            minValue: 82485,
            maxValue: 156745,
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
        data-names="OICL|The Oriental Insurance Company Limited|OICL/RECRT/DR-AO 2026|DR-AO 2026|Scale-I|orientalinsurance.org.in|Insurance Institute of India|Licentiate|PSGIC|E-Aadhaar|ICAI|ICWAI|IAI|IFoA|NCISM"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'OICL AO Recruitment 2026', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<OiclTimelineSvg />}
          figureCaption="OICL AO 2026 (OICL/RECRT/DR-AO 2026) checks age and degrees on 30 November 2026, accepts forms from 29 December 2026 to 12 January 2027, and schedules tentative Prelims on 25 January 2027 and Mains on 7 March 2027."
          factsLabel="OICL AO 2026 — Quick Facts Card"
          facts={[
            { label: 'Company', value: 'The Oriental Insurance Company Limited (OICL)' },
            { label: 'Reference number', value: `${PDF_META.refNo} (dated ${PDF_META.noticeDate})` },
            { label: 'Post & cadre', value: 'Administrative Officer (AO), Scale-I' },
            { label: 'Total vacancies', value: '596 (200 Generalist + 396 Specialist; 28 PwBD; 6 backlog)' },
            { label: 'Registration window', value: '29 December 2026 – 12 January 2027 (15 days)' },
            { label: 'Fee payment window', value: <strong>29 Dec 2026 (6:30 PM) – midnight, 12 Jan 2027</strong> },
            { label: 'Tentative Prelims / Mains', value: '25 Jan 2027 (Mon) / 7 Mar 2027 (Sun)' },
            { label: 'Age & degree cut-off', value: '30 November 2026 (21–30 yrs; 60%, SC/ST 55%)' },
            { label: 'Fee (incl. GST)', value: '₹1,000 (Gen/OBC/EWS) · ₹250 (SC/ST/PwBD)' },
            { label: 'Metro gross pay', value: '~₹1,17,000/month (Basic ₹82,485)' },
          ]}
          listTitle="OICL AO 2026 — 4 Key Actions Before 12 Jan 2027"
          listItems={[
            <>Confirm your degree result was declared on or before <strong>30 November 2026</strong> (59.99% counts as below 60%) and DOB falls within <strong>01.12.1996 – 30.11.2005</strong> (unless relaxed).</>,
            <>Choose <strong>ONE discipline only</strong> — multiple-discipline applications risk invalidating all your forms.</>,
            <>Scan all 4 JPG/JPEG files (photo, signature, left thumb, English handwritten declaration) and prepare a <strong>webcam or mobile QR</strong> for live photo capture.</>,
            <>Pay online at <Out href={PDF_META.portalUrl}>orientalinsurance.org.in</Out> before midnight on <strong>12 January 2027</strong>, wait for the e-receipt, and print both receipt and form.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                OICL AO 2026 — Key Milestone Status ({PDF_META.checkedDisplay})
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
                  <td className="p-2 border-b font-semibold">29 Dec – 12 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Prelims (Tier I)</th>
                  <td className="p-2 border-b"><StatusBadge status="TENTATIVE" /></td>
                  <td className="p-2 border-b">25 Jan 2027 (Mon)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Mains (Tier II)</th>
                  <td className="p-2 border-b"><StatusBadge status="TENTATIVE" /></td>
                  <td className="p-2 border-b">7 Mar 2027 (Sun)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Call letters</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">To be notified later</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`${PDF_META.refNo} · Checked across all 27 pages on ${PDF_META.checkedDisplay} by `}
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
              label="OICL AO 2026 online registration"
              heading="OICL AO 2026 Countdown — Time Left Until 12 January 2027"
            />
          </div>

          {/* 1. Important Dates */}
          <section id="dates" className={CARD} aria-labelledby="dates-title">
            <h2 id="dates-title" className={H2}>
              OICL AO 2026 Important Dates — Windows &amp; Exam Schedule
            </h2>
            <p className={P}>
              <strong>Tuesday, 12 January 2027</strong> is the last date to apply online at{' '}
              <Out href={PDF_META.portalUrl}>www.orientalinsurance.org.in</Out>. Fee payment opened at{' '}
              <strong>6:30 PM on 29 December 2026</strong> and stays open until{' '}
              <strong>midnight of 12 January 2027</strong> (341.5 hours).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Important dates for OICL AO Recruitment 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Event</th>
                    <th scope="col" className={TH}>Date</th>
                    <th scope="col" className={TH}>Day / Note</th>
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

          {/* 2. All 14 Streams & 596 Vacancies */}
          <section id="vacancies" className={CARD} aria-labelledby="vacancies-title">
            <h2 id="vacancies-title" className={H2}>
              OICL AO 2026 Vacancies — All 14 Streams (596 Total Posts)
            </h2>
            <p className={P}>
              OICL is recruiting <strong>200 Generalists</strong> (33.56%) and <strong>396 Specialists</strong> (66.44%)
              across 13 streams — including <strong>6 backlog posts</strong>: PwBD (b-3, c-1, d&amp;e-1) and SC-1.{' '}
              <strong>Apply for ONE discipline only.</strong>
            </p>
            <details className="mt-4 rounded-xl border border-gray-200 bg-gray-50 px-4" open>
              <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">
                OICL AO 2026 Vacancy Table — Show All 14 Streams (596 Posts Total)
              </summary>
              <div className="pb-4 overflow-x-auto">
                <table className="w-full min-w-[660px] text-sm bg-white rounded-lg border border-gray-200">
                  <caption className="sr-only">Stream-wise breakup of 596 OICL AO Scale-I vacancies</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={TH}>Stream</th>
                      <th scope="col" className={TH}>Total</th>
                      <th scope="col" className={TH}>SC</th>
                      <th scope="col" className={TH}>ST</th>
                      <th scope="col" className={TH}>OBC</th>
                      <th scope="col" className={TH}>EWS</th>
                      <th scope="col" className={TH}>UR</th>
                      <th scope="col" className={TH}>PwBD a</th>
                      <th scope="col" className={TH}>b</th>
                      <th scope="col" className={TH}>c</th>
                      <th scope="col" className={TH}>d&amp;e</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VACANCY_ROWS.map((r, i) => {
                      const isTotal = i === VACANCY_ROWS.length - 1;
                      return (
                        <tr key={r[0]} className={isTotal ? 'bg-slate-50 font-semibold' : ''}>
                          <th scope="row" className={`${TD} text-left ${isTotal ? 'font-bold' : 'font-semibold'}`}>
                            {r[0]}
                          </th>
                          {r.slice(1).map((cell, ci) => (
                            <td key={ci} className={`${TD} ${ci === 0 ? 'font-bold' : ''}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          {/* 3. Qualifications */}
          <section id="qualifications" className={CARD} aria-labelledby="qual-title">
            <h2 id="qual-title" className={H2}>
              OICL AO 2026 Eligibility — Stream-Wise Qualifications (30 Nov 2026)
            </h2>
            <p className={P}>
              Your qualifying result must be declared on or before <strong>30 November 2026</strong>. Fractions are
              ignored (<strong>59.99% counts as below 60%</strong>). The <strong>55% threshold applies to SC/ST
              only</strong> — not OBC or PwBD in the notice text.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Stream-wise educational qualifications for OICL AO 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stream</th>
                    <th scope="col" className={TH}>Required qualification (as on 30 Nov 2026)</th>
                  </tr>
                </thead>
                <tbody>
                  {QUAL_ROWS.map(([s, q]) => (
                    <tr key={s}>
                      <th scope="row" className={`${TD} text-left font-semibold whitespace-nowrap`}>{s}</th>
                      <td className={TD}>{q}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              <strong>Nationality:</strong> Indian citizen, subject of Nepal/Bhutan, Tibetan refugee (before 1 Jan 1962),
              or PIO migrant from listed countries (Govt. of India eligibility certificate required for non-Indian
              categories).
            </p>
          </section>

          {/* 4. Age Limit */}
          <section id="age" className={CARD} aria-labelledby="age-title">
            <h2 id="age-title" className={H2}>
              OICL AO 2026 Age Limit — Birth-Date Range &amp; Relaxations (30 Nov 2026)
            </h2>
            <p className={P}>
              Normal age limit is <strong>21 to 30 years on 30 November 2026</strong> — born{' '}
              <strong>not earlier than 01.12.1996</strong> and <strong>not later than 30.11.2005</strong> (both dates
              inclusive):
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[500px] text-sm">
                <caption className="sr-only">OICL AO 2026 upper age relaxations</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Relaxation</th>
                    <th scope="col" className={TH}>Max age (30 Nov 2026)</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, rel, max]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={TD}>{rel}</td>
                      <td className={`${TD} font-semibold`}>{max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Pay, Probation & Bond */}
          <section id="pay-bond" className={CARD} aria-labelledby="pay-title">
            <h2 id="pay-title" className={H2}>
              OICL AO 2026 Pay, Probation &amp; Bond — Career Terms
            </h2>
            <ul className={UL}>
              <li>
                <strong>Salary scale:</strong> ₹82,485 – 4,050(14) – ₹1,39,185 – 4,390(4) – ₹1,56,745 (approx.{' '}
                <strong>₹1,17,000/month gross</strong> in metro cities, plus NPS, Gratuity, LTS, Medical &amp; Group
                Personal Accident Insurance).
              </li>
              <li>
                <strong>Probation &amp; Licentiate Exam:</strong> <strong>1 year</strong> (extendable twice by 6
                months, up to 2 years total). Every officer <strong>except Insurance Specialists</strong> must pass the
                III non-life Licentiate Exam during probation for confirmation.
              </li>
              <li>
                <strong>4-year guarantee bond:</strong> Execute a stamped bond with <strong>2 non-blood-relative
                sureties</strong> equal to <strong>1 year’s gross salary</strong> (~₹14.04 lakh est.). Leaving during
                probation requires repaying entire salary received plus actual training cost.
              </li>
            </ul>
          </section>

          {/* 6. Application Fee */}
          <section id="fee" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              OICL AO 2026 Application Fee — Amounts &amp; Online Payment Modes
            </h2>
            <p className={P}>
              Pay online between <strong>29 December 2026 (6:30 PM)</strong> and{' '}
              <strong>midnight of 12 January 2027</strong>. Do not click Back or Refresh — if no e-receipt generates,
              log in again and retry.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">OICL AO 2026 application fee table</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Fee (incl. GST)</th>
                    <th scope="col" className={TH}>Refundable?</th>
                    <th scope="col" className={TH}>Accepted online modes</th>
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
          </section>

          {/* 7. Exam Pattern */}
          <section id="pattern" className={CARD} aria-labelledby="pattern-title">
            <h2 id="pattern-title" className={H2}>
              OICL AO 2026 Selection Pattern — Prelims, Mains &amp; Interview
            </h2>
            <p className={P}>
              Objective tests carry <strong>−0.25 negative marking</strong> per wrong answer (0 for blank). Every test
              except English is bilingual (English/Hindi). Scores across multiple sessions are equated to two decimal
              places.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">OICL AO 2026 Prelims, Mains, and Interview pattern</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Phase</th>
                    <th scope="col" className={TH}>Structure</th>
                    <th scope="col" className={TH}>Marks</th>
                    <th scope="col" className={TH}>Time</th>
                    <th scope="col" className={TH}>Shortlist / ratio</th>
                  </tr>
                </thead>
                <tbody>
                  {PATTERN_ROWS.map(([ph, st, mk, tm, sh]) => (
                    <tr key={ph}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{ph}</th>
                      <td className={TD}>{st}</td>
                      <td className={`${TD} font-semibold`}>{mk}</td>
                      <td className={TD}>{tm}</td>
                      <td className={TD}>{sh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              <strong>Exam hall note:</strong> Carry your Call Letter, original &amp; photocopy Photo ID, and{' '}
              <strong>E-Aadhaar Card</strong> (Ration Card and Learner’s Driving Licence are not valid). Phase-I lists
              32 State/UT centre groups; Phase-II lists 20 limited cities/UTs. Biometric thumb capture takes place at
              Phase-II Mains.
            </p>
          </section>

          {/* 8. Uploads & Declaration */}
          <section id="uploads" className={CARD} aria-labelledby="uploads-title">
            <h2 id="uploads-title" className={H2}>
              OICL AO 2026 Document Scans — Upload Specs &amp; Handwritten Declaration
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">OICL AO 2026 image scan specifications</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>File (JPG/JPEG, 200 DPI)</th>
                    <th scope="col" className={TH}>Ink / rule</th>
                    <th scope="col" className={TH}>Preferred dimensions</th>
                    <th scope="col" className={TH}>Size limit</th>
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
              <p className="font-bold">Exact English Handwritten Declaration Text</p>
              <p className="mt-1 leading-relaxed italic">
                “I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the
                application form is correct, true and valid. I will present the supporting documents as and when
                required.”
              </p>
            </div>
          </section>

          {/* 9. Steps */}
          <section id="steps" className={CARD} aria-labelledby="steps-title">
            <h2 id="steps-title" className={H2}>
              OICL AO 2026 Application Steps — How to Apply Safely
            </h2>
            <ol className={OL}>
              <li>
                Open <Out href={PDF_META.portalUrl}>www.orientalinsurance.org.in</Out>, click{' '}
                <strong>APPLY ONLINE</strong> → <strong>Click here for New Registration</strong>, and save your
                Provisional Registration Number and Password.
              </li>
              <li>
                Pick <strong>ONE discipline only</strong>, verify every spelling against Class X and Photo ID using{' '}
                <strong>Save &amp; Next</strong>, and note that no edits are allowed after{' '}
                <strong>COMPLETE REGISTRATION</strong>.
              </li>
              <li>
                Upload Photo, Signature, Left Thumb Impression, Handwritten Declaration, and capture your{' '}
                <strong>Live Photo</strong> via webcam or mobile QR code.
              </li>
              <li>
                Pay online (₹1,000 / ₹250), wait for the <strong>e-receipt</strong>, click <strong>Submit</strong>,
                and print both your e-receipt and complete application form.
              </li>
            </ol>
          </section>

          {/* 10. 9 PDF Traps */}
          <section id="pdf-traps" className={CARD} aria-labelledby="traps-title">
            <h2 id="traps-title" className={H2}>
              OICL AO 2026 Notice Contradictions — 9 Official PDF Traps Audited
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="sr-only">Contradictions and typos found inside the 27-page OICL AO 2026 PDF</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Discrepancy / typo inside PDF</th>
                    <th scope="col" className={TH}>Pages</th>
                    <th scope="col" className={TH}>What to follow safely</th>
                  </tr>
                </thead>
                <tbody>
                  {PDF_TRAPS_ROWS.map(([tr, pg, act]) => (
                    <tr key={tr}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{tr}</th>
                      <td className={`${TD} whitespace-nowrap`}>{pg}</td>
                      <td className={TD}>{act}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Cut-offs and scorecards are released only after the final result (interim RTI requests barred). All legal
              disputes fall under Delhi Courts/Tribunals/Forums only, and the English text prevails.
            </p>
          </section>

          {/* 11. FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              OICL AO 2026 FAQs — Direct Yes / No Answers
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
            organisation="The Oriental Insurance Company Limited"
            sources={[
              {
                label: `OICL Official Website (${PDF_META.refNo}, 27-page DR-AO notice)`,
                href: PDF_META.portalUrl,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published from full 27-page audit of ${PDF_META.refNo} (SHA-256 ${PDF_META.sha256.slice(0, 12)}…), flagging 9 official PDF contradictions and missing annexures.`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
