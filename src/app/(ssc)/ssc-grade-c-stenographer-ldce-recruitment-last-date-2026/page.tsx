// SSC Grade 'C' Stenographers LDCE 2026: the 04.12.2026 corrigendum moved the online close to 22.12.2026 (2300 hrs)
// and the HoD-forwarded paper copy to 05.01.2027 (1800 hrs); crucial dates and service length differ by cadre;
// the 2025 edition's timeline from its own papers.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { CADRES, CHECKLIST, DOCS, FAQ, MOVED, RUN_2025 } from './content';

const ID = 'ssc-steno-c-ldce-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CORRIGENDUM = '2026-12-04';
const PAPER_DUE = '2027-01-05';
const PAPER_FAR = '2027-01-12';
const BOARD_READ = '3:52 PM IST';
const TAB_READ = '3:49 PM IST';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wd = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const minusYears = (iso: string, n: number) => `${+iso.slice(0, 4) - n}${iso.slice(4)}`;

const SEATS = CADRES.map((c) => ({ ...c, total: c.seats.ur + c.seats.sc + c.seats.st }));
const TOTAL = SEATS.reduce((a, c) => a + c.total, 0);
const CSSS_SHARE = Math.round((SEATS[0].total / TOTAL) * 100);
const EARLY = daysBetween(CORRIGENDUM, R.extendedFrom!);
const PAPER_GAP = daysBetween(R.end, PAPER_DUE);
const P = RUN_2025;

const H1 = `SSC Grade C Stenographer LDCE 2026 Last Date Extended to 22 December`;
const TITLE = `SSC Steno Grade C LDCE 2026 Last Date Extended: 22 Dec (11 PM), Printed Form by 5 Jan 2027 – ${TOTAL} Posts`;
const DESCRIPTION = `Corrigendum of 4 Dec 2026: SSC Grade 'C' Stenographers LDCE 2026 online form now closes ${formatDate(R.end)} at 2300 hrs; the HoD-forwarded printout must reach SSC (NR) by ${formatDate(PAPER_DUE)}. Crucial dates by cadre, ${TOTAL} vacancies, 2025 timeline.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl font-black text-gray-900';
const LINK = 'text-blue-700 underline';
const CELL = 'px-3 py-2 align-top';

function Shot({ src, w, h, alt, scroll }: { src: string; w: number; h: number; alt: string; scroll?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <a href={src} target="_blank" rel="noopener noreferrer" className={`block ${scroll ? 'min-w-[560px] sm:min-w-0' : ''}`}>
        <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
      </a>
    </div>
  );
}

export default function SscStenoLdceLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SSC Grade C Steno LDCE 2026: Extended Online and Paper-Copy Deadlines',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 2300 hrs IST, 22 December 2026',
      'Old and new dates from the 04.12.2026 corrigendum',
      'Crucial date and service needed for each of the six cadres',
      'Vacancies by cadre against the 2025 notice and its October 2026 revision',
      'Two-part tick-off list: candidate online, office on paper',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/ssc-steno-c-ldce-2026-corrigendum-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Staff Selection Commission|SSC|Grade ‘C’ Stenographers Limited Departmental Competitive Examination, 2026|Grade 'C' Stenographers Limited Departmental Competitive Examination|Grade C Stenographers LDCE|Grade C Stenographer LDCE|Steno Grade C LDCE|Grade C Steno LDCE|LDCE|स्टेनोग्राफर"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`SSC’s 4 December corrigendum extends the Grade ‘C’ Stenographers LDCE 2026 (${R.advtNo}, ${TOTAL} departmental seats across six cadres) to ${wd(R.end)}, ${formatDate(R.end)} at 11:00 PM IST on ssc.gov.in, up from 8 December. HoD-forwarded printouts must then reach SSC (NR), New Delhi by ${formatDate(PAPER_DUE)} at 6:00 PM (${formatDate(PAPER_FAR)} from abroad, A&N or Lakshadweep); AFHQ’s crucial date moved to 1 July 2026.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="SSC Steno C LDCE 2026 online window"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            noticeDate={R.noticeDate}
            note="Extended from 8 Dec; HoD paper copy due 5 Jan 2027, 6 PM"
          />
        }
        figureCaption="Corrigendum of 4 December extended the SSC Steno Grade C LDCE online window from 8 December to 22 December 2026 at 11:00 PM IST, followed by HoD-forwarded paper receipt on 5 January 2027."
        factsLabel="Corrigendum-updated deadlines"
        facts={[
          { label: 'Online close', value: <strong>{`${wd(R.end)}, ${formatDate(R.end)}, 11:00 PM IST`}</strong> },
          { label: 'Previous online close', value: `${formatDate(R.extendedFrom!)} (superseded 4 Dec)` },
          { label: 'Paper copy at SSC (NR)', value: `${formatDate(PAPER_DUE)}, 6:00 PM IST` },
          { label: 'Distant / abroad paper', value: `${formatDate(PAPER_FAR)}, 6:00 PM IST` },
          { label: 'Total seats', value: `${TOTAL} across 6 cadres (${SEATS[0].total} CSSS)` },
          { label: 'Eligibility', value: 'Regular Grade ‘D’ stenographers only' },
        ]}
        listTitle="Two-stage departmental submission"
        listItems={[
          <>Use the fresh OTR on ssc.gov.in; older ssc.nic.in registrations do not transfer.</>,
          <>Upload attested Service Book page 1, service particulars, and any skill-test exemption certificate.</>,
          <>Submit online before 11:00 PM on 22 December and hand the printout to your office promptly.</>,
          <>Ensure your HoD signs Annexure-VI and delivers the packet to SSC (NR), New Delhi by 5 January 2027.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Old vs corrigendum dates (4 Dec 2026)
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Stage</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">New date</th>
              </tr>
            </thead>
            <tbody>
              {MOVED.map((m, i) => (
                <tr key={m.step}>
                  <th scope="row" className={`p-2 text-left font-normal ${i < MOVED.length - 1 ? 'border-b' : ''}`}>
                    {m.step}
                  </th>
                  <td className={`p-2 ${i < MOVED.length - 1 ? 'border-b' : ''}`}>
                    <span className="font-semibold">{m.now}</span>
                    <span className="block text-gray-500 line-through">{m.was}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        }
        jumpLinks={[
          { id: 'moved', label: 'Corrigendum dates' },
          { id: 'cadres', label: '6 cadres & seats' },
          { id: 'scheme', label: 'Exam scheme' },
          { id: 'last-year', label: '2025 timeline' },
          { id: 'on-ssc', label: 'SSC notice board' },
          { id: 'two-parts', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${BOARD_READ} by `}
            <Link href={MAINTAINER_URL} className={LINK}>
              {MAINTAINER}
            </Link>
            {' · '}
            <a href="#sources-trail" className={LINK}>
              Official sources &amp; update log ↓
            </a>
          </>
        }
      />

      <div className={`${WRAP} mt-5 space-y-8`}>
        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown recruitmentId={ID} label="SSC Grade C Steno LDCE 2026 online form" />
        </div>

        <section id="moved" className={CARD} aria-labelledby="moved-title">
          <h2 id="moved-title" className={H2}>
            All three dates moved on 4 December, {EARLY} days before the old close
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Step</th>
                  <th className={CELL}>Notice → corrigendum</th>
                </tr>
              </thead>
              <tbody>
                {MOVED.map((m) => (
                  <tr key={m.step} className="border-t border-gray-200">
                    <td className={CELL}>{m.step}</td>
                    <td className={CELL}>
                      <span className="text-gray-500 line-through decoration-gray-300">{m.was}</span>
                      <span className="block font-bold">{m.now}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Watch the swap: 22 December used to be the day the paper copy had to reach Delhi, and is now the online deadline.
            Para 13 of the notice still says 08.12.2026; the corrigendum, not that line, now governs. The printout gets{' '}
            {PAPER_GAP} more days after the online close, and only applications forwarded by the Head of Department or
            Head of Office count.
          </p>
        </section>

        <section id="cadres" className={CARD} aria-labelledby="cadres-title">
          <h2 id="cadres-title" className={H2}>
            Six cadres, two crucial dates, three different service lengths
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Para 30 counts approved service to a crucial date set by each cadre. The corrigendum also moved AFHQ&apos;s date from
            1 January to 1 July 2026, which brings in Grade ‘D’ stenographers who complete three years in the first half of
            2026. CVC still counts to 1 January 2026.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Cadre · seats</th>
                  <th className={CELL}>Service needed by the crucial date</th>
                </tr>
              </thead>
              <tbody>
                {SEATS.map((c) => (
                  <tr key={c.cadre} className="border-t border-gray-200">
                    <td className={CELL}>
                      <span className="font-bold">{c.cadre}</span>
                      <span className="block text-xs text-gray-500">
                        {c.total} ({c.seats.ur} UR, {c.seats.sc} SC, {c.seats.st} ST
                        {c.seats.pwbd ? `; ${c.seats.pwbd} PwBD` : ''})
                      </span>
                      {c.rr ? <span className="block text-xs text-amber-700">subject to its recruitment rules</span> : null}
                    </td>
                    <td className={CELL}>
                      {c.years} years to {formatDate(c.crucial)}: regular since {formatDate(minusYears(c.crucial, c.years))} or
                      earlier
                      <span className="block text-xs text-gray-600">{c.rule}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            CSSS holds {SEATS[0].total} of the {TOTAL} seats, about {CSSS_SHARE}%. Seats are only UR, SC and ST; reservation
            is whatever each cadre reported. The &quot;regular since&quot; dates are our arithmetic on the main rule; your
            office certifies the actual figure in Annexure-VI.
          </p>
        </section>

        <section id="scheme" className={CARD} aria-labelledby="scheme-title">
          <h2 id="scheme-title" className={H2}>
            200 marks on screen, 100 wpm dictation, then 100 for your APARs
          </h2>
          <ul className="mt-3 space-y-2 text-gray-800 leading-relaxed list-disc pl-5">
            <li>
              Part A, Feb–Mar 2027: General Awareness and English, 100 questions each, 2 hours, minus 0.25 per wrong answer.
            </li>
            <li>
              Part B: one 10-minute dictation at 100 wpm, transcribed on a computer in 40 minutes (English) or 55 (Hindi). No
              exemption from this test for anyone.
            </li>
            <li>Part C: 100 marks for your record of service; APAR gradings cannot be revisited once evaluated.</li>
            <li>Ties go to the higher skill-test score, then the CBE score, then the older candidate, then the alphabet.</li>
          </ul>
          <p className="mt-3 text-gray-800 leading-relaxed">
            City, centre and admit card come only through{' '}
            <a href={DOCS.nr} target="_blank" rel="noopener noreferrer" className={LINK}>
              sscnr.nic.in
            </a>
            : the schedule about 10 days before, the admission certificate 3–4 days before. Bring your departmental ID card.
          </p>
        </section>

        <section id="last-year" className={CARD} aria-labelledby="last-year-title">
          <h2 id="last-year-title" className={H2}>
            How the 2025 edition ran, from its own notices
          </h2>
          <ol className="mt-4 space-y-3 border-l-2 border-orange-200 pl-4 text-gray-800">
            <li>
              <a href={DOCS.notice2025} target="_blank" rel="noopener noreferrer" className={LINK}>
                Notice
              </a>{' '}
              on {formatDate(P.notice)}; online close {formatDate(P.onlineClose)}, paper copy {formatDate(P.printedClose)}. No
              extension appears on the Notice Board.
            </li>
            <li>
              <a href={DOCS.addendum2025} target="_blank" rel="noopener noreferrer" className={LINK}>
                Addendum
              </a>{' '}
              on {formatDate(P.addendum)}, two days before the close, letting IFS(B)&apos;s 2018 batch sit subject to a one-year
              relaxation.
            </li>
            <li>
              <a href={DOCS.corrigendum2025} target="_blank" rel="noopener noreferrer" className={LINK}>
                Corrigendum
              </a>{' '}
              on {formatDate(P.corrigendum)}, two days before the CBE: RBSSS relaxations and CVC&apos;s crucial date moved back
              to 1 January 2025.
            </li>
            <li>
              CBE on {formatDate(P.cbe)}, {daysBetween(P.onlineClose, P.cbe)} days after the online close;{' '}
              <a href={DOCS.result2025} target="_blank" rel="noopener noreferrer" className={LINK}>
                result
              </a>{' '}
              on {formatDate(P.cbeResult)}: {P.toSkill} of {P.appeared} cleared the 30% UR / 20% SC-ST-PwBD cut-offs.
            </li>
            <li>
              <a href={DOCS.skill2025} target="_blank" rel="noopener noreferrer" className={LINK}>
                Skill test
              </a>{' '}
              on {formatDate(P.skillTest)}; then{' '}
              <a href={DOCS.vacancy2025} target="_blank" rel="noopener noreferrer" className={LINK}>
                revised vacancies
              </a>{' '}
              as on {formatDate(P.vacancyRevised)}: {P.seatsRevised}, against {P.seatsNotice} in the notice (AFHQ 37 → 22).
            </li>
          </ol>
          <p className="mt-3 text-sm text-gray-600">A record of last year, not a schedule for this one.</p>
        </section>

        <section id="on-ssc" className={CARD} aria-labelledby="on-ssc-title">
          <h2 id="on-ssc-title" className={H2}>
            On ssc.gov.in the corrigendum sits under Departmental Exams, not STENOLDC
          </h2>
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-gray-800">
            <p className="font-bold text-gray-900">8 December 2026</p>
            <p className="mt-1">
              {TAB_READ}: the Notice Board&apos;s STENOLDC tab answered &quot;There is no data published for selected exam
              or date&quot;. {BOARD_READ}: the Departmental Exams tab listed the corrigendum (Dec 4, 630.41 KB) at the top and
              the 17 Nov notice (2.26 MB) third. No later change was posted.
            </p>
          </div>
          <div className="mt-4 space-y-5">
            <figure>
              <Shot
                src="/images/how-to-check/ssc-steno-c-ldce-2026-notice-board.jpg"
                w={788}
                h={306}
                scroll
                alt="SSC Notice Board, Departmental Exams tab: 1 the tab, 2 the 4 Dec 2026 corrigendum, 3 the 17 Nov 2026 notice"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                <span className="text-xs text-gray-500" data-shared="hint">
                  Swipe sideways or tap to open full size.
                </span>{' '}
                (1) the tab to use; STENOLDC, just to its right, is empty; (2) the corrigendum, marked New; (3) the original
                notice. Last year&apos;s addendum and corrigendum appeared in this same list.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/ssc-steno-c-ldce-2026-corrigendum-dates.jpg"
                w={634}
                h={372}
                scroll
                alt="Corrigendum of 04.12.2026: 1 AFHQ crucial date changed to 01.07.2026, 2 online applications 22.12.2026 2300 hrs, 3 printed applications 05.01.2027 1800 hrs, 4 abroad, A&N and Lakshadweep 12.01.2027"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) AFHQ&apos;s crucial date; (2) online close; (3) printed copy; (4) the later printed-copy date for distant
                candidates.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="two-parts" className={CARD} aria-labelledby="two-parts-title">
          <h2 id="two-parts-title" className={H2}>
            What you upload, and what your office signs
          </h2>
          <div className="mt-4">
            <PriorityTracker groups={CHECKLIST} storageKey={`tracker:${ID}`} />
          </div>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Deputation, postings abroad, Hindi shorthand and the skill-test rule
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <summary className="font-bold text-gray-900 cursor-pointer">{f.q}</summary>
                <div className="mt-2 text-gray-800 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation="SSC"
          formHost="ssc.gov.in"
          sources={[
            { label: 'Notice, 17.11.2026 (PDF)', href: DOCS.notice },
            { label: 'Corrigendum, 04.12.2026 (PDF)', href: DOCS.corrigendum },
            { label: `ssc.gov.in Notice Board, Departmental Exams (${BOARD_READ})`, href: DOCS.board },
            { label: '2025 edition: CBE result write-up, 25.08.2026 (PDF)', href: DOCS.result2025 },
            { label: '2025 edition: revised vacancies (PDF)', href: DOCS.vacancy2025 },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
