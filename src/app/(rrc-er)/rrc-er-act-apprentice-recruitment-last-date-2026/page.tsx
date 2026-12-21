// RRC Eastern Railway, Act Apprentices 2026-27: 3,304 training slots in nine units.
// Online link 22.12.2026 10:00 hrs to 21.01.2027 18:00 hrs; merit from 10th and ITI marks, no exam.
// Option B layout. Research behind every value: research/rrc-er-act-apprentice-recruitment-last-date-2026/.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { CAT_NAMES, CUT_2425, DOCS, FAQ, FITTER, UNITS, YEARS } from './content';

const ID = 'rrc-er-act-apprentice-2026-27';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
// Full read of the notice and the screenshots: 19 Dec. Latest notice-board check: R.checkedOn at BOARD_TIME.
const READ_ON = '2026-12-19';
const CHECK_TIME = '3:07 PM IST';
const BOARD_TIME = '9:44 AM IST';
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const n = (x: number) => x.toLocaleString('en-IN');

const TOTAL = UNITS.reduce((a, u) => a + u.now, 0);
const BEFORE = UNITS.reduce((a, u) => a + (u.before ?? 0), 0);
const NEW_UNITS = UNITS.filter((u) => u.before === null);
const NEW_SLOTS = NEW_UNITS.reduce((a, u) => a + u.now, 0);
const CAT_TOTALS = CAT_NAMES.map((c, i) => ({ c, v: UNITS.reduce((a, u) => a + u.cats[i], 0) })).sort(
  (a, b) => b.v - a.v,
);
const FITTER_TOTAL = FITTER.reduce((a, x) => a + x, 0);
const FITTER_SHARE = Math.round((FITTER_TOTAL / TOTAL) * 100);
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
  ['Slots on offer', `${n(TOTAL)} in ${UNITS.length} Eastern Railway units`],
  ['How you are ranked', 'Average of your 10th % and ITI %; no exam'],
  ['Age on 21 Jan 2027', 'Completed 15, not yet 24'],
  ['Lowest 10th marks', '50% in aggregate'],
  ['Fee', 'Rs 100 online; nil for SC, ST, PwBD and women'],
  ['Merit list date', 'Not given in the notice'],
];

const MENU: [string, string][] = [
  ['merit', 'Marks, not an exam'],
  ['age', 'Born between 2003 and 2012?'],
  ['stipend', 'Stipend, not salary'],
  ['slots', `${n(TOTAL)} slots by unit`],
  ['history', 'Earlier years and list timing'],
  ['check', 'Where the link row will show'],
  ['faq', 'Five settled points'],
];

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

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
      'What the notice says, and does not say, about the stipend',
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
          <p className="mt-2 text-sm text-gray-600">
            {`All 26 notification pages read on ${formatDate(READ_ON)}, ${CHECK_TIME}; notice board re-read on ${formatDate(R.checkedOn)}, ${BOARD_TIME}. Page by `}
            <Link href={MAINTAINER_URL} className="underline">
              {MAINTAINER}
            </Link>
            {', from the '}
            <Out href={DOCS.notice}>RRC ER notification</Out>.
          </p>

          <div className="mt-5 grid grid-cols-1 items-start gap-6 min-[960px]:grid-cols-[1.15fr_1fr] min-[960px]:gap-8">
            <div className="border-l-4 border-blue-600 pl-4">
              <p id="cp-lead" className="text-lg leading-relaxed text-gray-900">
                {`The RRC ER Act Apprentice recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}, and the online link shuts at 6 PM. It opens on ${weekday(R.start)}, ${formatDate(R.start)}, at 10 AM. Eastern Railway is filling ${n(TOTAL)} training slots in ${UNITS.length} units. There is no exam: your 10th and ITI marks decide.`}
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
              <p className="text-xs font-bold uppercase tracking-wide text-blue-800">From link to printout</p>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-gray-900">
                <li>From 10 AM on 22 December, open the new link row on the www.rrcer.org notice board.</li>
                <li>Type your name, father’s name and birth date exactly as your Matriculation certificate shows.</li>
                <li>Pay Rs 100 online, unless you are SC, ST, PwBD or a woman.</li>
                <li>Submit before 6 PM on 21 January 2027, then print the filled form.</li>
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
          />
        </div>
        <p className="text-sm text-gray-600">
          The countdown treats 22 December as open from midnight. The real link opens 10 hours later, at 10 AM.
        </p>

        <nav aria-label="On this page" className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-wide text-gray-600">
            Go to: marks, age, stipend, slots, past years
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
            <li>Marks come from what you type in the form. Wrong details cancel your claim (para 5i).</li>
            <li>
              Bring a medical certificate to DV, in the Schedule-II format attached to the notice. A gazetted government
              doctor must sign it: Assistant Surgeon or higher (para 4C).
            </li>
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
              Ex-servicemen: up to 10 extra years, worked out from their defence service plus 3 years, after at least 6
              months of service at a stretch (para 4A-iv).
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

        <section id="stipend" className={CARD} aria-labelledby="stipend-title">
          <h2 id="stipend-title" className={H2}>
            RRC ER apprentice salary? The notice pays a stipend and prints no rupee figure
          </h2>
          <p className={P}>
            Para 10(i) says those finally engaged get stipends “at the prescribed rate as per extant provisions”. No
            amount appears anywhere in the 26 pages, so this page gives none.
          </p>
          <p lang="hi" className={HI}>
            स्टाइपेंड “तय दर” पर मिलेगा, पर नोटिस में उसकी रकम कहीं नहीं लिखी है।
          </p>
          <p className={P}>
            This is training under the Apprentices Act, 1961, not a job. Para 10(ii) says it gives no right to a railway
            post by itself.
          </p>
          <p lang="hi" className={HI}>
            यह नौकरी नहीं है; यह अप्रेंटिस एक्ट 1961 के तहत ईस्टर्न रेलवे में ट्रेनिंग है।
          </p>
          <p className={P}>
            The training still counts later. Para 10(iii) keeps 20% of the vacancies in a Level 1 railway recruitment
            (the old Group D, Grade Pay Rs 1,800) for course-completed Act Apprentices trained in railway units. They
            must also reach the minimum qualifying marks in the written exam.
          </p>
        </section>

        <section id="slots" className={CARD} aria-labelledby="slots-title">
          <h2 id="slots-title" className={H2}>
            {`${n(TOTAL)} slots this time, ${n(TOTAL - BEFORE)} more than 2025-26`}
          </h2>
          <p className={P}>
            {`Five units kept the same numbers. Kanchrapara rose and Malda fell. Two units appear for the first time and add ${n(NEW_SLOTS)} slots between them: ${NEW_UNITS.map((u) => u.unit).join(' and ')}.`}
          </p>
          <Shot
            src="/images/how-to-check/rrc-er-apprentice-slots-by-unit-2025-vs-2026.png"
            w={960}
            h={610}
            alt="Bar chart of Eastern Railway Act Apprentice slots by unit in 2025-26 and 2026-27: Jamalpur 667, Howrah 659, Liluah 612, Sealdah 440 and Asansol 412 unchanged; Kanchrapara 187 to 222; Malda 138 to 131; IOH/KPA and CPOH/KPA 106 new; Signal Workshop Howrah 55 new"
          >
            {`Slots per unit, 2025-26 against 2026-27. The total went from ${n(BEFORE)} to ${n(TOTAL)}.`}
          </Shot>
          <ul className={UL}>
            <li>
              {`Fitter alone has ${n(FITTER_TOTAL)} slots, ${FITTER_SHARE}% of the total: 281 at Howrah, 251 at Jamalpur and 240 at Liluah.`}
            </li>
            <li>Welder (G&amp;E) has 218 slots at Jamalpur; Electrician has 220 at Howrah.</li>
            <li>{`By community: ${CAT_TOTALS.map((x) => `${x.c} ${n(x.v)}`).join(', ')}.`}</li>
            <li>4% of the slots in every unit are kept for PwBD candidates.</li>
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
          <h3 className={H3}>When will the 2026-27 merit list come?</h3>
          <p className={P}>
            The notice gives no date for the merit list, the DV lists or any result. What exists is the past: the DV
            cut-off list came {CUT_GAP_2324} days after closing in 2023-24 and {CUT_GAP_2425} days after in 2024-25.
          </p>
          <p lang="hi" className={HI}>
            2026-27 की मेरिट लिस्ट की तारीख नोटिस में नहीं दी गई है।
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
          <Shot
            src="/images/how-to-check/rrc-er-act-apprentice-2026-27-schedule.jpg"
            w={1120}
            h={472}
            alt="Page 1 of the RRC ER notification, with box 1 on Notice No. RRC/ER/Act Apprentices/2026-27, box 2 on the opening date 22.12.2026 at 10:00 hrs and box 3 on the closing date 21.01.2027 at 18:00 hrs"
          >
            Page 1 of the notification. Box 1: Notice No. RRC/ER/Act Apprentices/2026-27. Box 2: opening, 22.12.2026 at
            10:00 hrs. Box 3: closing, 21.01.2027 at 18:00 hrs.
          </Shot>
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
            {`The same board, lower down, ${formatDate(READ_ON)}. Box 1: last year’s separate link row. Box 2: last year’s notification row. Look for a 2026-27 row like box 1 from 22 December.`}
          </Shot>
          <ul className={UL}>
            <li>
              Nothing comes by post. RRC ER sends updates to the mobile number and e-mail in your form (para 7vi).
            </li>
            <li>
              The office has moved. This notice gives NKG Building, 11th Floor, 14 Strand Road, Kolkata 700 001. The
              2025-26 papers gave 56 C.R. Avenue.
            </li>
            <li>
              Looking for RRC SER? That is South Eastern Railway, a different zone with its own notice. This page covers
              Eastern Railway only.
            </li>
            <li>
              The Railway has appointed no coaching or facilitation centre; selection is on merit alone (para 10vi).
            </li>
          </ul>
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
          <div className="mt-4 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-gray-900">{f.q}</summary>
                <p className="mt-2 text-gray-800 leading-relaxed">{f.a}</p>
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
