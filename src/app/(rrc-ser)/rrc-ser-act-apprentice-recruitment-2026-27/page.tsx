// South Eastern Railway (RRC/SER) — Act Apprentice Recruitment 2026-27 (3,565 printed unit-total slots across 34 units).
// Built with Entity — Attribute headings and plain-English tables verified across all 20 pages (incl. 7 scanned annexures).
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RrcSerTimelineSvg } from './RrcSerTimelineSvg';
import {
  AGE_ROWS,
  ANNEXURE_ROWS,
  AUDIT_ROWS,
  CENTERPIECE_TEXT,
  DATES_ROWS,
  FAQ_ITEMS,
  FEE_ROWS,
  JUMP_LINKS,
  PDF_META,
  TOP_TRADES,
  UNIT_ROWS,
} from './content';

const ID = 'rrc-ser-act-apprentice-2026-27';
const PATH = '/rrc-ser-act-apprentice-recruitment-2026-27/';
const H1 = 'RRC SER Apprentice Recruitment 2026-27 — 3,565 Slots, Last Date 29 Jan 2027';
const TITLE = 'RRC SER Apprentice 2026-27 — 3,565 Slots, Last Date 29 Jan';
const DESCRIPTION =
  'South Eastern Railway (RRC/SER) Act Apprentice 2026-27 fills 3,565 slots across 34 units until 29 Jan 2027 (23:59 Hrs). Full 34-unit matrix, 10th-only merit, ₹100/₹0 fee, medical rules & PDF math errors.';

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

export default function RrcSerActApprentice2026Page() {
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
            name: `South Eastern Railway — Act Apprentices 2026-27 (${PDF_META.noticeNo}, ${PDF_META.pages} pages)`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'Railway Recruitment Cell, South Eastern Railway',
              url: PDF_META.portalUrl,
            },
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: `Act Apprentice Training 2026-27 — 34 Units (${PDF_META.noticeNo})`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'RRC/SER Notice No.',
          value: PDF_META.noticeNo,
        },
        description:
          'Railway Recruitment Cell, South Eastern Railway (RRC/SER), Kolkata invites online Act Apprentice training applications under the Apprentices Act, 1961 for 3,565 printed unit-total slots across 34 workshops, depots, and P.Way units. Applications close 29 January 2027 at 23:59 Hrs (IST implied). Fee ₹100 (SC/ST/PwD/Women ₹0). Class 10 (50%+) plus ITI (NCVT/SCVT), aged 15 to under 24 on 1 Jan 2027. Merit uses 10th marks only; training carries no guaranteed Railway job, though NCVT NAC holders get 20% preference in erstwhile Group-D recruitment.',
        datePosted: '2026-12-30',
        validThrough: '2027-01-29T23:59:00+05:30',
        employmentType: 'INTERN',
        totalJobOpenings: PDF_META.slots,
        hiringOrganization: {
          '@type': 'Organization',
          name: 'South Eastern Railway (RRC/SER)',
          sameAs: PDF_META.portalUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kolkata',
            addressRegion: 'West Bengal',
            addressCountry: 'IN',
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
        data-names="RRC/SER|South Eastern Railway|rrcser.co.in|Garden Reach|Kolkata|Kharagpur|Chakradharpur|Adra|Ranchi|Sini|Bondamunda|Santragachi|P.Way|BKSC|TPKR|ROU|NCVT|SCVT|GSR 221|CCAA"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'RRC SER Apprentice Recruitment 2026-27', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<RrcSerTimelineSvg />}
          figureCaption="South Eastern Railway (RRC/SER) opens online Act Apprentice forms on 30 December 2026, fixes age eligibility on 1 January 2027, and closes submissions on 29 January 2027 at 23:59 Hrs (timezone unprinted; IST implied)."
          factsLabel="RRC SER Apprentice 2026-27 — Quick Facts Card"
          facts={[
            { label: 'Zone & HQ', value: 'South Eastern Railway (RRC/SER), Kolkata-700043' },
            { label: 'Notice No.', value: `${PDF_META.noticeNo} (dt. ${PDF_META.noticeDate})` },
            { label: 'Total slots', value: '3,565 across 34 units (no grand total printed; 0 EWS)' },
            { label: 'Horizontal quotas', value: 'PwD 142 (3.98% / 4% rounded) · ESM 111 (3.11%)' },
            { label: 'Apply window', value: <strong>30 Dec 2026 – 29 Jan 2027 (23:59 Hrs)</strong> },
            { label: 'Age cut-off (01.01.2027)', value: '15 completed to <24 completed (born 02.01.2003 – 01.01.2012)' },
            { label: 'Eligibility & merit', value: 'Class 10 (50%+) + NCVT/SCVT ITI · 10th marks ONLY' },
            { label: 'Application fee', value: '₹100 (UR/OBC/Male) · ₹0 (SC/ST/PwD/Women)' },
            { label: 'Group-D preference', value: '20% for NCVT NAC holders (not a guaranteed job)' },
          ]}
          listTitle="RRC SER Apprentice 2026-27 — 4 Checks Before Applying"
          listItems={[
            <>Confirm you want <strong>South Eastern Railway (rrcser.co.in)</strong> — not <Link href="/rrc-er-act-apprentice-recruitment-last-date-2026/" className={A}>Eastern Railway (RRC/ER)</Link>.</>,
            <>Check that your Class 10 aggregate reaches <strong>50%</strong> and your <strong>NCVT/SCVT ITI</strong> trade matches one of the 34 workshops.</>,
            <>Rank up to <strong>3 unit preferences</strong> carefully; community/exemption annexures must be uploaded.</>,
            <>Submit online with photo (≤3 mo old) and full signature before <strong>29 Jan 2027, 23:59 Hrs</strong> and save the printout for DV.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                RRC SER Apprentice 2026-27 — Milestone Status ({PDF_META.checkedDisplay})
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
                  <th scope="row" className="p-2 border-b text-left font-normal">Online application</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">30 Dec – 29 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Age cut-off</th>
                  <td className="p-2 border-b"><StatusBadge status="FIXED" /></td>
                  <td className="p-2 border-b">01 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">1.5× DV &amp; Medical</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">Email / SMS later</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`${PDF_META.noticeNo} · Checked across all 20 pages (incl. 7 scanned forms) on ${PDF_META.checkedDisplay} by `}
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
              label="RRC SER Act Apprentice 2026-27 online registration"
              heading="RRC SER Apprentice 2026-27 Countdown — Time Left Until 29 January 2027"
            />
          </div>

          {/* 1. Dates */}
          <section id="dates" className={CARD} aria-labelledby="dates-title">
            <h2 id="dates-title" className={H2}>
              RRC SER Apprentice 2026-27 — Key Dates &amp; Application Window
            </h2>
            <p className={P}>
              Online registration runs <strong>30 December 2026 to Friday, 29 January 2027 (23:59 Hrs)</strong> at{' '}
              <Out href={PDF_META.portalUrl}>www.rrcser.co.in</Out>. Note that South Eastern Railway prints no explicit
              timezone alongside 23:59 Hrs (IST implied for Indian Railways).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Key dates for RRC SER Act Apprentice 2026-27</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Milestone</th>
                    <th scope="col" className={TH}>Date / Time</th>
                    <th scope="col" className={TH}>Key rule</th>
                  </tr>
                </thead>
                <tbody>
                  {DATES_ROWS.map(([m, d, n]) => (
                    <tr key={m}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{m}</th>
                      <td className={`${TD} font-semibold whitespace-nowrap`}>{d}</td>
                      <td className={TD}>{n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. All 34 Units */}
          <section id="units" className={CARD} aria-labelledby="units-title">
            <h2 id="units-title" className={H2}>
              RRC SER Apprentice 2026-27 — Complete 34-Unit Slot Matrix (3,565 Slots)
            </h2>
            <p className={P}>
              The notification prints <strong>no grand-total row</strong>. Adding all 34 establishments yields{' '}
              <strong>3,565 printed unit totals</strong> across Kharagpur (1,450; 40.7%), Chakradharpur (750; 21.0%),
              Adra (611; 17.1%), Ranchi (309; 8.7%), Sini (107), Bondamunda (101), Tata (72), BKSC (64), Santragachi
              (36), ROU (35), and TPKR (30). Four P.Way Engineering units alone hold <strong>1,745 slots (48.95%)</strong>.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[640px] text-xs sm:text-sm">
                <caption className="sr-only">All 34 South Eastern Railway apprentice units and category totals</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Workshop / Depot / Unit</th>
                    <th scope="col" className={TH}>UR</th>
                    <th scope="col" className={TH}>OBC</th>
                    <th scope="col" className={TH}>SC</th>
                    <th scope="col" className={TH}>ST</th>
                    <th scope="col" className={TH}>Total</th>
                    <th scope="col" className={TH}>PwD</th>
                    <th scope="col" className={TH}>ESM</th>
                  </tr>
                </thead>
                <tbody>
                  {UNIT_ROWS.map(([u, ur, obc, sc, st, tot, pwd, esm]) => {
                    const isTot = u.startsWith('Sum of');
                    return (
                      <tr key={u} className={isTot ? 'bg-slate-50 font-bold' : undefined}>
                        <th scope="row" className={`${TD} text-left font-semibold`}>{u}</th>
                        <td className={TD}>{ur}</td>
                        <td className={TD}>{obc}</td>
                        <td className={TD}>{sc}</td>
                        <td className={TD}>{st}</td>
                        <td className={`${TD} font-bold`}>{tot}</td>
                        <td className={TD}>{pwd}</td>
                        <td className={TD}>{esm}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              *Printed arithmetic mismatches: Unit 18 (ROU, p. 7) prints 17+11+5+1 = 34 beside Total 35 (trade rows hold
              ST = 2). Unit 29 (P.Way/KGP, p. 9) prints Painter (General) as 19+10+6+4 = 38 (equals 39) and ST Total 42
              (trade column sums to 43). Raw sum of all 178 trade rows = <strong>3,566</strong>.
            </p>
          </section>

          {/* 3. Top Trades */}
          <section id="trades" className={CARD} aria-labelledby="trd-title">
            <h2 id="trd-title" className={H2}>
              RRC SER Apprentice 2026-27 — Top Trades Across 31 Labels
            </h2>
            <p className={P}>
              Across 31 trade labels printed in Annexure-I (pp. 4–10), Fitter dominates with 997 slots (28.0%). Niche
              single-unit listings include Trimmer (CKP), Cable Jointer / Crane Operator (KGP), and Hammer Man (S&amp;T KGP).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[460px] text-sm">
                <caption className="sr-only">Leading ITI trades by slot count in RRC SER 2026-27</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Trade</th>
                    <th scope="col" className={TH}>Slots</th>
                    <th scope="col" className={TH}>Share of 3,565</th>
                  </tr>
                </thead>
                <tbody>
                  {TOP_TRADES.map(([tr, cnt, sh]) => (
                    <tr key={tr}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{tr}</th>
                      <td className={`${TD} font-semibold`}>{cnt}</td>
                      <td className={TD}>{sh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Eligibility & Age */}
          <section id="eligibility" className={CARD} aria-labelledby="elig-title">
            <h2 id="elig-title" className={H2}>
              RRC SER Apprentice 2026-27 — Age Limit &amp; Qualification
            </h2>
            <p className={P}>
              Indian nationals must hold <strong>Class 10 / Matriculation (10+2 system)</strong> with at least{' '}
              <strong>50% aggregate marks</strong> from a recognized Board plus an <strong>NCVT or SCVT ITI Pass</strong>{' '}
              in the trade applied for (p. 1, Cl. 2.2). Age is judged on <strong>1 January 2027</strong>: completed 15
              years and <em>not completed</em> 24 years (a candidate born on 1 Jan 2003 completes 24 on the cut-off day
              and is excluded).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Age limits and birth-date windows on 1 January 2027</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Relaxation</th>
                    <th scope="col" className={TH}>Upper limit</th>
                    <th scope="col" className={TH}>Eligible DOB window</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([c, r, u, d]) => (
                    <tr key={c}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{c}</th>
                      <td className={TD}>{r}</td>
                      <td className={`${TD} font-semibold`}>{u}</td>
                      <td className={TD}>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              *Cl. 2.1(iii) prints garbled text (“additional 10 years... upto service rendered plus 03 years”) for
              Ex-Servicemen. Candidates may rank up to <strong>3 training unit preferences</strong> matching their ITI
              trade (p. 2, Cl. 5.2).
            </p>
          </section>

          {/* 5. Selection & Fee */}
          <section id="selection" className={CARD} aria-labelledby="sel-title">
            <h2 id="sel-title" className={H2}>
              RRC SER Apprentice 2026-27 — Selection, Fee &amp; 20% Group-D Preference
            </h2>
            <p className={P}>
              <strong>Zero written exam and zero ITI weightage:</strong> merit runs trade-wise on{' '}
              <strong>Class 10 percentage alone</strong> (p. 1, Cl. 4.1). Ties favour older age first, then earlier
              Matriculation passing year. Shortlisted applicants (<strong>1.5× slots</strong>, about 5,348 overall) attend
              Document Verification with original certificates and the medical fitness proforma.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[500px] text-sm">
                <caption className="sr-only">Application fee and payment modes for RRC SER 2026-27</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Fee</th>
                    <th scope="col" className={TH}>Payment / rule</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([c, f, p]) => (
                    <tr key={c}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{c}</th>
                      <td className={`${TD} font-semibold`}>{f}</td>
                      <td className={TD}>{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                <strong>Unfilled slot cascade (Rule 5):</strong> Unfilled OBC converts to UR; unfilled SC/ST interchange
                first before converting to UR; unfilled ESM goes to other candidates.
              </li>
              <li>
                <strong>20% Group-D preference (Cl. 6.1):</strong> Training confers no automatic Railway appointment,
                yet NCVT National Apprenticeship Certificate holders receive 20% preference in erstwhile Group-D (Grade
                Pay ₹1,800) posts upon meeting minimum written-test marks.
              </li>
              <li>
                <strong>Stipend &amp; duration:</strong> Neither rupee stipend figures nor training length appear in the
                PDF (“prescribed rate as per the provision” only).
              </li>
            </ul>
          </section>

          {/* 6. Medical & PwD */}
          <section id="medical" className={CARD} aria-labelledby="med-title">
            <h2 id="med-title" className={H2}>
              RRC SER Apprentice 2026-27 — Medical Standards &amp; PwD Trade Rules
            </h2>
            <p className={P}>
              Annexure-II (pp. 11–12) requires certification by a <strong>Gazetted Railway or Government Doctor not
              below Assistant Surgeon</strong> (Central/State Hospital) with a passport photo matching the online upload:
            </p>
            <ul className={UL}>
              <li>
                <strong>Minimum build:</strong> Height ≥ <strong>137 cm</strong>, weight ≥ <strong>25.4 kg</strong>, and
                chest expansion ≥ <strong>3.8 cm</strong> (waivable in writing for a specific trade by the Asst. Surgeon).
              </li>
              <li>
                <strong>Vision &amp; hearing:</strong> Colour vision is <strong>not required</strong>. One-eye vision is
                excluded from 17 trades under GSR 221 (21 Apr 1993), including <strong>Surveyor (116 slots)</strong>.
                No hearing aid is allowed.
              </li>
              <li>
                <strong>Blood pressure:</strong> Systolic <strong>100–140 mmHg</strong>, diastolic ≤{' '}
                <strong>85 mmHg</strong> (systolic below 100 listed for rejection).
              </li>
              <li>
                <strong>PwD suitability (p. 10):</strong> OH ≥ 40% and HH ≥ 60 dB apply; only 9 of the 31 trade labels
                appear in the suitability table. Actual PwD seats (<strong>142 / 3,565 = 3.98%</strong>) match{' '}
                <strong>4%</strong> per-unit rounding despite Clause 4.8 printing “3%”.
              </li>
            </ul>
          </section>

          {/* 7. Annexures */}
          <section id="annexures" className={CARD} aria-labelledby="ann-title">
            <h2 id="ann-title" className={H2}>
              RRC SER Apprentice 2026-27 — All 9 Attached Forms &amp; Annexures (pp. 11–20)
            </h2>
            <p className={P}>
              Pages 14–20 of the PDF are <strong>image-only scans</strong> that text search skips. Use exact page numbers
              and titles because both “Annexure-I” and “Annexure-II” are used twice.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-xs sm:text-sm">
                <caption className="sr-only">All 9 attached medical, caste, disability, EWS, and EBC forms</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Pages</th>
                    <th scope="col" className={TH}>Printed label</th>
                    <th scope="col" className={TH}>Form purpose</th>
                    <th scope="col" className={TH}>Key note</th>
                  </tr>
                </thead>
                <tbody>
                  {ANNEXURE_ROWS.map(([pg, lbl, pur, nt]) => (
                    <tr key={pg + lbl}>
                      <th scope="row" className={`${TD} text-left font-semibold whitespace-nowrap`}>{pg}</th>
                      <td className={TD}>{lbl}</td>
                      <td className={TD}>{pur}</td>
                      <td className={TD}>{nt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 8. Audit */}
          <section id="audit" className={CARD} aria-labelledby="aud-title">
            <h2 id="aud-title" className={H2}>
              RRC SER Apprentice 2026-27 — PDF Math Errors &amp; Policy Conflicts
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Arithmetic errors, conflicts, and omissions in the RRC SER PDF</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Issue</th>
                    <th scope="col" className={TH}>Observed in PDF</th>
                    <th scope="col" className={TH}>Safe action</th>
                  </tr>
                </thead>
                <tbody>
                  {AUDIT_ROWS.map(([i, o, a]) => (
                    <tr key={i}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{i}</th>
                      <td className={TD}>{o}</td>
                      <td className={TD}>{a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Upload note: colour photo (≤3 months old, no cap/sunglasses; keep 3–4 copies) and full signature must be
              JPG/JPEG; exact pixel and KB limits appear only on the live portal form. Report touts to the Chairman,
              RRC/SER or Sr.DGM, SER, 11 Garden Reach, Kolkata-700043.
            </p>
          </section>

          {/* 9. FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              RRC SER Apprentice 2026-27 — Frequently Asked Questions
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
            organisation="Railway Recruitment Cell, South Eastern Railway"
            sources={[
              {
                label: `RRC/SER Official Portal (${PDF_META.noticeNo}, 20-page PDF)`,
                href: PDF_META.portalUrl,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published from full 20-page audit of ${PDF_META.noticeNo} (SHA-256 ${PDF_META.sha256.slice(0, 12)}…) including all 34 unit tables (178 trade rows) and visual inspection of 7 image-only annexures (pp. 14–20). Flagged Unit 18/29 ST math errors, 3% vs 4% PwD mismatch, and unreferenced EWS/EBC forms.`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
