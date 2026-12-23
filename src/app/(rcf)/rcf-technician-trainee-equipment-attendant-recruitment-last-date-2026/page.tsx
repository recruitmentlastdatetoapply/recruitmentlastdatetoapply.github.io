// RCF unionised-category recruitment, Advt. 15072026: which last date is real (21 Dec, not the 19 Dec on an
// older card), and the 1 Feb 2026 reckoning date that decides eligibility. Built from both versions of the
// advertisement, the 04.12.2026 corrigendum, RCF's recruitment page and the IBPS form.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import ApplicationWindowBar from '@/components/recruitment/ApplicationWindowBar';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { CHECKLIST, CORRIGENDUM, FAQ, FIREMAN, ORIGINAL_ADVT, POSTS, RCF_2026, VERSIONS } from './content';

const ID = 'rcf-unionised-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECKED = formatDate(R.checkedOn);
const CARD_TIME = '2:52 PM IST';
const FORM_TIME = '2:53 PM IST';
const CUTOFF = R.eligibilityOn!;
const OLD_END = '2026-12-19';
const H1 = 'RCF Technician Trainee and Equipment Attendant Recruitment 2026 (Advt 15072026): Last Date to Apply Is 21 December, Not 19';
const TITLE = 'RCF Recruitment 2026 Last Date: 21 Dec, 5 PM (Not 19 Dec) – Technician Trainee, Equipment Attendant, 56 Posts';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];

// Derived from the data.
const SEATS = POSTS.reduce((a, p) => a + p.seats, 0);
const CUTOFF_TO_OPEN = daysBetween(CUTOFF, R.start);
const EXTRA_DAYS = daysBetween(OLD_END, R.end);

const AGE_POSTS = [
  {
    name: 'All four posts',
    min: 0,
    max: { UR: 30, EWS: 30, OBC: 33, SC: 35, ST: 35, 'PwBD-UR': 40, 'PwBD-OBC': 43, 'PwBD-SC/ST': 45 },
  },
];

const DESCRIPTION = `RCF Advt. 15072026: register and pay by ${weekday(R.end)} ${formatDate(R.end)}, 5 pm; print till 5 Jan 2027. An older card on rcfltd.com still says 19 Dec. ${SEATS} Technician Trainee and Equipment Attendant posts after the Fireman post was cancelled; eligibility counted on 1 Feb 2026.`;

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
function S({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">(section {children})</span>;
}

export default function RcfUnionisedLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RCF Advt 15072026: Countdown to 21 Dec, Age on 1 Feb 2026, Document Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 21 Dec 2026, 5:00 pm IST',
      'The 81-post and 56-post versions of the advertisement compared',
      'Age check against the 1 Feb 2026 reckoning date',
      'Seats by post code and category after the Fireman cancellation',
      'Checklist ending with the 5 Jan 2027 print date',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/rcf-unionised-ibps-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Rashtriya Chemicals and Fertilizers Limited|Rashtriya Chemicals and Fertilizers|RCF Ltd|RCF|Technician Trainee|Equipment Attendant"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
        h1={H1}
        centerpieceText={`RCF Advt. 15072026 (${SEATS} Technician Trainee and Equipment Attendant Grade II posts after the Fireman withdrawal) closes registration and fee payment on Monday, 21 December 2026, at 5:00 PM IST on the IBPS portal—not 19 December shown on the stale 81-post card. Age, diploma and experience lock on 1 February 2026; UR, EWS and OBC men pay ₹700 plus GST, and printing ends 5 January 2027.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="RCF Advt 15072026 timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            eligibilityOn={R.eligibilityOn}
            noticeDate={R.noticeDate}
            note="Reckoning 1 Feb; 19 Dec card is stale; print till 5 Jan 2027"
          />
        }
        figureCaption="RCF Advt. 15072026 freezes qualification and age on 1 February 2026, opens the revised 56-post IBPS form on 5 December, and shuts at 5:00 PM IST on 21 December."
        factsLabel="RCF Advt 15072026 snapshot"
        facts={[
          { label: 'Last date', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 5:00 PM IST`}</strong> },
          { label: 'Older stale card', value: '19 Dec 2026 (81-post version, no apply link)' },
          { label: 'Vacancies', value: `${SEATS} (4 post codes; Fireman ${FIREMAN.seats} withdrawn)` },
          { label: 'Reckoning date', value: `1 February 2026 (${CUTOFF_TO_OPEN} days before open)` },
          { label: 'Application fee', value: '₹700 + GST/charges (women, SC/ST/PwBD/ESM nil)' },
          { label: 'Print-only end', value: '5 January 2027, 5:00 PM IST' },
        ]}
        listTitle="Before 5:00 PM on 21 December"
        listItems={[
          <>Open only the 56-post card on rcfltd.com to launch the live IBPS registration link.</>,
          <>Confirm diploma, B.Sc or SSC certificates show a Date of Issue on or before 1 February 2026.</>,
          <>Merge supporting PDFs under 500 KB per tab and capture the live webcam photo.</>,
          <>Submit, pay ₹700 (if due) before 5:00 PM, and download the printout before 5 January 2027.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              RCF revised 56-post split (Advt. 15072026)
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Post code / role</th>
                <th scope="col" className="p-2 border-b text-right font-semibold">Seats</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Technician (Electrical) Trainee</th>
                <td className="p-2 border-b text-right font-semibold">20</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Equipment Attendant Grade II</th>
                <td className="p-2 border-b text-right font-semibold">16</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Technician (Mechanical) Trainee</th>
                <td className="p-2 border-b text-right font-semibold">11</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Technician (Instrumentation) Trainee</th>
                <td className="p-2 text-right font-semibold">9</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLinks={[
          { id: 'two-cards', label: 'Two cards: 19 vs 21' },
          { id: 'reckoning', label: '1 Feb cut-off' },
          { id: 'seats', label: '56 seats' },
          { id: 'hmv', label: 'HMV licence' },
          { id: 'online-test', label: 'Online test' },
          { id: 'fee-uploads', label: 'Fee & uploads' },
          { id: 'card-and-form', label: 'Live screenshots' },
          { id: 'rcf-2026', label: 'Other 2026 drives' },
          { id: 'checklist', label: 'Checklist' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Advt. No. ${R.advtNo} · Last checked ${CHECKED}, ${CARD_TIME}–${FORM_TIME} by `}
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
          <LastDateCountdown recruitmentId={ID} label="RCF Advt 15072026" />
        </div>

        {/* 1 */}
        <section id="two-cards" className={CARD} aria-labelledby="cards-title">
          <h2 id="cards-title" className={H2}>
            One advertisement, two cards: 81 posts closing 19 Dec, 56 posts closing 21 Dec
          </h2>
          <p className="text-gray-700 mt-2">
            RCF first published advertisement 15072026 with five post codes. On 4 Dec it issued a corrigendum withdrawing Junior
            Fireman Grade II and uploaded a revised advertisement the same evening. Compared line by line, the revision deletes every Fireman clause
            (job, physical tests, standards) and otherwise changes only these rows:
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Item</th>
                  <th className="p-3 font-semibold">27 Nov file</th>
                  <th className="p-3 font-semibold">4 Dec file</th>
                </tr>
              </thead>
              <tbody>
                {VERSIONS.map((v) => (
                  <tr key={v.what} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">{v.what}</td>
                    <td className="p-3 text-gray-500">{v.before}</td>
                    <td className="p-3 font-semibold text-gray-900">{v.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              The corrigendum itself only cancels the Fireman post and says the rest of the advertisement is unchanged. The later close
              ({EXTRA_DAYS} more days) and the 5 pm opening appear only in the revised file and on the IBPS form.
            </li>
            <li>
              On the older 81-post card, “Apply Online – Click Here” is plain grey text, not a link. Only the 56-post card links to the
              form.
            </li>
            <li>
              The corrigendum says Fireman recruitment, “if any”, will need a fresh notification.{' '}
              <a href={CORRIGENDUM} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Corrigendum (PDF)
              </a>{' '}
              ·{' '}
              <a href={ORIGINAL_ADVT} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                original 81-post file
              </a>
            </li>
          </ul>
        </section>

        {/* 2 */}
        <section id="reckoning" className={CARD} aria-labelledby="reck-title">
          <h2 id="reck-title" className={H2}>
            Everything is measured on 1 February 2026
          </h2>
          <p className="text-gray-700 mt-2">
            The advertisement fixes 01.02.2026 for qualification, age and experience and says it “will remain unchanged irrespective
            of any reason whatsoever”. <S>II</S>
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>The “Date of Issue” on your passing certificate decides whether you qualified by then, not the exam or result date.</li>
            <li>
              For the diploma routes, the one-year BOAT apprenticeship must come after the diploma. For the B.Sc route to
              Instrumentation, the NCVT IM(CP) trade must come after the degree.
            </li>
            <li>Minimum 55% in the final year, or the average of the last two semesters (50% for SC/ST).</li>
            <li>
              Allied branches count only if the advertised discipline is named first, as in “Electrical and Electronics”. Titles like
              “Automation and Robotics” do not.
            </li>
          </ul>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={CUTOFF}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement, Table 2 and section I (i)–(k)"
              reading="Table 2 gives 30, 33 and 35 years but no birth-date range and no minimum age. The check reads 30 as not yet 31 on 1 Feb 2026, which means born on or after 2 Feb 1995 for unreserved candidates. For PwBD, section I (j) gives 10, 13 and 15 extra years without stating the base, so they are added here to the unreserved 30."
              note="Ex-servicemen: Table 2 prints a 5-year concession, while section I (k) allows military service plus three years. Children and family members of 1984 riot victims get 5 years."
            />
          </div>
          <p className="text-gray-700 mt-3">
            RCF has moved a reckoning date once this year. In the Management Trainee drive (16022026), a corrigendum issued on the
            original last day shifted the qualification cut-off from 01.02.2026 to 01.08.2026 and kept the age cut-off. No such change
            exists for 15072026.
          </p>
        </section>

        {/* 3 */}
        <section id="seats" className={CARD} aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            {SEATS} seats over four post codes
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Post</th>
                  <th className="p-3 font-semibold text-right">Seats</th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) => (
                  <tr key={p.code} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">
                      {p.post}
                      <span className="block text-xs text-gray-500">{p.split}</span>
                      <span className="block text-xs text-gray-500">{p.pay}</span>
                    </td>
                    <td className="p-3 text-right font-bold">{p.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Technician trainees spend six months on a ₹22,000 stipend with free shared hostel space, then join A6 as Technician Grade
              II. RCF puts the starting gross at about ₹49,080. <S>V</S>
            </li>
            <li>Six ex-servicemen posts sit across these seats horizontally. Postings can be Trombay, Thal or any project site.</li>
            <li>RCF also keeps a one-year panel for vacancies that open up after the selected candidates join.</li>
            <li className="text-gray-500">
              For the record, the withdrawn Fireman post had {FIREMAN.seats} seats ({FIREMAN.split}).
            </li>
          </ul>
        </section>

        {/* 4 */}
        <section id="hmv" className={CARD} aria-labelledby="hmv-title">
          <h2 id="hmv-title" className={H2}>
            Equipment Attendant Grade II needs a live heavy-vehicle licence on skill-test day
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>SSC pass, a valid heavy motor vehicle licence (a learner licence is refused) and two years of HMV driving by 01.02.2026.</li>
            <li>Training or apprenticeship time does not count as that experience.</li>
            <li>An expired licence, or one under renewal, keeps you out of the skill test. <S>IX v</S></li>
            <li>The skill test is a heavy-vehicle drive, 50 metres forward and back, pass mark 60 (55 for SC/ST).</li>
            <li>The job is driving pay loaders, dozers, fork lifters and dumpers on rotating shifts. Medicals ask for 6/6 vision with no colour or night blindness.</li>
          </ul>
        </section>

        {/* 5 */}
        <section id="online-test" className={CARD} aria-labelledby="test-title">
          <h2 id="test-title" className={H2}>
            Merit comes from the online test alone
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              100 questions, 200 marks, 90 minutes: 80 on your discipline, 20 on English, aptitude, reasoning and general awareness.
              0.25 is deducted per wrong answer. <S>VII x</S>
            </li>
            <li>Candidates are shortlisted 1:7 per category for document scrutiny and the skill test. Nil or negative scores are dropped.</li>
            <li>
              The skill test is pass or fail (60, or 55 for SC/ST) and there is no interview. The final list follows online-test marks,
              with a 1:1 waitlist. <S>X</S>
            </li>
            <li>Plan for about four hours at the centre for a 90-minute test.</li>
            <li>
              Documents are judged only from what you upload with the application; there is no later chance to add a missing one.
            </li>
            <li>
              Heard nothing within 90 days of the advertisement? RCF says to presume you were not shortlisted. <S>XIV n</S>
            </li>
          </ul>
        </section>

        {/* 6 */}
        <section id="fee-uploads" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            ₹700 unless you are a woman, SC, ST, PwBD or an ex-serviceman
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              The fee is ₹700 plus bank charges and GST, never refunded. Section III allows internet banking or cards; the payment
              guidelines later in the same file also list IMPS and wallets. <S>III, XII B</S>
            </li>
            <li>
              Supporting documents are PDF only, up to 500 KB, with all the papers for one tab merged into a single file.
            </li>
            <li>
              Scan sizes differ by item: the left thumb and the photo both 20–50 KB, the black-ink signature 10–20 KB (capitals are
              rejected), the English declaration in your own hand 50–100 KB. The form also takes a live photo.
            </li>
            <li>RCF accepts OBC (NCL) and EWS proof dated from 1 April 2025 onward, so a certificate from the last financial year still works.</li>
            <li>
              Maharashtra candidates without a caste validity certificate can upload a self-declaration. The text calls it Annexure VI;
              the list of enclosures and the RCF page call it Annexure V. Annexure VI there is the experience undertaking.
            </li>
          </ul>
        </section>

        {/* 7 */}
        <section id="card-and-form" className={CARD} aria-labelledby="cf-title">
          <h2 id="cf-title" className={H2}>
            Which card on rcfltd.com to trust, and what the IBPS table adds
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>21.12.2026, 5:00 pm, in both live sources.</strong> The 56-post card ({CARD_TIME}) and the IBPS Important Events (
            {FORM_TIME}) agreed on {CHECKED}. The 19.12.2026 date survives only on the older 81-post card lower down the page.
          </p>
          <p className="text-gray-700 mt-3">
            RCF says any corrigendum appears only under HR → Recruitment, with no press advertisement. In 2026 it has done that twice:
            the Management Trainee change (posted as text on the page) and this Fireman cancellation (a PDF link inside the card).
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-sm">
              <a href="/images/how-to-check/rcf-unionised-56-posts-card.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/rcf-unionised-56-posts-card.jpg"
                  width={378}
                  height={488}
                  loading="lazy"
                  alt="RCF recruitment page card for Various Posts under Unionised Category – 56 Posts, with the commencement date 05.12.2026 at 5:00 pm, the last date 21.12.2026 at 5:00 pm, and the corrigendum and revised advertisement links highlighted"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              {CHECKED}, {CARD_TIME}. 1: the 56-post card · 2: opens 5:00 pm · 3: closes 21.12.2026 · 4: Fireman corrigendum and
              revised file.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-sm">
              <a href="/images/how-to-check/rcf-unionised-81-posts-card.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/rcf-unionised-81-posts-card.jpg"
                  width={376}
                  height={460}
                  loading="lazy"
                  alt="Older RCF card for Various Posts under Unionised Category – 81 Posts, still showing 05.12.2026 at 8:00 am to 19.12.2026 at 5:00 pm, with an Apply Online row that is not a link"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              Same page, further down. 1: the outdated 81-post card · 2: the superseded 8:00 am and 19.12.2026 times · 3: “Click Here”
              with no link behind it.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-md">
              <a href="/images/how-to-check/rcf-unionised-ibps-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/rcf-unionised-ibps-dates.jpg"
                  width={476}
                  height={360}
                  loading="lazy"
                  alt="IBPS form for RCF Recruitment of Various Posts: registration from 05/12/2026 05:00 PM, registration and editing close 21/12/2026 05:00 PM, printing until 05/01/2027 05:00 PM, fee payment 05/12/2026 to 21/12/2026 05:00 PM"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              {CHECKED}, {FORM_TIME}. 1: opened 05/12 at 5 PM · 2–3: registration and edits end 21/12 · 4: printing to 05/01/2027, a
              date the advertisement does not print · 5: fee window.
            </figcaption>
          </figure>
          <div className="mt-6">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
        </section>

        {/* 8 */}
        <section id="rcf-2026" className={CARD} aria-labelledby="rcf26-title">
          <h2 id="rcf26-title" className={H2}>
            RCF’s other recruitment windows in 2026
          </h2>
          <div className="mt-4 space-y-2">
            {RCF_2026.map((d) => (
              <div key={d.post} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <p className="font-bold text-gray-900">
                  {d.post} <span className="font-normal text-gray-500">{d.advt !== '—' ? `(${d.advt})` : ''}</span>
                </p>
                <p className="text-gray-700 mt-1">
                  {d.window}. {d.note}
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 mt-3">
            Those windows opened at 8:00 am. The revised 15072026 window opened at 5:00 pm, the time the IBPS table now shows.
          </p>
        </section>

        {/* 9 */}
        <section id="checklist" className={CARD} aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            From certificates dated before 1 February to the 5 January printout
          </h2>
          <p className="text-gray-700 mt-2 mb-4">Uploads cannot be added later, so the first group decides whether the rest matters.</p>
          <PriorityTracker groups={CHECKLIST} storageKey="rcf-unionised-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Certificate dates, the odd advertisement number, Marathi papers and the Fireman post
          </h2>
          <div className="mt-4 space-y-2">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation="Rashtriya Chemicals and Fertilizers Limited"
          formHost="IBPS"
          sources={[
            { label: 'Revised detailed advertisement 15072026, 04-12-2026 (PDF)', href: R.noticeUrl },
            { label: 'Corrigendum: Junior Fireman Grade-II cancelled, 04.12.2026 (PDF)', href: CORRIGENDUM },
            { label: 'Original 81-post advertisement, file dated 27-11-2026 (PDF)', href: ORIGINAL_ADVT },
            { label: 'IBPS form and Important Events', href: R.applyUrl! },
            { label: 'RCF HR → Recruitment page', href: R.sourcePage },
          ]}
          updates={[
            ...R.changes,
            { date: R.checkedOn, text: 'Page written two days into the revised window.' },
          ]}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
