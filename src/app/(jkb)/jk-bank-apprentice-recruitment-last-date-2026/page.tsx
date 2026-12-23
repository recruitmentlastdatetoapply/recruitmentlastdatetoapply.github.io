// J&K Bank apprentices, ref. JKB/HR/Rectt/2026-523: an application in two halves (NAPS by 21 Dec, the emailed
// Additional Application Form by 26 Dec), seats moved between districts since April's 614, and merit on
// graduation marks instead of April's online test. Built from Annexure-B.pdf and the April drive's own notices.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import {
  APRIL,
  APRIL_DATES,
  CHECKLIST,
  FAQ,
  FILTER_URL,
  HELPDESK,
  JK_DISTRICTS,
  LADAKH,
  ROI_APRIL,
  STEPS,
  STIPEND,
} from './content';

const ID = 'jkb-apprentices-2026-dec';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const PDF_READ = '3:16 PM IST';
const TAB_READ = '3:29 PM IST';
const NAPS_END = STEPS[0].to;
const FORM_FROM = STEPS[1].from;
const CUTOFF = R.eligibilityOn!;
const APRIL_CUTOFF = '2026-01-01';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wd = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

// Derived from the data in content.tsx.
const JK_DEC = JK_DISTRICTS.reduce((a, d) => a + d.dec, 0);
const JK_APR = JK_DISTRICTS.reduce((a, d) => a + d.apr, 0);
const LA_DEC = LADAKH.reduce((a, d) => a + d.dec, 0);
const LA_APR = LADAKH.reduce((a, d) => a + d.apr, 0);
const ROI_APR = ROI_APRIL.reduce((a, d) => a + d.seats, 0);
const TOTAL_DEC = JK_DEC + LA_DEC;
const TOTAL_APR = JK_APR + LA_APR + ROI_APR;
const BY_CHANGE = [...JK_DISTRICTS].sort((a, b) => b.dec - b.apr - (a.dec - a.apr));
const GAINED = JK_DISTRICTS.filter((d) => d.dec > d.apr).length;
const LOST = JK_DISTRICTS.filter((d) => d.dec < d.apr);
const NAPS_DAYS = daysBetween(STEPS[0].from, STEPS[0].to) + 1;
const FORM_DAYS = daysBetween(STEPS[1].from, STEPS[1].to) + 1;
const PAY_DEC = STIPEND.dec.bank + STIPEND.dec.govt;
const PAY_APR = STIPEND.apr.bank + STIPEND.apr.govt;
const A = APRIL_DATES;
const EXT_LATE = daysBetween(A.close, A.extensionIssued);
const EXT_ADDED = daysBetween(A.close, A.extendedTo);
const TO_EXAM = daysBetween(A.extendedTo, A.exam);
const TO_RESULT = daysBetween(A.extendedTo, A.result);
const TO_DV = daysBetween(A.extendedTo, A.dvFrom);
const CUTOFF_SHIFT_MONTHS =
  (+CUTOFF.slice(0, 4) - +APRIL_CUTOFF.slice(0, 4)) * 12 + (+CUTOFF.slice(5, 7) - +APRIL_CUTOFF.slice(5, 7));

const H1 = `J&K Bank Apprentice Recruitment 2026 Last Date: NAPS Half Shuts ${short(NAPS_END)}, Emailed Form Runs to ${short(R.end)}`;
const TITLE = `J&K Bank Apprentice Last Date 2026: NAPS by ${short(NAPS_END)}, Form by ${short(R.end)} – ${TOTAL_DEC} Seats, No Exam`;
const DESCRIPTION = `J&K Bank's ${TOTAL_DEC} NAPS apprentice seats: apply on apprenticeshipindia.gov.in by ${wd(NAPS_END)} ${formatDate(NAPS_END)}; the Additional Application Form link is emailed for ${short(FORM_FROM)}–${short(R.end)}. Merit on graduation %, no test. District seats vs April 2026, age on 1 Oct 2026.`;

const AGE_POSTS = [
  {
    name: 'Apprentice (all districts)',
    min: 20,
    max: { UR: 28, EWS: 28, OBC: 31, SC: 33, ST: 33, 'PwBD-UR': 34, 'PwBD-OBC': 34, 'PwBD-SC/ST': 34 },
  },
];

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

function Shot({ src, w, h, alt, wide }: { src: string; w: number; h: number; alt: string; wide?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <a href={src} target="_blank" rel="noopener noreferrer" className={`block ${wide ? 'min-w-[560px] sm:min-w-0' : ''}`}>
        <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
      </a>
    </div>
  );
}

export default function JkBankApprenticeLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `J&K Bank Apprentices 2026: NAPS Deadline ${short(NAPS_END)}, Form Deadline ${short(R.end)}, Age on 1 Oct 2026`,
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to the Additional Application Form deadline, ${formatDate(R.end)}`,
      'Step A (NAPS) and Step B (emailed form) dates side by side',
      'All 20 J&K districts and both Ladakh clusters compared with April 2026',
      'Age check on 01.10.2026 with the 35-year ceiling explained',
      'April 2026 drive timeline: extension, exam, result, document verification',
      'Tick-off list split at 21 Dec and 26 Dec',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/jkb-apprentice-step-a-step-b.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Jammu & Kashmir Bank Limited|Jammu and Kashmir Bank Limited|Jammu & Kashmir Bank|Jammu and Kashmir Bank|J&K Bank|JK Bank|JKB|Apprentices|Apprentice"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`J&K Bank's apprentice drive (${R.advtNo}, ${TOTAL_DEC} NAPS seats in J&K and Ladakh) shuts Step A on apprenticeshipindia.gov.in on ${wd(NAPS_END)}, ${formatDate(NAPS_END)}, with no hour printed. Step B—an emailed Additional Application Form—runs ${short(FORM_FROM)} to ${formatDate(R.end)}. No fee or written test applies; district rank uses degree marks, and UR age 20–28 is judged on ${formatDate(CUTOFF)}.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="J&K Bank Apprentice 2026 cut-off and form window"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            eligibilityOn={R.eligibilityOn}
            noticeDate={R.noticeDate}
            note="Step A on NAPS shuts 21 Dec; emailed Step B runs 22–26 Dec."
          />
        }
        figureCaption="J&K Bank Apprentice timeline: age cut-off falls on 1 October 2026, Step A closes on NAPS on 21 December, and the emailed Step B form runs through 26 December."
        factsLabel="J&K Bank Apprentice 2026 facts"
        facts={[
          { label: 'Total seats', value: `${TOTAL_DEC} (${JK_DEC} J&K, ${LA_DEC} Ladakh)` },
          {
            label: 'Step A (NAPS)',
            value: (
              <>
                <strong>{`${wd(NAPS_END)}, ${formatDate(NAPS_END)}`}</strong> (no hour)
              </>
            ),
          },
          { label: 'Step B (emailed form)', value: `${short(FORM_FROM)}–${formatDate(R.end)} (no hour)` },
          { label: 'Age cut-off', value: `${formatDate(CUTOFF)} (20–28 UR; 35 cap)` },
          { label: 'Selection & fee', value: 'Graduation % merit; no test, no fee' },
          { label: 'Monthly stipend', value: `${inr(PAY_DEC)} + up to ${inr(STIPEND.conveyance)} conveyance` },
        ]}
        listTitle="Complete both steps in sequence"
        listItems={[
          <>Link Aadhaar, mobile and bank account with DBT active, generate a Beneficiary ID, and hit 100% on NAPS.</>,
          <>Combine domicile and category PDFs under Supporting Document; add graduation marks sheet and Class X copy.</>,
          <>Search and apply to the December NAPS opportunity (not April&apos;s IBPS jkbamar26 link) before 21 December.</>,
          <>Open the emailed Step B form link from 22 December and enter exact aggregate graduation percentage by 26 Dec.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              J&amp;K Bank Apprentice two-step dates &amp; stipend
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Stage / item</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Date / figure</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Step A (NAPS portal)</th>
                <td className="p-2 border-b font-semibold">{`7–21 Dec 2026 (${NAPS_DAYS} days)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Step B (emailed form)</th>
                <td className="p-2 border-b font-semibold">{`22–26 Dec 2026 (${FORM_DAYS} days)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Outside-UT seats</th>
                <td className="p-2 border-b">{`0 (down from ${ROI_APR} in April)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Monthly stipend split</th>
                <td className="p-2">{`${inr(STIPEND.dec.bank)} bank + ${inr(STIPEND.dec.govt)} DBT`}</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="Sections in this J&K Bank guide"
        jumpLinks={[
          { id: 'two-steps', label: 'Step A & Step B' },
          { id: 'districts', label: 'District seats' },
          { id: 'merit', label: 'Graduation % merit' },
          { id: 'age', label: 'Age on 1 Oct' },
          { id: 'stipend', label: 'Monthly stipend' },
          { id: 'april', label: 'April 2026 drive' },
          { id: 'on-jkb', label: 'Checking jkb.bank.in' },
          { id: 'tick-off', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Ref. ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${TAB_READ} by `}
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
          <LastDateCountdown recruitmentId={ID} label="J&K Bank apprentice Step B form" />
        </div>

        <section id="two-steps" className={CARD} aria-labelledby="two-steps-title">
          <h2 id="two-steps-title" className={H2}>
            Step A closes {daysBetween(NAPS_END, R.end)} days before the date everyone quotes
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Page 5 of the notice splits one application between the NAPS portal and a second form, and page 1 prints only the outer dates. Step A gets{' '}
            {NAPS_DAYS} days; Step B gets {FORM_DAYS}. The bank states that both are compulsory, in that order.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Step</th>
                  <th className={CELL}>Dates and what happens</th>
                </tr>
              </thead>
              <tbody>
                {STEPS.map((s) => (
                  <tr key={s.step} className="border-t border-gray-200">
                    <td className={`${CELL} font-black text-lg`}>{s.step}</td>
                    <td className={CELL}>
                      <span className="font-bold">
                        {wd(s.from).slice(0, 3)} {short(s.from)} – {wd(s.to).slice(0, 3)} {short(s.to)}
                      </span>{' '}
                      · {s.where}
                      <span className="block text-gray-700 mt-1">{s.what}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-gray-800 leading-relaxed max-w-[72ch]">
            The NAPS side can stall on things the bank does not control. Page 6 wants your mobile, Aadhaar and bank account
            linked to one another with DBT switched on, a Beneficiary ID generated on the portal and the profile at 100%. If
            any of those is pending, sort it out in the first week, not on {short(NAPS_END)}.
          </p>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Two uploads are easy to get wrong. The Step A note asks for domicile and category certificates as a single PDF under
            the Supporting Document tab, while page 6 separately lists the graduation marks sheet and the Class X certificate as
            uploads whose absence means outright rejection.
          </p>
        </section>

        <section id="districts" className={CARD} aria-labelledby="districts-title">
          <h2 id="districts-title" className={H2}>
            Same {TOTAL_DEC} as April, drawn on a different map
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            April&apos;s notice also offered {TOTAL_APR} seats. This time J&K&apos;s districts hold {JK_DEC} (up from {JK_APR})
            and Ladakh {LA_DEC} (up from {LA_APR}), because the {ROI_APR} outside-UT seats were not carried over. {GAINED} of
            the 20 J&K districts gained.{' '}
            {LOST.map((d) => `${d.name} went the other way, from ${d.apr} to ${d.dec}`).join('; ')}. You may apply only
            for the district on your domicile certificate.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>District / cluster</th>
                  <th className={`${CELL} text-right`}>Dec</th>
                  <th className={`${CELL} text-right`}>Apr, change</th>
                </tr>
              </thead>
              <tbody>
                {BY_CHANGE.map((d) => {
                  const diff = d.dec - d.apr;
                  return (
                    <tr key={d.name} className="border-t border-gray-200">
                      <td className={CELL}>{d.name}</td>
                      <td className={`${CELL} text-right font-bold`}>{d.dec}</td>
                      <td className={`${CELL} text-right text-gray-600`}>
                        {d.apr}
                        <span className={`block text-xs whitespace-nowrap ${diff < 0 ? 'text-red-700' : 'text-gray-500'}`}>
                          {diff === 0 ? 'same' : diff > 0 ? `+${diff}` : `−${-diff}`}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {LADAKH.map((d) => (
                  <tr key={d.name} className="border-t border-gray-200 bg-sky-50/50">
                    <td className={CELL}>{d.name} (Ladakh)</td>
                    <td className={`${CELL} text-right font-bold`}>{d.dec}</td>
                    <td className={`${CELL} text-right text-gray-600`}>{d.apr}</td>
                  </tr>
                ))}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td className={CELL}>
                    Outside the UTs
                    <span className="block text-xs text-gray-500">{ROI_APRIL.map((r) => r.name).join(', ')}</span>
                  </td>
                  <td className={`${CELL} text-right font-bold`}>0</td>
                  <td className={`${CELL} text-right text-gray-600`}>{ROI_APR}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-600">
            Sorted by gain. December figures: notice page 1. April figures: pages 1–2 of{' '}
            <a href={APRIL.notification} target="_blank" rel="noopener noreferrer" className={LINK}>
              notification 2026-182
            </a>
            , which also split each district by category. This notice gives no category split and says reservation follows each
            UT&apos;s own rules.
          </p>
        </section>

        <section id="merit" className={CARD} aria-labelledby="merit-title">
          <h2 id="merit-title" className={H2}>
            Ranked on your degree marks, to two decimals
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            Clause 04 replaces April&apos;s 100-question online test with a district-wise list in descending order of graduation
            percentage. The percentage is total marks in all subjects of all semesters or years, divided by the aggregate
            maximum, times 100. Where two candidates tie, the older one goes first.
          </p>
          <ul className="mt-3 space-y-2 text-gray-800 leading-relaxed max-w-[72ch] list-disc pl-5">
            <li>
              CGPA or OGPA holders convert it themselves, enter the result, and later show a certificate from the university
              stating its conversion rule.
            </li>
            <li>
              The list is built only from what you typed; a mismatch found at document verification means summary
              disqualification.
            </li>
            <li>A wait list of half the seats lasts a year, or until the next engagement exercise if that comes sooner.</li>
          </ul>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            For comparison, April&apos;s candidates paid {inr(700)} (UR) or {inr(500)} (reserved) and sat &quot;General Awareness & English Comprehension&quot; and &quot;Quantitative Aptitude & Reasoning Ability&quot;, 50
            marks each, on{' '}
            {formatDate(A.exam)}. The{' '}
            <a href={APRIL.cutoff} target="_blank" rel="noopener noreferrer" className={LINK}>
              cut-off table
            </a>{' '}
            published with the result fills many category cells with #, its sign for no candidate appeared or qualified.
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Born between 2 Oct 1997 and 1 Oct 2006? That is the UR band on {formatDate(CUTOFF)}
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            April&apos;s drive counted age on {formatDate(APRIL_CUTOFF)}; this one moves the date {CUTOFF_SHIFT_MONTHS} months
            on. April also required a degree passed on or after 01.01.2022 and the local language studied in Class 10 or 12;
            neither rule is in the December notice. You must simply be a graduate on the day you apply.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={CUTOFF}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="notice page 2, clause 03-III"
              reading="The notice prints 20 to 28 and says relaxation for SC, ST, OBC and PwBD follows Government guidelines without giving years. The OBC, SC and ST figures here assume the usual 3 and 5 years. It also caps any relaxed age at 35, measured on the day the NAPS contract is generated, because the DBT stipend share is paid only below 35. So the PwBD rows stop at 34, and a candidate who turns 35 before the contract date may still miss out."
            />
          </div>
        </section>

        <section id="stipend" className={CARD} aria-labelledby="stipend-title">
          <h2 id="stipend-title" className={H2}>
            {inr(PAY_DEC)} a month, {inr(PAY_APR - PAY_DEC)} below April&apos;s figure
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            The bank&apos;s own share rose from {inr(STIPEND.apr.bank)} to {inr(STIPEND.dec.bank)}, but the Government&apos;s DBT
            part fell from {inr(STIPEND.apr.govt)} to {inr(STIPEND.dec.govt)}. That DBT part is paid only to first-time
            apprentices under 35. Up to {inr(STIPEND.conveyance)} conveyance is added on self-declaration. Training runs 10 AM to
            5 PM for 12 months with 12 days&apos; casual leave; more than 30 days away in total lets the bank end the contract.
          </p>
        </section>

        <section id="april" className={CARD} aria-labelledby="april-title">
          <h2 id="april-title" className={H2}>
            What happened after April&apos;s window shut
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            The last apprentice drive is the only record J&K Bank has on this careers tab. It is history, and the December
            process has no exam, so the later stages will not repeat as they were.
          </p>
          <ol className="mt-4 space-y-3 border-l-2 border-orange-200 pl-4">
            <li>
              <span className="font-bold">{formatDate(A.notice)}</span> · notification 2026-182, registration {short(A.open)}–
              {short(A.close)} on IBPS.
            </li>
            <li>
              <span className="font-bold">{formatDate(A.extensionIssued)}</span> ·{' '}
              <a href={APRIL.extension} target="_blank" rel="noopener noreferrer" className={LINK}>
                extension notice 2026-209
              </a>
              , dated {EXT_LATE} days after the original close, gave {EXT_ADDED} more days to {formatDate(A.extendedTo)}.
            </li>
            <li>
              <span className="font-bold">{formatDate(A.exam)}</span> · online exam ({TO_EXAM} days after the extended close),
              announced by{' '}
              <a href={APRIL.exam} target="_blank" rel="noopener noreferrer" className={LINK}>
                notice 2026-262
              </a>{' '}
              of {short(A.examNotice)}.
            </li>
            <li>
              <span className="font-bold">{formatDate(A.result)}</span> ·{' '}
              <a href={APRIL.result} target="_blank" rel="noopener noreferrer" className={LINK}>
                result notice 2026-369
              </a>{' '}
              ({TO_RESULT} days after the extended close).
            </li>
            <li>
              <span className="font-bold">
                {short(A.dvFrom)}–{formatDate(A.dvTo)}
              </span>{' '}
              ·{' '}
              <a href={APRIL.dv} target="_blank" rel="noopener noreferrer" className={LINK}>
                document verification
              </a>{' '}
              at zonal and cluster offices, {TO_DV} days after the extended close.
            </li>
          </ol>
        </section>

        <section id="on-jkb" className={CARD} aria-labelledby="on-jkb-title">
          <h2 id="on-jkb-title" className={H2}>
            Reading jkb.bank.in: a filter, an April button, and a file called Annexure-B
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed max-w-[72ch]">
            The careers tab mixes auditors, security officers and football players. Its drop-down has an{' '}
            <a href={FILTER_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
              Engagement of Apprentices
            </a>{' '}
            category that cuts the list to this drive and April&apos;s four cards.
          </p>
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-gray-800">
            <p className="font-bold text-gray-900">7 December, {TAB_READ}</p>
            <p className="mt-1">
              One December card, titled just &quot;Notification&quot;, with a Know More button to Annexure-B.pdf. No extension
              card, no corrigendum, and no Apply Online button for this drive: Step A happens on NAPS, which the card does not
              link.
            </p>
          </div>
          <div className="mt-4 space-y-5">
            <figure>
              <Shot
                src="/images/how-to-check/jkb-apprentice-careers-filter.jpg"
                w={792}
                h={339}
                wide
                alt="J&K Bank careers tab filtered to Engagement of Apprentices: 1 the category drop-down, 2 the December Notification card, 3 April's Apply Online card"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                <span className="text-xs text-gray-500" data-shared="hint">
                  Swipe sideways or tap to open full size.
                </span>{' '}
                (1) category 1404 in the drop-down; (2) the card posted on 4 Dec; (3) the Apply Online card belongs to April and
                opens the IBPS form jkbamar26, not this drive.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/jkb-apprentice-annexure-b-dates.jpg"
                w={496}
                h={158}
                alt="Page 1 of Annexure-B.pdf with 1 the opening date 07-12-2026 and 2 the closing date 26-12-2026 highlighted"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) and (2): the page-1 box everyone copies. It calls 26-12-2026 the close of &quot;On-line Registration&quot;,
                though the NAPS registration ends on {short(NAPS_END)}.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/jkb-apprentice-step-a-step-b.jpg"
                w={690}
                h={569}
                alt="Page 5 of Annexure-B.pdf: 1 Step A dates 07-12-2026 to 21-12-2026, 2 the NAPS opportunity name, 3 Step B dates 22-12-2026 to 26-12-2026"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) Step A, 07-12-2026 to 21-12-2026; (2) the exact opportunity title to search on NAPS; (3) Step B,
                22-12-2026 to 26-12-2026.
              </figcaption>
            </figure>
          </div>
          <p className="mt-4 text-gray-800 leading-relaxed max-w-[72ch]">
            Where a change would show: in April the extension came as a separate card, &quot;Extension Notice : Engagement of
            Apprentices&quot;, in the same category. Do not read anything into this notice&apos;s file name. J&K Bank has used
            &quot;Annexure-B (Extension Advertisement)&quot; for extensions of other drives, such as Medical Consultants in
            October 2025, but here Annexure-B.pdf is the main notice. Clause 08 says updates appear only on jkb.bank.in, with no
            separate advertisement.
          </p>
        </section>

        <section id="tick-off" className={CARD} aria-labelledby="tick-off-title">
          <h2 id="tick-off-title" className={H2}>
            Two deadlines, two lists
          </h2>
          <div className="mt-4">
            <PriorityTracker groups={CHECKLIST} storageKey={`tracker:${ID}`} />
          </div>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            NAPS, domicile and the Banking Associate bonus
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
          organisation="Jammu & Kashmir Bank"
          formHost="the NAPS portal"
          sources={[
            { label: `Annexure-B.pdf, notification ${R.advtNo} (read ${PDF_READ})`, href: R.noticeUrl },
            { label: 'J&K Bank careers tab, Engagement of Apprentices filter', href: FILTER_URL },
            { label: 'April 2026 apprentice notification 2026-182 (PDF)', href: APRIL.notification },
            { label: 'April 2026 extension notice 2026-209 (PDF)', href: APRIL.extension },
            { label: 'April 2026 result notice and cut-off table (PDFs)', href: APRIL.result },
            { label: `Helpdesk: ${HELPDESK}`, href: `mailto:${HELPDESK}` },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
