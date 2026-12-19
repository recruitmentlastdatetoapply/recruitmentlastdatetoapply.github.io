// UPSC CBI (Deputy Superintendent of Police) Limited Departmental Competitive Examination, 2027. Notice F. No.
// 15/01/2026-E.I(B), dated 16.12.2026. Online form closes 05.01.2027 at 06:00 PM; the hard copy then travels through
// proper channel to CBI HQ (20.01.2027) and on to UPSC (11.02.2027). Exam 27-28.02.2027 at New Delhi. Layout:
// breadcrumb, hero band (H1, lead), dates with timeline, countdown, menu, then sections.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, FAQ, SEATS, STEPS, Y2023 } from './content';

const ID = 'upsc-cbi-dsp-ldce-2027';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = SEATS.UR + SEATS.SC + SEATS.ST;
const SEATS_2023 = Y2023.rows.reduce((a, r) => a + r.seats, 0);
const PICKED_2023 = Y2023.rows.reduce((a, r) => a + r.recommended, 0);
const TO_CBI = daysBetween(R.end, STEPS.hardCopyAtCbi);
const CBI_HOLD = daysBetween(STEPS.hardCopyAtCbi, STEPS.cbiToUpsc);
const LEAD_NOW = daysBetween(R.noticeDate!, STEPS.examFrom);
const LEAD_2023 = daysBetween(Y2023.notified, Y2023.examFrom);

const H1 = 'CBI DSP LDCE Last Date 2027: 5 Jan Online, Hard Copy at CBI HQ by 20 Jan';
const TITLE = 'UPSC CBI DSP LDCE 2027 Last Date: 5 Jan, 6 PM – Hard Copy to CBI HQ by 20 Jan, 14 Posts';
const DESCRIPTION = `The CBI DSP LDCE last date for the online form is ${formatDate(R.end)}, 6 PM. The hard copy must reach CBI HQ through your office by ${formatDate(STEPS.hardCopyAtCbi)}. Exam on 27-28 Feb 2027 in New Delhi, for ${TOTAL} DSP posts.`;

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

export default function UpscCbiDspLdcePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'CBI DSP LDCE Last Date 2027: Countdown to 6 PM on 5 January and the Hard-Copy Dates',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 6 PM on 5 January 2027, when the UPSC online form for CBI DSP LDCE closes',
      'Timeline of the proper-channel hard copy: CBI HQ by 20 January, UPSC by 11 February',
      'Our reading of the e-Admit Card day and the two possible answer-key windows',
      'The 2023 edition (first ever): applicants, seats filled and the last recommended marks',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Union Public Service Commission|UPSC|Central Bureau of Investigation|CBI|Deputy Superintendent of Police|DSP|Limited Departmental Competitive Examination|LDCE|संघ लोक सेवा आयोग"
      className="pb-12"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="border-b border-gray-200 bg-white">
        <div className={WRAP}>
          <Breadcrumb
            items={[
              { name: 'Home', url: '/' },
              { name: 'UPSC CBI DSP LDCE 2027 last date', url: PATH },
            ]}
          />
        </div>
      </div>

      <header className="bg-gradient-to-br from-blue-600 to-blue-900 py-12 text-white sm:py-16">
        <div className={`${WRAP} text-center`}>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{H1}</h1>
          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-blue-50">
            {`UPSC will hold this exam on 27 and 28 February 2027 for ${TOTAL} Deputy Superintendent of Police posts in CBI. The CBI DSP LDCE last date for the online form is ${weekday(R.end)}, ${formatDate(R.end)}, at 6 PM. After that, a signed hard copy must reach CBI HQ through your office by ${formatDate(STEPS.hardCopyAtCbi)}.`}
          </p>
          <p className="mt-6">
            <a
              href="#dates"
              className="inline-flex min-h-[48px] items-center rounded-full bg-orange-500 px-7 text-base font-medium text-white hover:bg-orange-600"
            >
              See every date ↓
            </a>
          </p>
          <p className="mx-auto mt-6 max-w-[820px] text-sm text-blue-100">
            <Link href={MAINTAINER_URL} className="text-white underline">
              {MAINTAINER}
            </Link>
            {` compared the `}
            <a href={DOCS.notice} target="_blank" rel="noopener noreferrer" className="text-white underline">
              UPSC notice
            </a>
            {' with the '}
            <a href={DOCS.examPage} target="_blank" rel="noopener noreferrer" className="text-white underline">
              exam page
            </a>
            {` on ${formatDate(R.checkedOn)}.`}
          </p>
        </div>
      </header>

      <div className={`${WRAP} mt-8 space-y-8`}>
        <section id="dates" className={CARD} aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            Online by 5 January, paper by 20 January: the UPSC CBI DSP LDCE 2027 last date and the steps after it
          </h2>
          <p className={P}>
            Para 4 splits the deadline in two. Para 4.1 closes the online form, and para 4.2 sets two later dates for
            the paper copy.
          </p>
          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-[17rem_1fr] gap-x-4 gap-y-2 rounded-xl border border-gray-200 bg-white p-4 text-gray-800">
            <dt className="text-gray-600">Online form opened</dt>
            <dd>{`${weekday(R.start)}, ${formatDate(R.start)}`}</dd>
            <dt className="text-gray-600">Online form closes (para 4.1)</dt>
            <dd>
              <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 6 PM`}</strong>
            </dd>
            <dt className="text-gray-600">Hard copy must reach CBI HQ</dt>
            <dd>
              <strong>{`${weekday(STEPS.hardCopyAtCbi)}, ${formatDate(STEPS.hardCopyAtCbi)}`}</strong>
            </dd>
            <dt className="text-gray-600">CBI HQ sends it to UPSC by</dt>
            <dd>{`${weekday(STEPS.cbiToUpsc)}, ${formatDate(STEPS.cbiToUpsc)}`} (CBI&apos;s step, not yours)</dd>
            <dt className="text-gray-600">Exam, New Delhi only</dt>
            <dd>{`${weekday(STEPS.examFrom)} ${formatDate(STEPS.examFrom)} and ${weekday(STEPS.examTo)} ${formatDate(STEPS.examTo)}`}</dd>
          </dl>
          <p className={P}>
            The timeline below draws these dates to scale. It also marks two dates the notice gives only as rules, in
            grey.
          </p>
          <Figure
            src="/images/how-to-check/upsc-cbi-dsp-ldce-2027-deadline-timeline.png"
            w={820}
            h={330}
            alt="Timeline: online form 16 December to 5 January 6 PM; hard copy at CBI HQ by 20 January; CBI HQ to UPSC by 11 February; e-admit card possibly 19 February; exam 27 and 28 February in New Delhi; answer-key window 1 to 5 or 2 to 6 March"
          >
            {`The paper copy gets ${TO_CBI} days to reach CBI HQ after the form closes. CBI then has ${CBI_HOLD} days to pass it on to UPSC.`}
          </Figure>
        </section>

        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="UPSC CBI DSP LDCE 2027 online form"
            heading="CBI DSP LDCE last date countdown: time left until 6 PM on 5 January"
          />
        </div>

        <nav
          aria-label="Sections of this CBI DSP LDCE page"
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12"
        >
          <p className="text-sm text-gray-600">Go to a section on the DSP exam dates</p>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
            <li>
              <a href="#hard-copy" className={A}>
                The hard copy and proper channel
              </a>
            </li>
            <li>
              <a href="#form" className={A}>
                upsconline.nic.in before 6 PM
              </a>
            </li>
            <li>
              <a href="#after" className={A}>
                Admit card, exam days, answer keys
              </a>
            </li>
            <li>
              <a href="#round-2023" className={A}>
                The 2023 round in numbers
              </a>
            </li>
            <li>
              <a href="#gaps" className={A}>
                What the notice leaves out
              </a>
            </li>
            <li>
              <a href="#check" className={A}>
                Checking UPSC&apos;s exam page
              </a>
            </li>
            <li>
              <a href="#faq" className={A}>
                Date questions from CBI staff
              </a>
            </li>
          </ul>
        </nav>

        <section id="hard-copy" className={CARD} aria-labelledby="hard-copy-title">
          <h2 id="hard-copy-title" className={H2}>
            The hard copy travels through your office, not by post to UPSC
          </h2>
          <p className={P}>
            The CBI DSP LDCE last date on UPSC&apos;s exam page, 5 January, covers only the online form. Para 4.2 adds a
            paper step. Your printout of the submitted form goes to your own office first.
          </p>
          <ul className={UL}>
            <li>
              &quot;Proper channel&quot; means your seniors pass it up the line. The &quot;appropriate authority&quot;
              certifies it on the way.
            </li>
            <li>It goes to CBI HQ, CGO Complex, Lodi Road, New Delhi-110003, for checking.</li>
            <li>CBI HQ must receive it by 20 January 2027. Your office may want it days earlier.</li>
            <li>CBI HQ then sends the papers to UPSC by 11 February 2027.</li>
          </ul>
          <p className={P}>
            The exam is open only to &quot;certain categories of departmental candidates of CBI&quot; (para 2). Who
            those are is set in the DoPT Rules, printed in the Gazette of India on the same day, 16 December 2026, at{' '}
            <a href={DOCS.gazette} target="_blank" rel="noopener noreferrer" className={A}>
              egazette.gov.in
            </a>
            . The notice itself repeats none of the eligibility rules.
          </p>
        </section>

        <section id="form" className={CARD} aria-labelledby="form-title">
          <h2 id="form-title" className={H2}>
            Four modules on upsconline.nic.in, and no edits once you submit
          </h2>
          <p className={P}>
            Page 1 lists four modules on the portal: account creation, the Universal Registration Number (URN), the
            Common Application Form (CAF) and an exam-specific form with fee and centre. Only that last module belongs
            to this exam alone.
          </p>
          <ul className={UL}>
            <li>A URN is made once in a lifetime. Each exam then gets its own Application Number. Keep both.</li>
            <li>
              The one-time URN edit (Note 1) changes only applications sent after you re-lock the profile. Finish any
              edit before you submit this one.
            </li>
            <li>The CAF needs an uploaded photo and a live photo (Note 2).</li>
            <li>Note 3 wants a scanned sheet with your signature repeated three times in black ink.</li>
            <li>No rupee figure for the fee is printed anywhere; the fourth module just &quot;includes fees&quot;.</li>
          </ul>
          <p className={P}>
            UPSC&apos;s helpline, 011-24041001 or 011-40303444, runs 9 AM to 8 PM on working days from 16 December to 5
            January (para 7). By our count, Christmas and the weekends leave 14 working days.
          </p>
        </section>

        <section id="after" className={CARD} aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After 5 January: admit card, two exam days and the answer-key window
          </h2>
          <p className={P}>
            Once the CBI DSP LDCE last date has passed, two of the dates that follow are printed only as rules. Here is
            how we read them.
          </p>
          <ul className={UL}>
            <li>
              {`e-Admit Card: "the last working day of the preceding week" (para 5). The exam starts on a Saturday, so we read this as ${weekday(STEPS.admitCardRead)}, ${formatDate(STEPS.admitCardRead)}. It comes only online, not by post.`}
            </li>
            <li>
              Answer-key complaints: &quot;from the 3rd day of the Examination date to 06:00 P.M. of the 7th day&quot;
              (para 6). Counted from 27 February, that is 1 to 5 March. Counted from 28 February, it is 2 to 6 March.
              Para 6 never says which day is day 1.
            </li>
            <li>Entry to the hall shuts 30 minutes before each session starts (para 9).</li>
            <li>Everyone goes through face authentication at the gate (para 10).</li>
          </ul>
          <p className={P}>
            Bring your official identity card with the e-Admit Card (instruction 4). Phones, smart watches and AI
            glasses are banned, even switched off (para 8).
          </p>
        </section>

        <section id="round-2023" className={CARD} aria-labelledby="round-2023-title">
          <h2 id="round-2023-title" className={H2}>
            2023 was the first round: 195 sat for 23 posts
          </h2>
          <p className={P}>
            {`UPSC's Annual Report 2023-24 (page 2) calls the 2023 exam the first of its kind. It was notified on ${formatDate(Y2023.notified)} and held on ${formatDate(Y2023.examFrom)} and ${formatDate(Y2023.examTo)}. That left ${LEAD_2023} days from notice to exam. The 2027 round allows ${LEAD_NOW}, which is ${LEAD_2023 - LEAD_NOW} days shorter.`}
          </p>
          <p className={P}>
            {`The report's tables (pages 12 and 83) list ${Y2023.applied} applications and ${Y2023.appeared} candidates who appeared. All ${SEATS_2023} posts were filled: UPSC recommended ${PICKED_2023} people. This year there are ${TOTAL} posts.`}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <caption className="caption-top text-left text-sm text-gray-700 pb-2">
                2023 posts, recommendations and the marks of the last person recommended (out of 800)
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={TH}>
                    Category
                  </th>
                  <th scope="col" className={TH}>
                    Posts / recommended
                  </th>
                  <th scope="col" className={TH}>
                    Last one recommended
                  </th>
                </tr>
              </thead>
              <tbody>
                {Y2023.rows.map((r) => (
                  <tr key={r.cat}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      {r.cat}
                    </th>
                    <td className={TD}>{`${r.seats} / ${r.recommended}`}</td>
                    <td className={TD}>{r.last}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The 2023 sheet also set floors: 25% in Paper-II (English, qualifying) and 10% in Paper-III (Criminal Law).
            Sources:{' '}
            <a href={DOCS.cutoff2023} target="_blank" rel="noopener noreferrer" className={A}>
              2023 cut-off sheet
            </a>{' '}
            and{' '}
            <a href={DOCS.annualReport} target="_blank" rel="noopener noreferrer" className={A}>
              Annual Report 2023-24
            </a>
            . These are 2023 figures, not a forecast.
          </p>
        </section>

        <section id="gaps" className={CARD} aria-labelledby="gaps-title">
          <h2 id="gaps-title" className={H2}>
            What the 2027 notice leaves out or blurs
          </h2>
          <ul className={UL}>
            <li>
              UPSC&apos;s exam page shows &quot;Examination Notice No: NA&quot;. The notice does carry a file number, F.
              No. 15/01/2026-E.I(B).
            </li>
            <li>
              The exam page calls 5 January the &quot;Last date for submission of Application&quot;. Para 4.2 has its
              own &quot;last date for receipt&quot;, 20 January, for the hard copy.
            </li>
            <li>
              No fee figure, no syllabus and no eligibility appear in the notice. All three sit in the DoPT Rules.
            </li>
            <li>
              The tie-break list now adds rounding marks to two decimals, and a fourth step left to UPSC&apos;s
              discretion. The 2023 sheet listed only three steps.
            </li>
          </ul>
        </section>

        <section id="check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            UPSC posts every change on the exam&apos;s own page
          </h2>
          <p className={P}>
            {`We opened UPSC's exam page at 12:07 PM IST on ${formatDate(R.checkedOn)}. It gave "5 Jan 2027, 06:00 PM" as the last date and "27 Feb 2027" as the start of the exam. Its "Documents & Downloads" box said no documents were available yet.`}
          </p>
          <p className={P}>
            That box is where UPSC files later papers for this exam. The 2023 entry on UPSC&apos;s{' '}
            <a href={DOCS.previous} target="_blank" rel="noopener noreferrer" className={A}>
              Previous Exam Details
            </a>{' '}
            page now holds its question papers, cut-off marks and the marks of those recommended.
          </p>
          <ol className="mt-3 space-y-1.5 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>Open upsc.gov.in, then Examination, then Active Examinations.</li>
            <li>Choose &quot;CBI (DSP) LDCE, 2027&quot;.</li>
            <li>Read the &quot;Last date for submission of Application&quot; box.</li>
            <li>Scroll to &quot;Documents & Downloads&quot; for any new notice.</li>
          </ol>
          <p className={P}>Picture 1 shows the top of that exam page on 19 December.</p>
          <Figure
            src="/images/how-to-check/upsc-cbi-dsp-ldce-2027-exam-page.jpg"
            w={996}
            h={468}
            alt="UPSC exam page for CBI (DSP) LDCE, 2027: Examination Notice No: NA (1); Last date for submission of Application 5 Jan 2027, 06:00 PM (2); Apply Online button (3)"
          >
            Picture 1: UPSC&apos;s CBI (DSP) LDCE, 2027 page, captured 12:07 PM IST, 19 December. (1) &quot;Examination
            Notice No: NA&quot;. (2) The last date box, &quot;5 Jan 2027, 06:00 PM&quot;. (3) The Apply Online button to
            upsconline.nic.in.
          </Figure>
          <p className={P}>Picture 2 crops paras 4.1 and 4.2, the only place the paper dates appear.</p>
          <Figure
            src="/images/how-to-check/upsc-cbi-dsp-ldce-2027-notice-p4.jpg"
            w={1054}
            h={478}
            alt="UPSC notice page 4: para 4.1, online application 16.12.2026 to 05.01.2027 till 06:00 PM (1); para 4.2, hard copy at CBI Headquarter by 20.01.2027 and from CBI HQ to UPSC by 11.02.2027 (2)"
          >
            Paras 4.1 and 4.2 on page 4. (1) Para 4.1: online from 16.12.2026 to 05.01.2027, &quot;till 06:00
            P.M.&quot;. (2) Para 4.2: hard copy at CBI Headquarter by 20.01.2027, and on to UPSC by 11.02.2027.
          </Figure>

          <h3 className={`${H3} mt-6`}>What each look at UPSC&apos;s pages found</h3>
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
            Hard copy, edits, travel and the admit card
          </h2>
          <p className={P}>Each answer points to a para or instruction in the 16 December notice.</p>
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
          formHost="upsconline.nic.in (online form), then a hard copy through proper channel to CBI HQ"
          sources={[
            { label: 'UPSC notice F. No. 15/01/2026-E.I(B), 16.12.2026 (7 pages)', href: DOCS.notice },
            { label: 'UPSC exam page: CBI (DSP) LDCE, 2027', href: DOCS.examPage },
            { label: 'CBI (DSP) LDCE 2023 recommendation and cut-off sheet', href: DOCS.cutoff2023 },
            { label: 'UPSC Annual Report 2023-24', href: DOCS.annualReport },
            { label: 'UPSC Previous Exam Details', href: DOCS.previous },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
