// Bank of Baroda Advt BOB/HRM/REC/ADVT/2026/22 (regular basis): 103 Manager – AI Engineer seats, 18 of them
// carried over, plus two Company Secretariat posts. Built from both uploads of the advertisement, the Know More
// page, January 2026's IT drive (Advt 04) and the 2026 regular-basis addenda.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import {
  AGE_POSTS,
  AI_SEATS,
  AI_THEN_NOW,
  CATS,
  CHECKLIST,
  FAQ,
  FILES,
  JAN_DATES,
  JAN_MANAGER_SELECTED,
  JAN_PAGE,
  KNOW_MORE,
  REGULAR_2026,
  UPLOADS,
} from './content';

const ID = 'bob-regular-advt-22-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const PDF_READ = '2:49 PM IST';
const SITE_READ = '2:57 PM IST';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wd = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const dm = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);
const NEW_SEATS = sum(AI_SEATS.decNew);
const CARRIED = sum(AI_SEATS.decUnfilled);
const AI_TOTAL = NEW_SEATS + CARRIED;
const JAN_TOTAL = sum(AI_SEATS.jan);
const RESERVED_MATCH = CATS.filter((c) => c !== 'UR').every((c) => AI_SEATS.jan[c] === AI_SEATS.decUnfilled[c]);
const UR_GAP = AI_SEATS.jan.UR - AI_SEATS.decUnfilled.UR;
const J = JAN_DATES;
const TO_SCREEN = daysBetween(J.close, J.screening);
const TO_FINAL = daysBetween(J.close, J.finalRound);
const TO_RESULT = daysBetween(J.close, J.result);
const WINDOW = daysBetween(R.start, R.end) + 1;
const MOVED = REGULAR_2026.filter((r) => r.addendum);
const EARLIER = REGULAR_2026.length;

const H1 = `Bank of Baroda AI Engineer Recruitment 2026 Last Date: ${wd(R.end)}, ${dm(R.end)}`;
const TITLE = `Bank of Baroda AI Engineer Last Date 2026: ${dm(R.end)} – ${AI_TOTAL} Manager Seats + 2 Company Secretariat (Advt 22)`;
const DESCRIPTION = `BOB Advt 2026/22 closes ${wd(R.end)} ${formatDate(R.end)} for form and fee. ${AI_TOTAL} Manager – AI Engineer seats (${CARRIED} carried over), 2 Company Secretariat posts with no age relaxation, age on 1 Dec 2026, January's AI drive timeline.`;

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
const LINK = 'text-blue-700 underline';
const CELL = 'px-3 py-2 align-top';

function Shot({ src, w, h, alt, fit }: { src: string; w: number; h: number; alt: string; fit?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <a href={src} target="_blank" rel="noopener noreferrer" className={`block ${fit ? '' : 'min-w-[560px] sm:min-w-0'}`}>
        <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
      </a>
    </div>
  );
}

export default function BankOfBarodaAiEngineerLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `Bank of Baroda Advt 22: AI Engineer Last Date ${dm(R.end)}, Age on 1 Dec 2026`,
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${formatDate(R.end)}`,
      `The ${CARRIED} carried-over AI Engineer seats set against January 2026's 23`,
      'January 2026 AI Engineer drive: close to screening, final round and result',
      'Age check on 01.12.2026 for all three posts, including the no-relaxation Company Secretariat posts',
      'Both uploads of the advertisement compared',
      '2026 regular-basis extension record from the bank’s addenda',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/bob-ai-engineer-know-more-page.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="Bank of Baroda|BOB|BoB|बैंक ऑफ बड़ौदा|Manager – AI Engineer|AI Engineer|Company Secretariat"
        className="pb-6"
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Last dates', url: '/' },
            { name: H1, url: PATH },
          ]}
          h1={H1}
          centerpieceText="Bank of Baroda closes Advt BOB/HRM/REC/ADVT/2026/22 (103 regular Manager – AI Engineer seats plus 2 unreserved Company Secretariat roles) on Monday, 28 December 2026, with no closing hour printed. Eighteen AI Engineer vacancies carry over from prior drives. Online payment locks the form immediately, and age, degrees and work years freeze on 1 December 2026, a week before opening."
          figureMedia={
            <RecruitmentTimelineSvg
              id={ID}
              title="BoB Advt 22 (AI Engineer & CS) window"
              start={R.start}
              end={R.end}
              endTime={R.endTime ?? undefined}
              eligibilityOn={R.eligibilityOn}
              noticeDate={R.noticeDate}
              note="No closing hour printed; 18 AI seats carried over"
            />
          }
          figureCaption="Bank of Baroda Advt 2026/22 schedule: eligibility freezes on 1 December 2026, registration opens 8 December, and both form and fee close Monday, 28 December with no hour listed."
          factsLabel="BoB Advt 2026/22 key facts"
          facts={[
            { label: 'Last date (no hour)', value: <strong>{`${wd(R.end)}, ${formatDate(R.end)}`}</strong> },
            { label: 'Regular posts', value: `${AI_TOTAL} AI Engineer (${CARRIED} unfilled) + 2 CS` },
            { label: 'Eligibility cut-off', value: formatDate(R.eligibilityOn!) },
            { label: 'Fee (same sitting)', value: '₹850 (Gen/OBC/EWS) · ₹175 (SC/ST/PwBD/ESM/women)' },
            { label: 'Service bond cap', value: '₹3 lakh (MMG/S-II) · ₹2 lakh (JMG/S-I)' },
            { label: 'Portal', value: 'Professional_Recruitment (Regular)' },
          ]}
          listTitle="Check before paying on Professional_Recruitment"
          listItems={[
            <>Pick &quot;Professional Recruitment-Regular&quot; so you do not land inside the parallel contract portal for Advt 21.</>,
            <>Confirm your degree branch fits the narrower December AI Engineer list (ECE is dropped) and age is 23–33 on 1 December.</>,
            <>Prepare scans matching the tracker below before starting, since paying locks every field at once.</>,
            <>Quote the -08-08 PDF upload in queries and save the e-receipt before closing the tab.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                Advt 22 post bands &amp; January IT pace
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Post / milestone</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Rule / days</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Manager – AI Engineer</th>
                  <td className="p-2 border-b">{`${NEW_SEATS} new + ${CARRIED} unfilled · age 23–33`}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Officer CS (JMG/S-I)</th>
                  <td className="p-2 border-b">1 UR · age 24–36 (no relaxation)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Manager CS (MMG/S-II)</th>
                  <td className="p-2 border-b">1 UR · age 25–37 (no relaxation)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Jan 2026 close → result</th>
                  <td className="p-2">{`${TO_RESULT} days (screening in ${TO_SCREEN})`}</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this BoB AI Engineer guide"
          jumpLinks={[
            { id: 'carried-over', label: '18 carried seats' },
            { id: 'changed', label: 'Jan vs Dec' },
            { id: 'two-files', label: 'Two PDF uploads' },
            { id: 'age', label: 'Age on 1 Dec' },
            { id: 'secretariat', label: 'Company Sec.' },
            { id: 'extensions', label: '2026 addenda' },
            { id: 'on-the-site', label: 'Know More proof' },
            { id: 'before-submit', label: 'Scan checklist' },
            { id: 'faq', label: 'FAQ' },
          ]}
          checkedLine={
            <>
              {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${SITE_READ} by `}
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
            <LastDateCountdown recruitmentId={ID} label="Bank of Baroda Advt 22" />
          </div>

          <section id="carried-over" className={CARD} aria-labelledby="carried-over-title">
          <h2 id="carried-over-title" className={H2}>
            {`The ${CARRIED} leftover seats match January’s reserved AI Engineer seats exactly`}
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Page 2 splits the {AI_TOTAL} into {`${NEW_SEATS} "New Vacancies" and ${CARRIED} "Unfilled Vacancies^"`}, and says only that the unfilled ones come from &quot;the Previous recruitment exercises&quot;. The
            last regular drive for this exact post was{' '}
            <a href={FILES.janAdvt} target="_blank" rel="noopener noreferrer" className={LINK}>
              Advt 2026/04
            </a>{' '}
            of {formatDate(J.advert)}, which offered {JAN_TOTAL} Manager – AI Engineer seats.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Category</th>
                  <th className={`${CELL} text-right`}>Jan 2026</th>
                  <th className={`${CELL} text-right`}>Dec: unfilled + new</th>
                </tr>
              </thead>
              <tbody>
                {CATS.map((c) => (
                  <tr key={c} className="border-t border-gray-200">
                    <td className={CELL}>{c}</td>
                    <td className={`${CELL} text-right`}>{AI_SEATS.jan[c]}</td>
                    <td className={`${CELL} text-right`}>
                      <span className="font-bold">{AI_SEATS.decUnfilled[c]}</span>
                      <span className="text-gray-500"> + {AI_SEATS.decNew[c]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            {RESERVED_MATCH ? 'SC, ST, OBC and EWS carry over seat for seat' : 'The reserved columns differ'}; UR carries{' '}
            {UR_GAP} fewer than January offered. The{' '}
            <a href={FILES.janResult} target="_blank" rel="noopener noreferrer" className={LINK}>
              13.08.2026 result
            </a>{' '}
            printed {JAN_MANAGER_SELECTED} registration numbers for Manager – AI Engineer. The bank does not say which exercise
            the {CARRIED} come from; the match is our reading of its own two tables.
          </p>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            How long January took, counted from its {formatDate(J.close)} close: {TO_SCREEN} days to the{' '}
            <a href={FILES.janScreening} target="_blank" rel="noopener noreferrer" className={LINK}>
              screening-interview shortlist
            </a>{' '}
            ({dm(J.screening)}), {TO_FINAL} to the{' '}
            <a href={FILES.janFinalRound} target="_blank" rel="noopener noreferrer" className={LINK}>
              final-round list
            </a>{' '}
            ({dm(J.finalRound)}) and {TO_RESULT} to the result. That drive had no online test notice; Advt 22 leaves the
            test question open.
          </p>
        </section>

        <section id="changed" className={CARD} aria-labelledby="changed-title">
          <h2 id="changed-title" className={H2}>
            Same post, ten months on: a younger band and a new degree list
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Manager – AI Engineer</th>
                  <th className={CELL}>Jan (Advt 04) → Dec (Advt 22)</th>
                </tr>
              </thead>
              <tbody>
                {AI_THEN_NOW.map((r) => (
                  <tr key={r.row} className="border-t border-gray-200">
                    <td className={`${CELL} font-bold`}>{r.row}</td>
                    <td className={CELL}>
                      <span className="text-gray-500 line-through decoration-gray-300">{r.jan}</span>
                      <span className="block mt-1">{r.dec}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            The three years still have to be in AI, ML, Gen AI, data science, analytics, NLP, Python or a related field in IT or
            BFSI. Annexure I adds hands-on deployment of LLMs in production and Kubernetes for serving models to the job description.
          </p>
        </section>

        <section id="two-files" className={CARD} aria-labelledby="two-files-title">
          <h2 id="two-files-title" className={H2}>
            Two uploads of Advt 22, ten hours apart
          </h2>
          <ul className="mt-3 space-y-2 text-gray-800 leading-relaxed">
            {UPLOADS.map((u) => (
              <li key={u.file} className="rounded-xl border border-gray-200 bg-white p-3">
                <a href={u.href} target="_blank" rel="noopener noreferrer" className={`${LINK} break-all`}>
                  {u.file}
                </a>
                <span className="block text-sm text-gray-600">
                  saved {u.saved} IST · {u.linked ? 'the file the Know More page links' : 'not linked from the Know More page'}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Read side by side, the two agree on every date, fee and seat. The only addition in the later file is the line under
            the page-2 table explaining the ^ on &quot;Unfilled Vacancies&quot;. If someone forwarded you the -07-26 link, nothing
            you need is missing, but quote -08-08 in any query.
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Your age on 1 December 2026, post by post
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Para 3.1 gives SC/ST 5 years, OBC 3 and PwBD 10, 13 or 15, then limits all of it to posts with roster points in the
            para-3 table. Only AI Engineer has any. Both Company Secretariat rows show 1 UR seat and zero everywhere else, PwBD
            included.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="Advt 22, page 1 table and para 3.1"
              reading="AI Engineer uses the printed 23–33 plus para 3.1’s relaxations. Both Company Secretariat posts are kept at 36 and 37 for every category, because para 3.1 applies only where the para-3 table shows roster points. The ex-servicemen relaxation (5, 8 or 10 years for commissioned officers with 5 years’ service) is not in the drop-down; add it yourself if it applies."
            />
          </div>
        </section>

        <section id="secretariat" className={CARD} aria-labelledby="secretariat-title">
          <h2 id="secretariat-title" className={H2}>
            Company Secretariat: one ACS seat at each grade, and a grade typo in Annexure I
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Post</th>
                  <th className={CELL}>Needs</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-200">
                  <td className={CELL}>
                    Officer, JMG/S-I
                    <span className="block text-xs text-gray-500">scale ₹48,480–85,920 · bond cap ₹2 lakh</span>
                  </td>
                  <td className={CELL}>ACS (ICSI); 2 years in a listed bank or company; age 24–36</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className={CELL}>
                    Manager, MMG/S-II
                    <span className="block text-xs text-gray-500">scale ₹64,820–93,960 · bond cap ₹3 lakh</span>
                  </td>
                  <td className={CELL}>ACS (ICSI); 3 years in a listed bank or company; age 25–37</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            A law degree or ICWA is only &quot;preferred&quot;. Annexure I heads the junior role &quot;Officer in Company Secretariat
            (JMG/S-II)&quot;, while the eligibility table, the reservation table and the pay table all say JMG/S-I, so three
            tables outvote one heading.
          </p>
        </section>

        <section id="extensions" className={CARD} aria-labelledby="extensions-title">
          <h2 id="extensions-title" className={H2}>
            {MOVED.length} of 2026&apos;s {EARLIER} earlier regular-basis adverts got more days; the January IT one did not
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Each addendum below came as a PDF on that advertisement&apos;s own Know More page and set the new close at
            &quot;23:59 hours&quot;. History only: it says nothing about whether Advt 22 will move.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Advt</th>
                  <th className={CELL}>Printed close → final</th>
                </tr>
              </thead>
              <tbody>
                {REGULAR_2026.map((r) => (
                  <tr key={r.advt} className="border-t border-gray-200">
                    <td className={CELL}>
                      <span className="font-bold">2026/{r.advt}</span>
                      <span className="block text-xs text-gray-500">{r.depts}</span>
                    </td>
                    <td className={CELL}>
                      {r.addendum ? (
                        <>
                          {dm(r.printed)} → {dm(r.finalClose)}
                          <span className="block text-xs text-gray-500">
                            first addendum {dm(r.addendum)}
                            {r.addendum === r.printed ? ', the printed last day' : `, ${daysBetween(r.addendum, r.printed)} days early`}
                            {r.note ? `. ${r.note}` : ''}
                          </span>
                        </>
                      ) : (
                        <>{dm(r.printed)}, unchanged</>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="on-the-site" className={CARD} aria-labelledby="on-the-site-title">
          <h2 id="on-the-site-title" className={H2}>
            Confirming 28 December yourself: the Know More page, not the PDF link you were sent
          </h2>
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-gray-800">
            <p className="font-bold text-gray-900">8 December, {SITE_READ}</p>
            <p className="mt-1">
              The Advt 22 page under Current Opportunities lists one file, &quot;Detailed Advertisement.pdf&quot; (the -08-08
              upload), shows 28 Dec 2026 under &quot;Last Date to apply&quot; and has no addendum yet. Its Apply Now opens a
              gateway whose only position is &quot;Professional Recruitment-Regular&quot;, then Register or Login.
            </p>
          </div>
          <div className="mt-4 space-y-5">
            <figure>
              <Shot
                src="/images/how-to-check/bob-ai-engineer-know-more-page.jpg"
                w={720}
                h={278}
                fit
                alt="Advt 22 Know More page: 1 Last Date to apply 28 Dec 2026, 2 Apply Now, 3 Detailed Advertisement.pdf"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) the date box, which carries no time; (2) Apply Now, to /Professional_Recruitment/; (3) the advertisement link.
                An extension addendum would be added as another PDF in this list.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/bob-ai-engineer-unfilled-footnote.jpg"
                w={730}
                h={277}
                alt="Page 2 of the 8 December upload: 1 the 18 unfilled AI Engineer vacancies by category, 2 the footnote on previous recruitment exercises"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                <span className="text-xs text-gray-500" data-shared="hint">
                  Swipe sideways or tap to open full size.
                </span>{' '}
                (1) the unfilled row: 3 SC, 1 ST, 7 OBC, 2 EWS, 5 UR and no PwBD; (2) the footnote that only the -08-08 file has.
              </figcaption>
            </figure>
          </div>
          <p className="mt-4 text-gray-800 leading-relaxed max-w-[72ch]">
            To get there: Career → Current Opportunities, the card titled &quot;Recruitment of Professionals on Regular Basis in
            Various Departments: BOB/HRM/REC/ADVT/2026/22&quot;, then Know More. The listing card itself shows only
            &quot;Dated: 08 Dec 2026&quot;. Clause 13 says any addendum or corrigendum will appear only on this website.
          </p>
        </section>

        <section id="before-submit" className={CARD} aria-labelledby="before-submit-title">
          <h2 id="before-submit-title" className={H2}>
            What to have scanned before the {WINDOW}-day window runs out
          </h2>
          <div className="mt-4">
            <PriorityTracker groups={CHECKLIST} storageKey={`tracker:${ID}`} />
          </div>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Repeat applicants, lecturers&apos; years, the test and the bond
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
          organisation="Bank of Baroda"
          formHost="bankappsweb.bankofbaroda.bank.in"
          sources={[
            { label: `Advt 2026/22, -08-08 upload (read ${PDF_READ})`, href: FILES.current },
            { label: 'Advt 2026/22, -07-26 upload', href: FILES.first },
            { label: `Advt 22 Know More page (opened ${SITE_READ})`, href: KNOW_MORE },
            { label: 'Advt 2026/04 (IT, January 2026) page with shortlists and results', href: JAN_PAGE },
            { label: 'AI-domain final result, 13.08.2026 (PDF)', href: FILES.janResult },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
