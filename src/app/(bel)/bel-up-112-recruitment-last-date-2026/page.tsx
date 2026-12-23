// BEL HLS & SCB SBU, Advt 6050/HR/HLS&SCB2026-27 dated 24 Nov 2026: 23 temporary IT posts for the NexGen UP 112
// project in Uttar Pradesh. The form first closed Wed 9 Dec 2026; an extended copy uploaded 10 Dec moves it to
// Sat 19 Dec 2026, 23:59. Age and experience still counted on 1 Nov 2026. Written in plain language.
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
import { DOCS, FAQ, POSTS, ROLES, ageRow } from './content';

const ID = 'bel-up112-hlsscb-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const OLD_END = R.extendedFrom!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;
const withGst = (n: number) => Math.round(n * 1.18);

const TOTAL = POSTS.reduce((a, p) => a + p.seats, 0);
const OLD_DAYS = daysBetween(R.start, OLD_END);
const NEW_DAYS = daysBetween(R.start, R.end);
const EXTRA = daysBetween(OLD_END, R.end);
const SENIOR = POSTS[0];
const HELPDESK = POSTS[2];

const H1 = 'BEL UP 112 Recruitment Last Date Extended to 19 December 2026';
const TITLE = `BEL UP 112 Recruitment Last Date: 19 Dec 2026, 11:59 PM (Extended) – ${TOTAL} FOE & PE-I Posts`;
const DESCRIPTION = `The BEL UP 112 recruitment last date is now ${weekday(R.end)}, ${formatDate(R.end)} at 11:59 PM, up from ${formatDate(OLD_END)}. ${TOTAL} Senior Field Operation Engineer, Field Operation Engineer and Project Engineer-I posts. Age and experience on ${formatDate(R.eligibilityOn!)}. Simple guide.`;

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
const UL = 'mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed max-w-[72ch]';

function Shot({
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

export default function BelUp112LastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'BEL UP 112 Recruitment Last Date 2026: Countdown to 19 December and Age Check for 1 November',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 11:59 PM on 19 December 2026, the extended BEL UP 112 recruitment last date',
      'All 23 seats in nine IT roles, with experience and age limits',
      'Age check on 1 November 2026 for Senior Field Operation Engineer, Field Operation Engineer and Project Engineer-I',
      'Fee with GST for each post and the SBI Collect category to pick',
    ],
  };

  return (
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="Bharat Electronics Limited|Bharat Electronics|BEL|HLS&SCB|HLS & SCB|NexGen UP 112|UP 112|UP112|Senior Field Operation Engineer|Field Operation Engineer|Project Engineer-I|Sr FOE|FOE|PE-I|भारत इलेक्ट्रॉनिक्स लिमिटेड यूपी 112 फील्ड ऑपरेशन इंजीनियर"
        className="pb-6"
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'BEL UP 112 recruitment last date', url: PATH },
          ]}
          h1={H1}
          centerpieceText="Bharat Electronics Limited (BEL) extended Advt 6050/HR/HLS&SCB2026-27 for the NexGen UP 112 project from 9 December to Saturday, 19 December 2026 at 11:59 PM IST. Both registration and SBI Collect payment (₹531 for Sr FOE/FOE, ₹472 for PE-I, SC/ST/PwBD exempt) close together for 23 two-year IT seats in Uttar Pradesh, while age and experience remain locked to 1 November 2026."
          figureMedia={
            <RecruitmentTimelineSvg
              id={ID}
              title="BEL UP 112 extended window (9 to 19 Dec)"
              start={R.start}
              end={R.end}
              endTime={R.endTime ?? undefined}
              eligibilityOn={R.eligibilityOn}
              noticeDate={R.noticeDate}
              note="Extended +10 days from 9 Dec; age stays fixed on 1 Nov"
            />
          }
          figureCaption="NexGen UP 112 extension timeline: eligibility stays anchored on 1 November 2026 while BEL shifted the 24 November form close from 9 December to Saturday, 19 December at 11:59 PM IST."
          factsLabel="NexGen UP 112 extension snapshot"
          facts={[
            { label: 'Extended deadline', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 11:59 PM`}</strong> },
            { label: 'Earlier closing date', value: `${formatDate(OLD_END)} (+${EXTRA} days added)` },
            { label: 'Total posts', value: `${TOTAL} across 9 IT roles` },
            { label: 'Age & work cut-off', value: `${formatDate(R.eligibilityOn!)} (unchanged)` },
            { label: 'Monthly pay', value: `${rs(HELPDESK.pay)} to ${rs(SENIOR.pay)} (fixed)` },
            { label: 'Selection mix', value: '85% written test, 15% interview' },
          ]}
          listTitle="Finish both steps before 19 December closes"
          listItems={[
            <>Confirm your degree branch and post-qualification experience as of 1 November 2026 (email rechr4042@bel.co.in if System Admin 5 vs 6 yrs affects you).</>,
            <>Pay via SBI Collect under BEL code 14842 using the HLS&amp;SCB SBU category matching your post — pay separately if applying twice.</>,
            <>Upload experience letters (or joining letter, first/latest pay slips and ID) plus the SBI receipt before locking jobapply.in.</>,
            <>Keep copies ready: once submitted, jobapply.in offers no edit option.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                UP 112 post-wise fees, age caps &amp; seats
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Post</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Seats / fee (incl. GST)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Sr FOE (max 45, 8 yrs)</th>
                  <td className="p-2 border-b">{`${POSTS[0].seats} seats · Rs ${withGst(SENIOR.fee)}`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">FOE (max 40, 5 yrs)</th>
                  <td className="p-2 border-b">{`${POSTS[1].seats} seats · Rs ${withGst(SENIOR.fee)}`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">PE-I (max 32, 2 yrs)</th>
                  <td className="p-2 border-b">{`${POSTS[2].seats} seats · Rs ${withGst(HELPDESK.fee)}`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">SC / ST / PwBD</th>
                  <td className="p-2 font-semibold">Exempt (Rs 0)</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this BEL UP 112 guide"
          jumpLinks={[
            { id: 'extension', label: '9 → 19 Dec shift' },
            { id: 'project', label: 'UP 112 scope' },
            { id: 'roles', label: '23 IT seats' },
            { id: 'experience', label: 'Work years' },
            { id: 'age', label: 'Age on 1 Nov' },
            { id: 'pay', label: 'Pay & cover' },
            { id: 'fee', label: 'SBI Collect' },
            { id: 'selection', label: 'Test & interview' },
            { id: 'date-check', label: 'Extended PDF' },
            { id: 'faq', label: 'FAQ' },
          ]}
          checkedLine={
            <>
              {`Advt ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, 2:51 PM IST by `}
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
            <LastDateCountdown recruitmentId={ID} label="BEL UP 112 Field Operation Engineer / Project Engineer-I" />
          </div>

          <section id="extension" className={CARD} aria-labelledby="extension-title">
          <h2 id="extension-title" className={H2}>
            Why the BEL UP 112 recruitment last date moved from 9 to 19 December
          </h2>
          <p className={P}>
            {`BEL first gave ${OLD_DAYS} days, from ${formatDate(R.start)} to ${formatDate(OLD_END)}. That Wednesday came and went. The next morning, at 11:57 AM, BEL put a new copy of the advertisement on its server.`}
          </p>
          <p className={P}>
            We compared the two copies. The only change we found is in the dates table on page 8. It now shows
            19.12.2026. Under it is a new line: &quot;Last date for applying is extended till 19.12.2026.&quot; BEL gave
            no reason.
          </p>
          <p className={P}>
            {`So the BEL UP 112 recruitment last date is now ${formatDate(R.end)}. In all, the form stays open ${NEW_DAYS} days.`}
          </p>
          <p className={P}>
            One thing did not move. Your age and your years of work are still counted on 1 November 2026. Experience you
            gain in December does not help.
          </p>
        </section>

        <section id="project" className={CARD} aria-labelledby="project-title">
          <h2 id="project-title" className={H2}>
            What UP 112 is, and who BEL wants for it
          </h2>
          <p className={P}>
            112 is India&apos;s emergency phone number, and UP 112 is the service behind it in Uttar Pradesh. BEL&apos;s
            Homeland Security and Smart City Business unit (HLS &amp; SCB) in Bengaluru runs IT work for the
            &quot;NexGen UP 112&quot; project. These jobs keep that system running.
          </p>
          <p className={P}>
            The job lists talk about emergency response systems (ERS), computer-aided dispatch (CAD) and maps (GIS).
            They also mention radio sets and mobile data terminals (MDT). You must be willing to be posted in Uttar
            Pradesh and to travel across India.
          </p>
        </section>

        <section id="roles" className={CARD} aria-labelledby="roles-title">
          <h2 id="roles-title" className={H2}>
            {`${TOTAL} seats split over nine IT roles`}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Role</th>
                  <th className="p-2 border-b">Post</th>
                  <th className="p-2 border-b">Seats</th>
                  <th className="p-2 border-b">What you do</th>
                </tr>
              </thead>
              <tbody>
                {ROLES.map((r) => (
                  <tr key={r.role} className="align-top">
                    <td className="p-2 border-b font-semibold">{r.role}</td>
                    <td className="p-2 border-b">{r.post}</td>
                    <td className="p-2 border-b">{r.seats}</td>
                    <td className="p-2 border-b">{r.work}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            {POSTS.map((p) => (
              <li key={p.code}>{`${p.name} (${p.code}): ${p.seats} seats. ${p.split}.`}</li>
            ))}
          </ul>
          <p className={P}>
            Degrees: a 4-year BE, BTech or BSc Engg in electronics, computer science, IT or electrical and electronics.
            MCA also works for the senior roles and System Admin. The developer role also takes an MSc in computer
            science or IT. BEL says the seat count may go up or down. Before the BEL UP 112 recruitment last date, make
            sure your degree branch is on the list.
          </p>
        </section>

        <section id="experience" className={CARD} aria-labelledby="experience-title">
          <h2 id="experience-title" className={H2}>
            Years of work after your degree: 8, 5 or 2
          </h2>
          <ul className={UL}>
            {POSTS.map((p) => (
              <li key={p.code}>{`${p.name}: at least ${p.years} years after your degree.`}</li>
            ))}
          </ul>
          <p className={P}>
            The six senior roles ask for more. At least 3 of those years must be in running or maintaining an emergency
            response system. System Admin needs 2 such years.
          </p>
          <p className={P}>
            There is a mismatch for System Admin. The post table says 5 years, but the duties table on page 7 says 6. If
            you have between 5 and 6 years, ask BEL at rechr4042@bel.co.in before you pay.
          </p>
          <p className={P}>
            Some work does not count. Teaching and research jobs are left out. So is work in banks, finance firms and
            non-profits. Internships done as part of a course are left out too.
          </p>
          <p className={P}>
            To prove your years, attach experience certificates from each employer. No certificate from your current
            job? Then attach the joining letter, your first and latest pay slips, and your staff ID card.
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            How old you can be on 1 November 2026: 45, 40 or 32
          </h2>
          <p className={P}>
            These limits are for General and EWS. OBC (non-creamy layer) gets 3 extra years. SC and ST get 5. If you
            have a disability of 40% or more, you get 10 years more again. BEL checks your birth date against your 10th
            mark sheet.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={POSTS.map((p) => ({ name: `${p.name} (${p.code})`, min: 0, max: ageRow(p.age) }))}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement page 3, item 2"
              reading="Page 3 gives only upper limits: 45 for Sr FOE, 40 for FOE and 32 for Project Engineer, for General and EWS. OBC (NCL) adds 3 years, SC/ST 5, and PwBD 10 more on top of those. No lower age is printed."
            />
          </div>
        </section>

        <section id="pay" className={CARD} aria-labelledby="pay-title">
          <h2 id="pay-title" className={H2}>
            Monthly pay from Rs 50,000 to Rs 90,000
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Post</th>
                  <th className="p-2 border-b">Pay a month, year 1</th>
                  <th className="p-2 border-b">Extra each year</th>
                  <th className="p-2 border-b">Insurance you buy</th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) => (
                  <tr key={p.code} className="align-top">
                    <td className="p-2 border-b font-semibold">{p.code}</td>
                    <td className="p-2 border-b">{rs(p.pay)}</td>
                    <td className="p-2 border-b">{rs(p.yearly)}</td>
                    <td className="p-2 border-b">{p.cover}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The pay is a fixed, all-in amount. Each time the contract is extended, it goes up by Rs 5,000 a month. The
            yearly extra is for insurance, clothes, stitching and shoes.
          </p>
          <p className={P}>
            The contract is for 2 years. BEL can extend it by up to 2 more years, so 4 years at most. You must show the
            insurance cover in the last column when you join.
          </p>
        </section>

        <section id="fee" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            {`Fee: Rs ${withGst(SENIOR.fee)} or Rs ${withGst(HELPDESK.fee)} per post, paid by 19 December`}
          </h2>
          <p className={P}>
            {`Senior FOE and FOE cost Rs ${SENIOR.fee} plus 18% GST, which is Rs ${withGst(SENIOR.fee)}. Project Engineer-I costs Rs ${HELPDESK.fee} plus GST, which is Rs ${withGst(HELPDESK.fee)}. SC, ST and PwBD applicants pay nothing. Payment shares the BEL UP 112 recruitment last date: 11:59 PM on 19 December.`}
          </p>
          <ul className={UL}>
            <li>Pay online through SBI Collect. Choose BEL under &quot;PSU-Public Sector Undertaking&quot;.</li>
            <li>
              Pick the category that ends in &quot;HLS&amp;SCB SBU&quot; for your post. There is one each for Sr FOE,
              FOE and Project Engineer-I.
            </li>
            <li>Applying for two posts? Pay twice, once under each post.</li>
            <li>Keep the SBI receipt. It is the last item on the list of documents to attach.</li>
          </ul>
          <p className={P}>
            The PDF prints the SBI link on onlinesbi.sbi. The payment button on BEL&apos;s row opens{' '}
            <a href={DOCS.sbi} target="_blank" rel="noopener noreferrer" className={A}>
              sbcollect.sbi.bank.in
            </a>{' '}
            instead. Both use the same BEL code, 14842.
          </p>
        </section>

        <section id="selection" className={CARD} aria-labelledby="selection-title">
          <h2 id="selection-title" className={H2}>
            After the BEL UP 112 closing date: a test, then an interview
          </h2>
          <ul className={UL}>
            <li>Everyone who meets the rules is called to the written test.</li>
            <li>The test counts for 85% of your final mark. The interview counts for 15%.</li>
            <li>
              Pass marks apply to both the test and the interview. You need 35% (General, EWS or OBC) or 30% (SC, ST or
              PwBD).
            </li>
            <li>In each category, about 10 people per seat move on to the interview.</li>
            <li>
              BEL sends call letters by email, not by post. The test date and admit cards are &quot;to be intimated
              later&quot;.
            </li>
          </ul>
          <p className={P}>
            On selection day, bring your printed form, two recent colour passport photos and your documents. After you
            submit, you cannot change the form. So check every field first.
          </p>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Where to see the BEL UP112 last date for yourself
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, 2:51 PM IST: BEL's Job Notifications row for this drive read "Last Date to Apply: 19-12-2026". Its PDF button now opens only the extended copy. Three minutes later the jobapply.in schedule said "19-Dec-2026 23:59 PM (Extended)".`}
          </div>
          <p className={P}>
            The old PDF is still on BEL&apos;s server, but the row no longer links to it. If BEL moves the date again,
            watch this row for another PDF.
          </p>

          <Shot
            src="/images/how-to-check/bel-up112-hlsscb-2026-notification-row.jpg"
            w={776}
            h={470}
            alt="bel-india.in Job Notifications: NexGen UP 112 row title (1), detailed advertisement PDF 732 KB (2), link for application (3), Last Date to Apply 19-12-2026 (4)"
          >
            Picture 1, BEL&apos;s Job Notifications. (1) The row for the NexGen UP 112 project. (2) The advertisement
            button. It is 732 KB now, the extended copy. (3) &quot;Click below link for Application&quot;, which opens
            jobapply.in. (4) The new date, 19-12-2026.
          </Shot>
          <Shot
            src="/images/how-to-check/bel-up112-hlsscb-2026-schedule.jpg"
            w={750}
            h={306}
            alt="jobapply.in Schedule of Selection for BEL2026BNGHLSSCB: registration from 24-Nov-2026 (1), last date 19-Dec-2026 23:59 PM (Extended) (2), written test date to be intimated later (3)"
          >
            Picture 2, the Schedule of Selection on the form site. (1) Sign-up began 24-Nov-2026. (2) Form and fee close
            19-Dec-2026 at 23:59, marked Extended. (3) No test date yet.
          </Shot>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Late starters, two posts, Mechanical degrees and certificates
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
          formHost="jobapply.in/BEL2026BNGHLSSCB (one button each for Sr FOE, FOE and Project Engineer-I)"
          sources={[
            { label: 'BEL advertisement 6050/HR/HLS&SCB2026-27, 24 Nov 2026 (12 pages)', href: DOCS.original },
            { label: 'Extended copy with last date 19.12.2026 (11 pages)', href: DOCS.extended },
            { label: 'BEL Job Notifications page', href: DOCS.jobs },
            { label: 'Online form: jobapply.in/BEL2026BNGHLSSCB', href: DOCS.form },
            { label: 'Schedule of Selection on the form site', href: DOCS.schedule },
            { label: 'SBI Collect, BEL code 14842', href: DOCS.sbi },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
