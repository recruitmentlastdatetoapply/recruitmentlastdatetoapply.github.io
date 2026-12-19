// Indian Navy 10+2 (B.Tech) Cadet Entry Scheme (Permanent Commission), course commencing July 2027. Online
// application 18 Dec 2026 to 11 Jan 2027 on joinindiannavy.gov.in (no closing hour printed). Shortlisting on the
// JEE (Main) 2026 Common Rank List, the same list the Jan 2027 course used. Layout: breadcrumb, hero band (H1, lead),
// dates, countdown, menu, then sections.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import BirthWindowCheck from '@/components/recruitment/BirthWindowCheck';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { BIRTH, DIFFS, DOCS, FAQ, JAN27, SEATS } from './content';

const ID = 'navy-btech-cadet-entry-jul-2027';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = SEATS.ME + SEATS.ECE;
const WINDOW = daysBetween(R.start, R.end) + 1;
const WINDOW_JAN = daysBetween(JAN27.opened, JAN27.lastDate) + 1;
const EXTRA_JAN = daysBetween(JAN27.lastDate, JAN27.extendedTo);

const H1 = 'Indian Navy 10+2 B.Tech Last Date 2027: 11 Jan, Ranked on JEE Main 2026';
const TITLE = 'Indian Navy 10+2 B.Tech Cadet Entry Last Date: 11 Jan 2027 – 60 Seats, Born 2 Jan 2008 to 1 Jul 2010';
const DESCRIPTION = `The Indian Navy 10+2 B.Tech last date for the July 2027 course is ${formatDate(R.end)}. ${TOTAL} seats in ME and ECE, shortlisted on the JEE (Main) 2026 rank list. Birth window, the extended Jan 2027 window, and the advertisement's gaps.`;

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
const H3 = 'text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed';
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

export default function NavyBtechCadetEntryPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Indian Navy 10+2 B.Tech Last Date 2027: Countdown to 11 January and Birth-Date Check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 11 January 2027, the last date for the July 2027 10+2 B.Tech Cadet Entry form',
      'Birth-date check against the window 02 Jan 2008 to 01 Jul 2010, both dates included',
      'The Jan 2027 course beside this one: same JEE (Main) 2026 list, window extended by 11 days',
      'Line-by-line changes between the two advertisements',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Indian Navy|Navy|10+2 B.Tech|10+2 (B.Tech)|B.Tech Cadet Entry|Cadet Entry Scheme|Indian Naval Academy|INA|Ezhimala|भारतीय नौसेना"
      className="pb-12"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="border-b border-gray-200 bg-white">
        <div className={WRAP}>
          <Breadcrumb
            items={[
              { name: 'Home', url: '/' },
              { name: 'Indian Navy 10+2 B.Tech Cadet Entry last date', url: PATH },
            ]}
          />
        </div>
      </div>

      <header className="bg-gradient-to-br from-blue-600 to-blue-900 py-12 text-white sm:py-16">
        <div className={`${WRAP} text-center`}>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{H1}</h1>
          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-blue-50">
            {`The Indian Navy 10+2 B.Tech last date for the July 2027 course is ${weekday(R.end)}, ${formatDate(R.end)}. Applications started on ${weekday(R.start)}, ${formatDate(R.start)}. There are ${TOTAL} cadet seats at the Indian Naval Academy, Ezhimala. You need a JEE (Main) 2026 rank to be called for the SSB interview.`}
          </p>
          <p className="mt-6">
            <a
              href="#dates"
              className="inline-flex min-h-[48px] items-center rounded-full bg-orange-500 px-7 text-base font-medium text-white hover:bg-orange-600"
            >
              Dates and seats ↓
            </a>
          </p>
          <p className="mx-auto mt-6 max-w-[820px] text-sm text-blue-100">
            <Link href={MAINTAINER_URL} className="text-white underline">
              {MAINTAINER}
            </Link>
            {` read the `}
            <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className="text-white underline">
              July 2027 advertisement
            </a>
            {' against the January one on '}
            <a href={DOCS.home} target="_blank" rel="noopener noreferrer" className="text-white underline">
              joinindiannavy.gov.in
            </a>
            {`, ${formatDate(R.checkedOn)}.`}
          </p>
        </div>
      </header>

      <div className={`${WRAP} mt-8 space-y-8`}>
        <section id="dates" className={CARD} aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            The Indian Navy 10+2 B.Tech last date on the advertisement: 11 January, after an 18 December start
          </h2>
          <p className={P}>
            {`Both dates sit in a box at the top of the one-page advertisement. The form stays open ${WINDOW} days, counting both ends. The box gives no time of day for closing.`}
          </p>
          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-[17rem_1fr] gap-x-4 gap-y-2 rounded-xl border border-gray-200 bg-white p-4 text-gray-800">
            <dt className="text-gray-600">Date of Opening</dt>
            <dd>{`${weekday(R.start)}, ${formatDate(R.start)}`}</dd>
            <dt className="text-gray-600">Last Date for Online Application</dt>
            <dd>
              <strong>{`${weekday(R.end)}, ${formatDate(R.end)}`}</strong> (no hour printed)
            </dd>
            <dt className="text-gray-600">SSB interviews</dt>
            <dd>From March 2027, at Bengaluru, Bhopal, Kolkata or Visakhapatnam (para 6.1)</dd>
            <dt className="text-gray-600">Course starts</dt>
            <dd>July 2027, a four-year B.Tech at INA Ezhimala; degree from JNU (para 8.1)</dd>
          </dl>
          <p className={P}>
            {`Seats: ${SEATS.ME} in Mechanical Engineering (ME) and ${SEATS.ECE} in Electronics & Communication Engineering (ECE). Women can take at most ${SEATS.womenMax}, four in each branch.`}
          </p>
        </section>

        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="Indian Navy 10+2 B.Tech Cadet Entry, Jul 2027 course"
            heading="Navy 10+2 B.Tech Cadet Entry last date countdown: days left until 11 January"
          />
        </div>

        <nav
          aria-label="Sections on the Navy B.Tech entry"
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12"
        >
          <p className="text-sm text-gray-600">Jump within this Navy cadet entry guide</p>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
            <li>
              <a href="#born" className={A}>
                The birth-date window
              </a>
            </li>
            <li>
              <a href="#jee" className={A}>
                Why only JEE (Main) 2026 counts
              </a>
            </li>
            <li>
              <a href="#jan-course" className={A}>
                The Jan 2027 course and its extension
              </a>
            </li>
            <li>
              <a href="#form" className={A}>
                Scans and rules for the form
              </a>
            </li>
            <li>
              <a href="#gaps" className={A}>
                Gaps in the July advertisement
              </a>
            </li>
            <li>
              <a href="#check" className={A}>
                Watching the Navy site
              </a>
            </li>
            <li>
              <a href="#faq" className={A}>
                Five date questions
              </a>
            </li>
          </ul>
        </nav>

        <section id="born" className={CARD} aria-labelledby="born-title">
          <h2 id="born-title" className={H2}>
            Your birthday must fall from 02 January 2008 to 01 July 2010
          </h2>
          <p className={P}>
            Para 2 gives one birth window for both branches, with both end dates allowed. Before the Indian Navy 10+2
            B.Tech last date, check your date of birth as printed on your Class 10 or 12 certificate.
          </p>
          <div className="mt-4">
            <BirthWindowCheck windows={BIRTH} pageRef="advertisement para 2" />
          </div>
          <p className={P}>
            You must also be unmarried, and stay so through training. Note 3.3 says a cadet who marries in training is
            discharged and must repay the full cost.
          </p>
        </section>

        <section id="jee" className={CARD} aria-labelledby="jee-title">
          <h2 id="jee-title" className={H2}>
            Only a JEE (Main) 2026 rank counts, not 2027
          </h2>
          <p className={P}>
            Para 4 opens this entry only to students who sat JEE (Main) 2026. The Navy calls people to the SSB, its
            interview board, using that year&apos;s Common Rank List (CRL) from NTA.
          </p>
          <ul className={UL}>
            <li>Type your CRL rank in the form (para 6.1).</li>
            <li>Pick one branch, ME or ECE. Para 6.1 lets the Navy set a different cut-off for each.</li>
            <li>Send only one application. Note 1.1 cancels anyone who applies twice for this course.</li>
            <li>Marks (para 3): at least 70% across PCM in Class 12, and 50% in English in Class 10 or 12.</li>
          </ul>
        </section>

        <section id="jan-course" className={CARD} aria-labelledby="jan-course-title">
          <h2 id="jan-course-title" className={H2}>
            The Jan 2027 course used the same rank list, and its window was extended
          </h2>
          <p className={P}>
            {`The Navy's previous advertisement was for the course starting January 2027. It also took JEE (Main) 2026 ranks. Its form opened on ${formatDate(JAN27.opened)}. That Indian Navy 10+2 B.Tech last date was ${formatDate(JAN27.lastDate)}, a ${WINDOW_JAN}-day window.`}
          </p>
          <p className={P}>
            {`The site's events list then posted "extended upto 29 Jun 26". That gave ${EXTRA_JAN} more days. The Navy's SSC June 2027 window was extended the same summer, to 3 August 2026. This is a record of 2026, not a forecast for this course.`}
          </p>
          <p className={P}>
            The picture below puts both courses on one scale: when each took forms, and which birth dates each allowed.
          </p>
          <Figure
            src="/images/how-to-check/navy-btech-jan-vs-jul-2027.png"
            w={820}
            h={400}
            alt="Two charts: application windows (Jan 2027 course 29 May to 18 Jun 2026, extended to 29 Jun; Jul 2027 course 18 Dec 2026 to 11 Jan 2027) and allowed birth dates (02 Jul 2007 to 01 Jan 2010, and 02 Jan 2008 to 01 Jul 2010), with the overlap shaded"
          >
            {`Births from ${formatDate(BIRTH[0].from)} to ${formatDate(JAN27.bornTo)} fit both courses' age rule.`}
          </Figure>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <caption className="caption-top text-left text-sm text-gray-700 pb-2">
                What changed between the Jan 2027 and Jul 2027 advertisements
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={TH}>
                    Rule
                  </th>
                  <th scope="col" className={TH}>
                    Jan 2027 course
                  </th>
                  <th scope="col" className={TH}>
                    Jul 2027 course
                  </th>
                </tr>
              </thead>
              <tbody>
                {DIFFS.map((d) => (
                  <tr key={d.what}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      {d.what}
                    </th>
                    <td className={TD}>{d.jan}</td>
                    <td className={TD}>{d.jul}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            Sources:{' '}
            <a href={DOCS.advertJan27} target="_blank" rel="noopener noreferrer" className={A}>
              Jan 2027 advertisement
            </a>
            ,{' '}
            <a href={DOCS.extensionJan27} target="_blank" rel="noopener noreferrer" className={A}>
              its extension notice
            </a>{' '}
            and the{' '}
            <a href={DOCS.extensionSscJun27} target="_blank" rel="noopener noreferrer" className={A}>
              SSC extension notice
            </a>
            .
          </p>
        </section>

        <section id="form" className={CARD} aria-labelledby="form-title">
          <h2 id="form-title" className={H2}>
            Scans to keep ready, and no changes after you submit
          </h2>
          <p className={P}>
            You register and apply on joinindiannavy.gov.in (para 10). The site added a step-by-step{' '}
            <a href={DOCS.procedure} target="_blank" rel="noopener noreferrer" className={A}>
              application procedure
            </a>{' '}
            on 17 December.
          </p>
          <ul className={UL}>
            <li>
              Scan in JPG or TIFF: birth proof, Class 10 and 12 mark sheets, and a recent colour photo (para 10.2).
            </li>
            <li>A scan that cannot be read gets the form rejected (para 10.3).</li>
            <li>Para 10.4 makes a submitted form final and refuses change requests.</li>
            <li>Keep the same email and mobile number until selection ends; SSB calls come by both (para 6.2).</li>
          </ul>
          <p className={P}>
            Print the form and carry it, with original documents, to the SSB. First-time SSB candidates get AC 3-tier
            rail fare, so bring a cheque leaf or passbook page (para 6.6).
          </p>
        </section>

        <section id="gaps" className={CARD} aria-labelledby="gaps-title">
          <h2 id="gaps-title" className={H2}>
            Gaps in the July advertisement
          </h2>
          <ul className={UL}>
            <li>
              Para 10.2 tells you to carry documents &quot;as mentioned in Para 10(b)&quot;. There is no Para 10(b).
            </li>
            <li>
              The upload list no longer names the JEE (Main) score card, as the January one did. Yet para 6.1 still asks
              for your CRL rank.
            </li>
            <li>The last date has no hour, and the advertisement says nothing at all about an application fee.</li>
            <li>The file is dated 15 December, three days before the form opened.</li>
          </ul>
        </section>

        <section id="check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            The Navy posts window changes in its &quot;Upcoming Events&quot; box
          </h2>
          <p className={P}>
            {`At 12:34 PM IST on ${formatDate(R.checkedOn)}, the home page's "Upcoming Events" box said the window "will be live from 18 Dec 26 - 11 Jan 27". The login page shows no list of entries without signing in, so that box is the public record.`}
          </p>
          <p className={P}>
            When the Navy stretched the Jan 2027 window, it posted a new item in the same box: &quot;extended upto 29
            Jun 26&quot;. An extension of this course would most likely appear there too.
          </p>
          <ol className="mt-3 space-y-1.5 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>Open joinindiannavy.gov.in.</li>
            <li>Read the &quot;Upcoming Events&quot; box, below the Officers news bar. Use its arrows to scroll.</li>
            <li>Open &quot;Download Advertisement&quot; and check the dates bar at the top.</li>
          </ol>
          <p className={P}>Picture 1 shows the two B.Tech items in that box on 19 December.</p>
          <Figure
            src="/images/how-to-check/navy-btech-jul-2027-events.jpg"
            w={392}
            h={448}
            alt="joinindiannavy.gov.in Upcoming Events: 'Online application window for 10+2 (B.TECH) Cadet entry Jul 27 Course will be live from 18 Dec 26 - 11 Jan 27' (1) and the application procedure download (2)"
          >
            Picture 1, the Upcoming Events box at 12:34 PM IST. (1) The Jul 27 window, &quot;18 Dec 26 - 11 Jan
            27&quot;. (2) The link to the application procedure.
          </Figure>
          <p className={P}>Picture 2 crops the advertisement&apos;s top: its two dates and the Age column.</p>
          <Figure
            src="/images/how-to-check/navy-btech-jul-2027-advert-dates.jpg"
            w={1780}
            h={368}
            alt="Advertisement top: Date of Opening - 18 Dec 2026 (1); Last Date for Online Application - 11 Jan 2027 (2); Born between 02 Jan 2008 and 01 Jul 2010 (both dates inclusive) (3)"
          >
            Picture 2, the advertisement. (1) &quot;Date of Opening - 18 Dec 2026&quot;. (2) &quot;Last Date for Online
            Application - 11 Jan 2027&quot;. (3) The birth window in the Age column.
          </Figure>

          <h3 className={`${H3} mt-6`}>What each visit to the Navy site found</h3>
          <ul className="mt-2 space-y-2 text-gray-700">
            {R.changes.map((c) => (
              <li key={c.date + c.text.slice(0, 16)}>
                {formatDate(c.date)}: {c.text}
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            JEE year, a second try, closing time and medicals
          </h2>
          <p className={P}>Every answer below cites the July 2027 advertisement by para or note number.</p>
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
          formHost="joinindiannavy.gov.in (register, then apply online)"
          sources={[
            { label: '10+2 (B.Tech) Cadet Entry advertisement, Jul 2027 course', href: DOCS.advert },
            { label: 'Application procedure (posted 17 Dec 2026)', href: DOCS.procedure },
            { label: 'Join Indian Navy home page, Upcoming Events', href: DOCS.home },
            { label: '10+2 (B.Tech) Cadet Entry advertisement, Jan 2027 course', href: DOCS.advertJan27 },
            { label: 'Jan 2027 window extension notice', href: DOCS.extensionJan27 },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
