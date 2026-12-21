// RRC Eastern Railway, Act Apprentices 2026-27: 3,304 training slots in nine units.
// Online link 22.12.2026 10:00 hrs to 21.01.2027 18:00 hrs; merit from 10th and ITI marks, no exam.
// Facts from the 26-page notification (file dated 15.12.2026), earlier editions and notices on rrcer.org, read 19 Dec 2026.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { CUT_2425, DOCS, FAQ, UNITS, YEARS } from './content';

const ID = 'rrc-er-act-apprentice-2026-27';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
// Full read of the notice and the screenshots: 19 Dec. Latest notice-board check: R.checkedOn at BOARD_TIME.
const READ_ON = '2026-12-19';
const CHECK_TIME = '3:07 PM IST';
const BOARD_TIME = '9:44 AM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = UNITS.reduce((a, u) => a + u.now, 0);
const n = (x: number) => x.toLocaleString('en-IN');
const BEFORE = UNITS.reduce((a, u) => a + (u.before ?? 0), 0);
const NEW_UNITS = UNITS.filter((u) => u.before === null);
const NEW_SLOTS = NEW_UNITS.reduce((a, u) => a + u.now, 0);
const WINDOW_DAYS = daysBetween(R.start, R.end);
const TO_OPEN = daysBetween(READ_ON, R.start);
const CUT_GAP_2324 = daysBetween('2023-10-26', '2024-02-22');
const CUT_GAP_2425 = daysBetween('2024-10-23', '2025-03-18');

const H1 = 'RRC ER Act Apprentice Recruitment Last Date: 21 January 2027 at 6 PM, Form Opens 22 December';
const TITLE = 'RRC ER Act Apprentice Recruitment Last Date 2026-27: 21 Jan 2027, 6 PM, 3,304 Slots';
const DESCRIPTION = `The RRC ER Act Apprentice recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}, at 6 PM. The online link opens on ${formatDate(R.start)} at 10 AM. ${n(TOTAL)} slots in nine Eastern Railway units, merit from 10th and ITI marks.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1200px] mx-auto px-4 sm:px-8';
const CARD = 'scroll-mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12 sm:py-8';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const H3 = 'mt-6 text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed';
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

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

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
      'Slots in all nine Eastern Railway units, compared with 2025-26',
      'Every RRC ER apprentice drive since 2019-20: dates, closing hour and later notices',
    ],
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Railway Recruitment Cell|RRC ER|RRC-ER|RRC/ER|Eastern Railway|Act Apprentices|Act Apprentice|पूर्व रेलवे"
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

      <header className="bg-gradient-to-br from-blue-600 to-blue-900 py-12 text-white sm:py-16">
        <div className={`${WRAP} text-center`}>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{H1}</h1>
          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-blue-50">
            {`Eastern Railway is taking ${n(TOTAL)} Act Apprentices for training in 2026-27. The RRC ER Act Apprentice recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}, and the link shuts at 6 PM. It opens on ${weekday(R.start)}, ${formatDate(R.start)}, at 10 AM. There is no exam; your 10th and ITI marks decide.`}
          </p>
          <p className="mt-6">
            <a
              href="#dates"
              className="inline-flex min-h-[48px] items-center rounded-full bg-orange-500 px-7 text-base font-medium text-white hover:bg-orange-600"
            >
              Opening and closing times ↓
            </a>
          </p>
          <p className="mx-auto mt-6 max-w-[820px] text-sm text-blue-100">
            {`All 26 notification pages read on ${formatDate(READ_ON)}, ${CHECK_TIME}; notice board re-read on ${formatDate(R.checkedOn)}, ${BOARD_TIME}. Page by `}
            <Link href={MAINTAINER_URL} className="text-white underline">
              {MAINTAINER}
            </Link>
            {', from the '}
            <a href={DOCS.notice} target="_blank" rel="noopener noreferrer" className="text-white underline">
              RRC ER notification
            </a>
            .
          </p>
        </div>
      </header>

      <div className={`${WRAP} mt-8 space-y-8`}>
        <section id="dates" className={CARD} aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            RRC ER Act Apprentice last date, opening time and the gap between
          </h2>
          <p className={P}>
            {`The notice was posted a week before the form opens. On ${formatDate(READ_ON)} the form was still ${TO_OPEN} days away.`}
          </p>
          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-[17rem_1fr] gap-x-4 gap-y-2 rounded-xl border border-gray-200 bg-white p-4 text-gray-800">
            <dt className="text-gray-600">Notice posted on the website</dt>
            <dd>{`${weekday(R.noticeDate!)}, ${formatDate(R.noticeDate!)}`}</dd>
            <dt className="text-gray-600">Online link opens</dt>
            <dd>
              <strong>{`${weekday(R.start)}, ${formatDate(R.start)}, 10:00 hrs`}</strong>
            </dd>
            <dt className="text-gray-600">Online link closes</dt>
            <dd>
              <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 18:00 hrs`}</strong>
            </dd>
            <dt className="text-gray-600">Age counted on</dt>
            <dd>“cut-off date for receiving application” (read as 21 January 2027)</dd>
            <dt className="text-gray-600">Merit list and DV</dt>
            <dd>No date given</dd>
          </dl>
          <p className={P}>
            {`That is ${WINDOW_DAYS} days and 8 hours of open form. The countdown below counts to the start of 22 December, so add 10 hours to its opening time.`}
          </p>
          <Figure
            src="/images/how-to-check/rrc-er-act-apprentice-2026-27-schedule.jpg"
            w={1120}
            h={472}
            alt="Schedule table on page 1 of the RRC ER Act Apprentices 2026-27 notification with 1 Notice No. RRC/ER/Act Apprentices/2026-27, 2 opening date 22.12.2026 at 10:00 hrs and 3 closing date 21.01.2027 at 18:00 hrs marked"
          >
            Page 1 of the notification. 1: Notice No. RRC/ER/Act Apprentices/2026-27. 2: opening, 22.12.2026 at 10:00
            hrs. 3: closing, 21.01.2027 at 18:00 hrs.
          </Figure>
        </section>

        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="RRC ER Act Apprentices 2026-27"
            heading="RRC ER Apprentice Last Date Countdown: Time Until 6 PM on 21 January 2027"
          />
        </div>

        <nav
          aria-label="RRC ER apprentice sections"
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12"
        >
          <p className="text-sm text-gray-600">Sections</p>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-sm">
            {[
              ['age', 'Age on 21 January'],
              ['merit', 'Marks decide, not an exam'],
              ['slots', 'Nine units, 3,304 slots'],
              ['history', 'Dates in earlier years'],
              ['check', 'Watch the notice board'],
              ['faq', 'Five settled questions'],
            ].map(([id, t]) => (
              <li key={id}>
                <a href={`#${id}`} className={A}>
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Your age on 21 January 2027: at least 15, not yet 24
          </h2>
          <p className={P}>
            Para 4A counts age on the “cut-off date for receiving application”. The notice does not name that day. The
            only receiving deadline it gives is the RRC ER Act Apprentice recruitment last date, 21 January 2027, so
            this page uses it.
          </p>
          <ul className={UL}>
            <li>You must have completed 15 years and must not have completed 24.</li>
            <li>As UR, your birthday must fall between 22 January 2003 and 21 January 2012, counting both ends.</li>
            <li>Extra years: 5 for SC and ST, 3 for OBC-NCL, 10 for PwBD.</li>
            <li>
              Ex-servicemen: up to 10 extra years, worked out from their defence service plus 3 years (para 4A-iv).
            </li>
            <li>Applying against a UR slot? No age relaxation for anyone, whatever the community (para 3i).</li>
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
            No exam: the average of your 10th and ITI marks ranks you
          </h2>
          <p className={P}>
            Para 5iii gives the formula and an example. With 80.58% in Class 10 and 91.68% in ITI, your merit mark is
            half of their sum: 86.13.
          </p>
          <ul className={UL}>
            <li>Class 10 needs at least 50% in aggregate. Best-of-five or best-of-four marks are not used.</li>
            <li>
              The ITI must be in the notified trade, from NCVT or SCVT. Wood Work Technician counts for Carpenter.
            </li>
            <li>Lists are made trade by trade, unit by unit and community by community. There is no single list.</li>
            <li>1.5 times the slots in each list are called for document verification (DV).</li>
            <li>A tie goes to the older candidate, then to whoever passed Class 10 first.</li>
          </ul>
          <p className={P}>
            How high did marks need to be? For the RRC ER Act Apprentice drive of 2024-25, the UR cut-offs at Howrah for
            DV were:
          </p>
          <div className="mt-3 max-w-md overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="p-3 text-left text-sm text-gray-600">
                Howrah, UR, 2024-25 (notice of 18/03/2025)
              </caption>
              <tbody>
                {CUT_2425.map(([t, m]) => (
                  <tr key={t}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {t}
                    </th>
                    <td className={TD}>{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            A past year’s figures, from the <Out href={DOCS.cut2425}>2024-25 cut-off list</Out>. This year’s cut-off
            depends on who applies.
          </p>
        </section>

        <section id="slots" className={CARD} aria-labelledby="slots-title">
          <h2 id="slots-title" className={H2}>
            {`${n(TOTAL)} slots this time, ${n(TOTAL - BEFORE)} more than 2025-26`}
          </h2>
          <p className={P}>
            {`Five units kept the same numbers. Kanchrapara rose and Malda fell. Two units appear for the first time and add ${n(NEW_SLOTS)} slots between them: ${NEW_UNITS.map((u) => u.unit).join(' and ')}.`}
          </p>
          <Figure
            src="/images/how-to-check/rrc-er-apprentice-slots-by-unit-2025-vs-2026.png"
            w={960}
            h={610}
            alt="Bar chart of Eastern Railway Act Apprentice slots by unit in 2025-26 and 2026-27: Jamalpur 667, Howrah 659, Liluah 612, Sealdah 440 and Asansol 412 unchanged; Kanchrapara 187 to 222; Malda 138 to 131; IOH/KPA and CPOH/KPA 106 new; Signal Workshop Howrah 55 new"
          >
            {`Slots per unit, 2025-26 against 2026-27. The total went from ${BEFORE.toLocaleString('en-IN')} to ${TOTAL.toLocaleString('en-IN')}.`}
          </Figure>
          <ul className={UL}>
            <li>Fitter is the biggest trade: 281 slots at Howrah alone, 251 at Jamalpur and 240 at Liluah.</li>
            <li>Rs 100 is the fee, paid online; SC, ST, PwBD and women pay nothing (para 6).</li>
            <li>Send one form only and rank the units inside it. More than one form gets you rejected (para 9g).</li>
            <li>
              Slots are “provisional”. They may go up, down or to nil, and the whole notice can be cancelled (section
              2).
            </li>
          </ul>
        </section>

        <section id="history" className={CARD} aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            How RRC ER’s apprentice dates moved in earlier years
          </h2>
          <p className={P}>
            The RRC ER Act Apprentice recruitment last date has not always held. Two earlier drives got more time, each
            through a notice on the board. The closing hour also changes: 17:00 in 2024-25, 23:59 in 2025-26 and 18:00
            now.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="sr-only">RRC ER Act Apprentice drives since 2019-20</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Year and window
                  </th>
                  <th scope="col" className={TH}>
                    What came next
                  </th>
                </tr>
              </thead>
              <tbody>
                {YEARS.map((y) => (
                  <tr key={y.year}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      <a href={y.href} target="_blank" rel="noopener noreferrer" className={`${A} font-semibold`}>
                        {y.year}
                      </a>
                      <span className="block text-xs text-gray-500">{y.window}</span>
                      <span className="block text-xs text-gray-500">{`Close: ${y.close}`}</span>
                    </th>
                    <td className={TD}>{y.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            {`The DV cut-off list came ${CUT_GAP_2324} days after closing in 2023-24 and ${CUT_GAP_2425} days after in 2024-25. These are past gaps; RRC ER gives no date for 2026-27.`}
          </p>
        </section>

        <section id="check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            The notice is on the board; the apply link row is not, yet
          </h2>
          <p className="mt-3 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            {`${formatDate(R.checkedOn)}, ${BOARD_TIME}: the 2026-27 notification row is still up, and no “Link for online application” row for 2026-27 has appeared. The link is due at 10 AM on ${formatDate(R.start)}.`}
          </p>
          <p className={P}>
            RRC ER posts the form link as a separate row on its notice board. In 2025-26 it sat apart from the
            notification row. The 2021-22 extension also came as its own row, headed “EXTENSION OF LAST DATE”.
          </p>
          <Figure
            src="/images/how-to-check/rrc-er-act-apprentice-2026-27-notice-board.jpg"
            w={996}
            h={322}
            alt="RRC ER notice board with row 1 marked: Notification for Engagement of Act Apprentices for Training Slot in Eastern Railway Units, Notice No. RRC/ER/Act Apprentices/2026-27"
          >
            {`www.rrcer.org notice board, ${formatDate(READ_ON)}. 1: the 2026-27 notification row.`}
          </Figure>
          <Figure
            src="/images/how-to-check/rrc-er-act-apprentice-2025-26-link-row.jpg"
            w={996}
            h={346}
            alt="Older rows on the RRC ER notice board with 1 Link for online application against Act Apprentice 2025-26 and 2 the 2025-26 notification row marked"
          >
            {`The same board, lower down, ${formatDate(READ_ON)}. 1: last year’s separate link row. 2: last year’s notification row. Look for a 2026-27 row like 1 from 22 December.`}
          </Figure>
          <p className={P}>
            The office has moved. This notice gives NKG Building, 11th Floor, 14 Strand Road, Kolkata 700 001. The
            2025-26 papers gave 56 C.R. Avenue.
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
            Five questions the 2026-27 notice settles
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
            { date: R.checkedOn, text: 'Notice board re-read before publishing; no new notice for this drive.' },
          ]}
        />
      </div>
    </article>
  );
}
