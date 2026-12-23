// ICG Assistant Commandant, 2028 course: when the CGCAT form closes, and the two later dates (age on
// 1 Jul 2027, degree proof by 31 Oct 2027) that decide eligibility. Built from the two ICG advertisements in
// Employment News, 12–18 Dec 2026, and ICG's 2027-batch advertisement for comparison.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { B27, BATCHES, CHECKLIST, FAQ, SEATS, STAGES } from './content';

const ID = 'icg-assistant-commandant-2028';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '2:24 PM IST';
const AGE_ON = R.eligibilityOn!;
const STAGE1 = '2027-01-16';
const DEGREE_BY = '2027-10-31';
const H1 = 'Indian Coast Guard Assistant Commandant Recruitment 2026: Last Date to Apply Is 27 December, 11:30 PM, for the 2028 Course';
const TITLE = 'ICG Assistant Commandant Last Date 2026: 27 Dec, 11:30 PM – 2028 Course, 119 PA + 51 SSA, Age on 1 Jul 2027';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];

// ICG prints "21-25 years as on 01 July 2027 i.e. born between 02 July 2002 & 01 July 2006 (both dates inclusive)".
// That birth range means 25 must not have been reached on 1 Jul 2027, so the tool's upper limit is 24 completed years.
// Derived from the data so a corrigendum only needs the row changed.
const PA = SEATS.filter((s) => s.entry.startsWith('Permanent')).reduce((a, s) => a + s.men + s.women, 0);
const SSA = SEATS.filter((s) => s.entry.startsWith('Short')).reduce((a, s) => a + s.men + s.women, 0);
const WOMEN = SEATS.reduce((a, s) => a + s.women, 0);
const AGE_AFTER_CLOSE = daysBetween(R.end, AGE_ON);
const TO_STAGE1 = daysBetween(R.end, STAGE1);
const TO_STAGE1_27 = daysBetween(B27.close, B27.stage1);
const DAYS_OPEN = daysBetween(R.start, R.end) + 1;

const AGE_POSTS = [
  {
    name: 'GD and Technical (PA and SSA)',
    min: 21,
    max: { UR: 24, EWS: 24, OBC: 27, SC: 29, ST: 29, 'PwBD-UR': 24, 'PwBD-OBC': 27, 'PwBD-SC/ST': 29 },
  },
];

const DESCRIPTION = `ICG Assistant Commandant 2028 course: apply online ${formatDate(R.start)}, 11 AM to ${weekday(R.end)} ${formatDate(R.end)}, 11:30 PM. ${PA} permanent and ${SSA} short-service seats for men and women; age counted on 1 Jul 2027; CGCAT on 16 Jan 2027; what changed from the 2027 batch.`;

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
function P({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">(para {children})</span>;
}

export default function IcgAssistantCommandantLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ICG Assistant Commandant 2028 Course: CGCAT Form Countdown and Age Check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 27 Dec 2026, 11:30 PM IST',
      'Age check against 1 Jul 2027, the date both advertisements use',
      'Permanent and short-service seats by branch and gender',
      'The 2027 batch and the 2028 course side by side',
      'Checklist running to the 31 Oct 2027 degree-proof date',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/icg-assistant-commandant-employment-news.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Indian Coast Guard|ICG|Assistant Commandant|Assistant Commandants|Asst Comdt|भारतीय तटरक्षक"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`Indian Coast Guard recruits ${PA + SSA} Assistant Commandants (${PA} permanent, ${SSA} short-service) for the 2028 course under Employment News notices CBC 10119/11/0003/2627 and 0011/2627. Online filing runs ${formatDate(R.start)}, 11 AM, until ${weekday(R.end)}, ${formatDate(R.end)}, 11:30 PM IST. Fee is ₹550 (SC/ST exempt). Births must fall 2 July 2002–1 July 2006, and Stage-I CGCAT is pencilled for 16 January.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="ICG Assistant Commandant 2028 Timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            noticeDate={R.noticeDate}
            note="Age on 1 Jul 2027; Stage-I 16 Jan 2027; degree proof 31 Oct 2027"
          />
        }
        figureCaption={`Employment News 12–18 December carries both notices; the portal opens ${formatDate(R.start)} at 11 AM and shuts ${formatDate(R.end)} at 11:30 PM IST, ${TO_STAGE1} days before Stage-I.`}
        factsLabel="CGCAT-2028 course summary"
        facts={[
          { label: 'Vacancies', value: `${PA} PA + ${SSA} SSA (${WOMEN} women)` },
          { label: 'Window opens', value: `${formatDate(R.start)}, 11:00 AM` },
          { label: 'Closing deadline', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 11:30 PM IST`}</strong> },
          { label: 'Exam fee', value: '₹550 (SC and ST exempt)' },
          { label: 'Age cut-off', value: `1 Jul 2027 (${AGE_AFTER_CLOSE} days after close)` },
          { label: 'Portal status', value: `Print only as of ${CHECKED}` },
        ]}
        listTitle="Ready before the 27 December cutoff"
        listItems={[
          <>Watch joinindiancoastguard.cdac.in for the 2028 row; the web version overrides Employment News.</>,
          <>Prepare JPGs: photo (100–200 KB), signature (80–150 KB) and documents (100 KB–5 MB).</>,
          <>Check QR/bar-coded OBC (NCL) from 1 Apr 2026 or central EWS certificate dated before closing.</>,
          <>Complete live webcam match and ₹550 payment before 11:30 PM; final-year degree proof is due 31 Oct 2027.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Post-close milestones for the 2028 course
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Stage</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Schedule</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Stage-I CGCAT</th>
                <td className="p-2 border-b font-semibold">{`${formatDate(STAGE1)} (${TO_STAGE1} days post-close)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Stage-II PSB / III FSB</th>
                <td className="p-2 border-b">Feb 2027 / Mar–Sep 2027</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Degree proof / training</th>
                <td className="p-2">{`By ${formatDate(DEGREE_BY)} / Jan 2028`}</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="Course sections"
        jumpLinks={[
          { id: 'two-lists', label: 'PA & SSA seats' },
          { id: 'born-between', label: 'Age & degree' },
          { id: 'vs-2027', label: 'Vs 2027 batch' },
          { id: 'after-27-dec', label: 'Stages to 2028' },
          { id: 'uploads', label: 'Uploads & fee' },
          { id: 'where-it-shows', label: 'Portal check' },
          { id: 'checklist', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`CBC 10119/11/0003/2627 & 0011/2627 · Last checked ${CHECKED}, ${CHECK_TIME} by `}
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
          <LastDateCountdown recruitmentId={ID} label="ICG Assistant Commandant 2028" />
        </div>

        {/* 1 */}
        <section id="two-lists" className={CARD} aria-labelledby="lists-title">
          <h2 id="lists-title" className={H2}>
            {PA} permanent and {SSA} short-service seats from one CGCAT
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            ICG printed two advertisements with the same window, test and schedule. They differ in the commission you would hold.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Branch and entry</th>
                  <th className="p-3 font-semibold text-right">Men</th>
                  <th className="p-3 font-semibold text-right">Women</th>
                </tr>
              </thead>
              <tbody>
                {SEATS.map((s) => (
                  <tr key={s.branch + s.entry} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">
                      {s.branch}
                      <span className="block text-xs text-gray-500">{s.entry}</span>
                    </td>
                    <td className="p-3 text-right font-bold">{s.men}</td>
                    <td className="p-3 text-right font-bold">{s.women}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              A short-service officer starts with a ten-year tenure. Two extensions of two years each can take it to fourteen.
              Moving to a permanent commission follows the Recruitment Rules and is not a right. <P>SSA 8.2, 17.12</P>
            </li>
            <li>
              Engineering graduates in the listed disciplines may put GD and Technical as Option-I and Option-II. Up to the PSB
              shortlist only Option-I counts; Option-II comes in when the final merit list is drawn. <P>8.2 PA</P>
            </li>
            <li>A graduate from any other subject can apply for General Duty only.</li>
            <li>
              Filing twice keeps only the latest application, and the earlier fee is not returned. <P>8.3 PA</P>
            </li>
          </ul>
        </section>

        {/* 2 */}
        <section id="born-between" className={CARD} aria-labelledby="born-title">
          <h2 id="born-title" className={H2}>
            Born 2 July 2002 to 1 July 2006: the age test runs to mid-2027
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            Both advertisements set 21 to 25 years on 1 Jul 2027, both dates inclusive. A birthday falling between the closing day and
            July 2027 still counts. <P>2</P>
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={AGE_ON}
              posts={AGE_POSTS}
              categories={['UR']}
              pageRef="both advertisements, para 2 and 3.1"
              reading="ICG writes 21–25 years but fixes the births at 2 Jul 2002 to 1 Jul 2006, so anyone who turns 25 on or before 1 Jul 2027 is out; the check therefore stops at 24 completed years. Shown for unreserved seats only: the five extra years for SC and ST and three for OBC (NCL) apply where posts are reserved, and no category split is printed."
              note="Coast Guard personnel get five extra years in both branches; for GD the same applies to equivalent Army, Navy and Air Force personnel."
            />
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Final-year students may apply. Proof of the degree has to reach ICG before {formatDate(DEGREE_BY)}, with no allowance
              for late university results. <P>5.4</P>
            </li>
            <li>
              GD needs a degree with Mathematics and Physics up to Class XII. Technical needs an engineering degree in one of the
              listed disciplines, or the AMIE equivalent.
            </li>
            <li>Persons with any kind of disability are not eligible, ICG being an armed force. <P>12, note 3</P></li>
            <li>Date of birth and gender cannot be changed after the form, even after induction. <P>3.3</P></li>
          </ul>
        </section>

        {/* 3 */}
        <section id="vs-2027" className={CARD} aria-labelledby="vs-title">
          <h2 id="vs-title" className={H2}>
            How the 2028 course differs from ICG’s 2027 batch
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            The 2027-batch advertisement is still on the CGCAT portal. Read side by side with this year’s:
          </p>
          <div className="mt-4 space-y-2">
            {BATCHES.map((b) => (
              <div key={b.point} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <p className="font-bold text-gray-900">{b.point}</p>
                <p className="text-gray-500 mt-1">
                  2027 batch: <span className="text-gray-700">{b.b27}</span>
                </p>
                <p className="text-gray-500">
                  2028 course: <span className="font-semibold text-gray-900">{b.b28}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 mt-3">
            The total stays at 170, but last year’s gap of {TO_STAGE1_27} days between closing and Stage-I shrinks to {TO_STAGE1}. The
            window is shorter too: {DAYS_OPEN} days, over the Christmas week.{' '}
            <a href={B27.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              2027-batch advertisement (PDF)
            </a>
          </p>
        </section>

        {/* 4 */}
        <section id="after-27-dec" className={CARD} aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            From the 27 December close to an INA Ezhimala start in January 2028
          </h2>
          <ol className="mt-4 space-y-2">
            {STAGES.map((s) => (
              <li key={s.stage} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <span className="shrink-0 font-black text-orange-700 w-16">Stage {s.stage}</span>
                <span className="text-gray-700">
                  {s.what}
                  <span className="block font-semibold text-gray-900">{s.when}</span>
                </span>
              </li>
            ))}
          </ol>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              CGCAT: 100 questions in two hours, 25 each on English, reasoning and numerical ability, general science and maths, and
              general knowledge. Four marks for a right answer, one deducted for a wrong one. <P>6.1</P>
            </li>
            <li>An NCC C, B or A certificate adds 5%, 3% or 2% of the maximum marks; only the highest one counts.</li>
            <li>PSB centres: Noida, Goa, Chennai, Kolkata, Shillong and Gandhinagar. PSB is pass or fail only.</li>
            <li>
              Final merit uses Stage-I and FSB marks. The list goes up in December 2027 and training at INA Ezhimala starts in early
              January 2028: 44 weeks for GD, 22 for Technical. <P>14, 15</P>
            </li>
            <li>Medical papers not in by 1 Dec 2027 are a listed ground for rejection. <P>16.3</P></li>
          </ul>
          <div className="mt-6">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        {/* 5 */}
        <section id="uploads" className={CARD} aria-labelledby="uploads-title">
          <h2 id="uploads-title" className={H2}>
            JPG only, and certificates dated no later than 27 December
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>Every upload is .jpeg or .jpg: photo 100–200 KB, signature 80–150 KB, each document 100 KB to 5 MB. <P>8.5.3</P></li>
            <li>
              During registration the form takes a live picture and matches it to your uploaded photo; you can submit only on a match.
            </li>
            <li>
              An OBC (NCL) certificate must cover income for 2023–24 to 2025–26 and be issued between 1 Apr 2026 and the closing date,
              with a QR or bar code. For EWS, only the central format of the 2025–26 income certificate is accepted; ICG keeps a sample on its website.
            </li>
            <li>
              For a reserved seat, your current or permanent address on the form must match the address on the category certificate.
            </li>
            <li>
              Fee ₹550 by net banking, card or UPI; SC and ST are exempt. Money debited but not credited to ICG counts as unpaid.
            </li>
            <li>Keep the email and mobile you register with working until 31 Jan 2028. <P>8.1</P></li>
          </ul>
        </section>

        {/* 6 */}
        <section id="where-it-shows" className={CARD} aria-labelledby="shows-title">
          <h2 id="shows-title" className={H2}>
            Printed in Employment News, not yet on ICG’s own portal
          </h2>
          <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900">
            <strong>Newspaper only, so far.</strong> The CGCAT portal’s Upcoming Opportunities table, opened {CHECKED} at {CHECK_TIME},
            still ended at the 2027 batch; indiancoastguard.gov.in/recruitment carried civilian posts only.
          </p>
          <p className="text-gray-700 mt-3">
            Both advertisements end with the same rule: where the newspaper and joinindiancoastguard.cdac.in differ, the website wins.
            The 2027 batch’s advertisement and its registration link were posted as a row in that Upcoming Opportunities table,
            which makes it the place to watch for a 2028 row. This page adds the registration link only once ICG posts one.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/icg-assistant-commandant-employment-news.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/icg-assistant-commandant-employment-news.jpg"
                  width={993}
                  height={638}
                  loading="lazy"
                  alt="Indian Coast Guard permanent appointment advertisement on page 41 of Employment News, 12 to 18 December 2026, with the issue date, the line From 14 Dec 26 (1100 hr) to 27 Dec 26 (2330 hr), and the vacancy table totalling 119 highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              Scan of page 41 of that issue. 1: issue dated 12–18 Dec · 2: the 11 AM and 11:30 PM limits · 3: 84 men and 35 women, 119 permanent.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/icg-assistant-commandant-upcoming-list.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/icg-assistant-commandant-upcoming-list.jpg"
                  width={788}
                  height={182}
                  loading="lazy"
                  alt="Upcoming Opportunities table on joinindiancoastguard.cdac.in listing only the Officers 2027 batch and 2026 batch advertisements, both with online registration closed"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              {CHECKED}, {CHECK_TIME}. 1: column where the advertisement and registration link go · 2: 2027 batch, closed · 3: 2026
              batch, closed. No 2028 row yet.
            </figcaption>
          </figure>
          <h3 className="text-lg font-black text-gray-900 mt-6">ICG sources opened for this page</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7 */}
        <section id="checklist" className={CARD} aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            From scans before 14 December to degree proof in October 2027
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Certificates take time to issue, so the first group is the one to start on now.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="icg-assistant-commandant-2028-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Women in Technical, the SSA fallback, glasses and late results
          </h2>
          <div className="mt-4 space-y-2">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation="Indian Coast Guard"
          sources={[
            { label: 'Employment News, 12–18 Dec 2026: ICG permanent appointment, pp. 41–45, and short service appointment, pp. 36–40', href: 'https://www.employmentnews.gov.in/' },
            { label: 'CGCAT portal, Upcoming Opportunities', href: R.noticeUrl },
            { label: 'ICG advertisement for the 2027 batch (PDF)', href: B27.url },
            { label: 'indiancoastguard.gov.in recruitment page', href: 'https://indiancoastguard.gov.in/recruitment' },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page written from the printed advertisements, a week before the form opens.' }]}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
