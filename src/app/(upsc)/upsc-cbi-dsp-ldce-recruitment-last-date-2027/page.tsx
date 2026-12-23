// UPSC CBI (Deputy Superintendent of Police) Limited Departmental Competitive Examination, 2027. Notice F. No.
// 15/01/2026-E.I(B), dated 16.12.2026. Online form closes 05.01.2027 at 06:00 PM; the hard copy then travels through
// proper channel to CBI HQ (20.01.2027) and on to UPSC (11.02.2027). Exam 27-28.02.2027 at New Delhi. Layout:
// breadcrumb, hero band (H1, lead), dates with timeline, countdown, menu, then sections.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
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

const H1 = 'CBI DSP LDCE Last Date 2027: Apply Online 5 Jan';
const TITLE = 'UPSC CBI DSP LDCE 2027 Last Date: 5 Jan, 6 PM – Hard Copy to CBI HQ by 20 Jan, 14 Posts';
const DESCRIPTION = `The CBI DSP LDCE last date for the online form is ${formatDate(R.end)}, 6 PM. The hard copy must reach CBI HQ through your office by ${formatDate(STEPS.hardCopyAtCbi)}. Exam on 27-28 Feb 2027 in New Delhi, for ${TOTAL} DSP posts.`;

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
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed max-w-[72ch]';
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
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Union Public Service Commission|UPSC|Central Bureau of Investigation|CBI|Deputy Superintendent of Police|DSP|Limited Departmental Competitive Examination|LDCE|संघ लोक सेवा आयोग"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'UPSC CBI DSP LDCE 2027 last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`For ${TOTAL} tentative Deputy Superintendent of Police posts in CBI, UPSC ${R.advtNo} shuts its upsconline.nic.in window at 18:00 hrs on ${weekday(R.end)}, ${formatDate(R.end)}. Departmental candidates must then send a certified hard copy through proper channel to CBI HQ, New Delhi by ${formatDate(STEPS.hardCopyAtCbi)} (CBI forwards to UPSC by ${formatDate(STEPS.cbiToUpsc)}). New Delhi hosts exams on 27–28 Feb 2027; the PDF prints no rupee fee.`}
        figureMedia={
          <a
            href="/images/how-to-check/upsc-cbi-dsp-ldce-2027-deadline-timeline.png"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Image
              src="/images/how-to-check/upsc-cbi-dsp-ldce-2027-deadline-timeline.png"
              width={820}
              height={330}
              priority
              alt="Timeline: online form 16 December to 5 January 6 PM; hard copy at CBI HQ by 20 January; CBI HQ to UPSC by 11 February; e-admit card possibly 19 February; exam 27 and 28 February in New Delhi; answer-key window 1 to 5 or 2 to 6 March"
              className="w-full h-auto"
            />
          </a>
        }
        figureCaption={`CBI DSP LDCE 2027 spans 16 December to 5 January (6:00 PM IST) online, allows ${TO_CBI} days to reach CBI HQ on paper, ${CBI_HOLD} more to UPSC, and holds exams on 27–28 February.`}
        factsLabel="CBI DSP LDCE 2027 dates"
        facts={[
          { label: 'Online close', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 6:00 PM IST`}</strong> },
          { label: 'Hard copy at CBI HQ', value: <strong>{`${weekday(STEPS.hardCopyAtCbi)}, ${formatDate(STEPS.hardCopyAtCbi)}`}</strong> },
          { label: 'CBI HQ to UPSC', value: `${weekday(STEPS.cbiToUpsc)}, ${formatDate(STEPS.cbiToUpsc)}` },
          { label: 'Exam days', value: '27 & 28 Feb 2027 (New Delhi only)' },
          { label: 'Tentative posts', value: `${TOTAL} (UR ${SEATS.UR}, SC ${SEATS.SC}, ST ${SEATS.ST})` },
          { label: 'Eligibility rules', value: 'Set in DoPT Gazette (16 Dec), not notice' },
        ]}
        listTitle="Clear both online and paper stages"
        listItems={[
          <>Finish any one-time URN profile edit before submitting the CBI DSP exam module.</>,
          <>Upload a live webcam photo plus a sheet holding three black-ink signatures.</>,
          <>Submit online before 6:00 PM on 5 January 2027—edits lock permanently afterwards.</>,
          <>Route the signed printout through your office early enough to reach CBI HQ by 20 January.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Para 4.1 &amp; 4.2 dual-stage schedule
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Stage</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Deadline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Online window</th>
                <td className="p-2 border-b font-semibold">16 Dec – 5 Jan, 6 PM</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Paper at CBI HQ</th>
                <td className="p-2 border-b">{`By ${formatDate(STEPS.hardCopyAtCbi)}`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">CBI HQ → UPSC</th>
                <td className="p-2 border-b">{`By ${formatDate(STEPS.cbiToUpsc)}`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Written exam (Delhi)</th>
                <td className="p-2">27–28 Feb 2027</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="Go to a section on the DSP exam dates"
        jumpLinks={[
          { id: 'hard-copy', label: 'Hard copy & channel' },
          { id: 'form', label: 'upsconline form' },
          { id: 'after', label: 'Admit card & exam' },
          { id: 'round-2023', label: '2023 round' },
          { id: 'gaps', label: 'Notice gaps' },
          { id: 'check', label: 'Checking UPSC' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, 12:07 PM IST by `}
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
          <LastDateCountdown
            recruitmentId={ID}
            label="UPSC CBI DSP LDCE 2027 online form"
            heading="CBI DSP LDCE last date countdown: time left until 6 PM on 5 January"
          />
        </div>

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
    <RelatedAside excludeId={ID} />
    </>
  );
}
