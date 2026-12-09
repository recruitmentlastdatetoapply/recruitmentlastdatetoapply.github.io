// IPA recruitment for Andaman Lakshadweep Harbour Works, advertisement 2026/ALHW/01 (27.11.2026): JE Civil 20 and
// JE Mechanical 8. Last date 7 Jan 2027 with no closing hour anywhere; age taken on that same day; three IPA
// documents giving three fee tables; a CBT-only selection while the portal schedule still lists interviews; and
// IPA's Chennai Port drive of 2026, which was extended by a notice on its job page.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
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

const H1 = `IPA ALHW Junior Engineer Recruitment Last Date 2027: 7 January, With No Closing Hour Printed`;
const TITLE = `IPA ALHW JE Recruitment 2026 Last Date: 7 Jan 2027 – ${CIVIL} Civil + ${MECH} Mechanical Posts, Age 30 on the Last Day`;
const DESCRIPTION = `The last date to apply for IPA's Junior Engineer (Civil and Mechanical) posts in Andaman Lakshadweep Harbour Works is ${day(R.end)}, ${formatDate(R.end)}, and no closing time is given. ${TOTAL} Pay Level 6 posts, diploma holders up to age 30 on that day, three different fee tables, CBT in 10 cities.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const H2 = 'text-2xl font-black text-gray-900';
const A = 'text-blue-700 underline';
const TD = 'px-3 py-2 align-top';
const P = 'mt-3 text-gray-800 leading-relaxed';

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
    name: 'IPA ALHW Junior Engineer 2026: Countdown to 7 Jan 2027, Age 30 Check on the Last Day',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 7 January 2027, the last date of IPA advertisement 2026/ALHW/01',
      'Age check on 7 January 2027 with SC/ST, OBC and PwBD relaxations from paragraph 3',
      'Seat table for JE Civil and JE Mechanical by category',
      'The fee as printed in the advertisement, the portal guide and the portal FAQ, side by side',
      'IPA’s 2026 Chennai Port drive dates, including its 30-day extension, for comparison',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Indian Ports Association|IPA|Andaman Lakshadweep Harbour Works|ALHW|Junior Engineer|JE|एएलएचडब्ल्यू जूनियर इंजीनियर"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'IPA ALHW Junior Engineer last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          ADVT No. {R.advtNo}, dated {formatDate(R.noticeDate!)} · read on {formatDate(R.checkedOn)}, {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          By{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>
          , from the{' '}
          <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className={A}>
            IPA advertisement
          </a>
          ,{' '}
          <a href={DOCS.jobPage} target="_blank" rel="noopener noreferrer" className={A}>
            IPA&apos;s job page
          </a>{' '}
          and the{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className={A}>
            jobapply.in form
          </a>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-2xl sm:text-3xl font-black leading-snug">
          {day(R.end)}, {formatDate(R.end)}
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>No closing time is given. Finish and pay by {formatDate(R.end)} during the day, not late at night.</li>
          <li>Your age is checked on this same day: 30 at most for General, more for reserved groups.</li>
          <li>
            {TOTAL} posts: {CIVIL} Junior Engineer (Civil) and {MECH} Junior Engineer (Mechanical), Pay Level 6, posted
            on the islands.
          </li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="IPA ALHW Junior Engineer (Civil/Mechanical)" />
      </div>

      <div className="max-w-3xl">
        <section id="no-hour" className="mt-10 scroll-mt-6" aria-labelledby="no-hour-title">
          <h2 id="no-hour-title" className={H2}>
            7 January 2027 is confirmed, but every IPA page leaves out the hour
          </h2>
          <p className={P}>
            Page 2 of the advertisement prints both dates as &quot;(tentative)&quot;. Since then IPA&apos;s job page and
            the form&apos;s schedule have both fixed the last date at 07-Jan-2027, so the window is {WINDOW} days long.
          </p>
          <p className={P}>
            None of them says what time the form shuts. IPA&apos;s Current Openings list even prints the deadline as
            &quot;January 07, 2027 ( hrs)&quot;, with the hour left empty. On IPA&apos;s archive page, some older
            deadlines show 17:00:00 hrs and others 00:00:00 hrs, so IPA has used both.
          </p>
          <p className={P}>
            The advertisement also warns (paragraph 13) that the website can slow down near the end and that IPA is not
            responsible if you cannot submit in time. Because the fee is paid in the same online step, plan to finish
            both by {formatDate(R.end)} morning.
          </p>
        </section>

        <section id="posts" className="mt-10 scroll-mt-6" aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {CIVIL} Civil and {MECH} Mechanical posts, all in the Andaman and Lakshadweep islands
          </h2>
          <p className={P}>
            Andaman Lakshadweep Harbour Works (ALHW) builds ports and harbours on the islands for the Ministry of Ports,
            Shipping and Waterways. IPA is only running the hiring for it. These are permanent Group B government jobs
            with a 2-year probation, on Pay Level 6 (Rs 35,400 to Rs 1,12,400) plus island allowances.
          </p>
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
              One JE Civil seat is kept for a person with a disability: hard of hearing, or one arm, one leg or both
              legs affected.
            </li>
            <li>
              JE Mechanical has no reserved disability seat, but people with one-leg or hearing disabilities may apply
              against the general seats.
            </li>
            <li>
              Needed: a diploma in Civil or Mechanical Engineering. A B.E./B.Tech or M.E./M.Tech in the same branch is
              also accepted.
            </li>
          </ul>
        </section>

        <section id="fee" className="mt-10 scroll-mt-6" aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            Three IPA papers, three answers on who pays
          </h2>
          <p className={P}>
            The advertisement, the form&apos;s &quot;Guidelines to Apply&quot; and its FAQ all list the fee, but they do
            not agree for SC, ST, women and ex-servicemen:
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Who</th>
                  <th className={TD}>Advert</th>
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
            Section 15, part G(c) of the advertisement says the detailed advertisement on IPA&apos;s website is the
            final word when papers differ. By that rule, the advertisement&apos;s &quot;No fee&quot; is the one that
            applies to SC, ST and women candidates. If the payment page still asks for it, write to ipa@jobapply.in or
            call 9599024188, the help line given on the form page, before you pay. Any bank or gateway charge is on top,
            and paid fees are never returned (paragraph 7).
          </p>
        </section>

        <section id="age" className="mt-10 scroll-mt-6" aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            30 or younger on 7 January 2027: the age day is the closing day
          </h2>
          <p className={P}>
            The table on page 2 says &quot;Maximum Age as on the last date of filing Application&quot;, and IPA&apos;s
            job page repeats it. So a General candidate must not be over 30 on {formatDate(R.eligibilityOn!)}.
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>SC, ST or OBC candidates who apply for a General (UR) seat get no age relaxation (paragraph 3).</li>
            <li>Government employees can get up to 5 more years, under Central Government orders.</li>
            <li>
              For ex-servicemen the advertisement prints no number of years; only the portal FAQ (Q3) gives one, service
              plus 3 years.
            </li>
          </ul>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement page 2 table and paragraph 3"
              reading="Paragraph 3 prints 30 years, +5 for SC/ST, +3 for OBC (non-creamy layer) and +10 for PwBD (+15 for SC/ST, +13 for OBC). EWS gets no relaxation. Government-servant and ex-servicemen relaxations are not added by this tool."
            />
          </div>
        </section>

        <section id="cbt" className="mt-10 scroll-mt-6" aria-labelledby="cbt-title">
          <h2 id="cbt-title" className={H2}>
            One online test of {CBT_TOTAL} marks decides the list
          </h2>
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
            <li>120 minutes in all. Each wrong answer loses a quarter mark.</li>
            <li>
              {`You must score at least 60% in the technical part, that is ${TECH_PASS} of ${TECH}, and overall at least 40% (General), 35% (OBC, EWS) or 30% (SC, ST, PwBD).`}
            </li>
            <li>If two people tie, the one with more technical marks goes first, then the older one.</li>
            <li>The test date will be announced about 21 days before (paragraph 9).</li>
            <li>Test cities in the advertisement: {CENTRES.join(', ')}. The portal FAQ (Q23) leaves out Kolkata.</li>
          </ul>
          <p className={P}>
            Paragraph 6 says selection is on the test score alone. The form&apos;s schedule page still has rows for
            &quot;Call Letters for Interview&quot; and &quot;Date(s) for Interview&quot;, and FAQ Q22 mentions an
            interview &quot;where held&quot;. The advertisement does not list one.
          </p>
        </section>

        <section id="chennai" className="mt-10 scroll-mt-6" aria-labelledby="chennai-title">
          <h2 id="chennai-title" className={H2}>
            What happened in IPA&apos;s last online-test drive, for Chennai Port
          </h2>
          <p className={P}>
            The ALHW form site is a reworked copy of the one IPA used for Chennai Port Authority earlier this year: its
            browser title still reads &quot;IPA-Chennai Port 2026 Recruitment&quot;, and its FAQ still says
            &quot;Chennai Port Authority vacancies are provisional&quot;. That drive went like this:
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              <a href={DOCS.chpaAdvert} target="_blank" rel="noopener noreferrer" className={A}>
                Advertisement {CHENNAI.advt}
              </a>{' '}
              ({CHENNAI.posts} posts) opened on {formatDate(CHENNAI.opened)} and was due to close on{' '}
              {formatDate(CHENNAI.closed)}, {CH_FIRST} days later.
            </li>
            <li>
              A{' '}
              <a href={DOCS.chpaChange} target="_blank" rel="noopener noreferrer" className={A}>
                &quot;Notice for change of date&quot;
              </a>{' '}
              then extended it to {formatDate(CHENNAI.extendedTo)}, {CH_EXTRA} more days. The notice kept{' '}
              {formatDate(CHENNAI.closed)} as the date for checking eligibility.
            </li>
            <li>
              The online test was held on {formatDate(CHENNAI.cbt)}, {CH_TO_CBT} days after the extended close.
            </li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            This shows how IPA handled one earlier drive and says nothing certain about this one. It does show where IPA
            posts a date change: as a new link on the drive&apos;s own job page.
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Check IPA&apos;s job page, not just the form, for any new date
          </h2>
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: IPA's Current Openings card and the form's schedule both say 07-Jan-2027. The job page has the advertisement and the "Click here to Apply" link, and no change notice yet.`}
          </div>
          <p className={P}>
            For Chennai Port, the extension appeared as a line of text with a PDF link on the job page (ipa.org.in,
            recruitment-view). Watch the same place for this drive.
          </p>

          <Shot
            src="/images/how-to-check/ipa-alhw-je-2026-current-openings.jpg"
            w={370}
            h={447}
            alt="IPA Current Openings card for JE (Civil) 20 posts and JE (Mechanical) 08 posts (1), ADVT No. 2026/ALHW/01 (2) and Application Deadline January 07, 2027 ( hrs) (3)"
          >
            Screenshot 1, ipa.org.in/career-opening on {formatDate(R.checkedOn)}: (1) the ALHW card; (2) the
            advertisement number; (3) the deadline, with the hour left blank inside the brackets.
          </Shot>
          <Shot
            src="/images/how-to-check/ipa-alhw-je-2026-portal-schedule.jpg"
            w={692}
            h={235}
            wide
            alt="jobapply.in/IPA2026ALHW Schedule of Selection Process: Last Date of Online Application 07-Jan-2027 (1) and two interview rows marked To be announced later (2)"
          >
            Screenshot 2, the &quot;Schedule&quot; button on the form page: (1) last date 07-Jan-2027, with no time; (2)
            the two interview rows that the advertisement does not have.
          </Shot>
          <Shot
            src="/images/how-to-check/ipa-alhw-je-2026-advert-dates.jpg"
            w={772}
            h={178}
            wide
            alt="Page 2 of IPA advertisement 2026/ALHW/01: Online Registration & Fee Payment start 7th December 2026 (tentative) and closing 7th January 2027 (tentative) (1)"
          >
            Screenshot 3, page 2 of the advertisement: (1) both dates marked &quot;(tentative)&quot;, which the job page
            and the schedule have since confirmed.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">Record of checks</h3>
          <ul className="mt-2 space-y-2 text-sm text-gray-700">
            {R.changes.map((c) => (
              <li key={c.date + c.text.slice(0, 16)}>
                <span className="font-semibold">{formatDate(c.date)}:</span> {c.text}
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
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

        <RelatedLastDates excludeId={ID} />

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
  );
}
