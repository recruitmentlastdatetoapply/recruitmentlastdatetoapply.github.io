// AIESL Junior Aviation Technician / Aviation Technician or higher grade (Northern Region), notice dated 2 Dec 2026.
// Three Google Forms close on Friday 18 Dec 2026 with no hour printed; each asked for a Google sign-in; fee Rs 1,000
// to an HDFC account (the 2024 drive used SBI); eligibility judged on 1 Dec, a day before the notice; a new junior
// level on a Rs 15,000 stipend; 60 seats against 100 in February 2024. Written in plain, short sentences.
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
import { DOCS, EXPERIENCE_RULES, FAQ, FORMS, LEVELS, SEATS, THEN_NOW } from './content';

const ID = 'aiesl-aviation-technician-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '3:45 PM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = SEATS.reduce((a, s) => a + s.count, 0);
const WINDOW = daysBetween(R.start, R.end);
const WINDOW_2024 = daysBetween('2024-02-07', '2024-02-23');
const CUTOFF_GAP = daysBetween(R.eligibilityOn!, R.noticeDate!);

const H1 = 'AIESL Aviation Technician Recruitment Last Date 2026: 18 December, on Three Google Forms';
const TITLE = `AIESL Aviation Technician Recruitment Last Date 2026: 18 Dec (Friday) – ${TOTAL} B1, B2 and Sheet Metal Posts`;
const DESCRIPTION = `The AIESL Aviation Technician recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}. Apply on one of three Google Forms (a Google sign-in is needed). ${TOTAL} posts in Delhi: B1 27, B2 28, sheet metal 5. Fee Rs 1,000 to HDFC. Simple guide.`;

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

const ages = (gen: number, obc: number, scst: number) => ({
  UR: gen,
  EWS: gen,
  OBC: obc,
  SC: scst,
  ST: scst,
  'PwBD-UR': gen,
  'PwBD-OBC': obc,
  'PwBD-SC/ST': scst,
});

export default function AieslAviationTechnicianLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'AIESL Aviation Technician Recruitment Last Date 2026: Countdown to 18 December and Age Check for 1 December',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to Friday 18 December 2026, the AIESL Aviation Technician recruitment last date',
      'Which of the three Google Forms fits B1/B2, sheet-metal and retired defence applicants',
      'Age check on 1 December 2026 for junior, experienced and retired defence applicants',
      'The February 2024 Northern Region drive set beside this one',
    ],
  };

  return (
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="AI Engineering Services Limited|AI Engineering Services Ltd|AIESL|Junior Aviation Technician|Aviation Technician|Aircraft Technician|एआई इंजीनियरिंग सर्विसेज एविएशन टेक्नीशियन"
        className="pb-6"
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'AIESL Aviation Technician last date', url: PATH },
          ]}
          h1={H1}
          centerpieceText="AI Engineering Services Limited (AIESL) closes its Northern Region technician drive (blank notice ref, dated 2 December 2026) on Friday, 18 December 2026, with no closing hour printed. Sixty Delhi-base seats (27 B1, 28 B2, 5 sheet metal) run via three sign-in Google Forms, not aiesl.in. Non-exempt candidates send ₹1,000 to HDFC Bank, Noida; age and credentials freeze on 1 December 2026."
          figureMedia={
            <RecruitmentTimelineSvg
              id={ID}
              title="AIESL Northern Region technician timeline"
              start={R.start}
              end={R.end}
              endTime={R.endTime ?? undefined}
              eligibilityOn={R.eligibilityOn}
              noticeDate={R.noticeDate}
              note="Three sign-in Google Forms close 18 Dec; no closing hour printed"
            />
          }
          figureCaption="AIESL Northern Region schedule: eligibility locks on 1 December (a day before the notice), forms open 3 December, and all three Google Forms shut on 18 December with no hour stated."
          factsLabel="AIESL technician drive at a glance"
          facts={[
            { label: 'Last date', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)} (no hour)`}</strong> },
            { label: 'Seats (Delhi)', value: `${TOTAL} (B1: 27, B2: 28, sheet metal: 5)` },
            { label: 'Apply via', value: '3 Google Forms (Google sign-in needed)' },
            { label: 'Fee (Gen/EWS/OBC)', value: 'Rs 1,000 to HDFC Bank, Noida (not SBI)' },
            { label: 'Age & paper cut-off', value: formatDate(R.eligibilityOn!) },
            { label: 'Contract term', value: '5-year fixed term (extendable)' },
          ]}
          listTitle="Before sending your AIESL Google Form"
          listItems={[
            <>Sign in with a Google account and open Form 1 (B1/B2), Form 2 (sheet metal) or Form 3 (ex-defence).</>,
            <>Transfer Rs 1,000 to the HDFC Bank Noida collection account (not the 2024 SBI account) and save the UTR.</>,
            <>Verify age and qualification dates as of 1 December 2026 before uploading papers.</>,
            <>Keep copies of every response and receipt locally since there is no aiesl.in printout button.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                AIESL entry grades, age caps &amp; 2024 comparison
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Level / milestone</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Key figure</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Junior Aviation Tech (M0)</th>
                  <td className="p-2 border-b">Rs 15,000/mo stipend (6 mo); UR up to 30</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Experienced (M1 or higher)</th>
                  <td className="p-2 border-b">2+ yrs hands-on; UR up to 35</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Retired defence personnel</th>
                  <td className="p-2 border-b">Up to age 45 in every category</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">SC / ST / Ex-servicemen fee</th>
                  <td className="p-2 font-semibold">Nil (Rs 0)</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this AIESL guide"
          jumpLinks={[
            { id: 'forms', label: 'Three Google Forms' },
            { id: 'fee', label: 'HDFC fee' },
            { id: 'levels', label: 'Levels & age' },
            { id: 'then-now', label: '2024 vs 2026' },
            { id: 'unclear', label: 'Notice conflicts' },
            { id: 'date-check', label: 'Careers row check' },
            { id: 'faq', label: 'FAQ' },
          ]}
          checkedLine={
            <>
              {`Notice dated ${formatDate(R.noticeDate!)} (blank ref) · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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
            <LastDateCountdown recruitmentId={ID} label="AIESL Aviation Technician (Northern Region)" />
          </div>

          <section id="forms" className={CARD} aria-labelledby="forms-title">
          <h2 id="forms-title" className={H2}>
            Three forms, one AIESL Aviation Technician recruitment last date
          </h2>
          <p className={P}>
            AIESL (AI Engineering Services Limited) is a government company. It repairs and checks planes for Air India
            and other airlines. This time you apply on Google Forms, not on the AIESL website. All three forms share the
            same AIESL Aviation Technician recruitment last date, 18 December 2026. Pick the one that matches you:
          </p>
          <ol className="mt-3 space-y-2">
            {FORMS.map((f) => (
              <li key={f.n} className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="text-gray-900">
                  <span className="font-bold">Form {f.n}.</span> {f.who}
                </p>
                <a href={f.href} target="_blank" rel="noopener noreferrer" className={`${A} text-sm break-all`}>
                  {f.short}
                </a>
              </li>
            ))}
          </ol>
          <p className={P}>
            On 9 December all three links opened a Google sign-in page. Sign in with any Google account to see the
            questions. Page 5 says you upload a filled application form, your papers and the fee proof. But there is no
            such form to download. The careers row has only the notice and the three links.
          </p>
        </section>

        <section id="fee" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            Rs 1,000 goes to HDFC Bank this time, not the SBI account of 2024
          </h2>
          <p className={P}>
            General, EWS and OBC applicants pay Rs 1,000 by UPI or net banking. The money goes to &quot;AI Engineering
            Services Ltd – Collection&quot; at HDFC Bank, Noida. The account number ends in 4866; copy the full number
            from page 6 of the notice. Pay before the AIESL Aviation Technician last date, because the receipt goes in
            with your form. Keep the UTR number. The fee is not returned.
          </p>
          <p className={P}>
            The February 2024 notice asked for the same Rs 1,000, but at an SBI branch on Parliament Street, New Delhi.
            If an old post or a friend gives you that SBI account, do not use it. SC, ST and ex-servicemen pay nothing.
          </p>
        </section>

        <section id="levels" className={CARD} aria-labelledby="levels-title">
          <h2 id="levels-title" className={H2}>
            Junior, experienced or ex-defence: your level sets your age limit and pay
          </h2>
          <p className={P}>For B1 and B2 you need one of these three:</p>
          <ul className={UL}>
            <li>12th with Physics, Chemistry and Maths, plus an ITI in your trade.</li>
            <li>
              A diploma from a state board. For B1 it must be in mechanical or aeronautical work. For B2 it must be in
              electrical, electronics or instrumentation work.
            </li>
            <li>A basic aircraft maintenance course from a school the DGCA approves.</li>
          </ul>
          <p className={P}>
            B1 is the side that works on the plane&apos;s body and engines. Its ITI trades are fitter, sheet metal
            worker, turner, machinist and tool &amp; die maker. B2 is the side that works on wires and electronic parts.
            Its ITI trades are electrician, electronics mechanic and instrument mechanic. Sheet metal posts need an ITI
            in that trade.
          </p>
          <div className="mt-4 space-y-3">
            {LEVELS.map((l) => (
              <div key={l.name} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-bold text-gray-900">{l.name}</p>
                <ul className={UL}>
                  <li>{l.need}</li>
                  <li>{l.age}</li>
                  <li>{l.pay}</li>
                  <li>{l.test}</li>
                </ul>
              </div>
            ))}
          </div>
          <p className={P}>Notes 1 to 4 on page 3 decide which years count as experience:</p>
          <ul className={UL}>
            {EXPERIENCE_RULES.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p className={P}>
            {`The age date, ${formatDate(R.eligibilityOn!)}, is ${CUTOFF_GAP} day before the notice date. If you turn a year older or pass a course later than that, it will not count. This is true for all ${WINDOW} days the form is open.`}
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={[
                { name: 'Junior Aviation Technician', min: 0, max: ages(30, 33, 35) },
                { name: 'Aviation Technician or higher (experienced)', min: 0, max: ages(35, 38, 40) },
                { name: 'Retired defence personnel', min: 0, max: ages(45, 45, 45) },
              ]}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST']}
              pageRef="notice page 4, Age Limit"
              reading="Page 4 prints only upper limits, already raised for OBC, SC and ST. It gives no extra years to disabled people or ex-servicemen. Page 7 says people who lived in the Kashmir Division in 1980–89 may get more years, but it gives no number."
            />
          </div>
        </section>

        <section id="then-now" className={CARD} aria-labelledby="then-now-title">
          <h2 id="then-now-title" className={H2}>
            The February 2024 Northern Region drive beside this one
          </h2>
          <p className={P}>
            The last notice for this job in the north is dated 7 February 2024. You can still find it under the Archived
            tab. Back then the post was called &quot;Aircraft Technicians&quot;.{' '}
            {`In 2024 the AIESL Aviation Technician recruitment last date was 23 February, ${WINDOW_2024} days after the row went up. This time it is ${WINDOW} days.`}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Point</th>
                  <th className="p-2 border-b">Feb 2024</th>
                  <th className="p-2 border-b">Dec 2026</th>
                </tr>
              </thead>
              <tbody>
                {THEN_NOW.map((r) => (
                  <tr key={r.what} className="align-top">
                    <td className="p-2 border-b font-semibold text-gray-900">{r.what}</td>
                    <td className="p-2 border-b text-gray-700">{r.then}</td>
                    <td className="p-2 border-b text-gray-900">{r.now}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            Both notices offer a 5-year fixed-term contract that can be extended. This one adds an indemnity bond, but
            it does not say for how much.
          </p>
        </section>

        <section id="unclear" className={CARD} aria-labelledby="unclear-title">
          <h2 id="unclear-title" className={H2}>
            Before 18 December: three places where the notice argues with itself
          </h2>
          <ul className={UL}>
            <li>
              <strong>Copies of papers.</strong> Page 6 and condition 2 say to send self-attested copies with the form.
              The list on page 9 says documents are shown only at the exam or interview. Upload them now and also carry
              the originals with one set of copies.
            </li>
            <li>
              <strong>No-objection certificate (NOC).</strong> If you work for the government, a PSU or a
              government-funded body, page 6 says get the NOC before you apply. Condition 6 says &quot;at the prescribed
              stage&quot;. Ask your office for it now.
            </li>
            <li>
              <strong>Printout.</strong> Condition 1 says to print your submitted form &quot;from the AIESL
              website&quot;, sign it and bring it. But you apply on a Google Form, not on aiesl.in. Save your own copy
              of every answer and file before you press Submit.
            </li>
          </ul>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            If the AIESL Aviation Technician last date moves, read the row text
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: aiesl.in/careers lists this drive first under Active Openings, marked NEW, with Start Date 03 Dec 2026 and Last Date 18 Dec 2026.`}
          </div>
          <p className={P}>
            In past drives AIESL wrote extensions into the job-title text of the same row. The Manager Legal post in
            2025 says &quot;extended till 07th August 2025&quot;. The HCI General Manager row of 2026 says the date
            moved to 20 April 2026, yet its Last Date box still shows 31 Mar 2026. So read the words under the title,
            not only the Last Date box.
          </p>
          <p className={P}>
            The 2024 Aircraft Technician row still reads &quot;Corrigendum 1 Click Here&quot;, but the link is gone. If
            a change to this AIESL Aviation Technician recruitment last date appears, save the PDF the same day.
          </p>

          <Shot
            src="/images/how-to-check/aiesl-aviation-technician-2026-careers-row.jpg"
            w={734}
            h={302}
            alt="aiesl.in/careers Active Openings: the Junior Aviation Technician row (1), dates 03 Dec 2026 and 18 Dec 2026 (2), notice PDF and three Google Form buttons (3)"
          >
            Picture 1, aiesl.in/careers on {formatDate(R.checkedOn)}. (1) The row title. A new date would be written
            here. (2) The Start Date and Last Date boxes. (3) The notice PDF and the three green form buttons.
          </Shot>
          <Shot
            src="/images/how-to-check/aiesl-aviation-technician-2026-notice-page5.jpg"
            w={804}
            h={407}
            alt="AIESL notice page 5: submit on or before 18th December 2026 (Friday) (1), Google Form links for B1/B2 (2), ancillary trade (3) and retired defence personnel (4)"
          >
            Picture 2, the lower half of notice page 5. (1) The 18 December line. It has no hour. (2) to (4) The three
            form links. They are the same as the buttons in picture 1.
          </Shot>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Closing hour, Gmail, housing and test fare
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
          formHost="Google Forms (forms.gle), linked from aiesl.in/careers"
          sources={[
            { label: 'AIESL notice, 2 Dec 2026 (13 pages)', href: DOCS.notice },
            { label: 'AIESL careers page', href: DOCS.careers },
            { label: 'Google Form 1: B1 or B2', href: DOCS.formB1B2 },
            { label: 'Google Form 2: ancillary trade', href: DOCS.formAncillary },
            { label: 'Google Form 3: retired defence personnel', href: DOCS.formDefence },
            { label: 'Aircraft Technicians (Northern Region) notice, 7 Feb 2024', href: DOCS.notice2024 },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
