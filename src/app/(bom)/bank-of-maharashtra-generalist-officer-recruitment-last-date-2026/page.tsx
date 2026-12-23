// Bank of Maharashtra, Generalist Officer in Scale II, Project 2026-27 (Phase II): notice AX1/HRM/Generalist Officer/
// Phase II/2026-27 dated 15.12.2026. Online form and fee 16.12.2026 to 31.12.2026 (no hour printed); age, degree and
// experience counted on 31.10.2026. Layout: breadcrumb, hero band (H1, lead), dates, countdown, menu, then sections.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_POSTS, CHANGED, DOCS, FAQ, SEATS, Y2025 } from './content';

const ID = 'bom-generalist-officer-scale2-2026-27';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = Object.values(SEATS).reduce((a, b) => a + b, 0);
const WINDOW = daysBetween(R.start, R.end) + 1;
const WINDOW_2025 = daysBetween(Y2025.opens, Y2025.closes) + 1;
const CUT_TO_CLOSE = daysBetween(R.eligibilityOn!, R.end);
const CUT_TO_CLOSE_2025 = daysBetween(Y2025.cutoff, Y2025.closes);
const TO_EXAM = daysBetween(Y2025.closes, Y2025.exam);
const TO_RESULT = daysBetween(Y2025.closes, Y2025.result);
const TO_LIST = daysBetween(Y2025.closes, Y2025.selected);
const CALLED = Y2025.firstCall + Y2025.extraCall;

const H1 = 'Bank of Maharashtra Generalist Officer Recruitment Last Date 2026';
const TITLE = `Bank of Maharashtra Generalist Officer Last Date 2026`;
const DESCRIPTION = `The Bank of Maharashtra Generalist Officer recruitment last date is ${formatDate(R.end)}. The form opens on ${formatDate(R.start)}, with no closing hour printed. Age, degree and 3 years' bank experience count on ${formatDate(R.eligibilityOn!)}.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed max-w-[72ch]';
const TH = 'p-2 border-b text-left font-semibold';
const TD = 'p-2 border-b align-top';

function Figure({
  src,
  w,
  h,
  alt,
  children,
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="mt-5">
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <a href={src} target="_blank" rel="noopener noreferrer" className="block min-w-[560px] sm:min-w-0">
          <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
        </a>
      </div>
      <span data-shared="hint" className="block mt-1 text-xs text-gray-500 sm:hidden">
        Swipe sideways or tap to open full size.
      </span>
      <figcaption className="mt-2 text-sm text-gray-700 leading-relaxed">{children}</figcaption>
    </figure>
  );
}

export default function BankOfMaharashtraGeneralistOfficerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bank of Maharashtra Generalist Officer Recruitment Last Date 2026: Countdown and 31 October Age Check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 31 December 2026, the last date for the Scale II online form and fee',
      'Age check on the 31 October 2026 cut-off, with each category limit from table E',
      'Timeline of the August 2025 Scale II drive (test, result, interviews, selection) beside this one',
      'Rules that changed since the August 2025 notice, and lines in the notice that do not match',
    ],
  };

  return (
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="Bank of Maharashtra|BoM|Mahabank|Generalist Officer|Generalist Officers|Scale II|बैंक ऑफ महाराष्ट्र"
        className="pb-6"
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'Bank of Maharashtra Generalist Officer last date', url: PATH },
          ]}
          h1={H1}
          centerpieceText="Bank of Maharashtra opens applications for 500 Generalist Officer Scale II seats (AX1/HRM/Generalist Officer/Phase II/2026-27) from 16 December through Thursday, 31 December 2026, with no closing hour printed. Fees including 18% GST total ₹1,180 for UR/EWS/OBC and ₹118 for SC/ST/PwBD. Age (22–35), graduation and three years of permanent bank officer service are checked on 31 October 2026."
          figureMedia={
            <a
              href="/images/how-to-check/bom-generalist-officer-2025-vs-2026-timeline.png"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Image
                src="/images/how-to-check/bom-generalist-officer-2025-vs-2026-timeline.png"
                width={800}
                height={360}
                priority
                alt="Timeline: August 2025 drive with cut-off 31 Jul, form 13 to 30 Aug, exam 12 Oct, result 21 Nov, interviews 27 Nov to 3 Dec, 420 selected on 26 Dec; December 2026 drive with cut-off 31 Oct, form 16 to 31 Dec, exam date not announced"
                className="w-full h-auto"
              />
            </a>
          }
          figureCaption={`August 2025 vs December 2026 Scale II drives: both share a 500-seat split, while the 2026 eligibility cut-off (31 October) sits ${CUT_TO_CLOSE} days before the 31 December close.`}
          factsLabel="Scale II Phase II (2026-27) at a glance"
          facts={[
            { label: 'Online form & fee', value: `${formatDate(R.start)} to ${formatDate(R.end)} (no hour)` },
            { label: 'Last date', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}`}</strong> },
            { label: 'Eligibility cut-off', value: `${weekday(R.eligibilityOn!)}, ${formatDate(R.eligibilityOn!)}` },
            { label: 'Vacancies', value: `${TOTAL} (SC ${SEATS.SC}, ST ${SEATS.ST}, OBC ${SEATS.OBC}, EWS ${SEATS.EWS}, UR ${SEATS.UR})` },
            { label: 'Payment modes', value: 'Cards & net banking only (no refund, clause 9)' },
            { label: 'Exam & interview', value: 'Will be informed separately' },
          ]}
          listTitle="Ready your files before 16–31 December"
          listItems={[
            <>Check that your degree result and 3 years of permanent bank officer service finished on or before 31 October 2026.</>,
            <>Scan photo, signature, left thumb print and the clause Q.4 handwritten declaration (non-capitals, English).</>,
            <>Keep a webcam or QR-linked phone ready for the section T live photo capture plus document PDFs.</>,
            <>Review every field carefully — clause R.4 freezes edits after clicking COMPLETE REGISTRATION.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                Phase II Scale II fees (incl. 18% GST) &amp; 2025 pace
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Category / step</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Amount / days</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">UR, EWS, OBC (Rs 1,000 + GST)</th>
                  <td className="p-2 border-b font-semibold">Rs 1,180 (non-refundable)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">SC, ST, PwBD (Rs 100 + GST)</th>
                  <td className="p-2 border-b font-semibold">Rs 118 (non-refundable)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">2025 close → online exam</th>
                  <td className="p-2 border-b">{`${TO_EXAM} days`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">2025 close → selection list</th>
                  <td className="p-2">{`${TO_LIST} days (${Y2025.selectedCount} picked)`}</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="Jump to a part of this Scale II guide"
          jumpLinks={[
            { id: 'cut-off', label: '31 Oct cut-off' },
            { id: 'certificates', label: 'Certificate dates' },
            { id: 'form', label: 'Form & uploads' },
            { id: 'history', label: '2025 vs 2026' },
            { id: 'slips', label: 'Notice clashes' },
            { id: 'check', label: 'Site link check' },
            { id: 'faq', label: 'FAQ' },
          ]}
          checkedLine={
            <>
              {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, 10:45 AM IST by `}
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
              label="Bank of Maharashtra Generalist Officer Scale II"
              heading="Bank of Maharashtra Generalist Officer last date countdown: days until 31 December"
            />
          </div>

          <section id="cut-off" className={CARD} aria-labelledby="cut-off-title">
          <h2 id="cut-off-title" className={H2}>
            31 October 2026 decides your age, degree and experience
          </h2>
          <p className={P}>
            {`Note C.4 fixes ${formatDate(R.eligibilityOn!)} as the cut-off. Count back ${CUT_TO_CLOSE} days from the Bank of Maharashtra Generalist Officer recruitment last date and you land on it. A degree result or a year of service that arrives in November is too late.`}
          </p>
          <ul className={UL}>
            <li>Age: at least 22 and at most 35 on 31 October, plus any relaxation for your category.</li>
            <li>
              Degree: any bachelor&apos;s degree, or CA. The result must be declared on or before 31 October (list N,
              item 6).
            </li>
            <li>Experience: 3 years as an officer in a scheduled public or private sector bank, after your degree.</li>
            <li>Only full-time, permanent work counts. Contract work does not, and a gap in service can cancel you.</li>
          </ul>
          <p className={P}>Use the tool below to see your age on 31 October 2026.</p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="notice page 1 (table B) and page 4 (table E)"
              reading="Table B says 'Minimum 22 years and Maximum 35 years'. We count completed years on 31.10.2026. Table E adds 3 years (OBC), 5 (SC/ST) and 10, 13 or 15 for PwBD."
              note="Ex-servicemen commissioned officers and people affected by the 1984 riots get 5 extra years each (table E, rows 4 and 5). They are not in the drop-down."
            />
          </div>
        </section>

        <section id="certificates" className={CARD} aria-labelledby="certificates-title">
          <h2 id="certificates-title" className={H2}>
            Certificate dates and the six-month rule for officers leaving the forces
          </h2>
          <p className={P}>Three more rules in the notice hang on a date. You show these papers at the interview.</p>
          <ul className={UL}>
            <li>
              OBC (non-creamy layer) certificate: issued between 1 April 2026 and the day of your interview (list N,
              item 10).
            </li>
            <li>EWS income and asset certificate: for the financial year 2025-26, valid for 2026-27 (item 8).</li>
            <li>
              Short service and emergency commissioned officers: your assignment may still be running. It must end
              within six months of the last date, so by 30 June 2027 (table E, row 4).
            </li>
          </ul>
        </section>

        <section id="form" className={CARD} aria-labelledby="form-title">
          <h2 id="form-title" className={H2}>
            Finishing the form before 31 December: no edits after COMPLETE REGISTRATION
          </h2>
          <p className={P}>
            Section R of the notice explains the form. Clause R.4 says nothing can be changed once you click{' '}
            <strong>COMPLETE REGISTRATION</strong>. So keep these ready before you start:
          </p>
          <ul className={UL}>
            <li>A photo, signature and left thumb impression, all scanned.</li>
            <li>A handwritten declaration in English, not in capital letters. The text is printed in clause Q.4.</li>
            <li>
              A webcam or a phone: section T wants a live photo as well, clicked in the form or through a QR code.
            </li>
            <li>PDFs of your ID, birth proof, mark sheets, degree and experience certificates (section S).</li>
          </ul>
          <p className={P}>
            The bank keeps only your last complete form if you register twice (clause Y.5). If a payment fails, clause
            12(d) asks you to register again. Leave time for that before 31 December.
          </p>
        </section>

        <section id="history" className={CARD} aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            The August 2025 drive had the same 500 seats
          </h2>
          <p className={P}>
            {`The bank's last Scale II call was notice ${Y2025.ref}, dated 13 August 2025. In 2025 the Bank of Maharashtra Generalist Officer recruitment last date was ${formatDate(Y2025.closes)}. Its seat split, ${SEATS.SC} SC, ${SEATS.ST} ST, ${SEATS.OBC} OBC, ${SEATS.EWS} EWS and ${SEATS.UR} UR, is the same as now.`}
          </p>
          <p className={P}>
            The timeline at the top of this page puts both drives on one scale, starting at each cut-off date. It shows
            how long the 2025 steps took after the form closed: the test came {TO_EXAM} days after closing, the result{' '}
            {TO_RESULT} days after, and the selection list {TO_LIST} days after.
          </p>
          <ul className={UL}>
            <li>
              {`Marks were published for ${Y2025.marksListed.toLocaleString('en-IN')} candidates. ${Y2025.firstCall} were called for interview on 21 November, and ${Y2025.extraCall} more three days later: ${CALLED.toLocaleString('en-IN')} in all.`}
            </li>
            <li>{`${Y2025.selectedCount} were provisionally selected against the ${TOTAL} seats.`}</li>
            <li>{`The form was open ${WINDOW_2025} days then, counting both ends. This time it is open ${WINDOW} days.`}</li>
            <li>
              {`The cut-off sat ${CUT_TO_CLOSE_2025} days before closing in 2025. This time the gap is ${CUT_TO_CLOSE} days.`}
            </li>
          </ul>
          <p className={P}>
            Sources:{' '}
            <a href={DOCS.notice2025} target="_blank" rel="noopener noreferrer" className={A}>
              2025 notice
            </a>
            ,{' '}
            <a href={DOCS.result2025} target="_blank" rel="noopener noreferrer" className={A}>
              test result
            </a>
            ,{' '}
            <a href={DOCS.extra2025} target="_blank" rel="noopener noreferrer" className={A}>
              extra interview list
            </a>{' '}
            and{' '}
            <a href={DOCS.selected2025} target="_blank" rel="noopener noreferrer" className={A}>
              selection list
            </a>
            . This is a record of 2025, not a timetable for 2026.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <caption className="caption-top text-left text-sm text-gray-700 pb-2">
                Rules that changed between the August 2025 and December 2026 notices
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={TH}>
                    Rule
                  </th>
                  <th scope="col" className={TH}>
                    2025 notice
                  </th>
                  <th scope="col" className={TH}>
                    2026 notice
                  </th>
                </tr>
              </thead>
              <tbody>
                {CHANGED.map((c) => (
                  <tr key={c.what}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      {c.what}
                    </th>
                    <td className={TD}>{c.then}</td>
                    <td className={TD}>{c.now}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="slips" className={CARD} aria-labelledby="slips-title">
          <h2 id="slips-title" className={H2}>
            Lines in the 2026 notice that clash
          </h2>
          <ul className={UL}>
            <li>
              Note C.17 still says 59.99% will be treated as less than 60%. Yet table B no longer sets a 60% minimum.
              The rule looks left over from 2025.
            </li>
            <li>
              The scribe rules in section P speak of a &quot;Preliminary and Main&quot; exam. Section L describes only
              one online test of 150 questions.
            </li>
            <li>
              Section Z says news will come on www.bankofmaharashtra.in. Every other line uses
              bankofmaharashtra.bank.in.
            </li>
            <li>
              Clause Y.17 says the experience cut-off &quot;will be given in this notification&quot;. It is given
              earlier, as 31.10.2026, in note C.4 and clause Y.2.
            </li>
          </ul>
        </section>

        <section id="check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Where the application link will appear on the bank&apos;s site
          </h2>
          <p className={P}>
            {`At 10:45 AM IST on ${formatDate(R.checkedOn)}, the Current Openings page listed "Recruitment of Generalist Officers in Scale II - Project 2026-27" at the top. Under it sat one link, "Recruitment Notification", tagged NEW. There was no application link yet.`}
          </p>
          <p className={P}>
            Clause R.1 says the &quot;Application Link&quot; will appear under that same heading. The bank posts changes
            inside each drive&apos;s own list. For example, its{' '}
            <a href={DOCS.centre2022} target="_blank" rel="noopener noreferrer" className={A}>
              19.12.2022 corrigendum
            </a>{' '}
            (an extra exam centre) sits in the 2023-24 list. None of the Scale II drives there shows a moved last date.
          </p>
          <ol className="mt-3 space-y-1.5 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>Open bankofmaharashtra.bank.in/current-openings. Close the cookie box with its ✕.</li>
            <li>Find the heading for Generalist Officers in Scale II, Project 2026-27.</li>
            <li>From 16 December, look for &quot;Application Link&quot; under it, next to the notice.</li>
            <li>Open the notice and go to page 14 for the dates table.</li>
          </ol>
          <p className={P}>Picture 1 shows the heading and its single notice link on 15 December.</p>
          <Figure
            src="/images/how-to-check/bom-generalist-officer-2026-27-listing.jpg"
            w={420}
            h={212}
            alt="Bank of Maharashtra Current Openings: heading 'Recruitment of Generalist Officers in Scale II - Project 2026-27' (1) and its 'Recruitment Notification (NEW)' link (2), with no application link yet"
          >
            Picture 1, Current Openings at 10:45 AM IST on 15 December. (1) The Scale II heading for Project 2026-27.
            (2) &quot;Recruitment Notification (NEW)&quot;, the only link under it.
          </Figure>
          <p className={P}>Picture 2 is the dates table on page 14 of the notice, with the fee clause under it.</p>
          <Figure
            src="/images/how-to-check/bom-generalist-officer-2026-27-dates-p14.jpg"
            w={1115}
            h={412}
            alt="Notice page 14: Last Date of online application 31.12.2026 (1); Date of Written examination (Online)/ Interview: Will be informed separately (2); fee payment online from 16.12.2026 to 31.12.2026 (3)"
          >
            Picture 2, notice page 14. (1) &quot;Last Date of online application&quot;, 31.12.2026. (2) Test and
            interview dates &quot;Will be informed separately&quot;. (3) Fee payment from 16.12.2026 to 31.12.2026.
          </Figure>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Closing hour, late experience and failed payments
          </h2>
          <p className={P}>Each answer comes from a clause of the 15 December notice.</p>
          <div className="mt-4 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <summary className="font-semibold text-gray-900 cursor-pointer">{f.q}</summary>
                <p className="mt-2 text-gray-800 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation={R.organisation}
          formHost="the Application Link under the Scale II heading on bankofmaharashtra.bank.in/current-openings (from 16 Dec)"
          sources={[
            { label: 'Notice AX1/HRM/Generalist Officer/Phase II/2026-27 (23 pages)', href: DOCS.notice },
            { label: 'Bank of Maharashtra Current Openings', href: DOCS.openings },
            { label: 'August 2025 Scale II notice (Phase I/2025-26)', href: DOCS.notice2025 },
            { label: '2025 online test result, 21.11.2025', href: DOCS.result2025 },
            { label: '2025 extra interview list, 24.11.2025', href: DOCS.extra2025 },
            { label: '2025 provisional selection list, 26.12.2025', href: DOCS.selected2025 },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
