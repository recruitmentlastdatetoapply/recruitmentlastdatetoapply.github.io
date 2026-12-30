// LIC Housing Finance Limited (LIC HFL) — Junior Assistant Recruitment 2026 (16 city-wise posts).
// Source: 5-page official notification PDF (dated 23 December 2026).
// Intentionally omits LastDateCountdown and JobPosting JSON-LD because start/closing dates are not printed in the PDF.
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { LicHflTimelineSvg } from './LicHflTimelineSvg';
import {
  CENTERPIECE_TEXT,
  CTC_ROWS,
  ELIGIBILITY_ROWS,
  FAQ_ITEMS,
  JUMP_LINKS,
  MISSING_ROWS,
  NET_PAY_ROWS,
  PDF_META,
  VACANCY_ROWS,
} from './content';

const PATH = '/lic-hfl-junior-assistant-recruitment-2026/';
const H1 = 'LIC HFL Junior Assistant Recruitment 2026 — 16 City-Wise Posts, Eligibility & Salary';
const TITLE = 'LIC HFL Junior Assistant 2026 — 16 Posts, Eligibility & CTC';
const DESCRIPTION =
  'LIC HFL Junior Assistant 2026 notice (dated 23 Dec 2026) covers 16 city-wise posts across 14 cities in 9 states. Verified guide to 1 Dec 2026 eligibility, ₹39k–₹42k CTC, net pay, and unprinted dates/fee.';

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
  const cls =
    status === 'CHECK PORTAL'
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

export default function LicHflJuniorAssistant2026Page() {
  // JobPosting intentionally omitted until official registration start & validThrough dates appear on www.lichousing.com.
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
            name: `LIC Housing Finance Ltd. — Recruitment of Junior Assistant (${PDF_META.pages} pages, dated ${PDF_META.noticeDate})`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'LIC Housing Finance Limited',
              url: PDF_META.portalUrl,
            },
          },
        ],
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
        data-unique-scope="recruitment:lic-hfl-junior-assistant-2026"
        data-names="LIC HFL|LIC Housing Finance Limited|lichousing.com|Pune-Pimpri-Chinchwad|Rajahmundry|Sirsa|Tumakuru|Amravati|Jaipur|Gorakhpur|Jhansi|Mathura|Haldwani|Haridwar|Udham Singh Nagar|Kolkata-Howrah-Chinsurah|Madurai"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'LIC HFL Junior Assistant 2026', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<LicHflTimelineSvg />}
          figureCaption="LIC HFL Junior Assistant 2026 sets age and graduation cut-offs on 1 December 2026 for 16 city-wise posts (dated 23 December 2026); check www.lichousing.com for live application dates, fee, and exam schedule."
          factsLabel="LIC HFL Junior Assistant 2026 — Quick Facts"
          facts={[
            { label: 'Company', value: 'LIC Housing Finance Limited (LIC HFL)' },
            { label: 'Post name', value: 'Junior Assistant (city-wise merit recruitment)' },
            { label: 'Notice date', value: PDF_META.noticeDate },
            { label: 'Total vacancies', value: '16 posts across 14 city groups in 9 states' },
            { label: 'Start / last date', value: <strong>Not printed in PDF — check www.lichousing.com</strong> },
            { label: 'Application fee', value: 'Not printed in 5-page PDF' },
            { label: 'Age & degree cut-off', value: '1 December 2026 (21–30 yrs; born 02.12.1996 – 01.12.2005)' },
            { label: 'Minimum degree', value: 'Regular Graduate, 55%+ (no distance/part-time; 54.99% < 55%)' },
            { label: 'Monthly CTC / net pay', value: '₹39,163–₹41,963 CTC · ₹26,763–₹29,563 net (+ meal coupon)' },
            { label: 'Probation period', value: '6 months from joining (extendable)' },
          ]}
          listTitle="LIC HFL Junior Assistant 2026 — 4 Key Checks Before Applying"
          listItems={[
            <>Visit <Out href={PDF_META.portalUrl}>www.lichousing.com</Out> first to confirm the <strong>live registration window and fee</strong> (neither appears in this 5-page PDF).</>,
            <>Check that your regular degree result was declared by <strong>1 December 2026</strong> with at least <strong>55% aggregate</strong> (distance/part-time barred; 54.99% rejected).</>,
            <>Confirm your birth date falls between <strong>02.12.1996 and 01.12.2005</strong> (both dates inclusive).</>,
            <>Keep a <strong>valid personal email ID</strong> active — all exam and interview alerts go there, and no edits or withdrawals are allowed after submission.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                LIC HFL Junior Assistant 2026 — Key Status ({PDF_META.checkedDisplay})
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Milestone</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Status</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Official value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Age &amp; degree cut-off</th>
                  <td className="p-2 border-b"><StatusBadge status="FIXED" /></td>
                  <td className="p-2 border-b font-semibold">1 Dec 2026 (Tue)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Notice date</th>
                  <td className="p-2 border-b"><StatusBadge status="PUBLISHED" /></td>
                  <td className="p-2 border-b">23 Dec 2026 (Wed)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Apply window &amp; fee</th>
                  <td className="p-2 border-b"><StatusBadge status="CHECK PORTAL" /></td>
                  <td className="p-2 border-b">Not in 5-page PDF</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Exam &amp; interview</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">Sent separately</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`Notice dated ${PDF_META.noticeDate} · Checked across all 5 pages on ${PDF_META.checkedDisplay} by `}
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
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 sm:px-6 text-sm text-amber-950">
            <p className="font-bold">Important — Application Dates Are Not Printed in the 5-Page PDF</p>
            <p className="mt-1 leading-relaxed max-w-[78ch]">
              Unlike full advertisements, this 5-page notice omits the online registration start date, last date, closing
              time, and fee amount. Verify live dates directly at{' '}
              <Out href={PDF_META.portalUrl}>www.lichousing.com</Out> before submitting.
            </p>
          </div>

          {/* 1. Vacancies */}
          <section id="vacancies" className={CARD} aria-labelledby="vac-title">
            <h2 id="vac-title" className={H2}>
              LIC HFL Junior Assistant 2026 Vacancies — All 14 City Groups (16 Posts)
            </h2>
            <p className={P}>
              Selection is strictly <strong>city-wise</strong> on local merit. <strong>Pune–Pimpri-Chinchwad</strong>{' '}
              holds <strong>3 posts</strong>; every other city group has <strong>1 post</strong>. No category-wise
              reservation split (UR/SC/ST/OBC/EWS/PwBD) appears in the PDF.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[460px] text-sm">
                <caption className="sr-only">City-wise breakup of 16 LIC HFL Junior Assistant posts</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>#</th>
                    <th scope="col" className={TH}>State</th>
                    <th scope="col" className={TH}>City / cluster</th>
                    <th scope="col" className={TH}>Posts</th>
                  </tr>
                </thead>
                <tbody>
                  {VACANCY_ROWS.map(([num, state, city, count], i) => {
                    const isTotal = i === VACANCY_ROWS.length - 1;
                    return (
                      <tr key={`${state}-${city}`} className={isTotal ? 'bg-slate-50 font-semibold' : ''}>
                        <th scope="row" className={`${TD} text-left font-normal`}>{num}</th>
                        <td className={`${TD} ${isTotal ? 'font-bold' : 'font-semibold'}`}>{state}</td>
                        <td className={TD}>{city}</td>
                        <td className={`${TD} font-bold`}>{count}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Eligibility */}
          <section id="eligibility" className={CARD} aria-labelledby="elig-title">
            <h2 id="elig-title" className={H2}>
              LIC HFL Junior Assistant 2026 Eligibility — Rules on 1 December 2026
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Eligibility criteria for LIC HFL Junior Assistant 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Rule</th>
                    <th scope="col" className={TH}>Requirement (as on 1 Dec 2026)</th>
                  </tr>
                </thead>
                <tbody>
                  {ELIGIBILITY_ROWS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Percentage formula: (Total marks obtained in all subjects &amp; semesters, including honours/optional) ÷
              (Aggregate maximum marks) × 100.
            </p>
          </section>

          {/* 3. Salary (CTC + Net Pay) */}
          <section id="salary" className={CARD} aria-labelledby="salary-title">
            <h2 id="salary-title" className={H2}>
              LIC HFL Junior Assistant 2026 Salary — CTC &amp; Monthly Net Pay
            </h2>
            <p className={P}>
              The notice prints pay across three city tiers (without listing which of the 14 cities belongs to
              Category I, II, or III). Meal coupon equals <strong>₹230 × 24 working days (₹5,520)</strong> and varies
              with leave, weekly offs, and public holidays.
            </p>

            <h3 className={H3}>LIC HFL Junior Assistant 2026 CTC — Monthly &amp; Annual Breakdown</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[680px] text-sm">
                <caption className="sr-only">Monthly and annual CTC structure by city category</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Tier</th>
                    <th scope="col" className={TH}>Basic</th>
                    <th scope="col" className={TH}>HRA</th>
                    <th scope="col" className={TH}>Other</th>
                    <th scope="col" className={TH}>Meal</th>
                    <th scope="col" className={TH}>PF (Co.)</th>
                    <th scope="col" className={TH}>Med (Co.)</th>
                    <th scope="col" className={TH}>GI (Co.)</th>
                    <th scope="col" className={TH}>Monthly CTC</th>
                    <th scope="col" className={TH}>Annual CTC</th>
                  </tr>
                </thead>
                <tbody>
                  {CTC_ROWS.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className={`${TD} text-left font-bold whitespace-nowrap`}>{r[0]}</th>
                      {r.slice(1).map((cell, ci) => (
                        <td key={ci} className={`${TD} whitespace-nowrap ${ci >= 7 ? 'font-bold' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>LIC HFL Junior Assistant 2026 Net Pay — Take-Home After Deductions</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[660px] text-sm">
                <caption className="sr-only">Monthly net payable salary and deductions by city category</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Tier</th>
                    <th scope="col" className={TH}>Gross</th>
                    <th scope="col" className={TH}>PF (Emp.)</th>
                    <th scope="col" className={TH}>Med (Emp.)</th>
                    <th scope="col" className={TH}>GI (Emp.)</th>
                    <th scope="col" className={TH}>Prof. Tax</th>
                    <th scope="col" className={TH}>Deductions</th>
                    <th scope="col" className={TH}>Net Pay</th>
                    <th scope="col" className={TH}>Meal</th>
                  </tr>
                </thead>
                <tbody>
                  {NET_PAY_ROWS.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className={`${TD} text-left font-bold whitespace-nowrap`}>{r[0]}</th>
                      {r.slice(1).map((cell, ci) => (
                        <td key={ci} className={`${TD} whitespace-nowrap ${ci === 6 ? 'font-bold' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                <strong>Extra benefits:</strong> Gratuity, Staff Housing Loan scheme, Performance Linked Incentive
                (PLI), and annual increment up to <strong>10% of Basic Pay</strong> based on performance.
              </li>
              <li>
                <strong>Excluded perks:</strong> No lease facility and no staff quarter facility for Junior Assistant
                cadre. Net pay is subject to applicable taxes.
              </li>
            </ul>
          </section>

          {/* 4. Selection & Rules */}
          <section id="selection" className={CARD} aria-labelledby="sel-title">
            <h2 id="sel-title" className={H2}>
              LIC HFL Junior Assistant 2026 Selection — Exam Sections, Probation &amp; Rules
            </h2>
            <ol className={OL}>
              <li>
                <strong>Online Examination (5 sections):</strong> English Language, Logical Reasoning, Numerical
                Ability, Computer Skill, and <strong>General Awareness (special emphasis on Housing Finance
                Industry)</strong>. Exam date and centre are communicated separately.
              </li>
              <li>
                <strong>Interview:</strong> Candidates must meet minimum qualifying marks in the Interview. Final merit
                combines Online Exam and Interview marks.
              </li>
              <li>
                <strong>Appointment &amp; Probation:</strong> Subject to satisfactory background verification and
                medical examination. <strong>Probation is 6 months</strong> from joining (extendable as per rules).
              </li>
            </ol>
            <ul className={UL}>
              <li>
                <strong>Multiple applications:</strong> Only the latest valid (completed) registration (higher
                registration number) is retained.
              </li>
              <li>
                <strong>No withdrawal / no edits:</strong> Registration data cannot be changed after submission, and
                forms cannot be withdrawn or held for future cycles.
              </li>
              <li>
                <strong>Email &amp; misconduct:</strong> Keep a valid personal email ID active (do not share it). False
                information triggers disqualification, future ban from LIC HFL recruitments, and retrospective action
                even after selection.
              </li>
            </ul>
          </section>

          {/* 5. Missing Details & Source Typo */}
          <section id="missing-details" className={CARD} aria-labelledby="miss-title">
            <h2 id="miss-title" className={H2}>
              LIC HFL Junior Assistant 2026 Missing Details — What Is Not in the PDF
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Items omitted from the 5-page LIC HFL Junior Assistant 2026 PDF</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Unstated item</th>
                    <th scope="col" className={TH}>What to check</th>
                  </tr>
                </thead>
                <tbody>
                  {MISSING_ROWS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{k}</th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Source note: Page 4 Note 3 under Net Pay Deductions mistakenly describes employee Group Insurance (₹267)
              as “borne by the company” — a copy-paste error from the CTC table above (₹133 is the company share). All
              corrigenda appear only on <Out href={PDF_META.portalUrl}>www.lichousing.com</Out>.
            </p>
          </section>

          {/* 6. FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              LIC HFL Junior Assistant 2026 FAQs — Direct Yes / No Answers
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
            organisation="LIC Housing Finance Limited"
            sources={[
              {
                label: `LIC Housing Finance Limited official website (5-page Junior Assistant PDF dated ${PDF_META.noticeDate})`,
                href: PDF_META.portalUrl,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published from the 5-page official Junior Assistant PDF (SHA-256 ${PDF_META.sha256.slice(0, 12)}…). Registration dates, fee, and JobPosting markup intentionally omitted until live dates appear on www.lichousing.com.`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside />
    </>
  );
}
