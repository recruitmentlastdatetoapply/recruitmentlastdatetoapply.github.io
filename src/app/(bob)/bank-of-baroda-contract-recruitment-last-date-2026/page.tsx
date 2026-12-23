// Bank of Baroda Advt 2026/21 (contract): 28 December, and the 75 vacancies that earlier drives left unfilled.
// Built from the 33-page advertisement, the sibling Advt 22, and the bank's 2024–2026 contract notices and select lists.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_POSTS, AI_TWINS, ALL_UR, CONTRACT_2026, DOCS, REPEATS, UNMOVED_2026, type Turn } from './content';

const ID = 'bob-contract-advt-21-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '2:11 PM IST';
// Both follow the data row, so an extension changes them too.
const endLong = new Date(`${R.end}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const H1 = `Bank of Baroda (BOB) Recruitment 2026 Last Date to Apply: ${endLong} for ${R.vacancies} Contract Posts`;
const TITLE = `Bank of Baroda Recruitment 2026 Last Date: ${formatDate(R.end).replace(/ \d{4}$/, '')}, ${R.vacancies} Posts`;

const weekday = new Date(`${R.end}T00:00:00Z`).toLocaleDateString('en-IN', { weekday: 'long', timeZone: 'UTC' });
const seatsIn = (t: Turn) => REPEATS.filter((r) => r.turn === t).reduce((a, r) => a + r.seats, 0);
const LEFTOVER = REPEATS.reduce((a, r) => a + r.seats, 0);
const EASIER = seatsIn('easier');
const FRESH = R.vacancies! - LEFTOVER;

// Digital Banking contract drives: closing date → interview shortlist → first select list.
const D24 = { close: '2024-11-29', list: '2025-05-16', result: '2025-07-01' };
const D25 = { close: '2025-08-29', list: '2025-11-17', result: '2025-12-24' };

const DESCRIPTION = `Bank of Baroda Advt 21: form and fee by ${formatDate(R.end)}. ${LEFTOVER} of ${R.vacancies} contract seats are leftovers, ${EASIER} with lower entry terms than in 2024–25. Eleven posts give no age relaxation, and a look-alike Advt 22 closes the same day.`;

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
const TH = 'text-left font-bold text-gray-700 p-2 sm:p-3';
const TD = 'p-2 sm:p-3 align-top';

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'I am a bank clerk with six years behind me. Do those years open a Deputy Manager post?',
    a: 'No. Page 7 strikes out clerical-cadre service altogether, and teaching or training work with it. If you move from a public-sector bank on other experience, carry a no-objection certificate to the interview (page 12).',
  },
  {
    q: 'Does a four-month stint get added to my experience?',
    a: 'Only if you are still in that job. Page 6 drops any spell under six months on 1 December 2026 except your current employment, so two short gigs at payment firms can sink an otherwise sufficient total.',
  },
  {
    q: 'Deputy Manager or Deputy Vice President: whose contract lasts longer?',
    a: 'The junior one. Deputy Managers and AVP I start with five years and may get five more. A Deputy Vice President gets three, then single years up to five in all. Both end at age 60 (page 9). The 2024 drive capped everyone at five years.',
  },
  {
    q: 'What salary did the bank last put in print for any of these jobs?',
    a: (
      <>
        ₹10–30 lakh for the AVP Acquisition &amp; Relationship Manager, in <Out href={DOCS.advt2405}>Advt 2024/05 of June 2024</Out>. Advt 21
        names no figure for any post; the offer weighs your last drawn pay, which is why page 13 wants a CTC break-up and salary slips.
      </>
    ),
  },
  {
    q: 'How long did Digital Banking take to choose people in its last two contract drives?',
    a: `Forms that closed on ${formatDate(D24.close)} led to an interview list after ${daysBetween(D24.close, D24.list)} days and the first select list after ${daysBetween(D24.close, D24.result)}. The August 2025 drive needed ${daysBetween(D25.close, D25.list)} and ${daysBetween(D25.close, D25.result)}. Advt 21 sets no timetable; it says only that a test, a psychometric round and an interview “may” follow, with 60% needed in the interview for General and EWS and 55% for other reserved categories.`,
  },
];

const TURN_STYLE: Record<Turn, { head: string; cls: string }> = {
  easier: { head: `Asking for less: ${EASIER} seats`, cls: 'bg-green-50 text-green-900' },
  harder: { head: `Narrower than before: ${seatsIn('harder')} seats`, cls: 'bg-amber-50 text-amber-900' },
  same: { head: `Untouched: ${seatsIn('same')} seat`, cls: 'bg-gray-100 text-gray-800' },
};

export default function BankOfBarodaContractPage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bank of Baroda Advt 21: Countdown, Re-advertised Posts Compared, Age by Post',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Days left to 28 Dec 2026 for Advt 21',
      '19 re-advertised posts: 2024–25 demands beside December 2026 demands',
      'Contract AI Engineer (Advt 21) against regular AI Engineer (Advt 22)',
      'Age result that applies relaxation only where the page 7 roster allows it',
      'Seven extensions among the bank’s 2026 contract advertisements',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/bank-of-baroda-contract-last-date.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="Bank of Baroda|BOB|बैंक ऑफ बड़ौदा|Deputy Vice President|Deputy Manager|Assistant Vice President I|AVP I"
        className="pb-6"
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Last dates', url: '/' },
            { name: H1, url: PATH },
          ]}
          h1={H1}
          centerpieceText="Bank of Baroda stops accepting contract applications and fees for Advt BOB/HRM/REC/ADVT/2026/21 (138 vacancies across 27 roles, from Deputy Manager to DVP) on Monday, 28 December 2026, with no hour specified. Seventy-five seats repeat earlier drives, eleven rows offer zero age relaxation, and fees run ₹850 or ₹175 plus gateway charges. Eligibility locks on 1 December 2026."
          figureMedia={
            <RecruitmentTimelineSvg
              id={ID}
              title="BoB Advt 21 contract recruitment window"
              start={R.start}
              end={R.end}
              endTime={R.endTime ?? undefined}
              eligibilityOn={R.eligibilityOn}
              noticeDate={R.noticeDate}
              note="No closing hour printed; 75 seats carried from earlier drives"
            />
          }
          figureCaption="Bank of Baroda Advt 2026/21 timeline: age and experience lock on 1 December 2026, registration runs from 8 December, and contract applications close Monday, 28 December with no hour given."
          factsLabel="BoB Advt 2026/21 contract snapshot"
          facts={[
            { label: 'Last date (no hour)', value: <strong>{`${weekday}, ${formatDate(R.end)}`}</strong> },
            { label: 'Total vacancies', value: `${R.vacancies} across 27 roles (${LEFTOVER} unfilled)` },
            { label: 'Cut-off date', value: formatDate(R.eligibilityOn!) },
            { label: 'Application fee', value: '₹850 / ₹175 + gateway charges' },
            { label: 'Contract term', value: 'DM/AVP: 5+5 yrs · DVP: 3+2 yrs (max age 60)' },
            { label: 'Single-post rule', value: '1 post only (new form forfeits old fee)' },
          ]}
          listTitle="Before locking one of the 27 contract roles"
          listItems={[
            <>Confirm the careers card ends in /21 and the dropdown reads &quot;Professional Recruitment- December 2026&quot; rather than Regular.</>,
            <>Check grade titles carefully: fifteen entries in Select Post omit Deputy Vice President or AVP rank labels.</>,
            <>Bundle all degrees and marksheets into one A4 PDF (≤500 KB), plus CTC break-up and latest salary slips.</>,
            <>Do not retry payment on a failed registration number — page 13 instructs registering afresh.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                Advt 21 carry-over split &amp; past drive lags
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Category / benchmark</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Count / days</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Leftover seats asking for less</th>
                  <td className="p-2 border-b">{`${EASIER} of ${LEFTOVER} unfilled`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Wholly unreserved (no relaxation)</th>
                  <td className="p-2 border-b">{`${ALL_UR.length} posts`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Nov 2024 close → select list</th>
                  <td className="p-2 border-b">{`${daysBetween(D24.close, D24.result)} days`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Aug 2025 close → select list</th>
                  <td className="p-2">{`${daysBetween(D25.close, D25.result)} days`}</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this BoB contract guide"
          jumpLinks={[
            { id: 'unfilled', label: '75 repeat seats' },
            { id: 'ai-engineer', label: 'AI: Advt 21 vs 22' },
            { id: 'age', label: 'Age & UR rows' },
            { id: 'confirm', label: 'Know More check' },
            { id: 'moved', label: '2026 extensions' },
            { id: 'form', label: 'Form uploads' },
            { id: 'faq', label: 'FAQ' },
          ]}
          checkedLine={
            <>
              {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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
            <LastDateCountdown recruitmentId={ID} label="Bank of Baroda Advt 21" />
          </div>

          <section id="unfilled" className={CARD} aria-labelledby="unfilled-title">
          <h2 id="unfilled-title" className={H2}>
            {LEFTOVER} seats earlier drives left empty, and {EASIER} of them now ask for less
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            Page 7 sorts the {R.vacancies} vacancies into {FRESH} new ones and {LEFTOVER} tagged “Unfilled Vacancies^”. It does not say which drives
            left them. The same titles do appear in <Out href={DOCS.advt2406}>2024/06</Out>, <Out href={DOCS.advt2509}>2025/09</Out> and{' '}
            <Out href={DOCS.advt2405}>2024/05</Out>, so those older demands are shown next to this month’s.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm table-fixed">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={`${TH} w-[38%]`}>Post, seats</th>
                  <th scope="col" className={TH}>2024–25</th>
                  <th scope="col" className={TH}>Advt 21</th>
                </tr>
              </thead>
              {(['easier', 'harder', 'same'] as Turn[]).map((t) => (
                <tbody key={t}>
                  <tr className={TURN_STYLE[t].cls}>
                    <th scope="rowgroup" colSpan={3} className="text-left font-bold p-2 sm:px-3">
                      {TURN_STYLE[t].head}
                    </th>
                  </tr>
                  {REPEATS.filter((r) => r.turn === t).map((r) => (
                    <tr key={r.post} className="border-t border-gray-100">
                      <th scope="row" className={`${TD} text-left font-semibold text-gray-900 break-words`}>
                        {r.post} ({r.seats})
                        <span className="block text-xs font-normal text-gray-500 mt-0.5">{r.outcome}</span>
                      </th>
                      <td className={`${TD} text-gray-600 break-words`}>{r.was}</td>
                      <td className={`${TD} text-gray-900 break-words`}>{r.now}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="text-gray-700 mt-3 max-w-[72ch]">
            Being picked in 2025 did not settle those seats. Testing Specialist had five selections with a dozen people in reserve, yet three
            seats are back, and the bank offers no explanation. Select lists: <Out href={DOCS.result0107}>1 July</Out>,{' '}
            <Out href={DOCS.result1607}>16 July</Out>, <Out href={DOCS.result3007}>30 July</Out> and{' '}
            <Out href={DOCS.result2512}>December 2025</Out>.
          </p>
        </section>

        <section id="ai-engineer" className={CARD} aria-labelledby="ai-title">
          <h2 id="ai-title" className={H2}>
            AI Engineer is advertised twice: 15 contract seats here, 103 permanent ones in Advt 22
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            <Out href={DOCS.advt22}>Advt 22</Out> came out on the same Tuesday with the same 28 December finish. An AI applicant with three
            years’ work fits only that one; a General applicant aged 34 or 35 fits only this one.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm table-fixed">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={`${TH} w-[26%]`}><span className="sr-only">AI Engineer terms</span></th>
                  <th scope="col" className={TH}>Advt 21</th>
                  <th scope="col" className={TH}>Advt 22</th>
                </tr>
              </thead>
              <tbody>
                {AI_TWINS.map((t) => (
                  <tr key={t.row} className="border-t border-gray-100">
                    <th scope="row" className={`${TD} text-left font-semibold text-gray-600`}>{t.row}</th>
                    <td className={`${TD} text-gray-900`}>{t.here}</td>
                    <td className={`${TD} text-gray-900`}>{t.there}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mt-3 max-w-[72ch]">
            Mind the form. Both portals greet you with “Bank of Baroda Recruitment - 2026” and a one-entry list. Here the entry is “Professional
            Recruitment- December 2026”, with no mention of contract; the <Out href={DOCS.form22}>other portal</Out> says “Professional
            Recruitment-Regular”. Each notice limits you to one position “under this advertisement”, and neither says whether the pair may be
            combined.
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            An OBC or SC certificate adds no years in eleven posts
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            Page 8 lists the usual extra years (OBC 3, SC/ST 5, PwBD 10 or more), then limits them to “posts where reservation roster points are
            available”. Eleven rows on page 7 are wholly unreserved, so the printed maximum binds everyone:
          </p>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {ALL_UR.map((p) => (
              <li key={p.post} className="rounded-full bg-gray-100 px-3 py-1 text-gray-800">
                {p.post}: {p.max}
              </li>
            ))}
          </ul>
          <p className="text-gray-700 mt-3 mb-4">
            The reverse happens in two rows. The nine AVP Acquisition seats and both Cybersecurity Risk Analyst seats are all reserved, leaving
            General applicants nothing to be selected against.
          </p>
          <AgeOnCutoff
            cutoff={R.eligibilityOn!}
            posts={AGE_POSTS}
            categories={['UR', 'EWS', 'OBC', 'SC', 'ST']}
            pageRef="notice pages 1–8"
            reading="The notice prints only “Min.” and “Max.” years, which we count in completed years. We add a category’s extra years only where that category has a seat in the post; page 8 could also be read as allowing them wherever any reserved seat exists."
            note="PwBD seats exist only for AI Engineer (one, VI) and Digital Support (one LD, one HI), and ex-servicemen have their own line on page 8."
          />
        </section>

        <section id="confirm" className={CARD} aria-labelledby="confirm-title">
          <h2 id="confirm-title" className={H2}>
            The careers card shows 8 December; 28 December is one tap behind it
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            “Dated : 08 Dec 2026” on the card is the day the notice was issued. The form carries no dates either, so{' '}
            <Out href={DOCS.entry21}>Advt 21’s own entry</Out> is the place to look. On {formatDate(R.checkedOn)} ({CHECK_TIME}) it agreed with
            page 1.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <a href="/images/how-to-check/bank-of-baroda-contract-careers-cards.jpg" target="_blank">
                <Image
                  src="/images/how-to-check/bank-of-baroda-contract-careers-cards.jpg"
                  alt="Bank of Baroda Current Opportunities with two cards: Advt 22 for regular posts, Advt 21 for contractual posts, and the Know More button under Advt 21"
                  width={555}
                  height={412}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="text-sm text-gray-600 mt-2">
              1: Advt 22, regular posts, easily opened by mistake because it sits on top. 2: the contractual Advt 21. 3: Know More, since Apply Now
              skips straight past the closing date.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <a href="/images/how-to-check/bank-of-baroda-contract-last-date.jpg" target="_blank">
                <Image
                  src="/images/how-to-check/bank-of-baroda-contract-last-date.jpg"
                  alt="Advt 21 entry on the Bank of Baroda site showing the advertisement number, Last Date to apply 28 Dec 2026 and one PDF, Detailed Advertisement"
                  width={709}
                  height={432}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="text-sm text-gray-600 mt-2">
              1: the number must end in /21. 2: the closing date. 3: one file so far; an addendum would join this list. That is how{' '}
              <Out href={DOCS.entry20}>Advt 20</Out> looks after its extension, with the addendum above the notice and the date box rewritten to 07
              Dec 2026.
            </figcaption>
          </figure>
        </section>

        <section id="moved" className={CARD} aria-labelledby="moved-title">
          <h2 id="moved-title" className={H2}>
            {CONTRACT_2026.length} of {CONTRACT_2026.length + UNMOVED_2026.length} contract notices this year moved, each time on closing day itself
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={TH}>2026 Advt</th>
                  <th scope="col" className={TH}>Printed, addendum dated</th>
                  <th scope="col" className={TH}>Became</th>
                </tr>
              </thead>
              <tbody>
                {CONTRACT_2026.map((c) => (
                  <tr key={c.no} className="border-t border-gray-100">
                    <th scope="row" className={`${TD} text-left font-semibold text-gray-900`}>
                      <Out href={c.addendum}>{c.no}</Out>
                      <span className="block text-xs font-normal text-gray-500">{c.dept}</span>
                    </th>
                    <td className={TD}>{formatDate(c.printed)}</td>
                    <td className={TD}>
                      {formatDate(c.final)} <span className="text-gray-500">(+{daysBetween(c.printed, c.final)})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mt-3 max-w-[72ch]">
            Those are the moved ones among the {CONTRACT_2026.length + UNMOVED_2026.length} we could find on the bank’s careers list. Nos. {UNMOVED_2026.join(', ')} closed as printed, and two of those five (02 and 14) were refills of old seats like most of Advt 21. No. 02
            was then reopened in March for two posts. Neither group says
            what Advt 21 will do.
          </p>
        </section>

        <section id="form" className={CARD} aria-labelledby="form-title">
          <h2 id="form-title" className={H2}>
            Screen one asks for your post, and fifteen of the names there have lost their grade
          </h2>
          <p className="text-gray-700 mt-2 max-w-[72ch]">
            “Head - Merchant Business Acquiring” and “Digital Partnership Lead” are Deputy Vice President jobs, but the Select Post list shows them
            like any other, and “Testing Specialist” sits directly above “Testing Specialist for Digital Products”. The SUBMIT
            button locks whichever you picked (page 13). Alongside the post, the portal collects:
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Résumé, Class 10 proof, experience letters and any category certificate as A4 PDFs of up to 500 KB. Every degree and marksheet must
              fit in one such PDF (page 24).
            </li>
            <li>CTC break-up and recent salary slips, which page 13 demands but the page 24 list forgets.</li>
            <li>
              Photo of 20–50 KB and a black-ink signature of 10–20 KB. Page 13 sends you to “Annexure III” for these; the file stops at Annexure
              II.
            </li>
            <li>
              Details of any FIR, court case or departmental action. Page 14 says disclosing one does not by itself rule you out; hiding one can.
            </li>
          </ul>
          <p className="text-gray-700 mt-3 max-w-[72ch]">
            If the gateway fails, page 13 has you register afresh instead of paying again on the old number.
          </p>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Clerical service, short stints, contract length, pay and past waiting times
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
          organisation="Bank of Baroda"
          sources={[
            { label: 'Advt BOB/HRM/REC/ADVT/2026/21, 08.12.2026 (PDF)', href: R.noticeUrl },
            { label: 'Advt 21 entry on the careers site', href: DOCS.entry21 },
            { label: 'Contract recruitment form', href: R.applyUrl! },
            { label: 'Advt 2026/22, regular posts (PDF)', href: DOCS.advt22 },
            { label: 'Advt 2024/06, October 2024 (PDF)', href: DOCS.advt2406 },
            { label: 'Advt 2025/09, July 2025 (PDF)', href: DOCS.advt2509 },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page written on the day Advt 21 opened.' }]}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
