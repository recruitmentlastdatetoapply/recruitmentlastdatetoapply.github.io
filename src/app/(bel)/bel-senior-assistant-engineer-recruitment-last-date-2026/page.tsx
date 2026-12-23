// BEL Military Communication SBU, Senior Assistant Engineer (FT) E-I on fixed tenure, advt 383/HR/MIL.COM.&NWCS
// of 09.12.2026. Written in plain, short sentences: the online form shuts at 23:59 on 29 Dec although the PDF gives
// no time, a same-day paper notice for ex-servicemen has almost the same title, the three post codes are tested in
// different places, and BEL's jobapply.in pages differ from the advertisement in six places.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import AtAGlance from '@/components/recruitment/AtAGlance';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_POSTS, DOCS, FAQ, MISMATCHES, POST_CODES, RESERVATION, TWO_ADVERTS, UPLOADS } from './content';

const ID = 'bel-milcom-sae-ft-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '12:10 PM IST';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayOf = (iso: string) => DAY_NAMES[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const SEATS = POST_CODES.reduce((a, p) => a + p.posts, 0);
const SPLIT = RESERVATION.reduce((a, r) => a + r.n, 0);
const MAINLAND = POST_CODES[0].posts;
const OPEN_DAYS = daysBetween(R.start, R.end);
const CUT_GAP = daysBetween(R.eligibilityOn!, R.end);
const LATEST_EXPERIENCE_START = addDays(R.eligibilityOn!, -365);

// Earlier BEL notices used for the record below (all on bel-india.in).
const RADAR = { advert: '2026-04-28', close: '2026-05-18', moved: '2026-06-05' };
const RADAR_GAIN = daysBetween(RADAR.close, RADAR.moved);
const DELHI = { addendum: '2026-06-30', moved: '2026-07-10' };
const OCT25 = { released: '2025-10-08', receipt: '2025-10-28', posts: 9 };

const H1 = `BEL Senior Assistant Engineer Recruitment Last Date to Apply 2026: 29 Dec, 11:59 PM`;
const TITLE = `BEL Senior Assistant Engineer Last Date to Apply 2026: 29 Dec, 11:59 PM – ${SEATS} Posts, Simple Guide`;
const DESCRIPTION = `The BEL Senior Assistant Engineer last date to apply is ${dayOf(R.end)}, ${formatDate(R.end)}, 11:59 PM, for both the online form and the Rs 472 fee. ${SEATS} five-year jobs in BEL's Military Communication unit: B.E./B.Tech in ECE, 1 year of work, age up to 28 for General on 1 Dec 2026.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const H2 = 'text-2xl font-black text-gray-900';
const A = 'text-blue-700 underline';
const TD = 'px-3 py-2 align-top';
const P = 'mt-3 text-gray-800 leading-relaxed';

function Figure({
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
          className={`block ${wide ? 'min-w-[560px] sm:min-w-0' : ''}`}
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

export default function BelMilComSaeLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'BEL Senior Assistant Engineer Last Date 2026: 11:59 PM Countdown, Age Check on 1 Dec 2026',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 11:59 PM IST on 29 December 2026, the BEL closing date for advertisement 383/HR/MIL.COM.&NWCS',
      'Age check on 1 December 2026 with the OBC, SC/ST and disability relaxations from clause 2.1',
      'Side-by-side table of the online notice and the same-day paper notice for ex-servicemen',
      'Test city, interview city and job places for post codes IND01, PBL01 and LKS01',
      'Six places where BEL’s jobapply.in pages differ from the advertisement',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Bharat Electronics Limited|BEL|Senior Assistant Engineer|Sr. Asst. Engineer|Sr.Asst.Engineer|Military Communication|Mil Com|MILCOM|बीईएल सीनियर असिस्टेंट इंजीनियर"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'BEL Senior Assistant Engineer last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`The BEL Senior Assistant Engineer last date 2026 (Advt 383/HR/MIL.COM.&NWCS, ${SEATS} five-year jobs) is ${dayOf(R.end)}, ${formatDate(R.end)}, at 11:59 PM IST for the online jobapply.in form and Rs 472 SBI Collect fee. The PDF gives no closing time; the portal sets 23:59. General candidates need B.E./B.Tech in ECE, 1 year of work, and age up to 28 on ${formatDate(R.eligibilityOn!)} (separate from the postal ESM notice).`}
        figureMedia={
          <svg
            viewBox="0 0 540 205"
            width="540"
            height="205"
            role="img"
            aria-labelledby="bel-tl-title bel-tl-desc"
            className="w-full h-auto block bg-white"
          >
            <title id="bel-tl-title">BEL Senior Assistant Engineer 2026 Key Dates Timeline</title>
            <desc id="bel-tl-desc">
              Eligibility cut-off on 1 December 2026, online notice and registration opened 9 December 2026, and both form and Rs 472 fee close 29 December 2026 at 11:59 PM IST.
            </desc>
            <text x="18" y="26" fontSize="13" fontWeight="700" fill="#111827">
              BEL Mil Com SAE (FT) — December 2026 Timeline
            </text>
            <rect x="18" y="54" width="180" height="44" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="108" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">Cut-off Gap</text>
            <text x="108" y="90" textAnchor="middle" fontSize="12" fill="#92400e">8 days earlier</text>
            <rect x="204" y="54" width="318" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
            <text x="363" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">Online Form &amp; Fee Window</text>
            <text x="363" y="90" textAnchor="middle" fontSize="12" fill="#1e3a8a">{OPEN_DAYS} days (9 Dec – 29 Dec, 23:59)</text>
            <line x1="18" y1="120" x2="522" y2="120" stroke="#d1d5db" strokeWidth="2" />
            <circle cx="24" cy="120" r="6" fill="#d97706" />
            <text x="18" y="142" fontSize="12" fontWeight="700" fill="#111827">1 Dec 2026</text>
            <text x="18" y="158" fontSize="12" fill="#4b5563">Age &amp; work cut-off</text>
            <circle cx="204" cy="120" r="6" fill="#1d4ed8" />
            <text x="204" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">9 Dec</text>
            <text x="204" y="158" textAnchor="middle" fontSize="12" fill="#4b5563">Form opens</text>
            <circle cx="516" cy="120" r="6" fill="#dc2626" />
            <text x="522" y="142" textAnchor="end" fontSize="12" fontWeight="700" fill="#111827">29 Dec, 11:59 PM</text>
            <text x="522" y="158" textAnchor="end" fontSize="12" fill="#4b5563">Form &amp; fee close</text>
            <rect x="18" y="172" width="504" height="24" rx="12" fill="#f3f4f6" stroke="#e5e7eb" />
            <text x="270" y="188" textAnchor="middle" fontSize="12" fill="#374151">
              Note: a separate Ex-Servicemen paper notice also closes 29 Dec 2026
            </text>
          </svg>
        }
        figureCaption={`Advt ${R.advtNo}: age and experience count on 1 December (${CUT_GAP} days before closing); jobapply.in accepts forms for ${OPEN_DAYS} days and shuts at 23:59.`}
        factsLabel="BEL SAE 2026 key facts"
        facts={[
          { label: 'Last date to apply', value: <strong>{`${dayOf(R.end)}, ${formatDate(R.end)}`}</strong> },
          { label: 'Closing time', value: <strong>11:59 PM IST (from jobapply.in)</strong> },
          { label: 'Total jobs', value: `${SEATS} (${MAINLAND} mainland, ${POST_CODES[1].posts} Port Blair, ${POST_CODES[2].posts} Lakshadweep)` },
          { label: 'Fee (Gen/EWS/OBC)', value: 'Rs 472 (SC/ST/PwBD/ESM: nil)' },
          { label: 'Age & work cut-off', value: formatDate(R.eligibilityOn!) },
          { label: 'Job tenure', value: '5 years (+ up to 2 years extendable)' },
        ]}
        listTitle="Four steps before 29 Dec, 11:59 PM"
        listItems={[
          <>Pick the right row on bel-india.in (graduate online form, not the Ex-Servicemen postal notice).</>,
          <>Check age and 1 full year of post-degree experience as of {formatDate(R.eligibilityOn!)}.</>,
          <>Pay Rs 472 via SBI Collect first, then enter the payment number and upload the receipt (JPEG &lt; 250 KB).</>,
          <>Submit all PDFs (≤ 300 KB each) and live webcam photo before 23:59 on 29 December.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Post codes &amp; vacancies (Table 1.0)
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Code</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Jobs</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Test / interview</th>
              </tr>
            </thead>
            <tbody>
              {POST_CODES.map((p) => (
                <tr key={p.code} className="border-t border-gray-100">
                  <th scope="row" className="p-2 text-left font-semibold">{p.code}</th>
                  <td className="p-2">{p.posts}</td>
                  <td className="p-2">{p.interview}</td>
                </tr>
              ))}
            </tbody>
          </table>
        }
        jumpLabel="On this page"
        jumpLinks={[
          { id: 'job', label: 'About this BEL job' },
          { id: 'two-adverts', label: 'Two notices ending 29 Dec' },
          { id: 'post-codes', label: 'Post codes & test cities' },
          { id: 'cutoff', label: 'Age & work cut-off' },
          { id: 'fee', label: 'Rs 472 fee & uploads' },
          { id: 'after', label: 'After 29 December' },
          { id: 'mismatch', label: '6 portal mismatches' },
          { id: 'date-check', label: 'Check the date yourself' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Advt No. ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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

      <div className="max-w-[1120px] mx-auto px-4 sm:px-5 mt-5 space-y-8">
        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown recruitmentId={ID} label="BEL Senior Assistant Engineer (Mil Com)" />
        </div>
        <section id="job" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="job-title">
          <h2 id="job-title" className={H2}>
            What this BEL job is, in simple words
          </h2>
          <p className={P}>
            Bharat Electronics Limited (BEL) is a defence company owned by the Government of India. Its Military
            Communication unit in Bengaluru wants {SEATS} Senior Assistant Engineers. The job is a contract for 5 years.
            BEL can stretch it by up to 2 more years.
          </p>
          <p className={P}>
            The work is on electronic equipment used by the Army, Air Force and Navy. You would set up, test and repair
            equipment and circuit boards at sites across India. The notice says the job may include sailing on navy
            ships (clause 4.0) and a lot of travel (clause 9.0 (d)).
          </p>
          <p className={P}>
            Pay is on the scale Rs 30,000 to Rs 1,20,000. BEL says the total yearly cost to the company is about Rs 10
            lakh (clause 6.0).
          </p>
        </section>

        <section id="two-adverts" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="two-adverts-title">
          <h2 id="two-adverts-title" className={H2}>
            BEL closing date 2026: two notices end on 29 December, so pick the right one
          </h2>
          <p className={P}>
            On BEL&apos;s jobs page, this notice sits just below another one with almost the same name. The other one
            has &quot;(Ex-Servicemen)&quot; in its title. It is only for people who served in the forces, and you apply
            by post, not online.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>This notice (online)</th>
                  <th className={TD}>Ex-servicemen notice (by post)</th>
                </tr>
              </thead>
              <tbody>
                {TWO_ADVERTS.map((r) => (
                  <tr key={r.what} className="border-t border-gray-100">
                    <td className={TD}>
                      <span className="block text-xs font-semibold text-gray-500">{r.what}</span>
                      {r.online}
                    </td>
                    <td className={TD}>
                      <span className="block text-xs font-semibold text-gray-500 sm:invisible">{r.what}</span>
                      {r.paper}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            The printed form for the ex-servicemen notice goes to the DGM (HR), Mil Com &amp; NWCS SBU, Jalahalli Post,
            Bengaluru 560013, by Ordinary or Speed Post. Last year&apos;s similar BEL call, in October 2025, was{' '}
            <a href={DOCS.oct2025} target="_blank" rel="noopener noreferrer" className={A}>
              only for ex-servicemen
            </a>{' '}
            ({OCT25.posts} jobs, {formatDate(OCT25.released)} to {formatDate(OCT25.receipt)}). This year&apos;s online
            form for graduates is open for {OPEN_DAYS} days.
          </p>
        </section>

        <section id="post-codes" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="post-codes-title">
          <h2 id="post-codes-title" className={H2}>
            Your post code decides where you take the test
          </h2>
          <p className={P}>
            The {SEATS} jobs are split into three groups, called post codes. Mainland (IND01) applicants take the
            written test in one of four cities and then go to Bengaluru for the interview. Island applicants are tested
            and interviewed on their own island.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Code</th>
                  <th className={TD}>Test / interview</th>
                  <th className={TD}>Job place</th>
                </tr>
              </thead>
              <tbody>
                {POST_CODES.map((p) => (
                  <tr key={p.code} className="border-t border-gray-100">
                    <td className={TD}>
                      <span className="font-semibold">{p.code}</span>
                      <span className="block text-xs text-gray-500">{p.posts} jobs</span>
                    </td>
                    <td className={TD}>
                      {p.test}
                      <span className="block text-xs text-gray-500">interview: {p.interview}</span>
                    </td>
                    <td className={TD}>{p.posting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            Seats by group: {RESERVATION.map((r) => `${r.cat} ${r.n}`).join(', ')}, a total of {SPLIT}. The notice gives
            this split for all three codes together, not for each code. It does not give a number for people with
            disabilities or ex-servicemen; it only says government rules apply.
          </p>
        </section>

        <section id="cutoff" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="cutoff-title">
          <h2 id="cutoff-title" className={H2}>
            BEL measures your age and job experience on 1 December 2026
          </h2>
          <p className={P}>
            {`BEL checks your age and your work experience on ${formatDate(R.eligibilityOn!)} (clause 9.0 (b)). That is ${CUT_GAP} days before the BEL Senior Assistant Engineer last date.`}
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Degree:</strong> B.E. or B.Tech in Electronics & Communication, Electronics, Telecommunication or
              Communication. You need 55% marks if you are General, EWS or OBC, and a pass if you are SC, ST or have a
              disability.
            </li>
            <li>
              <strong>Experience:</strong> at least 1 year of related work after your degree. BEL starts counting from
              the month after your last degree exam. So to have 1 full year, your counting must start by{' '}
              {formatDate(LATEST_EXPERIENCE_START)}. That means your last exam was in November 2025 or earlier, and you
              have worked every month since.
            </li>
            <li>
              <strong>Useful work:</strong> testing and fixing electronic hardware or software, using test instruments,
              installing and servicing equipment, programming, or testing circuit boards (clause 2.2).
            </li>
          </ul>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement clause 2.1, pages 1–2"
              reading="The notice gives 28 years for General. OBC get 3 more years, SC and ST 5 more, and people with 40% or more disability 10 more on top of that. EWS get no extra years. Ex-servicemen get extra years under government rules, but the notice gives no number, so this tool leaves it out."
            />
          </div>
        </section>

        <section id="fee" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            Pay the Rs 472 fee before the BEL last date, then add the receipt to your form
          </h2>
          <p className={P}>
            General, EWS and OBC candidates pay Rs 472 (Rs 400 plus 18% GST). SC, ST, disabled and ex-servicemen
            candidates pay nothing, but they still have to submit the form to get an application number.
          </p>
          <ol className="mt-3 space-y-2 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>
              Open{' '}
              <a href={DOCS.sbiCollect} target="_blank" rel="noopener noreferrer" className={A}>
                SBI Collect
              </a>
              , SBI&apos;s online payment page. Choose PSU, then Bharat Electronics Limited, then &quot;Recruitment of
              Sr.Asst.Engineers (FT) for Mil.Com. SBU Bangalore Complex&quot;.
            </li>
            <li>After paying, copy the SBI Collect reference number into the BEL form and upload the receipt.</li>
            <li>
              Check everything before you pay. The help guide says you cannot change anything after payment, and the
              notice says no changes are allowed after you submit (clause 7.0).
            </li>
          </ol>
          <h3 className="mt-6 text-lg font-bold text-gray-900">Files you must upload</h3>
          <ul className="mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed">
            {UPLOADS.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            Size limits from the help guide: photo and signature up to 50 KB each (JPG), and each PDF document up to 300
            KB. BEL’s guide also asks you to click a live webcam photo inside the form. If even one required file is
            missing, BEL rejects the form, even if you paid (clause 9.0 (p)).
          </p>
        </section>

        <section id="after" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            What happens after 29 December
          </h2>
          <div className="mt-4">
            <AtAGlance
              rows={[
                {
                  label: 'Step 1',
                  value: 'BEL checks the forms and calls eligible people to a written test of 85 marks',
                  ref: 'cl. 5.0',
                },
                {
                  label: 'Step 2',
                  value: 'The top 5 people per seat, in each category, are called to a 15-mark interview',
                  ref: 'cl. 5.0',
                },
                {
                  label: 'Pass marks',
                  value:
                    '35% for General, OBC and EWS; 30% for SC, ST and disabled; in the test and interview separately',
                  ref: 'cl. 5.0',
                },
                {
                  label: 'Admit card',
                  value: 'Date not given yet; it will come by email and on bel-india.in',
                  ref: 'Schedule page; cl. 9.0 h',
                },
                {
                  label: 'Govt or PSU staff',
                  value: 'Bring a No Objection Certificate from your employer to the interview, or you cannot sit it',
                  ref: 'cl. 9.0 c',
                },
              ]}
              source={
                <>
                  From{' '}
                  <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className={A}>
                    advertisement {R.advtNo}
                  </a>{' '}
                  and{' '}
                  <a href={DOCS.schedule} target="_blank" rel="noopener noreferrer" className={A}>
                    the form&apos;s schedule page
                  </a>
                  .
                </>
              }
            />
          </div>
        </section>

        <section id="mismatch" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="mismatch-title">
          <h2 id="mismatch-title" className={H2}>
            Six things BEL&apos;s form pages say differently from the notice
          </h2>
          <p className={P}>
            BEL&apos;s online form website (jobapply.in) has a schedule page, a help page and a 12-page help guide. In
            these places they do not match the 7-page notice:
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>The notice says</th>
                  <th className={TD}>The form website says</th>
                </tr>
              </thead>
              <tbody>
                {MISMATCHES.map((m) => (
                  <tr key={m.item} className="border-t border-gray-100">
                    <td className={TD}>
                      <span className="block text-xs font-semibold text-gray-500">{m.item}</span>
                      {m.advert}
                    </td>
                    <td className={TD}>{m.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>The 25 November start date on the schedule page is wrong for this job, which opened on 9 December.</li>
            <li>
              If your OBC certificate was issued on or after 1 December 2025, it satisfies both, so that is the safe
              choice.
            </li>
            <li>
              No EWS certificate can fit both 2025-26 and 2026-27. If this affects you, email hrmilcom@bel.co.in, the
              address in the notice for questions.
            </li>
            <li>The fee is Rs 472 either way. Only the guide&apos;s Rs 450 starting figure is wrong.</li>
          </ul>
        </section>

        <section id="date-check" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            How to check the BEL Senior Assistant Engineer last date yourself
          </h2>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 leading-relaxed">
            {`On ${formatDate(R.checkedOn)}, ${CHECK_TIME}, BEL's row for this job showed "Last Date to Apply: 29-12-2026". There was no extra notice under it.`}
          </div>
          <p className={P}>
            BEL says it puts any date change on the careers part of its own website, not in newspapers (clause 9.0 (q)).
            In 2026 it moved the last date of two other jobs this way. Each time it added one more PDF link inside that
            job&apos;s own box on the jobs page:
          </p>
          <ul className="mt-2 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              Senior Assistant Engineer (ex-servicemen) for the Radar unit:{' '}
              <a href={DOCS.radarAdvert} target="_blank" rel="noopener noreferrer" className={A}>
                notice of {formatDate(RADAR.advert)}
              </a>
              , last date {formatDate(RADAR.close)}, later{' '}
              <a href={DOCS.radarExtension} target="_blank" rel="noopener noreferrer" className={A}>
                moved to {formatDate(RADAR.moved)}
              </a>{' '}
              ({RADAR_GAIN} more days).
            </li>
            <li>
              Project Officer (Finance), Delhi: an{' '}
              <a href={DOCS.delhiAddendum} target="_blank" rel="noopener noreferrer" className={A}>
                update of {formatDate(DELHI.addendum)}
              </a>{' '}
              moved the last date to {formatDate(DELHI.moved)}.
            </li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            This is what BEL did before. It does not mean this date will move. If it does, the red date on the form page
            (screenshot 2) should change too.
          </p>

          <Figure
            src="/images/how-to-check/bel-milcom-sae-ft-2026-careers-rows.jpg"
            w={792}
            h={720}
            alt="BEL Job Notifications page with the ex-servicemen Mil Com row (1) above this job's row (2), its 'Click below link to Apply' (3) and 'Last Date to Apply: 29-12-2026' (4)"
          >
            Screenshot 1, BEL&apos;s jobs page (bel-india.in/job-notifications) on {formatDate(R.checkedOn)}: (1) the
            ex-servicemen notice, which has a paper form; (2) this job; (3) &quot;Click below link to Apply&quot;, which
            opens the online form; (4) the last date. A date-change PDF would appear among this job&apos;s grey link
            boxes.
          </Figure>
          <Figure
            src="/images/how-to-check/bel-milcom-sae-ft-2026-portal-last-date.jpg"
            w={622}
            h={290}
            alt="jobapply.in/bel2026milcomsae after the Apply button: post applied for (1) and the red 'Last date for Applying Online: 29-Dec-2026 23:59' (2)"
          >
            Screenshot 2, the page you reach after pressing the blue Apply button on jobapply.in: (1) the job name; (2)
            the red line with the 23:59 closing time.
          </Figure>
          <Figure
            src="/images/how-to-check/bel-milcom-sae-ft-2026-schedule-page.jpg"
            w={722}
            h={240}
            alt="jobapply.in Schedule of Selection: commencement 25-Nov-2026 (1) and last date 29-Dec-2026 23:59 PM for form and payment (2)"
          >
            Screenshot 3, the &quot;Schedule of Selection&quot; link on the same site: (1) the wrong 25-Nov-2026 start
            date; (2) the form and the fee payment both ending at 23:59 on 29-Dec-2026.
          </Figure>

        </section>

        <section id="faq" className="scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Short answers about fees, the right notice, travel and who can apply
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <summary className="font-semibold text-gray-900 cursor-pointer">{f.q}</summary>
                <p className="mt-2 text-gray-800 leading-relaxed max-w-[72ch]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation={R.organisation}
          formHost="jobapply.in"
          sources={[
            { label: `Advertisement ${R.advtNo} (7 pages)`, href: DOCS.advert },
            { label: 'Ex-servicemen Mil Com advertisement, same last date', href: DOCS.esmAdvert },
            { label: 'BEL Job Notifications', href: DOCS.careers },
            { label: 'jobapply.in Apply page', href: DOCS.portal },
            { label: 'jobapply.in Schedule of Selection', href: DOCS.schedule },
            { label: 'jobapply.in Clarification page', href: DOCS.clarification },
            { label: 'Portal guide “How to apply” (12 pages)', href: DOCS.guide },
            { label: 'Radar SBU ex-servicemen extension notice, 2026', href: DOCS.radarExtension },
            { label: 'Delhi Project Officer (Finance) addendum, 30.06.2026', href: DOCS.delhiAddendum },
            { label: 'Mil Com ex-servicemen advertisement, October 2025', href: DOCS.oct2025 },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
