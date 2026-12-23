// UPSC Advertisement No. 15/2026: eight Assistant Legislative Counsel (ILS Grade IV) vacancies, Legislative Department.
// Online on upsconline.nic.in from 12-12-2026 to 1800 hrs on 01-01-2027 (New Year's Day). Re-advertises item 2 of
// Advt 12/2026, which UPSC cancelled. Eligibility (age, experience) is judged on the closing date. Plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, FAQ, ROUNDS, ROUTES, SEATS } from './content';

const ID = 'upsc-alc-advt15-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const OLD = ROUNDS[0];
const NEW = ROUNDS[1];

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const SEAT_TOTAL = SEATS.reduce((a, s) => a + s.n, 0);
const GAP = daysBetween(OLD.closed, '2026-12-11');

const H1 = 'UPSC Assistant Legislative Counsel Recruitment Last Date: 1st Jan 2027, 6 PM';
const TITLE = 'UPSC Assistant Legislative Counsel Recruitment Last Date 2027: 1 Jan, 6 PM – Advt 15/2026, 8 Posts';
const DESCRIPTION = `The UPSC Assistant Legislative Counsel recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)} at 6 PM. Advt 15/2026 re-advertises the 8 seats of Advt 12/2026, so apply again. Age and experience counted on the closing date. Simple guide.`;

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

export default function UpscAlcLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'UPSC Assistant Legislative Counsel Last Date 2027: Countdown to 6 PM on 1 January and Age Check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 6 PM on 1 January 2027, the UPSC Assistant Legislative Counsel recruitment last date',
      'Age check on 1 January 2027, the date UPSC uses for every eligibility rule',
      'The five experience routes into ILS Grade IV, in plain words',
      'What changed between Advertisement 12/2026 and the re-advertisement 15/2026',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Union Public Service Commission|UPSC|Assistant Legislative Counsel|Indian Legal Service|ILS|Legislative Department|Ministry of Law and Justice|संघ लोक सेवा आयोग सहायक विधायी परामर्शी"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'UPSC Assistant Legislative Counsel last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`${weekday(R.end)}, ${formatDate(R.end)}, 6:00 PM IST is the final deadline for UPSC Advertisement No. 15/2026 (Vacancy No. ${NEW.vacancy}, ${SEAT_TOTAL} ILS Grade IV posts in New Delhi). The 6 PM cut-off sits only inside the PDF, not on upsconline.nic.in. Advt. 12/2026 was cancelled, so prior applicants must submit afresh. Age (40 UR) and legal experience count on 1 Jan; fee ₹25 (women/SC/ST/PwBD nil).`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="UPSC ALC Advt 15/2026 deadline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            eligibilityOn={R.eligibilityOn}
            noticeDate={R.noticeDate}
            note="Re-advertises cancelled 12/2026; 6 PM is PDF-only"
          />
        }
        figureCaption="Advt. 15/2026 was posted 11 December 2026 and runs 20 days from 12 December until 6:00 PM IST on New Year’s Day 2027, which also fixes age and experience."
        factsLabel="Advt 15/2026 key details"
        facts={[
          { label: 'Last date', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 6:00 PM IST`}</strong> },
          { label: 'Vacancy No.', value: `${NEW.vacancy} (${SEAT_TOTAL} seats: UR 4, OBC 2, EWS 1, SC 1)` },
          { label: 'Prior round', value: 'Advt 12/2026 cancelled — reapply afresh' },
          { label: 'Cut-off date', value: '1 January 2027 (age & experience)' },
          { label: 'Pay level', value: 'Level 11 (Group A Gazetted, starts ₹67,700)' },
          { label: 'Application fee', value: '₹25 (women, SC, ST, PwBD exempt)' },
        ]}
        listTitle="Reapply cleanly before 6 PM"
        listItems={[
          <>Submit afresh under Vacancy No. {NEW.vacancy} even if you paid in Advt. 12/2026.</>,
          <>Upload live camera photo plus one sheet carrying three black-ink signatures.</>,
          <>Attach an employer certificate if serving in government on 1 January 2027.</>,
          <>Recheck every field before locking—no post-submit edits or withdrawals exist.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Cancelled 12/2026 vs live 15/2026
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Item</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Cancelled 12/2026 window</th>
                <td className="p-2 border-b">{`${formatDate(OLD.opened)} – ${formatDate(OLD.closed)}`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Live 15/2026 window</th>
                <td className="p-2 border-b font-semibold">{`${formatDate(NEW.opened)} – ${formatDate(NEW.closed)}, 6 PM`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Max age (UR / OBC / SC)</th>
                <td className="p-2 border-b">40 / 43 / 45 years</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">PwBD reserved seat</th>
                <td className="p-2">1 seat (blindness / low vision)</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLinks={[
          { id: 'second-round', label: 'Cancelled 12/2026' },
          { id: 'routes', label: '5 experience routes' },
          { id: 'age', label: 'Age cut-off' },
          { id: 'post', label: 'Seats & pay' },
          { id: 'portal', label: 'upsconline steps' },
          { id: 'selection', label: 'Selection' },
          { id: 'date-check', label: 'Portal check' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Advt. No. ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, 2:27 PM IST by `}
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
          <LastDateCountdown recruitmentId={ID} label="UPSC Assistant Legislative Counsel (Advt 15/2026)" />
        </div>

        <section id="second-round" className={CARD} aria-labelledby="second-round-title">
          <h2 id="second-round-title" className={H2}>
            A second UPSC Assistant Legislative Counsel recruitment last date for the same 8 seats
          </h2>
          <p className={P}>
            {`These seats were first offered in Advertisement 12/2026, item 2. That form ran from ${formatDate(OLD.opened)} to ${formatDate(OLD.closed)}.`}
          </p>
          <p className={P}>
            Page 4 of the new notice carries a cancellation note (F. No. 1/299(48)/2026-R.II). It says the old process
            &quot;stands cancelled&quot;. No reason is given.
          </p>
          <p className={P}>
            {`${GAP} days after the old close, UPSC uploaded Advertisement 15/2026. So the UPSC Assistant Legislative Counsel recruitment last date is now ${formatDate(R.end)}, 6 PM. Both rounds give ${daysBetween(NEW.opened, NEW.closed)} days to apply.`}
          </p>
          <p className={P}>The seats and their split did not change. A line-by-line comparison of the two notices shows three changes:</p>
          <ul className={UL}>
            <li>
              A longer job list. It now names drafting of Bills, Ordinances and Constitutional Amendments, and checking
              Cabinet notes.
            </li>
            <li>A new line: only experience in the field of this post will be counted.</li>
            <li>
              Government staff must now attach an employer&apos;s letter. It must say you were a government servant on
              the closing date.
            </li>
          </ul>
        </section>

        <section id="routes" className={CARD} aria-labelledby="routes-title">
          <h2 id="routes-title" className={H2}>
            A law degree plus one of five kinds of experience
          </h2>
          <p className={P}>
            Assistant Legislative Counsel is Grade IV of the Indian Legal Service (ILS). The job is to draft new laws
            for the Legislative Department in New Delhi. Every applicant needs a law degree. On top of that, you need
            any one of these:
          </p>
          <div className="mt-4 space-y-3">
            {ROUTES.map((r) => (
              <div key={r.who} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-bold text-gray-900">{r.who}</p>
                <p className="mt-1 text-gray-800">{r.need}</p>
              </div>
            ))}
          </div>
          <p className={P}>
            Years can be added across these roles. For example, time as a lawyer counts towards the 7 years of a
            government legal job (Notes 2 and 3). Experience in drafting laws is preferred. Count your years only up to the UPSC Assistant Legislative Counsel recruitment last date; later months do not help.
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Age limit 40, counted on the closing date itself
          </h2>
          <p className={P}>
            UPSC judges every rule on the closing date. So your age is taken on the UPSC Assistant Legislative Counsel recruitment last date itself, 1 January 2027. Someone who turns 41 on
            New Year&apos;s Day is already out (as General or EWS).
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={[
                {
                  name: 'Assistant Legislative Counsel (ILS Grade IV)',
                  min: 0,
                  max: { UR: 40, EWS: 40, OBC: 43, SC: 45, ST: 45, 'PwBD-UR': 50, 'PwBD-OBC': 53, 'PwBD-SC/ST': 55 },
                },
              ]}
              categories={['UR', 'EWS', 'OBC', 'SC', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement page 2 (AGE) and page 16"
              reading="Page 2 prints 40 for UR/EWS, 43 for OBC and 45 for SC, plus up to 10 more years for PwBD, with a ceiling of 56 (page 16). There is no ST seat, so ST is not listed. Ex-servicemen and Central Government staff have their own relaxations on pages 15-16."
            />
          </div>
        </section>

        <section id="post" className={CARD} aria-labelledby="post-title">
          <h2 id="post-title" className={H2}>
            Seats, pay level and the one PwBD seat
          </h2>
          <ul className={UL}>
            <li>{`Seats: ${SEATS.map((s) => `${s.cat} ${s.n}`).join(', ')}. One of the ${SEAT_TOTAL} is for PwBD.`}</li>
            <li>
              The PwBD seat is for blindness or low vision. Other disabilities on the list may apply but compete on
              general merit.
            </li>
            <li>
              Pay is Level 11 of the 7th Pay Commission matrix. Level 11 starts at Rs 67,700 basic pay; the notice
              prints only the level.
            </li>
            <li>
              A permanent Group A Gazetted post (a senior officer rank), with 2 years of probation (trial period).
            </li>
          </ul>
        </section>

        <section id="portal" className={CARD} aria-labelledby="portal-title">
          <h2 id="portal-title" className={H2}>
            Four cards on upsconline, and no edits after you submit
          </h2>
          <p className={P}>
            The UPSC portal has four parts. Three are shared by all UPSC jobs: account, Universal Registration (URN) and
            Common Application Form (CAF). The fourth is only for this post.
          </p>
          <ul className={UL}>
            <li>The CAF asks for a normal photo and a live photo taken by your camera.</li>
            <li>Sign three times, one below the other, in black ink on white paper. Upload that sheet.</li>
            <li>Upload proof for every claim: birth date, caste, degree, each job you count.</li>
            <li>Pay Rs 25 online by card, UPI or net banking, up to the closing time.</li>
            <li>Once submitted, the form is locked. UPSC allows no edits and no withdrawal.</li>
          </ul>
          <p className={P}>
            One gap in the notice: para (l) on page 22 says to report a change of address or phone to
            &quot;................ (email address of section)&quot;. The address was never filled in. For help before
            the UPSC Assistant Legislative Counsel last date, the helpline is 011-24041001 or upscsoap@nic.in.
          </p>
        </section>

        <section id="selection" className={CARD} aria-labelledby="selection-title">
          <h2 id="selection-title" className={H2}>
            Shortlist, maybe a test, then an interview out of 100
          </h2>
          <p className={P}>
            If many people apply, UPSC cuts the list. It may prefer drafting experience, a higher degree or more years.
            It may also hold a Recruitment Test (RT) in one of 15 cities.
          </p>
          <p className={P}>
            The interview is marked out of 100. To be found suitable you need 50 (UR), 45 (OBC) or 40 (SC/ST/PwBD), as
            page 8 sets out. No interview date is fixed; UPSC will send it by email.
          </p>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Where UPSC shows the Assistant Legislative Counsel last date, and where it leaves out the 6 PM
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, 2:27 PM IST: the upsconline notice list gave "Jan 1, 2027" as the end date for Vacancy No. ${NEW.vacancy}. It shows no time. The 6 PM ("1800 HRS") is printed only in the PDF, on pages 6 and 14.`}
          </div>
          <p className={P}>
            UPSC lists changes to live advertisements under &quot;Status of Recruitment Cases&quot;, then
            &quot;Corrigendum&quot;. When an old round was cancelled here, the note went inside the new advertisement
            instead. Advertisement 12/2026 has moved to the Archives list.
          </p>

          <Shot
            src="/images/how-to-check/upsc-advt-15-2026-advertisements-row.jpg"
            w={800}
            h={394}
            alt="upsc.gov.in Advertisements: Advertisement No. 15 - 2026 uploaded 11/12/2026 (1) with its Apply Now button (2)"
          >
            Picture 1, the Advertisements page on upsc.gov.in. (1) &quot;Advertisement No. - 15 - 2026&quot;, uploaded
            11/12/2026. (2) &quot;Apply Now&quot;, which leads to upsconline.
          </Shot>
          <Shot
            src="/images/how-to-check/upsc-advt-15-2026-portal-notices.jpg"
            w={780}
            h={420}
            alt="upsconline Recruitment Notices: row 3, Advt 15/2026, Vacancy 26121501212, Assistant Legislative Counsel, start Dec 12, 2026 (1); end Jan 1, 2027 (2)"
          >
            Picture 2, Recruitment Notices on upsconline.nic.in. (1) Row 3: 15/2026, Vacancy 26121501212, opened Dec 12,
            2026. (2) &quot;Jan 1, 2027&quot;, with no hour shown.
          </Shot>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Old applicants, young advocates, URN edits and the PwBD seat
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
          formHost="upsconline.nic.in (account, URN, CAF, then the post module for Vacancy No. 26121501212)"
          sources={[
            { label: 'UPSC Advertisement No. 15/2026 (22 pages)', href: DOCS.advt15 },
            { label: 'UPSC Advertisement No. 12/2026, cancelled item 2', href: DOCS.advt12 },
            { label: 'upsc.gov.in Advertisements', href: DOCS.list },
            { label: 'upsc.gov.in Archived Advertisements', href: DOCS.archive },
            { label: 'upsconline.nic.in (Recruitment Notices)', href: DOCS.portal },
            { label: 'UPSC certificate formats', href: DOCS.proformas },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
