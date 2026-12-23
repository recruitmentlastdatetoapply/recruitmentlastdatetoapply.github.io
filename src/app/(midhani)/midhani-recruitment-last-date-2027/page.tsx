// MIDHANI Special Recruitment Drive for SC/ST/OBC backlog vacancies, advertisement MDN/HR/E/NE/2/26 of 09 Dec 2026:
// 17 posts in 10 roles, a paper application that must reach Hyderabad by 08 Jan 2027, eligibility fixed on the
// advertisement date, a Rs 500 draft that in practice only OBC applicants pay, and MIDHANI's GM/GGM drive of 2026
// (extended by a corrigendum in its careers row) for comparison. Written in plain, short sentences.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, FAQ, GM, NEEDS, POSTS, PRIVATE_CTC } from './content';

const ID = 'midhani-srd-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '2:51 PM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

/** Earliest birth date that is still within `limit` completed years on the cut-off date. */
const bornOnOrAfter = (cutoff: string, limit: number) => {
  const y = +cutoff.slice(0, 4) - limit - 1;
  return addDays(`${y}${cutoff.slice(4)}`, 1);
};

const SEATS = POSTS.flatMap((p) => p.seats);
const TOTAL = SEATS.reduce((a, s) => a + s.n, 0);
const BY = (c: string) => SEATS.filter((s) => s.cat === c).reduce((a, s) => a + s.n, 0);
const GAP = daysBetween(R.eligibilityOn!, R.end);
const GM_NOTICE_BEFORE = daysBetween(GM.corrigendum, GM.due);
const GM_EXTRA = daysBetween(GM.due, GM.extendedTo);
const GM_TO_INTERVIEW = daysBetween(GM.extendedTo, GM.interviews);
const GM_TO_RESULT = daysBetween(GM.interviews, GM.result);

const H1 = `MIDHANI Recruitment 2026 Last Date: 8 January 2027`;
const TITLE = `MIDHANI Recruitment Last Date 2027: Paper Form Must Reach by 8 Jan – ${TOTAL} SC/ST/OBC Backlog Posts`;
const DESCRIPTION = `The MIDHANI recruitment last date for the SC/ST/OBC backlog drive (Advt MDN/HR/E/NE/2/26) is ${weekday(R.end)}, ${formatDate(R.end)}: your posted form must reach Hyderabad by then. ${TOTAL} posts from Senior Manager to Refractory Mason; age and experience counted on 9 Dec 2026. Simple guide.`;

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
const TD = 'px-3 py-2 align-top';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';

function Picture({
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

export default function MidhaniSrdLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'MIDHANI Recruitment Last Date 2027: Countdown to 8 Jan, Birth-Date Limits for Each Backlog Seat',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 8 January 2027, the MIDHANI recruitment last date for advertisement MDN/HR/E/NE/2/26',
      'Earliest allowed birth date for every SC, ST and OBC seat, worked out from the 9 December 2026 cut-off',
      'Table of all 17 backlog seats with pay, CTC and what each post needs',
      'MIDHANI’s 2026 GM/GGM drive dates, including its corrigendum extension, for comparison',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Mishra Dhatu Nigam Limited|MIDHANI|Midhani|Special Recruitment Drive|SRD|मिधानि भर्ती"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'MIDHANI recruitment last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`Mishra Dhatu Nigam Limited (MIDHANI) backlog drive (Advt ${R.advtNo}, ${TOTAL} reserved posts for SC, ST and OBC across 10 roles) takes paper forms only, arriving in Hyderabad by ${weekday(R.end)}, ${formatDate(R.end)} with no hour printed. Post or courier only—hand delivery is refused. Age, degree and experience lock on ${formatDate(R.eligibilityOn!)}, and OBC applicants owe a Rs 500 draft.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="MIDHANI backlog drive postal receipt timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            eligibilityOn={R.eligibilityOn}
            noticeDate={R.noticeDate}
            note="Paper form only; must reach Hyderabad by 8 Jan 2027."
          />
        }
        figureCaption="MIDHANI SRD timeline: advertisement date and eligibility cut-off both sit on 9 December 2026, with posted envelopes required in Hyderabad by 8 January 2027."
        factsLabel="MIDHANI backlog drive at a glance"
        facts={[
          { label: 'Reserved seats', value: `${TOTAL} (SC ${BY('SC')}, ST ${BY('ST')}, OBC ${BY('OBC')})` },
          {
            label: 'Receipt deadline',
            value: (
              <>
                <strong>{`${weekday(R.end)}, ${formatDate(R.end)}`}</strong> (no hour)
              </>
            ),
          },
          { label: 'Mode of applying', value: 'Post or courier to Hyderabad (no hand)' },
          { label: 'Eligibility cut-off', value: `${formatDate(R.eligibilityOn!)} (advt date)` },
          { label: 'Application fee', value: 'Rs 500 DD (OBC; SC/ST/PwBD/ESM free)' },
          { label: 'Selection stages', value: 'Interview (1–5); written + trade (6–10)' },
        ]}
        listTitle="Pack and post before 8 January"
        listItems={[
          <>Download the Word (.doc) format from MIDHANI&apos;s careers table and complete it in block letters.</>,
          <>Enclose Class 10, degree, category and experience copies showing joining date, pay scale and CTC.</>,
          <>OBC candidates (not PwBD/ESM): attach an original Rs 500 DD favouring Mishra Dhatu Nigam Limited, Hyderabad.</>,
          <>Write the post name and MDN/HR/E/NE/2/26 on the envelope and dispatch to Kanchanbagh, Hyderabad – 500 058.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              MIDHANI SRD selection &amp; certificate rules
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Group / item</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Rule</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Posts 1–5 (managers)</th>
                <td className="p-2 border-b">Interview (may add written test)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Posts 6, 9 &amp; 10</th>
                <td className="p-2 border-b">70 written + 15 qual + 15 exp + skill</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Posts 7 &amp; 8 (trainees)</th>
                <td className="p-2 border-b">85 written + 15 qual + trade test</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">OBC (NCL) certificate</th>
                <td className="p-2 font-semibold">Issued on or after 1 June 2026</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="In this MIDHANI guide"
        jumpLinks={[
          { id: 'backlog', label: 'Backlog drive' },
          { id: 'posts', label: '17 seats & birth dates' },
          { id: 'reach', label: 'Postal deadline' },
          { id: 'cutoff', label: '9 Dec cut-off' },
          { id: 'selection', label: 'Selection process' },
          { id: 'history', label: 'GM/GGM 2026 drive' },
          { id: 'date-check', label: 'Careers page check' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Advt ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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
          <LastDateCountdown recruitmentId={ID} label="MIDHANI SC/ST/OBC backlog drive" />
        </div>

        <section id="backlog" className={CARD} aria-labelledby="backlog-title">
          <h2 id="backlog-title" className={H2}>
            A &quot;backlog&quot; drive: seats that stayed empty for SC, ST and OBC
          </h2>
          <p className={P}>
            Mishra Dhatu Nigam Limited (MIDHANI) is a Ministry of Defence company in Hyderabad. It makes special metals
            such as titanium alloys and super alloys, and has about 770 staff. Some posts kept for SC, ST and OBC people
            were not filled in earlier hiring. Those unfilled seats are called a backlog, and this special drive tries
            to fill them.
          </p>
          <p className={P}>
            So only SC, ST and OBC (non-creamy layer) candidates can apply. The category box on the form even lists only
            these three. The jobs run from senior managers who need 10 years of experience to trainees who need no
            experience at all.
          </p>
        </section>

        <section id="posts" className={CARD} aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            The {TOTAL} seats, and the earliest birth date each one allows
          </h2>
          <p className={P}>
            The age limits on page 1 already include the 5 extra years for SC/ST and 3 for OBC. They are counted on{' '}
            {formatDate(R.eligibilityOn!)}. The last column shows the earliest birth date that still fits.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Post</th>
                  <th className={TD}>Seat</th>
                  <th className={TD}>Born on or after</th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) =>
                  p.seats.map((s, i) => (
                    <tr key={`${p.no}-${s.cat}`} className={i === 0 ? 'border-t border-gray-200' : ''}>
                      <td className={TD}>
                        {i === 0 && (
                          <>
                            <span className="font-semibold">
                              {p.no}. {p.name}
                            </span>
                            <span className="block text-xs text-gray-500">
                              Pay Rs {p.pay} · about Rs {p.ctc} lakh a year
                            </span>
                          </>
                        )}
                      </td>
                      <td className={`${TD} whitespace-nowrap`}>
                        {s.cat} × {s.n}
                        <span className="block text-xs text-gray-500">up to {s.age} yrs</span>
                      </td>
                      <td className={`${TD} whitespace-nowrap`}>
                        {formatDate(bornOnOrAfter(R.eligibilityOn!, s.age))}
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-700">
            Ex-servicemen may get more years under Government of India orders (clause 3); the table does not add those.
          </p>
          <h3 className="mt-6 text-lg font-bold text-gray-900">What each post needs</h3>
          <ol className="mt-2 space-y-1.5 text-sm text-gray-800 list-decimal pl-5 leading-relaxed">
            {POSTS.map((p) => (
              <li key={p.no}>{NEEDS[p.no]}</li>
            ))}
          </ol>
        </section>

        <section id="reach" className={CARD} aria-labelledby="reach-title">
          <h2 id="reach-title" className={H2}>
            MIDHANI recruitment last date: your envelope has to arrive by 8 January 2027
          </h2>
          <p className={P}>
            Page 5 says the application must &quot;reach&quot; MIDHANI on or before 08 Jan 2027, and that the company is
            not responsible for postal delays. A letter posted on the last day will be late. Here is the whole process
            in order:
          </p>
          <ol className="mt-3 space-y-2 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>
              Download the{' '}
              <a href={DOCS.form} target="_blank" rel="noopener noreferrer" className={A}>
                application form
              </a>
              . The careers page calls it a 75 KB PDF, but the link opens a Word (.doc) file. Fill it in capital
              letters.
            </li>
            <li>
              Attach copies of your Class 10 certificate (birth date), every qualification and mark sheet, your category
              certificate, and experience papers that show your joining date, pay scale and CTC.
            </li>
            <li>
              Add the original Rs 500 demand draft in favour of Mishra Dhatu Nigam Limited, payable at Hyderabad, if you
              have to pay (see below).
            </li>
            <li>On top of the envelope write the post name and the advertisement number, {R.advtNo}.</li>
            <li>
              Send it to: Manager (HR), Corporate Office, Mishra Dhatu Nigam Limited, Kanchanbagh, Hyderabad – 500 058,
              Telangana.
            </li>
          </ol>
          <p className={P}>
            <strong>Who pays the Rs 500:</strong> SC, ST, persons with disability and ex-servicemen are free. Since
            every seat here is SC, ST or OBC, in practice only OBC candidates (who are not disabled or ex-servicemen)
            send the draft. OBC candidates must also show an original non-creamy layer certificate issued on or after 1
            June 2026 when called for selection (clause 12).
          </p>
        </section>

        <section id="cutoff" className={CARD} aria-labelledby="cutoff-title">
          <h2 id="cutoff-title" className={H2}>
            Why 9 December 2026 matters more than the last date for your eligibility
          </h2>
          <p className={P}>
            {`Clauses 2 and 5 make 09 Dec 2026, the day the advertisement came out, the date on which your age, qualifications and experience are measured. The MIDHANI recruitment last date comes ${GAP} days later.`}
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>Experience you gain after 9 December 2026 does not count.</li>
            <li>A degree or certificate you finish after that day does not count either.</li>
            <li>The form itself asks for your &quot;age as on 09 Dec 2026&quot; in years and months (box 7).</li>
            <li>
              Applying to posts 1–5 from a PSU? You need 2 years in the grade just below (clause 13). From a private
              company, you need at least this yearly CTC on the advertisement date:{' '}
              {Object.entries(PRIVATE_CTC)
                .map(([no, v]) => `post ${no}: Rs ${v} lakh`)
                .join('; ')}
              .
            </li>
          </ul>
        </section>

        <section id="selection" className={CARD} aria-labelledby="selection-title">
          <h2 id="selection-title" className={H2}>
            Interview for managers, written test and trade test for workers
          </h2>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Posts 1–5 (managers):</strong> MIDHANI screens the forms and holds an interview. If many people
              apply, it may add a written test.
            </li>
            <li>
              <strong>Posts 6, 9 and 10:</strong> a 100-mark written test (90 minutes, no minus marks) counted as 70,
              plus up to 15 marks for qualifications and 15 for experience, then a pass/fail skill test.
            </li>
            <li>
              <strong>Posts 7 and 8 (trainees):</strong> the written test counts as 85 and qualifications as 15, then a
              pass/fail trade test. Trainees train for 1 year on a fixed stipend before regular pay.
            </li>
            <li>All tests are in English only (clause 17). Dates come by email or on MIDHANI&apos;s website.</li>
          </ul>
        </section>

        <section id="history" className={CARD} aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            How MIDHANI ran its last paper-form hiring, for GM and GGM posts
          </h2>
          <p className={P}>
            The same careers table lists MIDHANI&apos;s earlier 2026 drive for senior posts, which also took paper forms
            by post:
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              <a href={DOCS.gmAdvert} target="_blank" rel="noopener noreferrer" className={A}>
                Advertisement MDN/HR/E/1/26
              </a>{' '}
              came out on {formatDate(GM.advert)} with forms due by {formatDate(GM.due)}.
            </li>
            <li>
              A{' '}
              <a href={DOCS.gmCorrigendum} target="_blank" rel="noopener noreferrer" className={A}>
                corrigendum dated {formatDate(GM.corrigendum)}
              </a>
              , just {GM_NOTICE_BEFORE} days before that date, moved it to {formatDate(GM.extendedTo)} ({GM_EXTRA} more
              days).
            </li>
            <li>
              Interviews took place on 18 and 19 September 2026. Counted from the extended last date, that was{' '}
              {GM_TO_INTERVIEW} days. The{' '}
              <a href={DOCS.gmResult} target="_blank" rel="noopener noreferrer" className={A}>
                result note
              </a>{' '}
              came {GM_TO_RESULT} days later: {GM.filled} of the {GM.postsInResult} posts it names were filled, and for
              GM (R&amp;D) no one was found suitable.
            </li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            That is one past drive for very senior posts. It does not tell you what will happen in this one.
          </p>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            A MIDHANI corrigendum shows up as a new line under the drive&apos;s row
          </h2>
          <div className="mt-4 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: the backlog drive is row 1 of the careers table, due date 08-01-2027, with only the advertisement and the application format under it.`}
          </div>
          <p className={P}>
            Clause 11 says any corrigendum will appear only on midhani-india.in. For the GM/GGM drive, it was added as a
            &quot;Corrigendum&quot; link inside that drive&apos;s row (row 3 in picture 1). Note that row 3&apos;s
            &quot;Due Date&quot; column now shows its interview dates, not its old last date.
          </p>

          <Picture
            src="/images/how-to-check/midhani-srd-2026-careers-row.jpg"
            w={710}
            h={480}
            alt="MIDHANI careers table: backlog drive row with due date 08-01-2027 and MDN/HR/E/NE/2/26 (1), its Application Format link (2), the GM/GGM row's 18-09-2026 & 19-09-2026 (3) and its Corrigendum link (4)"
          >
            Picture 1 is MIDHANI’s careers page (midhani-india.in) as it looked on {formatDate(R.checkedOn)}: (1) the
            backlog drive, due date 08-01-2027; (2) the application form link; (3) the GM/GGM row, whose date column now
            holds interview dates; (4) that row&apos;s corrigendum, the place a date change for this drive would also
            appear.
          </Picture>
          <Picture
            src="/images/how-to-check/midhani-srd-2026-advert-reach-by.jpg"
            w={860}
            h={276}
            alt="Page 5 of MIDHANI advertisement MDN/HR/E/NE/2/26: application to reach Manager (HR), Corporate Office, Hyderabad on or before 08 Jan 2027 (1) and the note that hand delivery is not accepted (2)"
          >
            Picture 2 is page 5 of the notice: (1) the address and &quot;on or before 08 Jan 2027&quot;; (2) post or
            courier only, no hand delivery.
          </Picture>
          <Picture
            src="/images/how-to-check/midhani-srd-2026-advert-cutoff.jpg"
            w={870}
            h={382}
            alt="Page 2 of the advertisement: General Conditions 2 and 5 fixing 09 Dec 2026 as the date for age, qualification and experience (1, 2)"
          >
            Picture 3 is page 2 of the notice: (1) and (2) the two clauses that fix 09 Dec 2026 as the eligibility date.
          </Picture>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            General category, hand delivery, the demand draft and train fare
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
          sources={[
            { label: `Advertisement ${R.advtNo} (5 pages)`, href: DOCS.advert },
            { label: 'Application form (Word file, 3 pages)', href: DOCS.form },
            { label: 'MIDHANI careers page', href: DOCS.careers },
            { label: 'GM/GGM advertisement MDN/HR/E/1/26', href: DOCS.gmAdvert },
            { label: 'GM/GGM corrigendum, 04 Jun 2026', href: DOCS.gmCorrigendum },
            { label: 'GM/GGM result note, 30 Sep 2026', href: DOCS.gmResult },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
