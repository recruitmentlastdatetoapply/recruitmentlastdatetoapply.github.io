// PSPCL Clerk CRA 319/2026 (Post Code 11, 450 posts) — Plain-English Last Date to Apply page.
// Built with EAV (noun-label tables) + EPV/SPO (simple action sentences) from the 30-page official PDF.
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
  FAQ_ITEMS,
  FEE_ROWS,
  FOUR_DATES_ROWS,
  JUMP_LINKS,
  NOT_IN_PDF,
  PART_TWO_SUBJECTS,
  PDF_META,
  VACANCY_ROWS,
} from './content';

const ID = 'pspcl-clerk-cra-319-2026';
const PATH = '/pspcl-clerk-recruitment-last-date-2026/';
const H1 = 'PSPCL Clerk Last Date to Apply 2026: 18 Jan 2027 (Fee Till 23 Jan)';
const TITLE = 'PSPCL Clerk Last Date to Apply 2026: 18 Jan 2027 (Fee 23 Jan)';
const DESCRIPTION =
  'PSPCL Clerk CRA 319/2026 (450 posts) opened 29 Dec 2026. Submit your form by 18 Jan 2027 and pay the fee (₹1,416; SC/PwD ₹885) by 23 Jan 2027. Plain-English guide to dates, age, fees, and steps.';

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
  const isGreen = status === 'OPEN';
  const cls = isGreen
    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
    : 'bg-blue-50 text-blue-800 border-blue-200';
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
            name: `PSPCL ${PDF_META.craNo}: Recruitment of ${PDF_META.vacancies} Vacancies of Clerk (${PDF_META.pages} pages)`,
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
          'Punjab State Power Corporation Limited (PSPCL) is hiring 450 Clerks (Post Code 11, CRA 319/2026). Online form dates: 29 December 2026 to 18 January 2027 (closing time not printed in the PDF). Fee payment runs until 23 January 2027. Age (18 to 37 years) is checked on 1 January 2026. Degree and 10th-level Punjabi count up to 31 January 2027. Fee: ₹1,416 (SC/PwD ₹885) including 18% GST.',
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
          figureCaption="PSPCL Clerk (CRA 319/2026) opens on 29 December 2026, closes registration on 18 January 2027, closes fee payment on 23 January 2027, and counts your degree and Punjabi pass up to 31 January 2027."
          factsLabel="Quick facts card"
          facts={[
            { label: 'Company', value: 'Punjab State Power Corporation Limited (PSPCL)' },
            { label: 'Post & code', value: 'Clerk (CLK), Post Code 11' },
            { label: 'Notice number', value: PDF_META.craNo },
            { label: 'Total posts', value: '450 (159 reserved for Punjab women)' },
            { label: 'Form opens', value: '29 December 2026 (Tuesday)' },
            { label: 'Last date for form', value: <strong>18 January 2027 (Monday)</strong> },
            { label: 'Last date for fee', value: <strong>23 January 2027 (Saturday)</strong> },
            { label: 'Closing time', value: 'Not written in PDF — check www.pspcl.in' },
            { label: 'Age check date', value: '1 January 2026 (18 to 37 yrs, General)' },
            { label: 'Fee (incl. 18% GST)', value: '₹1,416 (most) · ₹885 (SC & PwD only)' },
          ]}
          listTitle="Do these 4 things before 18 January 2027"
          listItems={[
            <>Check that you were 18–37 years old on <strong>1 January 2026</strong> (extra years apply for SC, BC, PwD, and some categories).</>,
            <>Keep your photo (150×200 px, 20–50 KB) and black-ink signature (140×60 px, 10–20 KB) ready, plus your Sports certificate if applying under Sports.</>,
            <>Fill the form in English on <Out href={PDF_META.portalUrl}>www.pspcl.in</Out> and check every box before clicking Submit — you cannot edit later.</>,
            <>Pay the fee right away, confirm Fee Status says paid, and save a printout of both your form and receipt.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                Key dates at a glance ({PDF_META.checkedDisplay})
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Step</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Status</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Form opens</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b">29 Dec 2026 (Tue)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Last date to submit form</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">18 Jan 2027 (Mon)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Last date to pay fee</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">23 Jan 2027 (Sat)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Degree &amp; Punjabi pass</th>
                  <td className="p-2"><StatusBadge status="FIXED" /></td>
                  <td className="p-2 font-semibold">31 Jan 2027 (Sun)</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to section"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`${PDF_META.craNo} · Checked against the 30-page PSPCL PDF on ${PDF_META.checkedDisplay} by `}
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
              label="PSPCL Clerk CRA 319/2026 form"
              heading="Time Left to Submit PSPCL Clerk Form (Closes 18 January 2027)"
            />
          </div>

          {/* 1. Last Date — Door 1 / Door 2 */}
          <section id="last-date" className={CARD} aria-labelledby="last-date-title">
            <h2 id="last-date-title" className={H2}>
              What Is the Last Date to Apply for PSPCL Clerk 2026?
            </h2>
            <p className={P}>
              <strong>Monday, 18 January 2027</strong> is the last date to fill and submit the PSPCL Clerk form online
              at <Out href={PDF_META.portalUrl}>www.pspcl.in</Out>. Fee payment stays open <strong>5 days longer</strong>,
              until <strong>Saturday, 23 January 2027</strong>.
            </p>
            <p className={P}>Think of these as two separate doors:</p>
            <ul className={UL}>
              <li>
                <strong>Door 1 — Fill the form:</strong> Closes on <strong>18 January 2027</strong> (21 days total from
                29 December, including 3 weekends: 2–3 Jan, 9–10 Jan, and 16–17 Jan). You cannot start a new form after
                18 January.
              </li>
              <li>
                <strong>Door 2 — Pay the fee:</strong> Closes on <strong>23 January 2027</strong>. Only candidates who
                already submitted their form by 18 January can pay between 19 and 23 January.
              </li>
            </ul>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 max-w-[74ch]">
              <p className="font-bold">Safety tip: finish by Sunday, 17 January 2027</p>
              <p className="mt-1 leading-relaxed">
                PSPCL rejects every unpaid form automatically, and the PDF does <strong>not</strong> print a closing
                time (like 5:00 PM or 11:59 PM). Pay your fee the same day you submit, and do not wait for the last day.
              </p>
            </div>
          </section>

          {/* 2. Four Dates */}
          <section id="four-dates" className={CARD} aria-labelledby="four-dates-title">
            <h2 id="four-dates-title" className={H2}>
              Four Different Dates PSPCL Uses (Do Not Mix Them Up)
            </h2>
            <p className={P}>
              Many candidates assume every rule checks 18 January 2027. It does not—PSPCL uses{' '}
              <strong>four separate dates</strong>:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Four key dates used by PSPCL Clerk CRA 319/2026</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>What PSPCL checks</th>
                    <th scope="col" className={TH}>Date</th>
                    <th scope="col" className={TH}>What it means for you</th>
                  </tr>
                </thead>
                <tbody>
                  {FOUR_DATES_ROWS.map(([what, dt, meaning]) => (
                    <tr key={what}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{what}</th>
                      <td className={`${TD} font-semibold whitespace-nowrap`}>{dt}</td>
                      <td className={TD}>{meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              <strong>If PSPCL extends the form date later:</strong> Under Note 5 of the notice, even if the form date
              moves into February 2027, your <strong>Punjabi pass date stays fixed at 31 January 2027</strong>. Note 5
              names Punjabi specifically, so always read any future notice carefully if your degree result is also late.
            </p>
          </section>

          {/* 3. Simple Age Check */}
          <section id="age" className={CARD} aria-labelledby="age-title">
            <h2 id="age-title" className={H2}>
              Simple Age Check: How Old on 1 January 2026?
            </h2>
            <p className={P}>
              You must be <strong>18 to 37 years old on 1 January 2026</strong> (General category). PSPCL checks your
              age one full year before the form closes—not on 18 January 2027:
            </p>
            <ul className={UL}>
              <li>
                <strong>Born after 1 January 2008?</strong> You are <strong>too young</strong>, even if you turn 18 before
                18 January 2027.
              </li>
              <li>
                <strong>Born on 1 January 1989?</strong> You are <strong>eligible</strong>, even though you are 38 years
                old when the form closes on 18 January 2027.
              </li>
              <li>
                <strong>Born on 31 December 1988 or earlier (General)?</strong> You are <strong>too old</strong> (over
                37 on 1 January 2026).
              </li>
            </ul>
            <div className={TABLE}>
              <table className="w-full min-w-[460px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Extra age limit by category (Punjab domicile rules apply)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Maximum age on 1 Jan 2026</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, max]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold`}>{max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Fees */}
          <section id="fee" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              How Much Is the PSPCL Clerk Fee?
            </h2>
            <p className={P}>
              PSPCL charges <strong>₹1,416</strong> for most applicants and <strong>₹885</strong> for SC and PwD
              applicants (both include 18% GST). Any extra bank charges are paid by you:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">PSPCL Clerk fee amounts including GST</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Base fee</th>
                    <th scope="col" className={TH}>18% GST</th>
                    <th scope="col" className={TH}>You pay</th>
                    <th scope="col" className={TH}>Refundable?</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, base, gst, total, ref]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={TD}>{base}</td>
                      <td className={TD}>{gst}</td>
                      <td className={`${TD} font-semibold`}>{total}</td>
                      <td className={TD}>{ref}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={UL}>
              <li>
                Pay <strong>online only</strong> through the <strong>SBI Payment Gateway</strong> using Net Banking,
                Debit Card, or Credit Card.
              </li>
              <li>
                <strong>UPI / Google Pay / PhonePe are not listed</strong> in the PDF, so keep a card or net banking
                ready.
              </li>
              <li>If you apply twice, fees paid on the first form cannot move to the second form.</li>
            </ul>
          </section>

          {/* 5. Who Can Apply */}
          <section id="who-can-apply" className={CARD} aria-labelledby="apply-elig-title">
            <h2 id="apply-elig-title" className={H2}>
              Who Can Apply? (Simple 3-Check Rule)
            </h2>
            <p className={P}>
              You qualify for PSPCL Clerk if you have <strong>all three</strong> of these by{' '}
              <strong>31 January 2027</strong>:
            </p>
            <ol className={OL}>
              <li>
                <strong>A Bachelor’s Degree</strong> in any subject from a recognized university. Final-year students
                can write <code>RESULT AWAITED</code> if their final result is declared by 31 January 2027.
              </li>
              <li>
                <strong>Computer knowledge:</strong> a 120-hour PC/IT/DTP course (Govt.-recognized or ISO 9001
                institute) OR a DOEACC ‘O’ level certificate. You do <strong>not</strong> need this certificate if you
                hold a Computer/IT degree or studied a computer subject in even one semester.
              </li>
              <li>
                <strong>10th-level (Matric) Punjabi</strong> passed. Candidates from outside Punjab must also have
                passed Punjabi, and they can apply under <strong>General (171 posts)</strong> only.
              </li>
            </ol>
            <p className={P}>
              <strong>EWS certificate rule:</strong> If you apply under EWS (Punjab domicile, family income below ₹8
              lakh/year), your certificate must show income for <strong>2025–26</strong> and be valid for{' '}
              <strong>2026–27</strong>. Apply right away if you do not have it yet.
            </p>
          </section>

          {/* 6. 4 Mistakes */}
          <section id="mistakes" className={CARD} aria-labelledby="mistakes-title">
            <h2 id="mistakes-title" className={H2}>
              4 Mistakes That Can Reject Your Form
            </h2>
            <ol className={OL}>
              <li>
                <strong>Clicking Submit with a spelling error:</strong> PSPCL gives <strong>no edit window</strong>{' '}
                after Submit. Always check everything using <strong>Save Draft</strong> and{' '}
                <strong>Save and Preview</strong> first.
              </li>
              <li>
                <strong>Picking the wrong category:</strong> You can never change your category later. A wrong category
                gets rejected without notice.
              </li>
              <li>
                <strong>Forgetting to upload the Sports certificate:</strong> Sportsperson candidates must upload the{' '}
                <strong>Director Sports, Punjab</strong> Gradation Certificate online while applying. PSPCL will not
                accept it later offline.
              </li>
              <li>
                <strong>Waiting for an email copy:</strong> PSPCL does <strong>not</strong> email your submitted form.
                Check that Fee Status says paid, then save and print the form and receipt yourself.
              </li>
            </ol>
          </section>

          {/* 7. How to Apply */}
          <section id="how-to-apply" className={CARD} aria-labelledby="steps-title">
            <h2 id="steps-title" className={H2}>
              How to Apply Online in 4 Easy Steps (English Only)
            </h2>
            <ol className={OL}>
              <li>
                <strong>Register on <Out href={PDF_META.portalUrl}>www.pspcl.in</Out>:</strong> Click Recruitment →
                Recruitment of Clerks (CRA 319/2026) → <strong>NEW REGISTRATION</strong>, then verify both your email
                and mobile OTPs.
              </li>
              <li>
                <strong>Upload photo &amp; signature:</strong> Both must be JPG/JPEG. <strong>Photo:</strong> 150×200
                px, 20–50 KB (recent colour). <strong>Signature:</strong> 140×60 px, 10–20 KB (black ink on white paper,
                signed by you). Upload your Sports certificate too if claiming Sports quota.
              </li>
              <li>
                <strong>Check and click Submit:</strong> Fill everything in English, inspect every box in Save and
                Preview, tick the declaration, and click <strong>SUBMIT</strong>. Write down the Registration Number
                sent by SMS.
              </li>
              <li>
                <strong>Pay and print:</strong> Click <strong>Pay Fee</strong> (SBI Payment Gateway), save your
                payment receipt, log back in to confirm Fee Status says <strong>paid</strong>, and print your final
                form.
              </li>
            </ol>
            <p className={P}>
              <strong>Need help?</strong> Email{' '}
              <a href={`mailto:${PDF_META.helpdeskEmail}`} className={A}>
                {PDF_META.helpdeskEmail}
              </a>{' '}
              with your Registration Number, or visit the Recruitment Office at PSEB Head Office, The Mall, Patiala.
              (Also check the live upload screen carefully — one line on page 19 of the PDF contains a printing typo:{' '}
              <code>and (EC in PDF format</code>.)
            </p>
          </section>

          {/* 8. 450 Vacancies Breakdown */}
          <section id="vacancies" className={CARD} aria-labelledby="vacancies-title">
            <h2 id="vacancies-title" className={H2}>
              PSPCL Clerk 450 Vacancies by Category
            </h2>
            <p className={P}>
              Out of <strong>450 total posts</strong> (439 new + 11 backlog), <strong>159 posts</strong> are reserved
              for Punjab women and <strong>171 posts</strong> sit in General (open to all states if you passed 10th
              Punjabi). Expand the table below to check your exact group:
            </p>
            <details className="mt-4 rounded-xl border border-gray-200 bg-gray-50 px-4">
              <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">
                Show all 17 category rows (450 posts total)
              </summary>
              <div className="pb-4 overflow-x-auto">
                <table className="w-full min-w-[540px] text-sm bg-white rounded-lg border border-gray-200">
                  <caption className="sr-only">Category-wise breakup of 450 PSPCL Clerk posts</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={TH}>Category</th>
                      <th scope="col" className={TH}>Backlog</th>
                      <th scope="col" className={TH}>New</th>
                      <th scope="col" className={TH}>Total</th>
                      <th scope="col" className={TH}>Women</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VACANCY_ROWS.map(([cat, back, nw, tot, wm], i) => {
                      const isTotal = i === VACANCY_ROWS.length - 1;
                      return (
                        <tr key={cat} className={isTotal ? 'bg-slate-50 font-semibold' : ''}>
                          <th scope="row" className={`${TD} text-left ${isTotal ? 'font-bold' : 'font-semibold'}`}>
                            {cat}
                          </th>
                          <td className={TD}>{back}</td>
                          <td className={TD}>{nw}</td>
                          <td className={TD}>{tot}</td>
                          <td className={TD}>{wm}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          {/* 9. After Applying + What's Missing */}
          <section id="after" className={CARD} aria-labelledby="after-title">
            <h2 id="after-title" className={H2}>
              What Happens After You Apply (Exam, Pay &amp; Joining)
            </h2>
            <ul className={UL}>
              <li>
                <strong>Online test (2 parts, 3 hours total):</strong> Part-I has <strong>50 Punjabi MCQs</strong> (25
                to pass, <strong>no negative marking</strong>). Part-II has <strong>100 MCQs</strong> (1 mark each,{' '}
                <strong>−0.25 wrong answer</strong>, bilingual English/Punjabi). Pass marks in Part-II: 45% General, 35%
                Reserve. Older candidate ranks higher if marks tie.
              </li>
              <li>
                <strong>Admit card:</strong> First copy (without exam city) comes <strong>1–2 weeks</strong> before the
                exam. Final copy (with centre) comes at least <strong>3 days</strong> before the exam.
              </li>
              <li>
                <strong>Document checking:</strong> Bring originals plus 1 self-attested photocopy (originals come back
                the same day). Missing your first date gives 1 final chance; nobody can go in your place.
              </li>
              <li>
                <strong>Joining &amp; salary:</strong> Selected Clerks get <strong>21 days</strong> to join (plus 1
                final notice of up to 21 more days), earn <strong>₹19,900/month</strong> minimum admissible pay during
                3-year probation (no DA/increments), and must pass <strong>30 w.p.m. typing</strong> in English and
                Punjabi during probation.
              </li>
            </ul>

            <div className={`${TABLE} mt-5`}>
              <table className="w-full min-w-[460px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Part-II subjects (100 questions total)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Subject</th>
                    <th scope="col" className={TH}>Questions</th>
                  </tr>
                </thead>
                <tbody>
                  {PART_TWO_SUBJECTS.map(([sub, qs]) => (
                    <tr key={sub}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{sub}</th>
                      <td className={TD}>{qs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>Details Not Printed in the 30-Page PSPCL PDF</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Items missing from the PSPCL Clerk PDF</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Detail</th>
                    <th scope="col" className={TH}>What to know</th>
                  </tr>
                </thead>
                <tbody>
                  {NOT_IN_PDF.map(([detail, note]) => (
                    <tr key={detail}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{detail}</th>
                      <td className={TD}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Any updates or date changes will appear only on <Out href={PDF_META.portalUrl}>www.pspcl.in</Out>. Legal
              disputes are handled by Local Courts at Patiala only.
            </p>
          </section>

          {/* 10. Quick Yes / No FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              PSPCL Clerk 2026 Quick Yes / No FAQs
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
                label: `PSPCL ${PDF_META.craNo} official website (30-page Clerk notice PDF)`,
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
                text: 'Rewritten in clear plain English using simple Q&A and tables so every date, fee, and rule is easy to follow. All facts match the 30-page official CRA 319/2026 PDF.',
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
