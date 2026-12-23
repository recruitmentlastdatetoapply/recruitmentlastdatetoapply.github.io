// UPSC NDA & NA (I) 2027, Examination Notice No. 3/2027 NDA-I: applications close 6 PM on 22 Dec 2026; birth range
// 1 Jul 2008 to 1 Jul 2011; 394 seats (24 for women); the range and the seat table traced over five cycles.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import BirthWindowCheck from '@/components/recruitment/BirthWindowCheck';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, formatDate } from '@/lib/recruitments';
import { CHECKLIST, CYCLES, FAQ, LINKS, WINDOW, WINGS } from './content';

const ID = 'upsc-nda-na-1-2027';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const EXAM = '2027-04-11';
const PASS_PROOF = '2027-12-24';
const COURSE_START = '2028-01-01';
const ROW_READ = '3:26 PM IST';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wd = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const MEN = WINGS.reduce((a, w) => a + w.men, 0);
const WOMEN = WINGS.reduce((a, w) => a + w.women, 0);
const TOTAL = MEN + WOMEN;
const PCM_SEATS = WINGS.filter((w) => w.pcm).reduce((a, w) => a + w.men + w.women, 0);
const FIRST = CYCLES[0];
const NOW = CYCLES[CYCLES.length - 1];

const H1 = `UPSC NDA (I) 2027 Last Date: 22 December 2026, a ${wd(R.end)}`;
const TITLE = `NDA 1 2027 Last Date: 22 Dec 2026, 6 PM – ${TOTAL} Seats (${WOMEN} Women), DOB 1 Jul 2008–1 Jul 2011`;
const DESCRIPTION = `UPSC NDA & NA (I) 2027 applications shut ${wd(R.end)} ${formatDate(R.end)} at 6:00 PM. ${TOTAL} seats by wing, the birth range checker, how the range has moved since 2025, PCM rules, fee waivers and the 24 Dec 2027 Class 12 proof date.`;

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

function Shot({ src, w, h, alt }: { src: string; w: number; h: number; alt: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <a href={src} target="_blank" rel="noopener noreferrer" className="block min-w-[560px] sm:min-w-0">
        <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
      </a>
    </div>
  );
}

export default function UpscNdaOneLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'NDA & NA (I) 2027: 6 PM Deadline and Date-of-Birth Range Check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 6:00 PM IST, 22 December 2026',
      'Date-of-birth check against 1 July 2008 – 1 July 2011',
      'Birth ranges and seat totals for the last five NDA cycles',
      'Seats by wing for men and women, with the PCM requirement',
      'Tick-off list for the exam module before 6 PM',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/upsc-nda-1-2027-notification-row.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Union Public Service Commission|UPSC|National Defence Academy and Naval Academy Examination (I), 2027|National Defence Academy and Naval Academy Examination|National Defence Academy & Naval Academy Examination|NDA & NA (I) 2027|NDA & NA|NDA (I) 2027|NDA|एनडीए"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`UPSC’s Notice No. 3/2027 NDA-I offers ${TOTAL} seats (${WOMEN} reserved for women) across NDA 159th course and 121st INAC, ending online intake at 6:00 PM on ${wd(R.end)}, ${formatDate(R.end)}. Only unmarried candidates born ${formatDate(NOW.from)} to ${formatDate(NOW.to)} may apply. Fee is ₹100 (exempt for women, SC/ST and eligible school wards), Class 12 certificates are due ${formatDate(PASS_PROOF)}, and the written test runs ${formatDate(EXAM)}.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="UPSC NDA & NA (I) 2027 timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            noticeDate={R.noticeDate}
            note="Written exam 11 Apr 2027; Class 12 proof due 24 Dec 2027"
          />
        }
        figureCaption="Notice 3/2027 NDA-I runs from 2 December to 6:00 PM IST on 22 December 2026 (hour listed on upsc.gov.in only), ahead of the 11 April 2027 written test."
        factsLabel="NDA & NA (I) 2027 summary"
        facts={[
          { label: 'Last date', value: <strong>{`${wd(R.end)}, ${formatDate(R.end)}, 6:00 PM IST`}</strong> },
          { label: 'DOB window', value: `${formatDate(NOW.from)} – ${formatDate(NOW.to)} (inclusive)` },
          { label: 'Vacancies', value: `${TOTAL} (${MEN} men, ${WOMEN} women)` },
          { label: 'PCM requirement', value: `${PCM_SEATS} seats (Navy, Air Force, NA)` },
          { label: 'Application fee', value: '₹100 (women, SC/ST, eligible wards nil)' },
          { label: 'Course start / proof', value: `${formatDate(COURSE_START)} (Class 12 due ${formatDate(PASS_PROOF)})` },
        ]}
        listTitle="Verify before submitting NDA form"
        listItems={[
          <>Use an email address you will keep for joinindianarmy.nic.in SSB registration after May 2027.</>,
          <>Rank wings 1–4 accurately; pick Air Force, Navy or NA only with Physics, Chemistry and Maths.</>,
          <>Cadets of Sainik/Military Schools or RIMC must notify their principal in writing.</>,
          <>Lock your URN and CAF, pay ₹100 (if applicable) and save confirmation before 6:00 PM.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Wing-wise seats (men + women)
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Wing</th>
                <th scope="col" className="p-2 border-b text-right font-semibold">Seats</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">NDA Army (any Class 12)</th>
                <td className="p-2 border-b text-right font-semibold">198 + 10</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">NDA Air Force (3 branches, PCM)</th>
                <td className="p-2 border-b text-right font-semibold">114 + 6</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">NDA Navy Executive (PCM)</th>
                <td className="p-2 border-b text-right font-semibold">37 + 5</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Naval Academy 10+2 (PCM)</th>
                <td className="p-2 text-right font-semibold">21 + 3</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLinks={[
          { id: 'dob', label: 'DOB check' },
          { id: 'drift', label: '5-cycle range' },
          { id: 'wings', label: 'Wings & PCM' },
          { id: 'after', label: 'After exam' },
          { id: 'on-upsc', label: 'UPSC check' },
          { id: 'six-pm', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${ROW_READ} by `}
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
          <LastDateCountdown recruitmentId={ID} label="UPSC NDA & NA (I) 2027" />
        </div>

        <section id="dob" className={CARD} aria-labelledby="dob-title">
          <h2 id="dob-title" className={H2}>
            Is your birthday inside the range?
          </h2>
          <div className="mt-4">
            <BirthWindowCheck windows={WINDOW} pageRef="para 3(b), page 7 of Notice 3/2027 NDA-I" />
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Only the date on your matriculation certificate counts, and once typed into a UPSC form it can never be changed,
            in this or any later exam.
          </p>
        </section>

        <section id="drift" className={CARD} aria-labelledby="drift-title">
          <h2 id="drift-title" className={H2}>
            The range slides six months each cycle; this one starts at 1 July 2008
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Read across UPSC&apos;s last five NDA notices, the range moves forward half a year per exam. The (I) 2025 range started on the 2nd of July; since then each one has
            started on the 1st.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Exam</th>
                  <th className={CELL}>Born from → to</th>
                  <th className={`${CELL} text-right`}>Seats</th>
                </tr>
              </thead>
              <tbody>
                {CYCLES.map((c) => (
                  <tr key={c.name} className={`border-t border-gray-200 ${c === NOW ? 'bg-orange-50' : ''}`}>
                    <td className={`${CELL} font-bold`}>
                      {c.href ? (
                        <a href={c.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                          {c.name}
                        </a>
                      ) : (
                        c.name
                      )}
                    </td>
                    <td className={CELL}>
                      {formatDate(c.from)}
                      <span className="block text-gray-600">→ {formatDate(c.to)}</span>
                    </td>
                    <td className={`${CELL} text-right`}>
                      {c.total}
                      <span className="block text-xs text-gray-500">NA {c.naval}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Between the 2025 and 2026 cycles the total dropped by {FIRST.total - NOW.total}, to {NOW.total}, and the whole cut came from
            the Naval Academy 10+2 Cadet Entry ({FIRST.naval} → {NOW.naval}). This is the record so far, not a forecast for
            later cycles.
          </p>
        </section>

        <section id="wings" className={CARD} aria-labelledby="wings-title">
          <h2 id="wings-title" className={H2}>
            {PCM_SEATS} of the {TOTAL} seats need Physics, Chemistry and Maths in Class 12
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Wing</th>
                  <th className={`${CELL} text-right`}>Men + women</th>
                </tr>
              </thead>
              <tbody>
                {WINGS.map((w) => (
                  <tr key={w.wing} className="border-t border-gray-200">
                    <td className={CELL}>
                      {w.wing}
                      <span className="block text-xs text-gray-500">{w.pcm ? 'PCM required' : 'any Class 12 stream'}</span>
                    </td>
                    <td className={`${CELL} text-right`}>
                      {w.men} + {w.women}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            You rank the wings 1 to 4 in the exam-specific module and are considered only for those you list. Men and women
            have separate merit lists for every entry. Candidates who failed CPSS or PABT in an earlier attempt can still opt
            for Air Force Ground Duty branches by marking willingness.
          </p>
        </section>

        <section id="after" className={CARD} aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After the {formatDate(EXAM)} paper: Mathematics 300, GAT 600, then SSB 900
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Both papers are 2½ hours, with negative marking. UPSC expects the written result in May 2027. Those who qualify
            must register on{' '}
            <a href={LINKS.dgr} target="_blank" rel="noopener noreferrer" className={LINK}>
              joinindianarmy.nic.in
            </a>{' '}
            with the same email ID used on upsconline, which is how SSB centres are allotted. Carry the original Class 10 and,
            if passed, Class 12 certificates to the SSB.
          </p>
        </section>

        <section id="on-upsc" className={CARD} aria-labelledby="on-upsc-title">
          <h2 id="on-upsc-title" className={H2}>
            Finding the NDA row on upsc.gov.in and upsconline
          </h2>
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-gray-800">
            <p className="font-bold text-gray-900">8 Dec 2026, {ROW_READ}</p>
            <p className="mt-1">
              The NDA & NA (I) row sits second in upsc.gov.in&apos;s Examination Notification table, just below CDS (I), with
              one 1.1 MB notice and &quot;22/12/2026, 06:00 PM&quot;. On the candidate portal&apos;s notice list it is row 3,
              ending Dec 22, 2026, with no hour beside it.
            </p>
          </div>
          <div className="mt-4 space-y-5">
            <figure>
              <Shot
                src="/images/how-to-check/upsc-nda-1-2027-notification-row.jpg"
                w={800}
                h={396}
                alt="upsc.gov.in notification table: 1 the National Defence Academy and Naval Academy Examination (I) 2027 name, 2 22/12/2026 06:00 PM, 3 View (1.1 MB)"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                <span className="text-xs text-gray-500" data-shared="hint">
                  Swipe sideways or tap to open full size.
                </span>{' '}
                (1) the full exam name, easy to confuse with the CDS row above it; (2) 22/12/2026 with its hour; (3) the
                1.1 MB notice, a shade smaller than the CDS file.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/upsc-nda-1-2027-upsconline-row.jpg"
                w={764}
                h={280}
                alt="upsconline Examination Notices: 1 National Defence Academy & Naval Academy Examination (I) row 3, 2 Application End Date Dec 22, 2026"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) &quot;National Defence Academy &amp; Naval Academy Examination (I)&quot;, row 3 of three; (2) its end
                date. The A and अ icons beside it open the English and Hindi notices.
              </figcaption>
            </figure>
          </div>
          <p className="mt-4 text-gray-800 leading-relaxed">
            Of the two, the upsc.gov.in row is the one to re-check near the end, because it alone shows the 6 PM hour.
          </p>
        </section>

        <section id="six-pm" className={CARD} aria-labelledby="six-pm-title">
          <h2 id="six-pm-title" className={H2}>
            Exam-module items that trip up NDA applicants
          </h2>
          <div className="mt-4">
            <PriorityTracker groups={CHECKLIST} storageKey={`tracker:${ID}`} />
          </div>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Class 11, Commerce, Sainik School fees and marriage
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
          organisation="UPSC"
          formHost="upsconline.nic.in"
          sources={[
            { label: 'NDA-I notice 3/2027 (PDF)', href: LINKS.notice },
            { label: `Notification row on upsc.gov.in (${ROW_READ})`, href: LINKS.table },
            { label: 'Candidate portal notice list (row 3)', href: LINKS.portal },
            { label: 'NDA & NA (I) 2026 notice (PDF)', href: CYCLES[2].href! },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
