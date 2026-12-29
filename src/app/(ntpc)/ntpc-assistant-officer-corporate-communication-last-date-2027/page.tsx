// NTPC Limited Assistant Officer (Corporate Communication) E0 Grade — Advt. No. 20/26 Plain-English Last Date page.
// Built with EAV (noun-label tables) + EPV/SPO (simple action sentences) from the 1-page official print PDF (250 DPI).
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
  MYTHS_ROWS,
  NOT_IN_PDF,
  PDF_META,
  WINDOW_ROWS,
} from './content';

const ID = 'ntpc-ao-corp-comm-20-26';
const PATH = '/ntpc-assistant-officer-corporate-communication-last-date-2027/';
const H1 = 'NTPC Assistant Officer (Corp. Comm.) Last Date 2027: 12 Jan, 6 PM';
const TITLE = 'NTPC Assistant Officer Corp. Comm. Last Date 2027: 12 Jan, 6 PM';
const DESCRIPTION =
  'NTPC Assistant Officer (Corp. Comm.) Advt. No. 20/26 (20 posts) opened 29 Dec 2026 and closes 12 Jan 2027 at 6:00 PM — not midnight. Plain-English guide to fees (₹500 / ₹0), SBI holiday, 8 uploads, and steps.';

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
    : s.includes('FALSE')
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
        data-names="NTPC|NTPC Limited|Advt. No. 20/26|20/26|Corporate Communication|E0 Grade|IDA|careers.ntpc.co.in|Swavalamban|UDID|SKT|EAT|CAG Branch"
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
          factsLabel="NTPC 20/26 quick facts"
          facts={[
            { label: 'Company', value: 'NTPC Limited (Govt. of India Enterprise)' },
            { label: 'Post & grade', value: 'Assistant Officer (Corporate Communication), E0 Grade' },
            { label: 'Notice number', value: PDF_META.advtNo },
            { label: 'Total posts', value: '20 (UR 10, EWS 1, OBC 5, SC 3, ST 1; PwBD per rules)' },
            { label: 'Form opens', value: '29 December 2026 (Tuesday)' },
            { label: 'Last date & time', value: <strong>12 January 2027, 6:00 PM (Tuesday — not midnight)</strong> },
            { label: 'Opening time / zone', value: 'Not written in PDF — read 6:00 PM as IST' },
            { label: 'Total days open', value: '15 days (11 weekdays + 4 weekend days)' },
            { label: 'Age & degree date', value: '12 January 2027 (same as closing date)' },
            { label: 'Application fee', value: '₹500 (Gen/EWS/OBC) · ₹0 (SC/ST/PwBD/XSM/All Women)' },
          ]}
          listTitle="Finish these 4 checks before 6:00 PM on 12 Jan 2027"
          listItems={[
            <>Confirm Indian citizenship, age (≤29 yrs General/EWS on <strong>12 January 2027</strong>), and full-time UG + 2-year PG (60% marks; 55% SC/ST/PwBD).</>,
            <>Scan all <strong>8 document groups</strong> first — including your university CGPA-to-% formula (UG &amp; PG) and FY 2026–27 OBC-NCL / EWS or UDID certificate.</>,
            <>Pay ₹500 online (Net Banking / Card) — or deposit at SBI early before the <strong>9–10 Jan weekend closure</strong> and type your Journal No. &amp; Branch Code before 6 PM.</>,
            <>Submit on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>, save your downloaded application slip, and send nothing by post.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                NTPC 20/26 key dates ({PDF_META.checkedDisplay})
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
                  <th scope="row" className="p-2 border-b text-left font-normal">NTPC form opens</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b">29 Dec 2026 (Tue)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">SBI 2nd Sat bank holiday</th>
                  <td className="p-2 border-b"><StatusBadge status="CLOSED" /></td>
                  <td className="p-2 border-b">9–10 Jan 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Form, fee &amp; 8 scans close</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">12 Jan 2027, 6 PM</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Written test &amp; interview</th>
                  <td className="p-2"><StatusBadge status="TBA" /></td>
                  <td className="p-2">Not yet announced</td>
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
              heading="Time Left to Apply for NTPC 20/26 (Closes 12 January 2027 at 6:00 PM)"
            />
          </div>

          {/* 1. 6:00 PM Closing Deadline */}
          <section id="closing-time" className={CARD} aria-labelledby="closing-title">
            <h2 id="closing-title" className={H2}>
              NTPC 20/26 Closing Time: 6:00 PM, Not Midnight
            </h2>
            <p className={P}>
              <strong>Tuesday, 12 January 2027, at 6:00 PM</strong> is the last date and time to apply online at{' '}
              <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>. That is <strong>6 hours before midnight</strong>,
              so do not wait until 10:00 PM or 11:00 PM.
            </p>
            <p className={P}>NTPC puts every task on this one deadline:</p>
            <ul className={UL}>
              <li>Fill and submit your online form.</li>
              <li>
                Pay <strong>₹500</strong> online — or deposit at SBI and <strong>type your Journal Number and Branch
                Code</strong> into the form.
              </li>
              <li>Upload <strong>all 8 document groups</strong>.</li>
              <li>Meet the <strong>age limit</strong> and <strong>final degree result date</strong>.</li>
            </ul>
            <p className={P}>
              <strong>No extensions yet:</strong> As of {PDF_META.checkedDisplay}, NTPC has issued no extension. Any
              change will appear only on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>.
            </p>
          </section>

          {/* 2. 15-Day Window & 2nd Saturday SBI Warning */}
          <section id="window" className={CARD} aria-labelledby="window-title">
            <h2 id="window-title" className={H2}>
              15-Day NTPC Window &amp; SBI Banking Days
            </h2>
            <p className={P}>
              You get <strong>15 calendar days</strong> from 29 December 2026 to 12 January 2027 (11 weekdays and 4
              weekend days):
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Key calendar dates inside the 15-day NTPC 20/26 window</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Check</th>
                    <th scope="col" className={TH}>Date / Count</th>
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
              <p className="font-bold">Offline SBI watch-out: 9 January is a 2nd Saturday bank holiday</p>
              <p className="mt-1 leading-relaxed">
                SBI branches are closed on <strong>Saturday, 9 January 2027</strong> (2nd Saturday) and{' '}
                <strong>Sunday, 10 January 2027</strong>. If you plan to pay at a branch instead of online, finish by{' '}
                <strong>Friday, 8 January</strong> or <strong>Monday, 11 January</strong> — do not gamble on Tuesday
                morning.
              </p>
            </div>
          </section>

          {/* 3. Fee & 2 Ways to Pay */}
          <section id="fee" className={CARD} aria-labelledby="fee-title">
            <h2 id="fee-title" className={H2}>
              NTPC 20/26 Fee (₹500) &amp; Two Ways to Pay
            </h2>
            <p className={P}>
              <strong>General, EWS, and OBC candidates pay ₹500</strong> (non-refundable).{' '}
              <strong>SC, ST, PwBD, Ex-Servicemen, and all women pay ₹0.</strong>
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[460px] text-sm">
                <caption className="sr-only">NTPC Advt. No. 20/26 fee by category</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Fee</th>
                    <th scope="col" className={TH}>Refundable?</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_ROWS.map(([cat, fee, ref]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold`}>{fee}</td>
                      <td className={TD}>{ref}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ol className={OL}>
              <li>
                <strong>Online (easiest):</strong> Pay with <strong>Net Banking, Debit Card, or Credit Card</strong>{' '}
                inside the form. (UPI / Google Pay / PhonePe are <strong>not</strong> listed in the PDF.)
              </li>
              <li>
                <strong>Offline SBI branch:</strong> Print the portal’s <strong>pay-in-slip</strong>, deposit ₹500 into{' '}
                <strong>SBI A/C No. 30987919993 (CAG Branch, New Delhi — Code 09996)</strong>, collect your{' '}
                <strong>Journal Number and Branch Code</strong>, and type both into your online form{' '}
                <strong>before 6:00 PM on 12 January 2027</strong>. NTPC is not responsible if money goes to the wrong
                account.
              </li>
            </ol>
          </section>

          {/* 4. All 8 Documents */}
          <section id="documents" className={CARD} aria-labelledby="documents-title">
            <h2 id="documents-title" className={H2}>
              All 8 Document Groups to Upload Before 6:00 PM
            </h2>
            <p className={P}>
              Upload <strong>all 8 document groups online while applying</strong>. Incomplete uploads can be rejected.{' '}
              <strong>Do not send any paper copy by post.</strong>
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="sr-only">Eight mandatory upload groups for NTPC Advt. No. 20/26</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>#</th>
                    <th scope="col" className={TH}>Document to upload</th>
                    <th scope="col" className={TH}>Simple rule</th>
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
          </section>

          {/* 5. Who Can Apply (3-Check Rule + Age Examples) */}
          <section id="eligibility" className={CARD} aria-labelledby="eligibility-title">
            <h2 id="eligibility-title" className={H2}>
              NTPC 20/26 Eligibility: 3 Checks on 12 January 2027
            </h2>
            <p className={P}>
              NTPC checks your age, degrees, and final marks on <strong>12 January 2027</strong> — the same day the form
              closes. There is no relaxation on this date:
            </p>
            <ol className={OL}>
              <li><strong>Indian citizen only.</strong></li>
              <li>
                <strong>Degrees (full-time, approved in India):</strong> Bachelor’s in any subject (60%+) plus a 2-year
                PG Degree or PG Diploma in Corporate Comm., Mass Comm., Media Mgmt., Journalism, Advertising &amp;
                Comm., or PR (60%+). <strong>SC, ST, and PwBD get 55%</strong> where a seat is listed.
              </li>
              <li>
                <strong>Age on 12 January 2027:</strong> Maximum <strong>29 years</strong> (General/EWS). No minimum
                age is printed.
                <ul className="mt-2 space-y-1 list-disc pl-5">
                  <li>
                    <strong>Born on 12 Jan 1998?</strong> Eligible (29 years).
                  </li>
                  <li>
                    <strong>Born on 11 Jan 1998 (General/EWS)?</strong> Too old (over 29).
                  </li>
                </ul>
              </li>
            </ol>
            <div className={TABLE}>
              <table className="w-full min-w-[500px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Maximum age on 12 January 2027 (birth dates worked out from the 29-year rule; PDF prints no DOB table)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category</th>
                    <th scope="col" className={TH}>Max age</th>
                    <th scope="col" className={TH}>Eligible birth date</th>
                  </tr>
                </thead>
                <tbody>
                  {AGE_ROWS.map(([cat, max, dob]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>{cat}</th>
                      <td className={`${TD} font-semibold`}>{max}</td>
                      <td className={TD}>{dob}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Vacancies (20 total, E0 Grade, ₹30,000–₹1,20,000/month): UR 10, EWS 1, OBC 5, SC 3, ST 1 (PwBD per Govt.
              guidelines). Ex-Servicemen get relaxation per Govt. rules.
            </p>
          </section>

          {/* 6. 4 Mistakes */}
          <section id="mistakes" className={CARD} aria-labelledby="mistakes-title">
            <h2 id="mistakes-title" className={H2}>
              4 NTPC Mistakes That Can Cancel Your Form
            </h2>
            <ol className={OL}>
              <li>
                <strong>Waiting past 6:00 PM on 12 January:</strong> The portal closes at 6 PM, not midnight.
              </li>
              <li>
                <strong>Skipping the CGPA conversion formula:</strong> If your degree uses GPA/CGPA, upload the
                university’s official formula while applying.
              </li>
              <li>
                <strong>Paying offline without typing the Journal Number:</strong> A bank deposit alone does not finish
                your form.
              </li>
              <li>
                <strong>Picking the wrong category or test centre:</strong> Neither can be changed after you submit.
              </li>
            </ol>
          </section>

          {/* 7. How to Apply in 4 Easy Steps */}
          <section id="how-to-apply" className={CARD} aria-labelledby="steps-title">
            <h2 id="steps-title" className={H2}>
              How to Apply for NTPC 20/26 in 4 Easy Steps
            </h2>
            <ol className={OL}>
              <li>
                <strong>Check first:</strong> Confirm your age, 60%/55% marks, and medical rules on{' '}
                <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out> before paying.
              </li>
              <li>
                <strong>Scan all 8 document groups:</strong> Make sure your name and birth date match across Class 10,
                PAN, and Aadhar.
              </li>
              <li>
                <strong>Fill &amp; pay on <Out href={PDF_META.portalUrl}>careers.ntpc.co.in</Out>:</strong> Choose your
                category and test centre carefully, agree to the terms, and pay <strong>₹500</strong> online (or finish
                your SBI slip entry before 6 PM).
              </li>
              <li>
                <strong>Save your application slip:</strong> Download the slip with your unique application number and
                keep it safe. Send nothing by post.
              </li>
            </ol>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              After closing, NTPC may hold an online test (SKT + EAT, 85% weight) and interview (15% weight). Legal
              disputes are handled by courts in Delhi only, and the English notice prevails.
            </p>
          </section>

          {/* 8. Not Printed in the PDF */}
          <section id="not-printed" className={CARD} aria-labelledby="not-printed-title">
            <h2 id="not-printed-title" className={H2}>
              What Is Not Printed in the 1-Page NTPC Sheet
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[520px] text-sm">
                <caption className="sr-only">Details omitted from the 1-page NTPC Advt. No. 20/26 PDF</caption>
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
          </section>

          {/* 9. Myths vs Facts */}
          <section id="myths" className={CARD} aria-labelledby="myths-title">
            <h2 id="myths-title" className={H2}>
              NTPC 20/26 Myths vs Official Facts
            </h2>
            <div className={TABLE}>
              <table className="w-full min-w-[540px] text-sm">
                <caption className="sr-only">Common NTPC Advt. No. 20/26 myths corrected</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Common belief</th>
                    <th scope="col" className={TH}>Verdict</th>
                    <th scope="col" className={TH}>Actual rule</th>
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

          {/* 10. Quick Yes / No FAQs */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              NTPC 20/26 Quick Yes / No Questions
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
                text: 'Rewritten in plain English with clear Q&A, simple tables, and the 9 January 2027 (2nd Saturday) SBI branch-closure warning. All facts verified visually from the official 1-page Advt. No. 20/26 PDF.',
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId={ID} />
    </>
  );
}
