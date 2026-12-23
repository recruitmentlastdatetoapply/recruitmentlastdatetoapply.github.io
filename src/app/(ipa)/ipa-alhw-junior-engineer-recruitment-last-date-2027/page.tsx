// IPA recruitment for Andaman Lakshadweep Harbour Works, advertisement 2026/ALHW/01 (27.11.2026): JE Civil 20 and
// JE Mechanical 8. Written in plain, short sentences. Last date 7 Jan 2027 with no closing hour anywhere; age taken
// on that same day; three IPA documents giving three fee tables; an online-test-only selection while the portal
// schedule still lists interviews; and IPA's Chennai Port drive of 2026, extended by a notice on its job page.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_POSTS, CBT, CENTRES, CHENNAI, DOCS, FAQ, FEES, SEATS } from './content';

const ID = 'ipa-alhw-je-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '2:24 PM IST';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const day = (iso: string) => DAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const CIVIL = SEATS.reduce((a, s) => a + s.civil, 0);
const MECH = SEATS.reduce((a, s) => a + s.mech, 0);
const TOTAL = CIVIL + MECH;
const CBT_TOTAL = CBT.reduce((a, c) => a + c.marks, 0);
const TECH = CBT[0].marks;
const TECH_PASS = Math.round(TECH * 0.6);
const WINDOW = daysBetween(R.start, R.end);
const CH_FIRST = daysBetween(CHENNAI.opened, CHENNAI.closed);
const CH_EXTRA = daysBetween(CHENNAI.closed, CHENNAI.extendedTo);
const CH_TO_CBT = daysBetween(CHENNAI.extendedTo, CHENNAI.cbt);

const H1 = `IPA ALHW Junior Engineer Recruitment 2026: Last Date to Apply 7 January`;
const TITLE = `IPA ALHW Junior Engineer Last Date 2027: 7 Jan – ${CIVIL} Civil + ${MECH} Mechanical JE Posts, Simple Guide`;
const DESCRIPTION = `The IPA ALHW Junior Engineer last date to apply is ${day(R.end)}, ${formatDate(R.end)}, and no closing time is given. ${TOTAL} government JE jobs on the Andaman and Lakshadweep islands for diploma holders aged up to 30 on that day. Fee, age, online test and how to check the date, in simple words.`;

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
const TD = 'px-3 py-2 align-top';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';

function Shot({
  src,
  w,
  h,
  alt,
  wide,
  children,
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className="mt-5">
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className={`block ${wide ? 'min-w-[560px] sm:min-w-0' : 'max-w-sm'}`}
        >
          <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
        </a>
      </div>
      {wide && (
        <span data-shared="hint" className="block mt-1 text-xs text-gray-500 sm:hidden">
          Swipe sideways or tap to open full size.
        </span>
      )}
      <figcaption className="mt-2 text-sm text-gray-700 leading-relaxed">{children}</figcaption>
    </figure>
  );
}

export default function IpaAlhwJeLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'IPA ALHW Junior Engineer Last Date 2027: Countdown to 7 Jan, Age 30 Check on the Same Day',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 7 January 2027, the IPA ALHW Junior Engineer last date (advertisement 2026/ALHW/01)',
      'Age check on 7 January 2027 with the SC/ST, OBC and disability relaxations from paragraph 3',
      'Seat table for JE Civil and JE Mechanical by category',
      'The fee as printed in the advertisement, the form guide and the form FAQ, side by side',
      'IPA’s 2026 Chennai Port drive dates, including its 30-day extension, for comparison',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Indian Ports Association|IPA|Andaman Lakshadweep Harbour Works|ALHW|Junior Engineer|JE|एएलएचडब्ल्यू जूनियर इंजीनियर"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'IPA ALHW Junior Engineer last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`Indian Ports Association manages recruitment ${R.advtNo} for ${TOTAL} Andaman Lakshadweep Harbour Works Junior Engineers (${CIVIL} Civil, ${MECH} Mechanical) on jobapply.in. Online filing ends ${day(R.end)}, ${formatDate(R.end)}, without a published closing hour—the openings card leaves brackets empty. Age caps at 30 that day. UR pays Rs 400 and OBC/EWS Rs 300; SC, ST and women are exempt in the notice despite guide notes saying Rs 200.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="IPA ALHW Junior Engineer Timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            noticeDate={R.noticeDate}
            note="No closing hour printed; age 30 max counted on 7 Jan 2027"
          />
        }
        figureCaption={`Notice ${R.advtNo} is dated ${formatDate(R.noticeDate!)}, registration runs ${formatDate(R.start)} through ${formatDate(R.end)}, and age is checked on that final day.`}
        factsLabel="ALHW Junior Engineer overview"
        facts={[
          { label: 'Advt number', value: `${R.advtNo} (dated ${formatDate(R.noticeDate!)})` },
          { label: 'Vacancies', value: `${TOTAL} (${CIVIL} Civil, ${MECH} Mechanical)` },
          { label: 'Pay level', value: 'Level 6 (Rs 35,400–1,12,400 + island allowances)' },
          { label: 'Last date', value: <strong>{`${day(R.end)}, ${formatDate(R.end)} (no hour)`}</strong> },
          { label: 'Age cut-off', value: `${formatDate(R.eligibilityOn!)} (max 30 UR/EWS)` },
          { label: 'Selection', value: `Single ${CBT_TOTAL}-mark CBT (no interview in notice)` },
        ]}
        listTitle="Submit safely before 7 January"
        listItems={[
          <>Scan a recent JPG photo and black-ink signature (≤50 KB) plus PDF documents (≤300 KB).</>,
          <>Check SC/ST/women fee at checkout: if billed Rs 200 instead of nil, contact ipa@jobapply.in first.</>,
          <>Apply separately with separate fees if entering both JE Civil and JE Mechanical.</>,
          <>Complete payment during daytime on 7 January—the portal prints no closing hour.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Fee discrepancies &amp; CBT qualifying marks
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Category / rule</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Printed value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">UR / OBC &amp; EWS fee</th>
                <td className="p-2 border-b">Rs 400 / Rs 300 (all papers agree)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">SC, ST &amp; women fee</th>
                <td className="p-2 border-b font-semibold">No fee (notice) vs Rs 200 (guide/FAQ)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">CBT qualifying bar</th>
                <td className="p-2">{`${TECH_PASS}/${TECH} technical (60%) · ¼ negative`}</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="Sections below"
        jumpLinks={[
          { id: 'job', label: 'About ALHW' },
          { id: 'no-hour', label: 'No closing hour' },
          { id: 'posts', label: 'Seats by branch' },
          { id: 'fee', label: 'Fee mismatch' },
          { id: 'age', label: 'Age on 7 Jan' },
          { id: 'cbt', label: 'CBT pattern' },
          { id: 'chennai', label: 'Chennai Port drive' },
          { id: 'date-check', label: 'Check IPA pages' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Advt ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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
          <LastDateCountdown recruitmentId={ID} label="IPA ALHW Junior Engineer (Civil/Mechanical)" />
        </div>

        <section id="job" className={CARD} aria-labelledby="job-title">
          <h2 id="job-title" className={H2}>
            Who ALHW is, and where its Junior Engineers work
          </h2>
          <p className={P}>
            Andaman Lakshadweep Harbour Works (ALHW) is a government office that builds ports and harbours on the
            Andaman, Nicobar and Lakshadweep islands. It comes under the Ministry of Ports, Shipping and Waterways.
            Indian Ports Association (IPA) is only running the hiring for it.
          </p>
          <p className={P}>
            These are permanent central government jobs. The pay scale is Rs 35,400 to Rs 1,12,400 a month (Pay Level
            6), plus extra allowances for island work. The first 2 years are a trial period, called probation. You can
            be sent to work on any island.
          </p>
        </section>

        <section id="no-hour" className={CARD} aria-labelledby="no-hour-title">
          <h2 id="no-hour-title" className={H2}>
            IPA ALHW Junior Engineer last date: 7 January 2027, but with no closing time
          </h2>
          <p className={P}>
            Page 2 of the job notice first called both dates &quot;tentative&quot;, which means not final. Now
            IPA&apos;s job page and the form&apos;s schedule both say 07-Jan-2027, so the date is fixed. The form is
            open for {WINDOW} days, from {formatDate(R.start)}.
          </p>
          <p className={P}>
            But no IPA page gives the time. IPA&apos;s openings list even shows &quot;January 07, 2027 ( hrs)&quot;,
            with an empty space where the hour should be. On older IPA jobs, the deadline was sometimes 5 PM and
            sometimes midnight.
          </p>
          <p className={P}>
            The notice also warns that the website can get slow near the end, and IPA will not help if you miss it
            (paragraph 13). The fee is paid inside the same form. So try to finish everything by the morning of{' '}
            {formatDate(R.end)}.
          </p>
        </section>

        <section id="posts" className={CARD} aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {CIVIL} Civil and {MECH} Mechanical jobs, split by category
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Category</th>
                  <th className={TD}>JE Civil</th>
                  <th className={TD}>JE Mechanical</th>
                </tr>
              </thead>
              <tbody>
                {SEATS.map((s) => (
                  <tr key={s.cat} className="border-t border-gray-100">
                    <td className={TD}>{s.cat}</td>
                    <td className={TD}>{s.civil}</td>
                    <td className={TD}>{s.mech}</td>
                  </tr>
                ))}
                <tr className="border-t border-gray-200 font-semibold">
                  <td className={TD}>Total</td>
                  <td className={TD}>{CIVIL}</td>
                  <td className={TD}>{MECH}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Study needed:</strong> a diploma in Civil or Mechanical Engineering. A B.E./B.Tech or M.E./M.Tech
              in the same branch also counts.
            </li>
            <li>
              One JE Civil job is kept for a person with a disability: hard of hearing, or with one arm, one leg or both
              legs affected.
            </li>
            <li>
              JE Mechanical has no job kept for disabled people. But people with one-leg or hearing disabilities may
              still apply for the general seats.
            </li>
          </ul>
        </section>

        <section id="fee" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            Who pays what: IPA&apos;s three papers give three answers
          </h2>
          <p className={P}>
            The job notice, the form&apos;s &quot;Guidelines to Apply&quot; and the form&apos;s FAQ all list the fee.
            They agree for General, OBC and EWS, but not for SC, ST, women and ex-servicemen:
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Who</th>
                  <th className={TD}>Job notice</th>
                  <th className={TD}>Guide / FAQ</th>
                </tr>
              </thead>
              <tbody>
                {FEES.map((f) => (
                  <tr key={f.who} className="border-t border-gray-100">
                    <td className={TD}>{f.who}</td>
                    <td className={TD}>{f.advert}</td>
                    <td className={TD}>
                      {f.guide === f.faq ? (
                        f.guide
                      ) : (
                        <>
                          {f.guide}
                          <span className="block text-xs text-gray-500">FAQ: {f.faq}</span>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The job notice has a rule for this (section 15, part G(c)): when papers differ, the notice on IPA&apos;s
            website wins. By that rule, SC, ST and women candidates pay nothing. If the payment page still asks them for
            Rs 200, email ipa@jobapply.in or call 9599024188 (the help line on the form page) before paying. Bank
            charges are added on top, and IPA never returns a paid fee (paragraph 7).
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Your age counts on the closing day, 7 January 2027
          </h2>
          <p className={P}>
            {`The table on page 2 says "Maximum Age as on the last date of filing Application". So IPA measures your age on the IPA ALHW Junior Engineer last date itself, ${formatDate(R.eligibilityOn!)}.`}
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>General and EWS: 30 years at most.</li>
            <li>
              OBC: 3 more years. SC and ST: 5 more years. People with a disability: 10 more years (13 for OBC, 15 for
              SC/ST).
            </li>
            <li>If an SC, ST or OBC candidate applies for a General seat, they get no extra years (paragraph 3).</li>
            <li>Government employees can get up to 5 more years, under Central Government orders.</li>
            <li>
              For ex-servicemen the notice prints no number of years; only the form&apos;s FAQ (Q3) gives one, service
              plus 3 years.
            </li>
          </ul>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement page 2 table and paragraph 3"
              reading="The notice gives 30 years. OBC (non-creamy layer) get 3 more, SC and ST 5 more, and people with a disability 10 more (13 for OBC, 15 for SC/ST). EWS get no extra years. This tool does not add the extra years for government employees or ex-servicemen."
            />
          </div>
        </section>

        <section id="cbt" className={CARD} aria-labelledby="cbt-title">
          <h2 id="cbt-title" className={H2}>
            One {CBT_TOTAL}-mark computer test, and no interview in the notice
          </h2>
          <p className={P}>
            Selection is by a computer-based test (CBT) only (paragraph 6). It has {CBT_TOTAL} questions, one mark each:
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Part</th>
                  <th className={TD}>Questions = marks</th>
                </tr>
              </thead>
              <tbody>
                {CBT.map((c) => (
                  <tr key={c.part} className="border-t border-gray-100">
                    <td className={TD}>{c.part}</td>
                    <td className={TD}>{c.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>You get 120 minutes. Each wrong answer takes away a quarter mark, so guessing can hurt.</li>
            <li>
              {`To pass, you need at least ${TECH_PASS} out of ${TECH} in the technical part (60%), and overall 40% for General, 35% for OBC and EWS, or 30% for SC, ST and disabled candidates.`}
            </li>
            <li>
              If two people have the same score, the one with more technical marks goes first. Then the older one.
            </li>
            <li>IPA will announce the test date about 21 days before the test (paragraph 9).</li>
            <li>Test cities in the notice: {CENTRES.join(', ')}. The form&apos;s FAQ (Q23) leaves out Kolkata.</li>
          </ul>
          <p className={P}>
            The form&apos;s schedule page still shows two rows for an interview, and FAQ Q22 talks about an interview
            &quot;where held&quot;. The job notice itself has no interview.
          </p>
        </section>

        <section id="chennai" className={CARD} aria-labelledby="chennai-title">
          <h2 id="chennai-title" className={H2}>
            What happened in IPA&apos;s last online-test hiring, for Chennai Port
          </h2>
          <p className={P}>
            The ALHW form website is a copy of the one IPA used for Chennai Port Authority earlier this year. Its
            browser title still says &quot;IPA-Chennai Port 2026 Recruitment&quot;, and its FAQ still talks about
            Chennai Port jobs. That hiring went like this:
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              <a href={DOCS.chpaAdvert} target="_blank" rel="noopener noreferrer" className={A}>
                Notice {CHENNAI.advt}
              </a>{' '}
              ({CHENNAI.posts} jobs) opened on {formatDate(CHENNAI.opened)} and was set to close on{' '}
              {formatDate(CHENNAI.closed)}, {CH_FIRST} days later.
            </li>
            <li>
              A{' '}
              <a href={DOCS.chpaChange} target="_blank" rel="noopener noreferrer" className={A}>
                &quot;Notice for change of date&quot;
              </a>{' '}
              then moved the closing date to {formatDate(CHENNAI.extendedTo)}, {CH_EXTRA} days more. But the age and
              eligibility date stayed at {formatDate(CHENNAI.closed)}.
            </li>
            <li>
              The computer test was held on {formatDate(CHENNAI.cbt)}, {CH_TO_CBT} days after the new closing date.
            </li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            This shows how IPA handled one earlier hiring and says nothing certain about this one. It does show where
            IPA puts a date change: as a new link on that job&apos;s own page.
          </p>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Where to look if the ALHW JE closing date changes
          </h2>
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: IPA's openings card and the form's schedule both say 07-Jan-2027. The job page has the notice and the "Click here to Apply" link, and no date-change notice yet.`}
          </div>
          <p className={P}>
            For Chennai Port, IPA added the date change as a line of text with a PDF link on the job&apos;s own page
            (ipa.org.in, recruitment-view). Watch the same kind of page for this job, not just the form website.
          </p>

          <Shot
            src="/images/how-to-check/ipa-alhw-je-2026-current-openings.jpg"
            w={370}
            h={447}
            alt="IPA Current Openings card for JE (Civil) 20 posts and JE (Mechanical) 08 posts (1), ADVT No. 2026/ALHW/01 (2) and Application Deadline January 07, 2027 ( hrs) (3)"
          >
            Screenshot 1, IPA&apos;s openings list (ipa.org.in/career-opening) on {formatDate(R.checkedOn)}: (1) the
            ALHW job card; (2) the notice number; (3) the last date, with the hour left blank inside the brackets.
          </Shot>
          <Shot
            src="/images/how-to-check/ipa-alhw-je-2026-portal-schedule.jpg"
            w={692}
            h={235}
            wide
            alt="jobapply.in/IPA2026ALHW Schedule of Selection Process: Last Date of Online Application 07-Jan-2027 (1) and two interview rows marked To be announced later (2)"
          >
            Screenshot 2, the &quot;Schedule&quot; button on the form website: (1) last date 07-Jan-2027, with no time;
            (2) the two interview rows that the job notice does not have.
          </Shot>
          <Shot
            src="/images/how-to-check/ipa-alhw-je-2026-advert-dates.jpg"
            w={772}
            h={178}
            wide
            alt="Page 2 of IPA advertisement 2026/ALHW/01: Online Registration & Fee Payment start 7th December 2026 (tentative) and closing 7th January 2027 (tentative) (1)"
          >
            Screenshot 3, page 2 of the job notice: (1) both dates marked &quot;(tentative)&quot;. The job page and the
            schedule have since confirmed them.
          </Shot>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Both posts, a B.Tech instead of a diploma, file sizes and island postings
          </h2>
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
          formHost="jobapply.in"
          sources={[
            { label: `Advertisement ${R.advtNo} (15 pages)`, href: DOCS.advert },
            { label: 'IPA job page for this drive', href: DOCS.jobPage },
            { label: 'IPA Current Openings', href: DOCS.listing },
            { label: 'IPA career archive', href: DOCS.archive },
            { label: 'jobapply.in form page', href: DOCS.portal },
            { label: 'jobapply.in schedule', href: DOCS.schedule },
            { label: 'Guidelines to Apply (portal guide)', href: DOCS.guide },
            { label: 'Portal FAQ', href: DOCS.faq },
            { label: `Chennai Port advertisement ${CHENNAI.advt}`, href: DOCS.chpaAdvert },
            { label: 'Chennai Port notice for change of date', href: DOCS.chpaChange },
            { label: 'Chennai Port job page on IPA', href: DOCS.chpaPage },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
