// RBI Grade 'A' (DR) (General) CSG cadre PY 2026: last date to apply, 24 December 2026, 6:00 PM.
// Text from the article the site owner supplied on 19 Dec 2026, checked against Advt. No. RBISB/DA/03/2026-27
// (notice, Appendix I and III), the online form and its help files, RBI's vacancies page and the PY 2027 calendar.
// Layout: breadcrumb, hero (H1, lead), at-a-glance dates with calendar, countdown, menu, then one card per question.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, formatDate } from '@/lib/recruitments';
import DobChecker from './DobChecker';
import FeeCalculator from './FeeCalculator';
import {
  AFTER,
  AGE_ROWS,
  CERTS,
  CHECKLIST,
  CLOSING_WORDS,
  DOCS,
  FAQ,
  FEES,
  FILES,
  GLANCE,
  NEXT_CYCLE,
  PROBLEMS,
  SAME_DAY,
  STEPS,
  WINDOW,
} from './content';

const ID = 'rbi-grade-a-general-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '2:19 PM IST';

const H1 = 'RBI Grade A Last Date to Apply 2026: 24 December 2026, 6:00 PM';
const TITLE = 'RBI Grade A Last Date to Apply 2026: 24 December, 6:00 PM';
const DESCRIPTION =
  'The RBI Grade A last date to apply for 2026 is 24 December 2026, 6:00 PM. Check the fee, age cut-off, same-day deadlines, extension status and a live countdown.';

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
const H3 = 'mt-6 text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed max-w-[72ch]';
const TABLE = 'mt-4 overflow-x-auto rounded-xl border border-gray-200';
const TH = 'p-3 border-b bg-gray-50 text-left font-semibold text-gray-700';
const TD = 'p-3 border-b border-gray-100 align-top text-gray-800';

const MENU: [string, string][] = [
  ['closing-time', 'Closing time'],
  ['window', 'Application window'],
  ['extension', 'Extension status'],
  ['same-day', 'Same-day deadlines'],
  ['fee', 'Application fee'],
  ['age', 'Age cut-off date'],
  ['certificates', 'Certificate dates'],
  ['steps', 'Steps before closing'],
  ['last-day', 'Last-day problems'],
  ['after', 'After the last date'],
  ['open-points', 'Open points'],
  ['next-cycle', 'Next cycle 2027'],
  ['sources', 'Official sources'],
  ['faq', 'FAQ'],
];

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

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

export default function RbiGradeALastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RBI Grade A Last Date to Apply 2026: countdown, fee calculator, date-of-birth checker and checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 6:00 PM IST on 24 December 2026',
      'Fee calculator by category, with the edit-window charge',
      'Date-of-birth checker: age on 1 December and on 24 December 2026',
      'Before-6:00 PM checklist saved in your browser',
    ],
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="RBI|Reserve Bank of India|Reserve Bank of India Services Board|RBISB|Grade ‘A’|Grade 'A'|Grade A|Grade ‘B’|Grade B|CSG|Combined Seniority Group|IBPS"
      className="pb-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'RBI Grade A last date to apply 2026', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`The RBI Grade A last date to apply for 2026 (Advt. No. RBISB/DA/03/2026-27, 40 CSG General posts) is Thursday, 24 December 2026, at 6:00 PM IST, when online registration and fee payment close together on www.rbi.org.in. General, OBC and EWS pay ₹850 plus GST; SC, ST and PwBD pay ₹100 plus GST. Age is judged on 1 December 2026, the exam is on 18 January 2027, and no extension as of ${CHECKED}.`}
        figureMedia={
          <a
            href="/images/how-to-check/rbi-grade-a-last-date-calendar-december-2026.png"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Image
              src="/images/how-to-check/rbi-grade-a-last-date-calendar-december-2026.png"
              width={960}
              height={480}
              priority
              alt="December 2026 calendar with 1 December marked as the age cut-off, 4 to 24 December shaded as the application window and Thursday 24 December marked as the RBI Grade A last date to apply, closing at 6:00 PM"
              className="w-full h-auto"
            />
          </a>
        }
        figureCaption="December 2026 calendar for RBI Grade A: 1 December fixes age eligibility, registration runs 4 to 24 December, and the portal closes at 6:00 PM IST on 24 December."
        factsLabel="RBI Grade A 2026 at a glance"
        facts={[
          ...GLANCE.slice(0, 7).map(([k, v, bold]) => ({
            label: k,
            value: bold ? <strong>{v}</strong> : v,
          })),
          { label: 'Age cut-off', value: '1 December 2026' },
          { label: 'Extension', value: `None announced as of ${CHECKED}` },
        ]}
        listTitle="Finish before 6:00 PM on 24 December"
        listItems={[
          <>Register on www.rbi.org.in and note the Provisional Registration Number and Password.</>,
          <>Upload photo, signature, left thumb impression, handwritten declaration, and live webcam photo.</>,
          <>Verify every detail on Preview before clicking COMPLETE REGISTRATION.</>,
          <>Pay ₹1,003 (Gen/OBC/EWS) or ₹118 (SC/ST/PwBD) with GST and save the e-Receipt and form.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Same-day RBI Grade A deadlines &amp; fees
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Category / milestone</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Amount / deadline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">General, OBC, EWS total</th>
                <td className="p-2 border-b font-semibold">₹1,003 (incl. 18% GST)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">SC, ST, PwBD total</th>
                <td className="p-2 border-b font-semibold">₹118 (incl. 18% GST)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Print application last date</th>
                <td className="p-2 border-b">10 January 2027</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Online examination</th>
                <td className="p-2">18 January 2027 (Monday)</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="In this article"
        jumpLinks={MENU.map(([id, label]) => ({ id, label }))}
        checkedLine={
          <>
            {`Advt. No. RBISB/DA/03/2026-27. Last checked ${CHECKED}, ${CHECK_TIME}, by `}
            <Link href={MAINTAINER_URL} className={A}>
              {MAINTAINER}
            </Link>
            {', against the '}
            <a href={DOCS.notice} target="_blank" rel="noopener noreferrer" className={A}>
              RBI notice
            </a>
            {' and the '}
            <a href={DOCS.portal} target="_blank" rel="noopener noreferrer" className={A}>
              online form
            </a>
            .
          </>
        }
      />

      <div className={`${WRAP} mt-5 space-y-8`}>
        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="RBI Grade A 2026 online form"
            heading="RBI Grade A Last Date Countdown: Time Left Until 6:00 PM on 24 December"
          />
        </div>

        <section id="closing-time" className={CARD} aria-labelledby="closing-title">
          <h2 id="closing-title" className={H2}>
            RBI Grade A 2026 Closing Time: 6:00 PM on Thursday, 24 December
          </h2>
          <p className={P}>
            The RBI Grade A 2026 online form closes at 6:00 PM on Thursday, 24 December 2026. Registration and the fee
            payment both stop at that same minute. RBI rejects a form without the fee outright, so a registration left
            unpaid at 6:00 PM does not count.
          </p>
          <p className={P}>RBI states the closing time in three places:</p>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="sr-only">Where RBI states the 6:00 PM closing time</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Where
                  </th>
                  <th scope="col" className={TH}>
                    Wording
                  </th>
                </tr>
              </thead>
              <tbody>
                {CLOSING_WORDS.map(([w, t]) => (
                  <tr key={w}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {w}
                    </th>
                    <td className={TD}>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>Hours open on the last day: 18 of 24. The form shuts six hours before midnight.</li>
            <li>On the 24-hour clock: 18:00.</li>
            <li>
              Time zone: the notice, Appendix I and the portal’s dates table name none. The hiring is in India, and the
              countdown above assumes Indian Standard Time.
            </li>
          </ul>
          <p className={P}>
            The countdown runs on your device’s clock. It does not know about any change RBI may announce, so check
            www.rbi.org.in too.
          </p>
        </section>

        <section id="window" className={CARD} aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            How Long the RBI Grade A 2026 Form Stays Open: 4 to 24 December
          </h2>
          <p className={P}>
            The RBI Grade A 2026 window runs from 12:00 AM on 4 December 2026 to 6:00 PM on 24 December 2026. RBI put
            out the notice on 4 December, the day registration opened. So there was no notice period before the window
            began.
          </p>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="p-3 text-left text-sm text-gray-600">
                Measures of the window, worked out from RBI’s dates
              </caption>
              <tbody>
                {WINDOW.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {k}
                    </th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Figure
            src="/images/how-to-check/rbi-grade-a-2026-dates-timeline.png"
            w={960}
            h={400}
            alt="Timeline of RBI Grade A 2026 dates: cut-off on 1 December 2026, form opens 4 December, last date to apply 24 December at 6:00 PM, last date to print 10 January 2027 and the online exam on 18 January 2027, with the gaps of 23, 17 and 8 days"
          >
            The last date sits 23 days after the cut-off date and 25 days before the exam.
          </Figure>
          <p className={P}>
            The opening time of 12:00 AM is printed only on the online form. The notice gives the opening date with no
            time.
          </p>
        </section>

        <section id="extension" className={CARD} aria-labelledby="extension-title">
          <h2 id="extension-title" className={H2}>
            RBI Grade A 2026 Last Date Extension Status
          </h2>
          <p className={P}>
            {`RBI had not extended the RBI Grade A 2026 last date as of ${CHECKED}. Three checks made that day, around ${CHECK_TIME}, back this up:`}
          </p>
          <ul className={UL}>
            <li>
              Online form: the dates table showed “24/12/2026 (06:00 PM)”, and the page still offered “Click here for
              New Registration”.
            </li>
            <li>
              RBI’s vacancies page: the notice of 4 December 2026 was still the newest entry, with no extension notice
              above it.
            </li>
            <li>The notice: its text still gave 24 December 2026 as the closing date.</li>
          </ul>
          <h3 className={H3}>Whether the date can change</h3>
          <p className={P}>
            It can. RBI’s footnote to the dates reads: “The Board reserves the right to make any changes in these
            dates.” The notice has no extension clause, so it neither promises an extension nor rules one out. RBI says
            any corrigendum or addendum will be posted only on its website.
          </p>
          <h3 className={H3}>How RBI announces an extension</h3>
          <p className={P}>
            RBI’s hiring site lists an extension as its own dated entry on the Vacancies page, titled “Extension of last
            date for submission of Application - …”. It used that title three times in October 2026, for medical
            consultant posts at Patna and Itanagar. Those are other hirings. They show what such a notice looks like and
            say nothing about Grade A.
          </p>
          <Figure
            src="/images/how-to-check/rbi-grade-a-vacancies-listing.jpg"
            w={800}
            h={347}
            alt="RBI Opportunities vacancies page with the Dec 04, 2026 listing for Officers in Grade A (DR) (General) in CSG Cadre PY 2026 marked 1, and RBI's caution about fake domains marked 2"
          >
            {`RBI’s vacancies page, taken 4 December 2026. 1: the notice dated Dec 04, 2026. 2: RBI’s caution about fake email domains. On ${CHECKED} the same notice was still at the top.`}
          </Figure>
          <h3 className={H3}>Late applications</h3>
          <p className={P}>
            RBI’s papers make no room for late forms. They mention no late fee and no grace period, and there is no
            other way to apply. The notice adds that the Board takes no responsibility if candidates cannot submit
            within the last date “for any other reason beyond the control of the Board”.
          </p>
          <h3 className={H3}>Working assumption</h3>
          <p className={P}>
            Treat 6:00 PM on 24 December 2026 as final. An extension would be RBI’s call, posted on its own website, and
            nothing so far points to one.
          </p>
        </section>

        <section id="same-day" className={CARD} aria-labelledby="same-day-title">
          <h2 id="same-day-title" className={H2}>
            Deadlines That Share the RBI Grade A Last Date
          </h2>
          <p className={P}>
            Six deadlines in the RBI Grade A 2026 hiring fall on 24 December 2026. Three are printed with the 6:00 PM
            time.
          </p>
          <Figure
            src="/images/how-to-check/rbi-grade-a-deadlines-on-24-december-2026.png"
            w={960}
            h={500}
            alt="Six RBI Grade A 2026 deadlines on Thursday 24 December 2026: online registration, fee payment and editing at 6:00 PM, category certificate dates, RBI staff applications through the same online form, and the pre-exam training request by email"
          >
            Everything due on the last date. The count of six is this page’s own.
          </Figure>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="sr-only">Deadlines on 24 December 2026</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Deadline
                  </th>
                  <th scope="col" className={TH}>
                    Time stated
                  </th>
                  <th scope="col" className={TH}>
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {SAME_DAY.map(([d, t, s]) => (
                  <tr key={d}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {d}
                    </th>
                    <td className={TD}>{t}</td>
                    <td className={TD}>{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The pre-exam training is for SC, ST, OBC and PwBD candidates. It runs online for six days. Its letter asks
            for the Provisional Registration Number and the fee receipt, so the exam form has to be done first.{' '}
            <Out href={DOCS.ap3}>Appendix III</Out> gives the letter format and the email IDs of the RBI offices.
          </p>
          <p className={P}>Four choices are also fixed when the form goes in:</p>
          <ul className={UL}>
            <li>Category: RBI does not accept a request to change category after you apply.</li>
            <li>Scribe or extra time: mark it in the online form. A later request may not be accepted.</li>
            <li>Exam centres: four preferences, picked in the form.</li>
            <li>
              Employer: if you work in government, a public sector unit or a public sector bank, tell your employer in
              writing before you submit.
            </li>
          </ul>
        </section>

        <section id="fee" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            RBI Grade A 2026 Application Fee Payable by the Last Date
          </h2>
          <p className={P}>
            The RBI Grade A 2026 fee is ₹850 plus 18% GST for General, OBC and EWS candidates, and ₹100 plus 18% GST for
            SC, ST and PwBD candidates. Pay it online by 6:00 PM on 24 December 2026.
          </p>
          <div className={TABLE}>
            <table className="w-full min-w-[600px] text-sm">
              <caption className="sr-only">RBI Grade A 2026 fee by category</caption>
              <thead>
                <tr>
                  {['Category', 'Charge', 'Amount', 'GST at 18%', 'Total'].map((h) => (
                    <th key={h} scope="col" className={TH}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEES.map(([c, ch, a, g, t]) => (
                  <tr key={c}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {c}
                    </th>
                    <td className={TD}>{ch}</td>
                    <td className={TD}>{a}</td>
                    <td className={TD}>{g}</td>
                    <td className={`${TD} text-left font-semibold`}>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            RBI prints the amounts as “₹850/- + 18% GST” and “₹100/- + 18% GST”. The GST and totals are worked out.
          </p>
          <Figure
            src="/images/how-to-check/rbi-grade-a-application-fee-2026.png"
            w={960}
            h={430}
            alt="Bar chart of the RBI Grade A 2026 fee: General, OBC and EWS pay ₹850 plus ₹153 GST, ₹1,003; SC, ST and PwBD pay ₹100 plus ₹18 GST, ₹118; eligible RBI staff pay nothing; one edit-window correction costs ₹200 including GST"
          >
            The fee by category, with the optional ₹200 charge for one correction after the last date.
          </Figure>
          <ul className={UL}>
            <li>
              Ways to pay: debit card (RuPay, Visa, MasterCard, Maestro), credit card, net banking, IMPS, cash card,
              mobile wallet and UPI.
            </li>
            <li>Proof of payment: an e-Receipt. If none appears, the payment has failed.</li>
            <li>
              After a failed payment: sign back in using the Provisional Registration Number and Password, then repeat
              the payment.
            </li>
            <li>
              During payment: wait for the server’s reply. RBI warns against Back or Refresh, to avoid paying twice.
            </li>
            <li>Bank and transaction charges: paid by you, on top of the fee.</li>
            <li>Refund: none, for any reason. The fee cannot be kept for another exam.</li>
            <li>
              A second form: RBI keeps only the completed form with the higher registration ID, and the fee on one form
              is not adjusted against another.
            </li>
          </ul>
          <FeeCalculator />
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            RBI Grade A 2026 Age Cut-off Date: 1 December 2026, Not the Last Date
          </h2>
          <p className={P}>
            RBI counts your age for RBI Grade A 2026 on 1 December 2026, not on the last date to apply. You must be at
            least 21 and under 28 on that date. That means a birth date from 2 December 1998 to 1 December 2005. Your
            degree is judged on the same date.
          </p>
          <p className={P}>
            The 23 days between the cut-off date and the last date lead to two results that surprise people:
          </p>
          <ul className={UL}>
            <li>
              Born 2 to 24 December 2005: you are 21 by the last date and still not eligible, because you were 20 on 1
              December 2026.
            </li>
            <li>
              Born 2 to 24 December 1998: you are 28 by the last date and still eligible, because you were 27 on 1
              December 2026.
            </li>
          </ul>
          <Figure
            src="/images/how-to-check/rbi-grade-a-age-on-cutoff-vs-last-date.png"
            w={960}
            h={460}
            alt="Two example candidates with a birthday on 10 December. One born in 2005 is 20 on the 1 December 2026 cut-off date and 21 on the last date, and is not eligible on age. One born in 1998 is 27 on the cut-off date and 28 on the last date, and is eligible on age"
          >
            The age on 1 December 2026 decides it. The age on the last date does not.
          </Figure>
          <div className={TABLE}>
            <table className="w-full min-w-[600px] text-sm">
              <caption className="p-3 text-left text-sm text-gray-600">
                Accepted birth dates, and the oldest eligible candidate’s age on the last date
              </caption>
              <thead>
                <tr>
                  {['Category', 'Relaxation', 'Accepted birth dates', 'Oldest age on 24 December 2026'].map((h) => (
                    <th key={h} scope="col" className={TH}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AGE_ROWS.map(([c, r, b, o]) => (
                  <tr key={c}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {c}
                    </th>
                    <td className={TD}>{r}</td>
                    <td className={TD}>{b}</td>
                    <td className={TD}>{o}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The ranges with relaxation and the ages on the last date are worked out from RBI’s rule. The youngest
            eligible candidate, born 1 December 2005, is 21 years 23 days old on the last date. RBI gives the category
            relaxation where the post is reserved for that category. It lists more relaxations for ex-servicemen and
            some former bank staff.
          </p>
          <DobChecker />
        </section>

        <section id="certificates" className={CARD} aria-labelledby="certificates-title">
          <h2 id="certificates-title" className={H2}>
            Certificate Dates Linked to the RBI Grade A Last Date
          </h2>
          <p className={P}>
            Certificates that back a reservation or relaxation claim in RBI Grade A 2026 must be dated on or before the
            closing date, 24 December 2026.
          </p>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="sr-only">Date rule for each certificate</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Certificate
                  </th>
                  <th scope="col" className={TH}>
                    Date rule in the notice
                  </th>
                </tr>
              </thead>
              <tbody>
                {CERTS.map(([c, r]) => (
                  <tr key={c}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {c}
                    </th>
                    <td className={TD}>{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>OBC issue window: 1 April to 24 December 2026 is 268 days, by this page’s count.</li>
            <li>No upload: certificates do not go with the form. RBI checks them at the personal interaction.</li>
            <li>No certificate by the closing date: RBI tells you to apply under General.</li>
            <li>
              A certificate issued on Christmas Day, 25 December 2026, or after: on a plain reading, it misses the “on
              or before the closing date” rule.
            </li>
          </ul>
        </section>

        <section id="steps" className={CARD} aria-labelledby="steps-title">
          <h2 id="steps-title" className={H2}>
            Steps to Complete the RBI Grade A Application Before Closing Time
          </h2>
          <p className={P}>
            An RBI Grade A 2026 form is complete when it is registered, the fee is paid and an e-Receipt appears.{' '}
            <Out href={DOCS.ap1}>Appendix I</Out> sets out the steps in this order.
          </p>
          <Figure
            src="/images/how-to-check/rbi-grade-a-steps-before-6pm.png"
            w={960}
            h={420}
            alt="Six steps to finish the RBI Grade A 2026 online form before 6:00 PM on 24 December 2026: register, upload the images, fill in and preview, complete registration, pay the fee, then submit and print"
          >
            Six steps, in the order Appendix I gives them.
          </Figure>
          <ol className="mt-4 space-y-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t}</h3>
                  <p className="mt-1 text-gray-800 leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="p-3 text-left text-sm text-gray-600">
                File limits for the four scanned uploads
              </caption>
              <thead>
                <tr>
                  {['Upload', 'Preferred size', 'File size'].map((h) => (
                    <th key={h} scope="col" className={TH}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FILES.map(([u, d, s]) => (
                  <tr key={u}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {u}
                    </th>
                    <td className={TD}>{d}</td>
                    <td className={TD}>{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>One form: RBI advises just one. Send more and it keeps the latest completed form alone.</li>
            <li>
              Email ID and mobile number: keep them active until appointment. RBI allows no change during the hiring.
            </li>
            <li>Browsers the form supports: Internet Explorer 9+, Google Chrome 30+ and Firefox 20+.</li>
          </ul>
          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Interactive tool</p>
            <h3 className="mt-1 mb-3 text-xl font-bold text-gray-900">Ten ticks to finish before RBI’s 6:00 PM cut</h3>
            <PriorityTracker groups={CHECKLIST} storageKey="rbi-grade-a-2026-before-6pm" />
            <p className="mt-2 text-sm text-gray-600">Ticks stay on this device and browser; RBI never sees them.</p>
          </div>
        </section>

        <section id="last-day" className={CARD} aria-labelledby="last-day-title">
          <h2 id="last-day-title" className={H2}>
            RBI Grade A Last-Day Application Problems and the Portal’s Fixes
          </h2>
          <p className={P}>
            RBI asks you to pay and register “at the earliest” to avoid a last-minute rush. The online form’s FAQ gives
            a fix for each common problem.
          </p>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="sr-only">Problems and the portal FAQ’s fixes</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Problem
                  </th>
                  <th scope="col" className={TH}>
                    What the portal’s FAQ says
                  </th>
                </tr>
              </thead>
              <tbody>
                {PROBLEMS.map(([p, f]) => (
                  <tr key={p}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {p}
                    </th>
                    <td className={TD}>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>
              Details to give in a complaint: registration number, mobile number, email ID, a screenshot of the error,
              the operating system and the browser version.
            </li>
            <li>Help link: RBI lists cgrs.ibps.in for problems with the form, the fee and the admit card.</li>
          </ul>
          <p className={P}>
            Three points follow from the dates. The last night for the FAQ’s off-peak advice is the night of 23 to 24
            December 2026. On the last day, the FAQ’s 24-hour wait for a confirmation email runs past the closing time,
            so the Re-Print check is the quicker proof. A payment that fails late on 24 December leaves little time to
            pay again.
          </p>
          <Figure
            src="/images/how-to-check/rbi-grade-a-application-dates.jpg"
            w={415}
            h={407}
            alt="RBI Grade A CSG cadre PY 2026 online form showing closure of registration 24/12/2026 (06:00 PM), closure for editing 24/12/2026 (06:00 PM), last date for printing 10/01/2027 and online fee payment 04/12/2026 to 24/12/2026 (06:00 PM)"
          >
            {`The online form’s dates table, taken 4 December 2026. 1: post title. 2: registration closes 6:00 PM. 3: last edit. 4: print until 10/01/2027. 5: payment window. The same dates were there on ${CHECKED}.`}
          </Figure>
        </section>

        <section id="after" className={CARD} aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After the RBI Grade A Last Date: Edit Window, Printout and Exam
          </h2>
          <p className={P}>
            RBI opens a two-day edit window after the RBI Grade A 2026 last date. Its dates are not announced yet. RBI
            says it will post them on its website.
          </p>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="sr-only">Events after the last date</caption>
              <thead>
                <tr>
                  {['Event', 'Date', 'Days after the last date'].map((h) => (
                    <th key={h} scope="col" className={TH}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AFTER.map(([e, d, n]) => (
                  <tr key={e}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {e}
                    </th>
                    <td className={TD}>{d}</td>
                    <td className={TD}>{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className={H3}>Edit window rules</h3>
          <ul className={UL}>
            <li>
              Who can use it: only those who sent a complete form with the fee in time. It is not a second chance to
              apply.
            </li>
            <li>Fee: ₹200 including GST, the same for every category, and not refunded.</li>
            <li>
              Fields that can change: exam centre, medium of exam, father’s name, mother’s name and 10th/12th
              percentage.
            </li>
            <li>Fields that cannot change: name, email ID, mobile number, State/UT, post, category and nationality.</li>
            <li>Number of corrections: one re-submission. After the window, RBI allows no change at all.</li>
          </ul>
          <h3 className={H3}>Printout, admit card and exam</h3>
          <ul className={UL}>
            <li>
              Printout: the form with fee details can be printed up to 10 January 2027. If it will not print, the
              payment may not have gone through.
            </li>
            <li>
              Admit card: download it from www.rbi.org.in. RBI sends none by email or post, but tells you by email and
              SMS when it is ready.
            </li>
            <li>Exam date: the Board keeps the right to change it.</li>
            <li>
              Between the last date and the exam: the 25 days must hold the edit window, six days of pre-exam training
              and the admit card.
            </li>
          </ul>
          <p className={P}>
            Applying in time does not prove you are eligible. RBI lets every candidate who applies with the fee sit the
            exam, and checks eligibility only at the personal interaction.
          </p>
        </section>

        <section id="open-points" className={CARD} aria-labelledby="open-title">
          <h2 id="open-title" className={H2}>
            Points RBI’s Documents Leave Open About the Last Date
          </h2>
          <p className={P}>
            RBI’s notice, Appendix I and the online form agree on the date and time. They leave five smaller points
            open.
          </p>
          <ul className={UL}>
            <li>Time zone. None of the three names one.</li>
            <li>
              Editing on the form and the edit window. The form lists “Closure for editing application details” at 6:00
              PM on 24 December 2026. The notice promises a two-day edit window after the closing date. The form’s FAQ
              describes an EDIT option for use before you submit, which may be what the first means. RBI does not say
              so.
            </li>
            <li>
              Two reference dates. Eligibility is “as on December 01, 2026”. Another clause asks you to meet the
              eligibility rules “on / before the closure of ONLINE application date”.
            </li>
            <li>No time for two deadlines. The certificate rule and the training request give a date but no time.</li>
            <li>
              The name of the date. The notice says “closing date” 12 times and “last date” once. Appendix I says “last
              day”. All three mean 24 December 2026.
            </li>
          </ul>
          <p className={P}>
            Questions about the form can go to cgrs.ibps.in. The Board says it will not answer requests for advice about
            eligibility.
          </p>
        </section>

        <section id="next-cycle" className={CARD} aria-labelledby="next-title">
          <h2 id="next-title" className={H2}>
            RBI Grade A Last Date 2027: Indicative Next Cycle
          </h2>
          <p className={P}>
            RBI’s hiring calendar for Panel Year 2027 points to the next RBI Grade A (General) notice in July 2027 and a
            single-phase exam in September 2027. The calendar gives months only, so the 2027 last date to apply is not
            set.
          </p>
          <div className={TABLE}>
            <table className="w-full text-sm">
              <caption className="sr-only">RBI Panel Year 2027 calendar, as on 22 October 2026</caption>
              <thead>
                <tr>
                  {['Recruitment', 'Notice', 'Exam'].map((h) => (
                    <th key={h} scope="col" className={TH}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {NEXT_CYCLE.map(([r, n, e]) => (
                  <tr key={r}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {r}
                    </th>
                    <td className={TD}>{n}</td>
                    <td className={TD}>{e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>
              Status of the months: indicative. RBI says the decision to hire and the timing can change, and that each
              cycle’s advertisement is the only official reference.
            </li>
            <li>Gap to the next notice: July 2027 begins 189 days after 24 December 2026, by this page’s count.</li>
            <li>
              Near the upper age limit? The 2027 cut-off date is not out, so eligibility for the next cycle cannot be
              worked out yet.
            </li>
          </ul>
        </section>

        <section id="sources" className={CARD} aria-labelledby="sources-title">
          <h2 id="sources-title" className={H2}>
            Official Sources for the RBI Grade A Last Date
          </h2>
          <ul className={UL}>
            <li>
              <Out href={DOCS.notice}>RBI Grade A (General) notice</Out>, Advt. No. RBISB/DA/03/2026-27, dated 4
              December 2026 (<Out href={DOCS.pdf}>full PDF</Out>)
            </li>
            <li>
              <Out href={DOCS.ap1}>Appendix I: How to Apply</Out>
            </li>
            <li>
              <Out href={DOCS.ap3}>Appendix III: Pre-Examination Training</Out>
            </li>
            <li>
              <Out href={DOCS.portal}>Online form</Out>, with its dates table, “How to Apply”, “Frequently Asked
              Questions” and “Important Points”
            </li>
            <li>
              <Out href={DOCS.vacancies}>RBI current vacancies page</Out>, where an extension notice would be listed
            </li>
            <li>
              <Out href={DOCS.calendar}>RBI annual recruitment calendar for Class I posts, Panel Year 2027</Out>, as on
              22 October 2026
            </li>
          </ul>
          <p className={P}>
            This page is not an RBI publication. Day counts, hour counts, GST totals, ages and the count of same-day
            deadlines are worked out from RBI’s dates and figures. RBI warns that fraudsters send fake job emails from
            look-alike domains, and that it posts hiring details only on its official website. Where this page and RBI’s
            papers differ, RBI’s papers are right.
          </p>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-2">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-800 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation="Reserve Bank of India"
          formHost="IBPS"
          sources={[
            { label: 'RBI notice, Advt. No. RBISB/DA/03/2026-27, dated Dec 04, 2026', href: DOCS.notice },
            { label: 'Appendix I: How to Apply (PDF)', href: DOCS.ap1 },
            { label: 'Appendix III: Pre-Examination Training (PDF)', href: DOCS.ap3 },
            { label: 'Official online form (IBPS-hosted)', href: DOCS.portal },
            { label: 'RBI Opportunities: Vacancies', href: DOCS.vacancies },
            { label: 'RBI recruitment calendar, Panel Year 2027 (PDF)', href: DOCS.calendar },
          ]}
          updates={[
            { date: '2026-12-04', text: 'Page published on the day the notice opened.' },
            { date: R.checkedOn, text: 'Rewritten with the owner’s article; extension status re-checked.' },
          ]}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
