// UPSC CDS (I) 2027, Examination Notice No. 4/2027-CDS-I: form closes 6 PM on 22 Dec 2026 with no correction
// window afterwards; academy preferences lock on submission; birth-date ranges per academy; UPSC's archive
// shows later last dates than the printed ones for three of the four previous CDS cycles.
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
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { CHECKLIST, COURSES, CYCLES, DEGREE_PROOF, FAQ, LINKS, WINDOWS } from './content';

const ID = 'upsc-cds-1-2027';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const EXAM = '2027-04-11';
const TABLE_READ = '3:26 PM IST';
const PORTAL_READ = '3:25 PM IST';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wd = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = COURSES.reduce((a, c) => a + c.seats, 0);
const NCC = COURSES.reduce((a, c) => a + (c.ncc ?? 0), 0);
const PC = COURSES.filter((c) => !c.academy.startsWith('OTA')).reduce((a, c) => a + c.seats, 0);
const MOVED = CYCLES.filter((c) => c.differs);
const CLOSE_TO_EXAM = daysBetween(R.end, EXAM);

const H1 = `UPSC CDS (I) 2027 Last Date: ${wd(R.end)} 22 December`;
const TITLE = `CDS 1 2027 Last Date: 22 Dec 2026, 6 PM – ${TOTAL} Vacancies, Preference Rules, Birth-Date Ranges`;
const DESCRIPTION = `UPSC CDS (I) 2027 form closes ${wd(R.end)} ${formatDate(R.end)} at 6:00 PM and cannot be corrected afterwards. ${TOTAL} vacancies (IMA 100, INA 26, AFA 32, OTA 293), how preferences are read, birth-date checker, degree-proof deadlines.`;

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

export default function UpscCdsOneLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'CDS (I) 2027: 6 PM Deadline, Academy Seats and Birth-Date Ranges',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 6:00 PM IST on 22 December 2026',
      'Birth-date range check for IMA, INA, AFA (with and without CPL) and OTA men and women',
      'Seats by academy with NCC reservations and course start months',
      'Degree-proof deadlines by first choice',
      'Printed vs archive last dates for the four previous CDS cycles',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/upsc-cds-1-2027-notification-table.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Union Public Service Commission|UPSC|Combined Defence Services Examination (I), 2027|Combined Defence Services Examination|CDS (I) 2027|CDS (I)|CDSE|CDS|सीडीएस"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`Notice No. 4/2027-CDS-I fills ${TOTAL} seats across IMA, INA, AFA and OTA, and UPSC locks the online portal on ${wd(R.end)}, ${formatDate(R.end)} (6:00 PM) with no post-submission correction window. AFA is valid only as choice one, while OTA always defaults last for men. Capped centres fill quickly; fee is ₹200 (women and SC/ST free), and the written paper takes place on ${formatDate(EXAM)}.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="UPSC CDS (I) 2027 form window"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            noticeDate={R.noticeDate}
            note="Exam 11 Apr 2027; zero correction window after 22 Dec"
          />
        }
        figureCaption={`Notice 4/2027-CDS-I runs 20 days from 2 December to 6:00 PM IST on 22 December 2026, ${CLOSE_TO_EXAM} days before the 11 April 2027 written examination.`}
        factsLabel="CDS (I) 2027 key numbers"
        facts={[
          { label: 'Portal closes', value: <strong>{`${wd(R.end)}, ${formatDate(R.end)}, 6:00 PM IST`}</strong> },
          { label: 'Written exam', value: `${wd(EXAM)}, ${formatDate(EXAM)}` },
          { label: 'Total seats', value: `${TOTAL} (${PC} permanent, 293 OTA SSC)` },
          { label: 'NCC ‘C’ quota', value: `${NCC} seats (IMA 13, INA 6, AFA 3)` },
          { label: 'Application fee', value: '₹200 (women and SC/ST exempt)' },
          { label: 'Correction window', value: 'None after final submission' },
        ]}
        listTitle="Check before locking CDS preferences"
        listItems={[
          <>Pick your exam centre early—only Chennai, Dispur, Kolkata and Nagpur stay uncapped.</>,
          <>Put AFA strictly at choice 1 if eligible; men listing OTA alongside PC courses get OTA last.</>,
          <>Match DOB on your matriculation certificate to the academy’s exact birth-date band.</>,
          <>Upload live photo, three-signature sheet, pay ₹200 (if due) and save your URN + App No.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Academy seats (CDS (I) 2027)
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Academy</th>
                <th scope="col" className="p-2 border-b text-right font-semibold">Seats</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">IMA Dehradun (Jan 2028)</th>
                <td className="p-2 border-b text-right font-semibold">100</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">INA Ezhimala (Jan 2028)</th>
                <td className="p-2 border-b text-right font-semibold">26</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">AFA Hyderabad (Jan 2028)</th>
                <td className="p-2 border-b text-right font-semibold">32</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">OTA Chennai (Apr 2028)</th>
                <td className="p-2 text-right font-semibold">275 men + 18 women</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLinks={[
          { id: 'seats', label: '451 seats' },
          { id: 'order', label: 'Preference order' },
          { id: 'birth', label: 'DOB checker' },
          { id: 'degree', label: 'Degree proof' },
          { id: 'archive', label: 'Past cycles' },
          { id: 'on-upsc', label: 'UPSC check' },
          { id: 'before-six', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${TABLE_READ} by `}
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
          <LastDateCountdown recruitmentId={ID} label="UPSC CDS (I) 2027" />
        </div>

        <section id="seats" className={CARD} aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            {TOTAL} seats across five courses, {PC} of them permanent commission
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Course</th>
                  <th className={`${CELL} text-right`}>Seats</th>
                </tr>
              </thead>
              <tbody>
                {COURSES.map((c) => (
                  <tr key={c.academy} className="border-t border-gray-200">
                    <td className={CELL}>
                      <span className="font-bold">{c.academy}</span>
                      <span className="block text-xs text-gray-500">
                        {c.course}, starts {c.starts}
                        {c.note ? ` · ${c.note}` : ''}
                      </span>
                    </td>
                    <td className={`${CELL} text-right`}>
                      <span className="font-bold">{c.seats}</span>
                      {c.ncc ? <span className="block text-xs text-gray-500">{c.ncc} NCC ‘C’</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            {NCC} seats at IMA, INA and AFA are held for NCC ‘C’ certificate holders, and unclaimed ones revert to general
            candidates. OTA has no NCC quota. Women compete only for the 18 SSC Women (NT) seats, on a separate merit list.
            Under N.B. (II), qualified IMA/INA/AFA candidates left without a seat can still be offered OTA, behind those who
            chose it.
          </p>
        </section>

        <section id="order" className={CARD} aria-labelledby="order-title">
          <h2 id="order-title" className={H2}>
            How UPSC reads your academy order, and why it cannot be fixed later
          </h2>
          <ul className="mt-3 space-y-2 text-gray-800 leading-relaxed list-disc pl-5">
            <li>
              <strong>AFA</strong> must be choice 1; listed second or third it is invalid, because AFA aspirants sit the
              Computer Pilot Selection System.
            </li>
            <li>
              <strong>OTA</strong> is treated as the last choice for any man who also lists a permanent-commission course;
              a man who wants only SSC lists OTA alone.
            </li>
            <li>
              Declining your first choice when it is offered cancels your candidature for every other regular-commission
              choice.
            </li>
          </ul>
          <p className="mt-3 text-gray-800 leading-relaxed">
            N.B. (I)(e) explains the hard line: given the &quot;multiple reconfirmations&quot; during filling, the Commission
            will not extend any correction facility after submission and closure. Para 2.1 also bars withdrawal. The one
            thing you can edit is the URN profile, once, and the edit does not flow into an application already submitted.
          </p>
        </section>

        <section id="birth" className={CARD} aria-labelledby="birth-title">
          <h2 id="birth-title" className={H2}>
            Five birth-date ranges, one per entry
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Para 3(b) prints dates of birth, not ages, and the date that counts is the one on your matriculation certificate.
            The AFA range is a year shorter at the young end than IMA&apos;s, because its age band is 20–24 on 1 January 2028.
          </p>
          <div className="mt-4">
            <BirthWindowCheck windows={WINDOWS} pageRef="para 3(b), pages 8–9 of Notice 4/2027-CDS-I" />
          </div>
        </section>

        <section id="degree" className={CARD} aria-labelledby="degree-title">
          <h2 id="degree-title" className={H2}>
            Final-year students: the degree deadline depends on your first choice
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>First choice</th>
                  <th className={CELL}>Proof of passing must reach HQ by</th>
                </tr>
              </thead>
              <tbody>
                {DEGREE_PROOF.map((d) => (
                  <tr key={d.who} className="border-t border-gray-200">
                    <td className={`${CELL} font-bold`}>{d.who}</td>
                    <td className={CELL}>{formatDate(d.by)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Only final-year students qualify for this concession, and they need a bona fide certificate at the SSB. INA wants
            engineering or a B.Sc. with Physics (Physics and Maths at 10+2); AFA wants any degree with Physics and Maths at
            10+2, or a B.E. NCC ‘C’ aspirants who have not yet passed must show the certificate by 13 November 2027.
          </p>
        </section>

        <section id="archive" className={CARD} aria-labelledby="archive-title">
          <h2 id="archive-title" className={H2}>
            The archive&apos;s last date differs from the printed one in {MOVED.length} of the last {CYCLES.length} CDS cycles
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            UPSC&apos;s archive table on upsc.gov.in keeps a &quot;Last date for submission&quot; column next to each old
            notice. Three times it now shows a later date than the notice itself printed. This page reports both columns and
            does not claim more: the archive links only the original notices.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Cycle</th>
                  <th className={CELL}>Notice printed → archive shows</th>
                </tr>
              </thead>
              <tbody>
                {CYCLES.map((c) => (
                  <tr key={c.name} className="border-t border-gray-200">
                    <td className={CELL}>
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className={`${LINK} font-bold`}>
                        {c.name}
                      </a>
                      <span className="block text-xs text-gray-500">
                        {c.total} seats, INA {c.ina}
                      </span>
                    </td>
                    <td className={CELL}>
                      {c.printed}
                      <span className="block text-gray-600">→ {c.listed}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Seats have settled at 451 since (I) 2026; the drop from 457 came at INA, which fell from 32 to 26. Between the
            close and the paper this time there are {CLOSE_TO_EXAM} days.
          </p>
        </section>

        <section id="on-upsc" className={CARD} aria-labelledby="on-upsc-title">
          <h2 id="on-upsc-title" className={H2}>
            Two UPSC sites, one date, and only one of them prints the hour
          </h2>
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-gray-800">
            <p className="font-bold text-gray-900">8 December 2026</p>
            <p className="mt-1">
              {TABLE_READ}: upsc.gov.in&apos;s Examination Notification row for CDS (I) 2027 gives &quot;22/12/2026, 06:00
              PM&quot;. {PORTAL_READ}: upsconline&apos;s Examination Notices list gives Dec 2 to Dec 22, 2026 with no time.
              No corrigendum is listed against the row.
            </p>
          </div>
          <div className="mt-4 space-y-5">
            <figure>
              <Shot
                src="/images/how-to-check/upsc-cds-1-2027-notification-table.jpg"
                w={800}
                h={290}
                scroll
                alt="upsc.gov.in Examination Notification table: 1 the Last date column, 2 22/12/2026 06:00 PM for CDS (I) 2027, 3 the View (1.2 MB) notice button"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                <span className="text-xs text-gray-500" data-shared="hint">
                  Swipe sideways or tap to open full size.
                </span>{' '}
                (1) the same column that, in the archive, now carries the later dates listed above; (2) today&apos;s value with the 6 PM
                cut-off; (3) the notice, a file named …-02122027.pdf although it was notified on 02.12.2026.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/upsc-cds-1-2027-upsconline-dates.jpg"
                w={764}
                h={220}
                scroll
                alt="upsconline Examination Notices: 1 Combined Defence Services Examination (I) 2027 row, 2 Application End Date Dec 22, 2026"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) row 2 of three live notices; (2) the end date, which the portal shows without a time. Use the 6 PM from the
                notice and upsc.gov.in.
              </figcaption>
            </figure>
          </div>
          <p className="mt-4 text-gray-800 leading-relaxed">
            Route: upsc.gov.in → Examination → Examination Notification, or upsconline.nic.in → View Examination Notices
            (no login needed). Helpline 011-24041001 / 011-40303444 and upscsoap@nic.in answer 9 AM to 8 PM on working days
            until 22 December.
          </p>
        </section>

        <section id="before-six" className={CARD} aria-labelledby="before-six-title">
          <h2 id="before-six-title" className={H2}>
            URN, CAF, exam module: what has to be in place by 6 PM
          </h2>
          <div className="mt-4">
            <PriorityTracker groups={CHECKLIST} storageKey={`tracker:${ID}`} />
          </div>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Preference order, marriage, final-year results and the answer key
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
            { label: 'Examination Notice No. 4/2027-CDS-I (PDF)', href: LINKS.notice },
            { label: `upsc.gov.in Examination Notification table (${TABLE_READ})`, href: LINKS.table },
            { label: 'upsc.gov.in notification archives', href: LINKS.archive },
            { label: `upsconline.nic.in Examination Notices (${PORTAL_READ})`, href: LINKS.portal },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
