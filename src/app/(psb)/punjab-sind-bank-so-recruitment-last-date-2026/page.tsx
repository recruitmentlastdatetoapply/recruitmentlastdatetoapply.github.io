// One question drives this page: what does an experienced professional need finished, and provable, by
// 15 December 2026 for a Punjab & Sind Bank lateral SO application, and what did the bank's last SO drive
// look like after its deadline? Facts come from the advertisement dated 30.11.2026, the IBPS-hosted form
// and the bank's notices for the September 2025 drive. Shared explanations live on /how-we-check-dates/.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import ApplicationWindowBar from '@/components/recruitment/ApplicationWindowBar';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { ANNEXURE_COLUMNS, CHECKLIST, FAQ, LAST_DRIVE, POSTS, SCALES, type Scale } from './content';

const ID = 'psb-so-lateral-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const PRINT = formatDate(R.printEnd!);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '3:30 PM IST';
const H1 = 'Punjab & Sind Bank SO Recruitment Last Date to Apply 2026: 15 December, With Two Cut-off Dates';
const TITLE = `Punjab & Sind Bank SO Last Date 2026: ${LAST.replace(/ \d{4}$/, '')} for 171 Posts – Cut-offs, PDFs, Test`;
const AGE_ON = '2026-12-01';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Computed so the text stays right if the bank moves a date.
const DAYS_OPEN = daysBetween(R.start, R.end) + 1;
const WEEKEND_DAYS = Array.from({ length: DAYS_OPEN }, (_, i) => addDays(R.start, i)).filter((d) =>
  ['Saturday', 'Sunday'].includes(weekday(d)),
).length;
const TOTAL = POSTS.reduce((a, p) => a + p.n, 0);
const BY_SCALE = (Object.keys(SCALES) as Scale[]).map((s) => ({
  scale: s,
  posts: POSTS.filter((p) => p.scale === s),
  n: POSTS.filter((p) => p.scale === s).reduce((a, p) => a + p.n, 0),
}));
const TOP3 = [...POSTS].sort((a, b) => b.n - a.n).slice(0, 3);
const SMALL = POSTS.filter((p) => p.n <= 3).length;
const TOP3_SHARE = Math.round((TOP3.reduce((a, p) => a + p.n, 0) / TOTAL) * 100);
const [L_AD, , L_CLOSE, L_EXAM, , , L_CREDIT] = LAST_DRIVE;
const CLOSE_TO_EXAM = daysBetween(L_CLOSE.date, L_EXAM.date);
const CLOSE_TO_RESULT = daysBetween(L_CLOSE.date, L_CREDIT.date);

const DESCRIPTION = `Punjab & Sind Bank lateral SO 2026, ${TOTAL} posts in MMGS II–SMGS IV: apply, edit and pay by ${weekday(R.end)} ${LAST}; print till ${PRINT}. Age counted on 1 Dec but experience to 15 Dec, the PDFs screening reads, and how the last SO drive ran.`;

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function Src({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">[{children}]</span>;
}

export default function PsbSoLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Punjab & Sind Bank SO 2026 Deadline Countdown and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${LAST} in IST`,
      `All ${POSTS.length} posts with scale, seats, age band and minimum experience`,
      'Timeline of the bank’s September 2025 SO drive, from advertisement to result',
      'Checklist grouped by do-by date, saved in your browser',
      'Annotated screenshots of the recruitment page and the form’s dates',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/punjab-sind-bank-so-application-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Punjab & Sind Bank|Punjab and Sind Bank|PSB|SO|Specialist Officer|Specialist Officers|IBPS"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`Punjab & Sind Bank lateral Specialist Officer recruitment (dated 30.11.2026, ${TOTAL} posts in MMGS II, MMGS III and SMGS IV across ${POSTS.length} roles) ends registration, editing and fee payment together on ${weekday(R.end)}, ${LAST} (the notice states no closing time). IBPS keeps printing open until ${PRINT}. Age counts on ${formatDate(AGE_ON)}, while experience runs to ${LAST}.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="Punjab & Sind Bank SO 2026 window & cut-offs"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            eligibilityOn={R.eligibilityOn}
            noticeDate={R.noticeDate}
            note="Experience counts to 15 Dec; printout open until 30 Dec."
          />
        }
        figureCaption="Punjab & Sind Bank SO timeline: notice dated 30 November, age fixed on 1 December, combined apply/edit/fee deadline on 15 December, and IBPS printing open until 30 December 2026."
        factsLabel="Punjab & Sind Bank SO 2026 facts"
        facts={[
          { label: 'Vacancies', value: `${TOTAL} across ${POSTS.length} roles (MMGS II–SMGS IV)` },
          {
            label: 'Combined last date',
            value: (
              <>
                <strong>{`${weekday(R.end)}, ${LAST}`}</strong> (no hour)
              </>
            ),
          },
          { label: 'Printout deadline', value: `${PRINT} (IBPS form only)` },
          { label: 'Age cut-off', value: `${formatDate(AGE_ON)} (para 2.2)` },
          { label: 'Experience cut-off', value: `${LAST} (post-qualification)` },
          { label: 'Applications', value: 'Separate form & fee per role' },
        ]}
        listTitle="Before 15 December on the IBPS form"
        listItems={[
          <>Check mandatory certifications are valid on the cut-off and post-qualification experience completes by 15 Dec.</>,
          <>Self-attest and scan resume, ID, degrees, Annexure I experience proofs and caste PDFs up to 500 KB each.</>,
          <>Finish all edits before 15 December—there is no separate correction window after registration closes.</>,
          <>Download the application printout before 30 Dec 2026 and keep your email and phone active through interviews.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Punjab &amp; Sind Bank SO deadlines &amp; test rules
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Item</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Date / rule</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Apply, edit &amp; pay close</th>
                <td className="p-2 border-b font-semibold">{`${LAST} (no hour printed)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Printout last date</th>
                <td className="p-2 border-b">{`${PRINT} (IBPS form)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Scored test section</th>
                <td className="p-2 border-b">60/100 (Professional Knowledge)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Service bond</th>
                <td className="p-2">2 yrs (3 months&apos; gross salary)</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="Sections in this PSB SO guide"
        jumpLinks={[
          { id: 'deadline', label: '15 Dec & 30 Dec' },
          { id: 'cut-offs', label: 'Two cut-off dates' },
          { id: 'posts', label: '171 posts by scale' },
          { id: 'pdfs', label: 'Self-attested PDFs' },
          { id: 'test', label: '60-mark test' },
          { id: 'last-drive', label: 'Sep 2025 SO drive' },
          { id: 'later', label: 'NOC, certs & bond' },
          { id: 'date-check', label: 'Checking bank site' },
          { id: 'checklist', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Advertisement dated 30.11.2026 · Last checked ${CHECKED}, ${CHECK_TIME} by `}
            <Link href={MAINTAINER_URL} className="text-blue-700 underline">
              {MAINTAINER}
            </Link>
            {' · '}
            <a href="#sources-trail" className="text-blue-700 underline">
              Official sources &amp; update log ↓
            </a>
          </>
        }
      />

      <div className={`${WRAP} mt-5 space-y-8`}>
        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown recruitmentId={ID} label="Punjab & Sind Bank SO" />
        </div>

        {/* 1 */}
        <section id="deadline" className={CARD} aria-labelledby="deadline-title">
          <h2 id="deadline-title" className={H2}>
            What 15 December covers, and what runs on after it
          </h2>
          <p className="text-gray-700 mt-2">
            The advertisement is dated 30 November and the form opened the next day, with no gap between notice and window.
            It lasts {DAYS_OPEN} days including {WEEKEND_DAYS} weekend days, and ends on a {weekday(R.end)}.
          </p>
          <h2 className="text-2xl font-black text-gray-900 mt-8 mb-3">Day-by-day view of the Punjab & Sind Bank window</h2>
          <ApplicationWindowBar recruitmentId={ID} />
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Date</th>
                  <th className="p-3 font-semibold">Meaning</th>
                  <th className="p-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [START, 'Online application opens', 'Notice; form'],
                  [LAST, 'Last day to apply, to edit or modify, and to pay the fee: one combined deadline', 'Notice; form'],
                  [PRINT, 'Last day to print the submitted application', 'Form only'],
                  ['Not announced', 'Written test, interview, result', 'Para 6'],
                ].map(([d, w, s]) => (
                  <tr key={w} className="border-t border-gray-100 align-top">
                    <td className="p-3 font-bold text-gray-900">{d}</td>
                    <td className="p-3 text-gray-700">{w}</td>
                    <td className="p-3 text-gray-600">{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            There is no separate correction window afterwards. The advertisement folds “Edit/Modification of Application” into
            the same {short(R.end)} deadline, and says no application will be entertained beyond it.
          </p>
        </section>

        {/* 2 */}
        <section id="cut-offs" className={CARD} aria-labelledby="cutoffs-title">
          <h2 id="cutoffs-title" className={H2}>
            Two cut-off dates: age on 1 December, experience up to 15 December
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">{formatDate(AGE_ON)}: age</p>
              <p className="text-gray-700 mt-1">
                Fixed before the form opened. Date of birth is taken from your Class X certificate. Relaxation: SC/ST 5 years,
                OBC (NCL) 3, PwBD 10, some ex-servicemen officers 5, 1984-riot affected 5. <Src>para 2.2–2.3</Src>
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">{LAST}: qualification and experience</p>
              <p className="text-gray-700 mt-1">
                Post-qualification experience is counted up to the closing day. Someone a few days short of three years on{' '}
                {short(R.start)} can still qualify if the three years complete by {short(R.end)}. <Src>para 2.4</Src>
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Experience is counted only <em>after</em> the basic qualification, and teaching or training does not count for any
              post.
            </li>
            <li>
              Where a certification is mandatory (CIPP, DCPP or CDPSE for Data Privacy, for example), it must be valid on the
              cut-off date. An expired one leaves you ineligible, however long the experience.
            </li>
            <li>Punjab &amp; Sind Bank takes the passing date from your marksheet or provisional certificate.</li>
          </ul>
        </section>

        {/* 3 */}
        <section id="posts" className={CARD} aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {TOTAL} posts in three scales: where you fit
          </h2>
          <p className="text-gray-700 mt-2">
            {TOP3.map((p) => p.name.replace('Manager – ', '')).join(', ')} take {TOP3_SHARE}% of the seats; {SMALL} of the{' '}
            {POSTS.length} roles have three seats or fewer. Each role needs a separate application and fee, so pick deliberately.
          </p>
          {BY_SCALE.map((s) => (
            <div key={s.scale} className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
              <p className="bg-gray-50 p-3 text-sm">
                <strong className="text-gray-900">
                  {s.scale}: {s.n} posts
                </strong>{' '}
                <span className="text-gray-600">
                  · age {SCALES[s.scale].age} · born {SCALES[s.scale].born}
                </span>
              </p>
              <table className="w-full text-sm">
                <tbody>
                  {s.posts.map((p) => (
                    <tr key={p.name} className="border-t border-gray-100">
                      <td className="p-3 text-gray-900">{p.name}</td>
                      <td className="p-3 text-right text-gray-700 whitespace-nowrap">{p.n} {p.n === 1 ? 'seat' : 'seats'}</td>
                      <td className="p-3 text-right text-gray-700 whitespace-nowrap">{p.exp}+ yrs</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <p className="text-xs text-gray-500 mt-2">
            Seats from para 1; experience is the mandatory minimum after the basic qualification in para 2.4. Some MMGS II roles
            also require the experience to be in a particular kind of bank, such as a Scheduled Commercial Bank or an AD
            Category-I bank. Age bands from para 2.2, for General and EWS.
          </p>
        </section>

        {/* 4 */}
        <section id="pdfs" className={CARD} aria-labelledby="pdfs-title">
          <h2 id="pdfs-title" className={H2}>
            The PDFs that do the talking at shortlisting
          </h2>
          <p className="text-gray-700 mt-2">
            Unlike forms where you only declare, this one asks for the evidence up front: a brief resume, ID, age proof,
            degrees, experience certificates or NOC, certifications, and caste or disability certificates where they apply.
            Each is a PDF of up to 500 KB, and the advertisement says uploads not self-attested will not be entertained.{' '}
            <Src>scanning guidelines (v); general instructions xv</Src>
          </p>
          <p className="text-gray-700 mt-3">
            A shortlisting committee decides its own parameters, and meeting the minimum “will not vest any right” to be called.
            The experience certificate format in Annexure I shows what the bank wants to see from each employer:
          </p>
          <ol className="mt-3 space-y-1 text-gray-700 list-decimal pl-5">
            {ANNEXURE_COLUMNS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <p className="text-sm text-gray-600 mt-3">
            A plain “worked here from–to” letter leaves most of these blank. If your employer’s format differs, the resume is
            the place to add role-by-role duties and dates.
          </p>
        </section>

        {/* 5 */}
        <section id="test" className={CARD} aria-labelledby="test-title">
          <h2 id="test-title" className={H2}>
            Only 60 of the 100 test marks decide who reaches interview
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Test</th>
                  <th className="p-3 font-semibold text-right">Marks</th>
                  <th className="p-3 font-semibold">Role in selection</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['English Language', '20', '15', 'Qualifying only'],
                  ['General Awareness', '20', '30', 'Qualifying only'],
                  ['Professional Knowledge', '60', '60', 'Ranks you for interview and the rank list'],
                ].map(([t, m, d, r]) => (
                  <tr key={t} className="border-t border-gray-100 align-top">
                    <td className="p-3 font-semibold text-gray-900">
                      {t}
                      <span className="block text-xs font-normal text-gray-500">{d} minutes</span>
                    </td>
                    <td className="p-3 text-right">{m}</td>
                    <td className="p-3 text-gray-700">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>Each section and the interview have a pass mark: 40% for General and EWS, 35% for reserved categories.</li>
            <li>Candidates tied at the cut-off are ranked by age, oldest first.</li>
            <li>Test scores are not shared with shortlisted candidates until interviews are over.</li>
            <li>
              The advertisement does not state how the test and interview are weighted in the final score. In the last SO drive a
              corrigendum, issued six days after the advertisement, set it at 70 and 30. <Src>para 6; 2025 corrigendum</Src>
            </li>
          </ul>
        </section>

        {/* 6 */}
        <section id="last-drive" className={CARD} aria-labelledby="lastdrive-title">
          <h2 id="lastdrive-title" className={H2}>
            How the bank’s September 2025 SO drive ran after its deadline
          </h2>
          <p className="text-gray-700 mt-2">
            The previous lateral SO advertisement recruited Credit and Agriculture Managers, both back again now. Its notices are
            still on the recruitment page:
          </p>
          <ol className="mt-4 relative border-l-2 border-gray-200 ml-2 space-y-3">
            {LAST_DRIVE.map((e) => (
              <li key={e.date + e.what} className="ml-4">
                <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-gray-400" />
                <span className="text-sm font-bold text-gray-900">{formatDate(e.date)}</span>
                <span className="block text-sm text-gray-700">
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:text-blue-700">
                    {e.what}
                  </a>
                </span>
              </li>
            ))}
          </ol>
          <p className="text-gray-700 mt-4">
            From the close of applications, the exam came {CLOSE_TO_EXAM} days later and the Credit result {CLOSE_TO_RESULT} days
            later. That drive started on {formatDate(L_AD.date)}; this one is a different advertisement with more roles, so treat
            the gaps as history, not a schedule. They do say the process runs for months: keep the email ID and phone number in
            the form working throughout, since neither can be changed.
          </p>
          <h2 className="text-2xl font-black text-gray-900 mt-8 mb-3">Punjab & Sind Bank SO deadlines, counted down</h2>
          <KeyDatesTimeline recruitmentId={ID} />
        </section>

        {/* 7 */}
        <section id="later" className={CARD} aria-labelledby="later-title">
          <h2 id="later-title" className={H2}>
            Certificates, NOC and the bond: due later, decided now
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>OBC (NCL):</strong> issued on or after 1 Apr 2026, with the non-creamy-layer clause and your caste in the
              Central List. The document list adds that it must be valid on the date of joining, issued within the year before.
            </li>
            <li>
              <strong>EWS:</strong> Income and Asset Certificate for FY 2025-26, valid for 2026-27.
            </li>
            <li>
              <strong>Reserved category with no certificate at document verification:</strong> not considered further. Creamy-layer
              OBC candidates should apply as Unreserved.
            </li>
            <li>
              <strong>Serving in a PSB, PSU or government body:</strong> NOC at the interview, relieving letter before joining.
            </li>
            <li>
              <strong>Bond:</strong> two years’ minimum service, with a bond of three months’ gross salary and one surety of the
              same amount. Probation is one year. <Src>para 5</Src>
            </li>
          </ul>
        </section>

        {/* 8 */}
        <section id="date-check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Where a Punjab &amp; Sind Bank revision would appear: the recruitment list itself
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>15/12/2026 stands.</strong> Registration, editing and payment all carried that date on the IBPS form
            ({CHECKED}, {CHECK_TIME}), and no corrigendum sat under this advertisement on the bank’s list.
          </p>
          <p className="text-gray-700 mt-3">
            The advertisement says revisions go on the bank’s website only. That page does post them: an extension notice for
            the Chief Risk Officer engagement in November 2026, and the selection-rule corrigendum for the 2025 SO drive. A change
            here would appear as a new row or link on the same list.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/punjab-sind-bank-so-recruitment-listing.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/punjab-sind-bank-so-recruitment-listing.jpg"
                  width={572}
                  height={185}
                  loading="lazy"
                  alt="Punjab & Sind Bank recruitment page, Important Notice list, with the row Lateral Recruitment of Specialist Officers in MMGS-II, MMGS-III and SMGS-IV on regular basis, its Apply Link and its 2.07 MB PDF highlighted"
                  className="w-full h-auto min-w-[480px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              {CHECKED}. 1: the row (it shows no date) · 2: Apply Link to the IBPS form · 3: the 2.07 MB advertisement.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="rounded-xl border border-gray-200 max-w-sm">
              <a href="/images/how-to-check/punjab-sind-bank-so-application-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/punjab-sind-bank-so-application-dates.jpg"
                  width={422}
                  height={332}
                  loading="lazy"
                  alt="IBPS-hosted Punjab & Sind Bank form for Lateral Recruitment of Specialist Officers in MMGS II, MMGS III and SMGS IV: closure of registration 15/12/2026, closure for editing 15/12/2026, last date for printing 30/12/2026, online fee payment 01/12/2026 to 15/12/2026"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              Form dates, {CHECKED}. 1: SO advertisement name · 2 and 3: registration and edits both end 15/12 · 4: printout possible to 30/12 · 5: fee dates.
            </figcaption>
          </figure>
        </section>

        {/* 9 */}
        <section id="checklist" className={CARD} aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            Before 15 December: what a Punjab &amp; Sind Bank SO applicant must have ready
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Ticks are kept in this browser. Paying by {short(addDays(R.end, -2))} leaves two days for a failed payment or a
            re-upload.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="psb-so-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Four more answers from the advertisement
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
          organisation="Punjab & Sind Bank"
          formHost="IBPS"
          sources={[
            { label: 'Advertisement dated 30.11.2026: Lateral Recruitment of Specialist Officers (PDF)', href: R.noticeUrl },
            { label: 'Punjab & Sind Bank recruitment page', href: R.sourcePage },
            { label: 'Official application form (IBPS-hosted)', href: R.applyUrl! },
            { label: 'September 2025 SO drive: advertisement, corrigendum and results (PDFs, linked in the timeline)', href: LAST_DRIVE[0].href },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
