// RRC Eastern Railway, Act Apprentices 2026-27: 3,304 training slots in nine units.
// Online link 22.12.2026 10:00 hrs to 21.01.2027 18:00 hrs; merit from 10th and ITI marks, no exam.
// Option B layout. Research behind every value: research/rrc-er-act-apprentice-recruitment-last-date-2026/.
import type { Metadata } from 'next';
import Image from 'next/image';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS } from './content';

const ID = 'rrc-er-act-apprentice-2026-27';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
// Full read of the notice and the screenshots: 19 Dec. Latest notice-board check: R.checkedOn at BOARD_TIME.
const READ_ON = '2026-12-19';
const BOARD_TIME = '9:44 AM IST';
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const CUT_GAP_2324 = daysBetween('2023-10-26', '2024-02-22');
const CUT_GAP_2425 = daysBetween('2024-10-23', '2025-03-18');
const TO_LAST = daysBetween(R.noticeDate!, R.end);

const H1 = 'RRC ER Act Apprentice Recruitment Last Date: Thursday, 21 January 2027, Link Shuts at 6 PM';
const TITLE = 'RRC ER Act Apprentice Recruitment Last Date 2026-27: Thursday 21 Jan 2027, 6 PM';
const DESCRIPTION = `The RRC ER Act Apprentice recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}, at 6 PM. The online link opens on ${formatDate(R.start)} at 10 AM: a window of 30 days and 8 hours. No extension so far.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1200px] mx-auto px-4 sm:px-8';
const CELL = 'rounded-2xl border border-gray-200 bg-white p-5';
const CARD = 'scroll-mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12 sm:py-8';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const H3 = 'mt-6 text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed';
const HI = 'mt-2 rounded-lg bg-amber-50 px-3 py-2 text-gray-800 leading-relaxed';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed';
const TH = 'p-3 border-b bg-gray-50 text-left font-semibold text-gray-700';
const TD = 'p-3 border-b border-gray-100 align-top text-gray-800';

const AGE_POSTS = [
  {
    name: 'Act Apprentice, all trades',
    min: 15,
    // "Completed 15 years ... should not have completed 24 years"; +5 SC/ST, +3 OBC-NCL, +10 PwBD (para 4A).
    max: { UR: 23, EWS: 23, OBC: 26, SC: 28, ST: 28, 'PwBD-UR': 33, 'PwBD-OBC': 36, 'PwBD-SC/ST': 38 },
  },
];

const FACTS: [string, string][] = [
  ['Last date', `${formatDate(R.end)} (${weekday(R.end)})`],
  ['Closing time', '18:00 hrs, 6 PM IST'],
  ['Opening', `${formatDate(R.start)}, 10:00 hrs`],
  ['Fee deadline', 'Same form, same window'],
  ['Age judged on', 'Cut-off date for receiving application, read as the last date'],
  ['Extension', `None as of ${formatDate(R.checkedOn)}`],
];

const MENU: [string, string][] = [
  ['closing', 'Closing date and time'],
  ['window', 'Window length'],
  ['fee', 'Fee cut-off'],
  ['age', 'Birth-date window'],
  ['merit', 'Merit list date'],
  ['extension', 'Corrigendum check'],
  ['previous', 'Previous years'],
  ['source', 'Official source'],
  ['faq', 'Closing rules'],
];

function Shot({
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

export default function RrcErActApprenticePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RRC ER Act Apprentice Recruitment Last Date 2026-27: countdown to 6 PM on 21 January 2027 and an age check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to the 22 December opening and the 6 PM close on 21 January 2027',
      'Age check for 15 to 23 completed years, with category relaxations',
      'Every RRC ER apprentice last date since 2019-20, with closing hours and extensions',
      'Linked deadlines: fee, edits, print and age cut-off',
    ],
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Railway Recruitment Cell|RRC ER|RRC-ER|RRC/ER|Eastern Railway|Act Apprentices|Act Apprentice|पूर्व रेलवे|ईस्टर्न रेलवे"
      className="pb-12"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <div className="border-b border-gray-200 bg-white">
        <div className={WRAP}>
          <Breadcrumb
            items={[
              { name: 'Home', url: '/' },
              { name: 'RRC ER Act Apprentice last date', url: PATH },
            ]}
          />
        </div>
      </div>

      <div id="centerpiece" className="border-b border-gray-200 bg-gradient-to-b from-blue-50 to-white">
        <div className={`${WRAP} py-6 sm:py-8`}>
          <h1 className="text-3xl sm:text-[2.6rem] font-extrabold leading-tight text-gray-900">{H1}</h1>
          <aside
            aria-label="Purpose of this page"
            className="mt-3 rounded-xl border border-blue-200 bg-white/70 px-4 py-3"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-blue-800">Purpose of this page</p>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-gray-800">
              This page exists for one job: to tell you the exact RRC ER Act Apprentice last date, Thursday 21 January
              2027 at 6 PM, and when the link opens. It shows what closes with that date, the day your age is judged,
              whether any extension or corrigendum has come, and how to confirm the date yourself on the rrcer.org
              notice board.
            </p>
          </aside>

          <div className="mt-5 grid grid-cols-1 items-start gap-6 min-[960px]:grid-cols-[1.15fr_1fr] min-[960px]:gap-8">
            <div className="border-l-4 border-blue-600 pl-4">
              <p id="cp-lead" className="text-lg leading-relaxed text-gray-900">
                {`The RRC ER Act Apprentice recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}. The online link shuts at 18:00 hrs (6 PM IST), not at midnight. It opens on ${weekday(R.start)}, ${formatDate(R.start)}, at 10 AM. No extension or corrigendum has been issued so far.`}
              </p>
              <p lang="hi" className={HI}>
                आरआरसी ईआर अप्रेंटिस की अंतिम तिथि 21 जनवरी 2027 है; लिंक शाम 6 बजे बंद होगा।
              </p>
            </div>
            <figure id="cp-figure" className="m-0">
              <a
                href="/images/how-to-check/rrc-er-act-apprentice-2026-27-window.png"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-gray-200 bg-white"
              >
                <Image
                  src="/images/how-to-check/rrc-er-act-apprentice-2026-27-window.png"
                  width={720}
                  height={440}
                  priority
                  alt="RRC ER apprentice form 2026-27: notice posted 15 December 2026; online link opens 22 December 2026 at 10 AM; link shuts 21 January 2027 at 6 PM"
                  className="h-auto w-full rounded-xl"
                />
              </a>
              <figcaption className="mt-2 text-sm leading-relaxed text-gray-700">
                From opening to shutting, the link stays live for 30 days and 8 hours.
              </figcaption>
            </figure>
          </div>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 min-[960px]:grid-cols-[0.96fr_1.04fr] min-[960px]:gap-8">
            <div id="cp-facts" className={CELL}>
              <table className="w-full text-left">
                <caption className="sr-only">RRC ER Act Apprentices 2026-27 at a glance</caption>
                <tbody>
                  {FACTS.map(([label, value]) => (
                    <tr key={label} className="border-b border-gray-100 last:border-0">
                      <th scope="row" className="w-[42%] py-2 pr-3 align-top font-semibold text-gray-700">
                        {label}
                      </th>
                      <td className="py-2 align-top text-gray-900">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div id="cp-steps" className={`${CELL} bg-gray-50`}>
              <p className="text-xs font-bold uppercase tracking-wide text-blue-800">Beat the 6 PM cut-off</p>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-gray-900">
                <li>Note the opening: 10 AM on 22 December, not midnight.</li>
                <li>The fee goes through the form’s own payment gateway; no later fee date exists.</li>
                <li>Check every field: no edits after final submission (para 8ii).</li>
                <li>Submit before 6 PM on 21 January 2027, ideally a day earlier.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className={`${WRAP} mt-8 space-y-8`}>
        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="RRC ER Act Apprentices 2026-27"
            heading="RRC ER Apprentice Last Date Countdown: Time Until 6 PM on 21 January 2027"
            hideReminder
          />
        </div>
        <p className="text-sm text-gray-600">
          The countdown treats 22 December as open from midnight. The real link opens 10 hours later, at 10 AM.
        </p>

        <nav aria-label="On this page" className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-wide text-gray-600">
            Go to: the RRC ER last date, part by part
          </p>
          <ul className="mt-2 flex flex-wrap gap-2 text-sm">
            {MENU.map(([id, t]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-block rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-800 hover:bg-blue-50"
                >
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="closing" className={CARD} aria-labelledby="closing-title">
          <h2 id="closing-title" className={H2}>
            RRC ER Last Date: Closing Date and Time (21.01.2027, 18:00 hrs)
          </h2>
          <p className={P}>
            The RRC ER last date is 21.01.2027, and the online link closes at 18:00 hrs, as printed in the page 1
            schedule. It is the only closing date in the notice.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="sr-only">RRC ER 2026-27 schedule from page 1</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Event
                  </th>
                  <th scope="col" className={TH}>
                    Date
                  </th>
                  <th scope="col" className={TH}>
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={TD}>Notice published on website</td>
                  <td className={TD}>15.12.2026 (Tuesday)</td>
                  <td className={TD}>—</td>
                </tr>
                <tr>
                  <td className={TD}>Opening date of online application</td>
                  <td className={TD}>22.12.2026 (Tuesday)</td>
                  <td className={TD}>10:00 hrs</td>
                </tr>
                <tr>
                  <td className={TD}>Closing date of online application</td>
                  <td className={TD}>21.01.2027 (Thursday)</td>
                  <td className={TD}>18:00 hrs</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={P}>Page 1 says it twice: the link “would remain live upto 18:00 hrs. of 21.01.2027”.</p>
          <Shot
            src="/images/how-to-check/rrc-er-act-apprentice-2026-27-schedule.jpg"
            w={1120}
            h={472}
            alt="Page 1 of the RRC ER notification, with box 1 on Notice No. RRC/ER/Act Apprentices/2026-27, box 2 on the opening date 22.12.2026 at 10:00 hrs and box 3 on the closing date 21.01.2027 at 18:00 hrs"
          >
            Page 1 of the notification. Box 1: Notice No. RRC/ER/Act Apprentices/2026-27. Box 2: opening, 22.12.2026 at
            10:00 hrs. Box 3: closing, 21.01.2027 at 18:00 hrs.
          </Shot>
        </section>

        <section id="window" className={CARD} aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            RRC ER Application Window: Length (30 Days 8 Hours)
          </h2>
          <p className={P}>
            The RRC ER application window lasts 30 days and 8 hours: 14 hours on the opening day, 29 full days, and 18
            hours on the last day.
          </p>
          <ul className={UL}>
            <li>The window crosses the year end, from December 2026 into January 2027.</li>
            <li>It holds 4 weekends, plus Christmas and New Year’s Day.</li>
            <li>{`The notice came out 7 days before opening, and ${TO_LAST} days before the last date.`}</li>
          </ul>
        </section>

        <section id="fee" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            RRC ER Application Fee: Payment Cut-off (Inside the Form, 21.01.2027)
          </h2>
          <p className={P}>
            The RRC ER application fee must be paid before the form closes, at 6 PM on 21 January 2027. Fee, uploads and
            submission all close together.
          </p>
          <ul className={UL}>
            <li>
              <strong>Fee:</strong> paid by payment gateway inside the form; no separate fee date is printed (para 6).
            </li>
            <li>
              <strong>Uploads:</strong> photo, signature and certificates go in the same form (para 8).
            </li>
            <li>
              <strong>Edits:</strong> none after final submission (para 8ii).
            </li>
            <li>
              <strong>Print:</strong> no print-by date; para 8(iv) advises a printout after submitting.
            </li>
            <li>
              <strong>Hard copy:</strong> not asked for.
            </li>
          </ul>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            RRC ER Age Limit: Cut-off Date (Read as 21.01.2027)
          </h2>
          <p className={P}>
            The RRC ER age cut-off date is the “cut-off date for receiving application” (para 4A). The notice gives no
            other receiving date, so this page reads it as 21.01.2027.
          </p>
          <ul className={UL}>
            <li>You must have completed 15 years and not completed 24 on that day.</li>
            <li>As UR, your birth date must fall between 22.01.2003 and 21.01.2012.</li>
            <li>Born on 21.01.2003? You complete 24 on the last date, so you are over the limit.</li>
          </ul>
          <div className="mt-5">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="notification, para 4A"
              reading="“Should not have completed 24 years” is read as 23 completed years at most. The notice gives PwBD 10 years; adding the SC, ST or OBC years on top for PwBD is this page’s assumption."
              note="Only the Matriculation certificate or a government birth certificate proves age."
            />
          </div>
        </section>

        <section id="merit" className={CARD} aria-labelledby="merit-title">
          <h2 id="merit-title" className={H2}>
            RRC ER Merit List: Release Date (Not Stated)
          </h2>
          <p className={P}>
            The RRC ER merit list date is not stated in the notice. It gives no date for document verification or the
            result either.
          </p>
          <p className={P}>
            {`In past cycles the DV cut-off list came ${CUT_GAP_2324} days after the last date (2023-24) and ${CUT_GAP_2425} days after (2024-25).`}
          </p>
          <p lang="hi" className={HI}>
            2026-27 की मेरिट लिस्ट की तारीख नोटिस में नहीं दी गई है।
          </p>
        </section>

        <section id="extension" className={CARD} aria-labelledby="extension-title">
          <h2 id="extension-title" className={H2}>
            RRC ER Last Date: Corrigendum or Extension (None Issued by 21.12.2026)
          </h2>
          <p className={P}>
            {`The RRC ER last date has no extension so far: none was on the board at ${BOARD_TIME} on ${formatDate(R.checkedOn)}. Two of five earlier drives did get more time.`}
          </p>
          <ul className={UL}>
            <li>
              <strong>2021-22:</strong> last date 10.05.2022 moved to 20.05.2022 by a notice issued on the last day
              itself, for an Apprentice Mela on 12.05.2022.
            </li>
            <li>
              <strong>2019-20:</strong> last date 05.04.2020, then an extra 15-day window, 25.06.2020 to 09.07.2020,
              after the COVID-19 lockdown.
            </li>
            <li>An extension comes as its own notice-board row; in 2021-22 it was headed “EXTENSION OF LAST DATE”.</li>
          </ul>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900">
            Past extensions are history, not a promise. Plan for 6 PM on 21 January 2027.
          </p>
        </section>

        <section id="previous" className={CARD} aria-labelledby="previous-title">
          <h2 id="previous-title" className={H2}>
            RRC ER Apprentice Last Date: Previous Years (2019-20 to 2025-26)
          </h2>
          <p className={P}>
            RRC ER’s previous apprentice last dates ran from 05.04.2020 to 13.09.2025, all between April and October.
            This cycle’s falls in January, with a 6 PM close.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="sr-only">RRC ER apprentice last dates by cycle</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Cycle
                  </th>
                  <th scope="col" className={TH}>
                    Last date
                  </th>
                  <th scope="col" className={TH}>
                    Closing hour
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['2019-20', '05.04.2020', 'Not printed', DOCS.win1920],
                  ['2021-22', '10.05.2022 (extended to 20.05.2022)', 'Not printed', DOCS.ext2122],
                  ['2023-24', '26.10.2023', 'Not printed', DOCS.cut2324],
                  ['2024-25', '23.10.2024', '17:00 hrs', DOCS.n2425],
                  ['2025-26', '13.09.2025', '23:59 hrs', DOCS.n2526],
                  ['2026-27', '21.01.2027', '18:00 hrs', DOCS.notice],
                ].map(([c, d, h, href]) => (
                  <tr key={c}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className={`${A} font-semibold`}>
                        {c}
                      </a>
                    </th>
                    <td className={TD}>{d}</td>
                    <td className={TD}>{h}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="source" className={CARD} aria-labelledby="source-title">
          <h2 id="source-title" className={H2}>
            RRC ER Last Date: Official Source (www.rrcer.org Notice Board)
          </h2>
          <p className={P}>The RRC ER last date is published on the notice board of www.rrcer.org.</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-gray-800 leading-relaxed">
            <li>Open www.rrcer.org and go to the Notice Board.</li>
            <li>
              Find “Notification for Engagement of Act Apprentices for Training Slot in Eastern Railway Units”. On{' '}
              {formatDate(R.checkedOn)} it was the 4th row (box 1 below).
            </li>
            <li>Open the PDF; page 1 shows 21.01.2027 at 18:00 hrs (box 3 above).</li>
            <li>From 22 December, look for a separate “Link for online application” row, and for any extension row.</li>
          </ol>
          <Shot
            src="/images/how-to-check/rrc-er-act-apprentice-2026-27-notice-board.jpg"
            w={996}
            h={322}
            alt="RRC ER notice board with box 1 on the row Notification for Engagement of Act Apprentices for Training Slot in Eastern Railway Units, Notice No. RRC/ER/Act Apprentices/2026-27"
          >
            {`www.rrcer.org notice board, ${formatDate(READ_ON)}. Box 1: the 2026-27 notification row.`}
          </Shot>
          <Shot
            src="/images/how-to-check/rrc-er-act-apprentice-2025-26-link-row.jpg"
            w={996}
            h={346}
            alt="Older rows on the RRC ER notice board, with box 1 on Link for online application against Act Apprentice 2025-26 and box 2 on the 2025-26 notification row"
          >
            {`The same board, lower down, ${formatDate(READ_ON)}. Box 1: last year’s separate link row. Box 2: last year’s notification row.`}
          </Shot>
          <p className={P}>
            Changes reach you by the notice board, mobile and e-mail; nothing comes by post (para 7vi).
          </p>
          <h3 className={H3}>Board checks for the 2026-27 notice</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            RRC ER Last Date: Closing Rules (FAQ)
          </h2>
          <div className="mt-4 space-y-3">
            {[
              ['Will the link still work at 11 PM on 21 January?', 'No. The link shuts at 18:00 hrs (6 PM).'],
              [
                'Is there a separate last date for the fee?',
                'No. You pay inside the form, before the same 6 PM close.',
              ],
              [
                'Does RRC ER reopen forms for corrections after 6 PM?',
                'No. No correction is allowed after final submission (para 8ii).',
              ],
              ['On which date is my age checked?', 'The “cut-off date for receiving application”, read as 21.01.2027.'],
              [
                'What if the server is slow on the last day?',
                'Para 6(ii) warns of rush and says to log in again. Finish a day early.',
              ],
            ].map(([q, ans]) => (
              <details key={q} className="rounded-xl border border-gray-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-gray-900">{q}</summary>
                <p className="mt-2 text-gray-800 leading-relaxed">{ans}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation="Railway Recruitment Cell, Eastern Railway"
          formHost="the link on rrcer.org"
          sources={[
            { label: 'Notification No. RRC/ER/Act Apprentices/2026-27 (26 pages)', href: DOCS.notice },
            { label: 'RRC ER notice board', href: DOCS.board },
            { label: '2025-26 notification', href: DOCS.n2526 },
            { label: '2025-26 notice on the trade-name fix', href: DOCS.fix2526 },
            { label: '2024-25 DV cut-off list', href: DOCS.cut2425 },
            { label: '2023-24 DV cut-off list', href: DOCS.cut2324 },
            { label: '2021-22 extension notice', href: DOCS.ext2122 },
            { label: '2019-20 extra-window notice', href: DOCS.win1920 },
          ]}
          updates={[
            { date: READ_ON, text: 'Notice, board and earlier editions read; page written.' },
            {
              date: R.checkedOn,
              text: 'Board re-read; page rebuilt with a stipend section, Hindi lines and research files.',
            },
          ]}
        />
      </div>
    </article>
  );
}
