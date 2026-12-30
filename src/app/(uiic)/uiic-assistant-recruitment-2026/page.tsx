// United India Insurance Company Limited (UIIC) — Assistant Recruitment 2026 (400 posts).
// Built with EAV (Entity — Attribute) headings and plain-English EAV+EPV tables from the 24-page official PDF.
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { UiicTimelineSvg } from './UiicTimelineSvg';
import {
  AGE_ROWS,
  AUDIT_ROWS,
  CENTERPIECE_TEXT,
  DATES_ROWS,
  FAQ_ITEMS,
  FEE_ROWS,
  JUMP_LINKS,
  PATTERN_ROWS,
  PDF_META,
  UPLOAD_ROWS,
  VACANCY_ROWS,
} from './content';

const ID = 'uiic-assistant-2026';
const PATH = '/uiic-assistant-recruitment-2026/';
const H1 = 'UIIC Assistant Recruitment 2026 — 400 Vacancies, Last Date 14 Jan 2027 & Pattern';
const TITLE = 'UIIC Assistant Recruitment 2026 — 400 Posts, Last Date 14 Jan';
const DESCRIPTION =
  'UIIC Assistant 2026 (HO:HRM:REC:ASST:1:2026, 400 posts across 27 States/UTs) runs 26 Dec 2026 to 14 Jan 2027. Verified guide to ₹1,000/₹250 + GST fee, no interview, −0.3125 Mains marking, 5-yr stay, and PDF quirks.';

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

export default function UiicAssistant2026Page() {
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
            name: `United India Insurance Company Ltd. — Recruitment of 400 Assistants (${PDF_META.refNo}, ${PDF_META.pages} pages)`,
            url: PDF_META.portalUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'United India Insurance Company Limited',
              url: PDF_META.portalUrl,
            },
          },
        ],
      },
      {
        '@type': 'JobPosting',
        title: `Assistant (${PDF_META.refNo})`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'UIIC Reference No.',
          value: PDF_META.refNo,
        },
        description:
          'United India Insurance Company Limited (UIIC) invites online applications for 400 Assistants across 27 States/UTs (State/UT-wise merit & Regional Language Test). Online registration and fee payment run 26 December 2026 to 14 January 2027 (closing hour not printed). Fee: ₹1,000 + GST (SC/ST/PwBD/UIIC permanent staff ₹250 + GST). Age (21–30 yrs) and graduation cut-off: 30 November 2026. Pay scale ₹36,290–₹1,00,865 (~₹50,000/month initial metro emoluments). Prelims tentative: 20 February 2027.',
        datePosted: '2026-12-26',
        validThrough: '2027-01-14',
        employmentType: 'FULL_TIME',
        totalJobOpenings: PDF_META.vacancies,
        hiringOrganization: {
          '@type': 'Organization',
          name: 'United India Insurance Company Limited (UIIC)',
          sameAs: PDF_META.portalUrl,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Chennai',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        },
        baseSalary: {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: {
            '@type': 'QuantitativeValue',
            minValue: 36290,
            maxValue: 100865,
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
        data-names="UIIC|United India Insurance Company Limited|HO:HRM:REC:ASST:1:2026|uiic.co.in|Chennai|RLT|Regional Language Test|Appendix-I|Appendix-II|Appendix-III|IRIS"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'UIIC Assistant Recruitment 2026', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<UiicTimelineSvg />}
          figureCaption="UIIC Assistant 2026 (HO:HRM:REC:ASST:1:2026) checks age and graduation on 30 November 2026, accepts online forms from 26 December 2026 to 14 January 2027, and schedules tentative Tier-I Prelims on 20 February 2027."
          factsLabel="UIIC Assistant 2026 — Quick Facts Card"
          facts={[
            { label: 'Company', value: 'United India Insurance Company Limited (UIIC)' },
            { label: 'Reference number', value: `${PDF_META.refNo} (dated ${PDF_META.noticeDate})` },
            { label: 'Post name', value: 'Assistant (permanent clerical cadre)' },
            { label: 'Total vacancies', value: '400 across 27 States/UTs (PwBD 18, EXM 50, DXM 24)' },
            { label: 'Apply & fee window', value: <strong>26 December 2026 – 14 January 2027 (20 days)</strong> },
            { label: 'Closing hour', value: 'Not printed in PDF — finish by 13 Jan 2027' },
            { label: 'Tentative Prelims', value: '20 February 2027 (Saturday; call letter ~7d prior)' },
            { label: 'Age & degree cut-off', value: '30 November 2026 (21–30 yrs; born 30.11.1996–30.11.2005)' },
            { label: 'Application fee', value: '₹1,000 + GST (others) · ₹250 + GST (SC/ST/PwBD/UIIC staff)' },
            { label: 'Metro emoluments', value: '~₹50,000/month (scale ₹36,290–₹1,00,865)' },
          ]}
          listTitle="UIIC Assistant 2026 — 4 Key Actions Before 14 Jan 2027"
          listItems={[
            <>Confirm your graduation result was declared on or before <strong>30 November 2026</strong> (later results are ineligible) and DOB falls within <strong>30.11.1996 – 30.11.2005</strong> (unless relaxed).</>,
            <>Pick <strong>ONE State/UT only</strong> whose regional language you can read, write, and speak fluently.</>,
            <>Prepare 4 JPG/JPEG scans (photo, signature, thumb, English handwritten declaration) plus a <strong>webcam or mobile QR</strong> for live photo capture.</>,
            <>Submit and pay online at <Out href={PDF_META.portalUrl}>uiic.co.in</Out> by <strong>13 January 2027</strong> (safe target) and print both e-Receipt and complete application form.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                UIIC Assistant 2026 — Milestone Status ({PDF_META.checkedDisplay})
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
                  <td className="p-2 border-b font-semibold">26 Dec – 14 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Call letters (est.)</th>
                  <td className="p-2 border-b"><StatusBadge status="TENTATIVE" /></td>
                  <td className="p-2 border-b">~13 Feb 2027 (7d prior)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Tier-I Prelims</th>
                  <td className="p-2 border-b"><StatusBadge status="TENTATIVE" /></td>
                  <td className="p-2 border-b">20 Feb 2027 (Sat)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Tier-II Mains &amp; RLT</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">Notified later</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`${PDF_META.refNo} · Checked across all 24 pages on ${PDF_META.checkedDisplay} by `}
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
              label="UIIC Assistant 2026 online registration"
              heading="UIIC Assistant 2026 Countdown — Time Left Until 14 January 2027"
            />
          </div>

          {/* 1. Dates */}
          <section id="dates" className={CARD} aria-labelledby="dates-title">
            <h2 id="dates-title" className={H2}>
              UIIC Assistant 2026 Important Dates — Windows &amp; Exam Schedule
            </h2>
            <p className={P}>
              <strong>Thursday, 14 January 2027</strong> closes both online registration and fee payment at{' '}
              <Out href={PDF_META.portalUrl}>uiic.co.in</Out>. Because no closing hour or timezone is printed in the
              PDF, finish by <strong>Wednesday, 13 January 2027</strong>.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Important dates for UIIC Assistant Recruitment 2026</caption>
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

          {/* 2. Vacancies */}
          <section id="vacancies" className={CARD} aria-labelledby="vac-title">
            <h2 id="vac-title" className={H2}>
              UIIC Assistant 2026 Vacancies — All 27 States &amp; UTs (400 Posts)
            </h2>
            <p className={P}>
              Merit is drawn <strong>State/UT-wise and Category-wise</strong> — apply for <strong>ONE State/UT
              only</strong>. Top 3 states (<strong>Tamil Nadu 83, Kerala 58, Rajasthan 51</strong>) hold 48% of posts.
              PwBD horizontal seats total <strong>18 (4.5%)</strong>, above the 4% statutory floor of 16.
            </p>
            <details className="mt-4 rounded-xl border border-gray-200 bg-gray-50 px-4">
              <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">
                UIIC Assistant 2026 Vacancy Table — Show All 27 States &amp; UTs (400 Posts)
              </summary>
              <div className="pb-4 overflow-x-auto">
                <table className="w-full min-w-[780px] text-xs sm:text-sm bg-white rounded-lg border border-gray-200">
                  <caption className="sr-only">State/UT-wise breakup of 400 UIIC Assistant vacancies</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={TH}>State / UT</th>
                      <th scope="col" className={TH}>Language</th>
                      <th scope="col" className={TH}>UR</th>
                      <th scope="col" className={TH}>SC</th>
                      <th scope="col" className={TH}>ST</th>
                      <th scope="col" className={TH}>OBC</th>
                      <th scope="col" className={TH}>EWS</th>
                      <th scope="col" className={TH}>Total</th>
                      <th scope="col" className={TH}>VI</th>
                      <th scope="col" className={TH}>HI</th>
                      <th scope="col" className={TH}>OC</th>
                      <th scope="col" className={TH}>MD/ID</th>
                      <th scope="col" className={TH}>EXM</th>
                      <th scope="col" className={TH}>DXM</th>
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
                            <td key={ci} className={`${TD} ${ci === 6 ? 'font-bold' : ''}`}>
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

          {/* 3. Eligibility & Age */}
          <section id="eligibility" className={CARD} aria-labelledby="elig-title">
            <h2 id="elig-title" className={H2}>
              UIIC Assistant 2026 Eligibility — Qualification, Language &amp; Age (30 Nov 2026)
            </h2>
            <ul className={UL}>
              <li>
                <strong>Graduation:</strong> Any recognized discipline (Engineering, Arts, Science, Commerce,
                Agriculture, Data Science, etc.) completed <strong>on or before 30 November 2026</strong>. Results
                declared later are ineligible. <strong>No minimum percentage is printed.</strong>
              </li>
              <li>
                <strong>Regional language:</strong> Proficiency in reading, writing, and speaking the language of your
                chosen State/UT (verified via qualifying RLT).
              </li>
              <li>
                <strong>State-specific &amp; staff rules:</strong> Existing UIIC Assistants or higher posts cannot
                apply. <strong>Maharashtra</strong> SC/ST/OBC must produce a <strong>Caste Validity Certificate</strong>{' '}
                at RLT. <strong>Tamil Nadu</strong> ST certificates must come from the <strong>RDO only</strong> (not
                Tehsildar). <strong>EWS</strong> requires income below ₹8 lakh (FY 2025–26) and a certificate issued
                after <strong>31.03.2026</strong>.
              </li>
            </ul>

            <h3 className={H3}>UIIC Assistant 2026 Age Limit — Range &amp; Relaxations (30 Nov 2026)</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Upper age relaxations for UIIC Assistant 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Relaxation</th>
                    <th scope="col" className={TH}>Max age cap</th>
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

          {/* 4. Fee & Service Terms */}
          <section id="fee-terms" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              UIIC Assistant 2026 Fee &amp; Service Terms — Charges, Pay &amp; 5-Year Stay
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">UIIC Assistant 2026 application fee plus GST</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Fee (non-refundable)</th>
                    <th scope="col" className={TH}>Accepted online modes</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, fee, modes]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold whitespace-nowrap`}>{fee}</td>
                      <td className={TD}>{modes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                <strong>Pay scale:</strong> ₹36,290 – 2,115(1) – 38,405 – 2,310(2) – 43,025 – 2,600(5) – 56,025 –
                3,005(2) – 62,035 – 3,660(3) – 73,015 – 3,800(2) – 80,615 – 4,050(5) – ₹1,00,865 (approx.{' '}
                <strong>₹50,000/month</strong> initial metro emoluments + domiciliary medical, group mediclaim, LTS).
              </li>
              <li>
                <strong>Probation &amp; posting stay:</strong> <strong>6 months</strong> probation (extendable) and{' '}
                <strong>minimum 5 years</strong> stay at the posting place (no transfer requests during that period). No
                service bond is printed.
              </li>
            </ul>
          </section>

          {/* 5. Exam Pattern */}
          <section id="pattern" className={CARD} aria-labelledby="pat-title">
            <h2 id="pat-title" className={H2}>
              UIIC Assistant 2026 Selection Pattern — Prelims, Mains &amp; RLT (No Interview)
            </h2>
            <p className={P}>
              Both online tests deduct <strong>¼ of each question’s marks</strong> for wrong answers:{' '}
              <strong>−0.25</strong> in Tier-I Prelims (1 mark/Q) and <strong>−0.3125</strong> in Tier-II Mains (1.25
              marks/Q). All sections except English are bilingual (English/Hindi). Scores across shifts are equated to
              two decimals; tie-breaker favors the older Date of Birth.
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[600px] text-sm">
                <caption className="sr-only">Tier-I, Tier-II, and RLT pattern for UIIC Assistant 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stage</th>
                    <th scope="col" className={TH}>Sections (separately timed)</th>
                    <th scope="col" className={TH}>Q / Marks</th>
                    <th scope="col" className={TH}>Time</th>
                    <th scope="col" className={TH}>Merit / penalty</th>
                  </tr>
                </thead>
                <tbody>
                  {PATTERN_ROWS.map(([st, sec, qm, tm, mr]) => (
                    <tr key={st}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{st}</th>
                      <td className={TD}>{sec}</td>
                      <td className={`${TD} font-semibold whitespace-nowrap`}>{qm}</td>
                      <td className={TD}>{tm}</td>
                      <td className={TD}>{mr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              UIIC may capture thumb, photo, or IRIS biometrics (keep hands free of mehndi/ink). Online Pre-Exam
              Training is offered to SC/ST/OBC/PwBD (email only). Bundled forms: Appendix-I (≥40% scribe), Appendix-II
              (&lt;40% medical cert, valid max 6 months), and Appendix-III (&lt;40% scribe undertaking).
            </p>
          </section>

          {/* 6. Uploads & Declaration */}
          <section id="uploads" className={CARD} aria-labelledby="up-title">
            <h2 id="up-title" className={H2}>
              UIIC Assistant 2026 Document Scans — Upload Specs &amp; Handwritten Declaration
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Image upload specifications for UIIC Assistant 2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>File (JPG/JPEG, 200 DPI)</th>
                    <th scope="col" className={TH}>Ink / rule</th>
                    <th scope="col" className={TH}>Preferred size</th>
                    <th scope="col" className={TH}>File size</th>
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
              <p className="font-bold">Handwritten Declaration Requirement (Annexure-I, item iv, p. 18)</p>
              <p className="mt-1 leading-relaxed">
                Copy the two-sentence English declaration printed in UIIC’s Annexure-I word for word in your own
                handwriting using <strong>black ink</strong> (never capital letters). It opens with your name
                (<em>“I, [your name], …”</em>), affirms that every entered detail is truthful, and commits to producing
                supporting records whenever UIIC requests them. Someone else writing it—or uploading another
                language—renders the form invalid.
              </p>
            </div>
          </section>

          {/* 7. Audit */}
          <section id="audit" className={CARD} aria-labelledby="audit-title">
            <h2 id="audit-title" className={H2}>
              UIIC Assistant 2026 Notice Audit — Missing Details &amp; PDF Quirks
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Missing items and discrepancies in the 24-page UIIC Assistant PDF</caption>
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
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              All updates appear on <Out href={PDF_META.portalUrl}>uiic.co.in</Out>. Legal disputes fall under
              competent courts in Chennai only, and the English version prevails.
            </p>
          </section>

          {/* 8. FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              UIIC Assistant 2026 FAQs — Direct Yes / No Answers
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
            organisation="United India Insurance Company Limited"
            sources={[
              {
                label: `UIIC Official Website (${PDF_META.refNo}, 24-page Assistant notice)`,
                href: PDF_META.portalUrl,
              },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published from full 24-page audit of ${PDF_META.refNo} (SHA-256 ${PDF_META.sha256.slice(0, 12)}…), flagging missing closing hour, −0.3125 Tier-II penalty, omitted signature pixel/KB caps, and ink discrepancy.`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
