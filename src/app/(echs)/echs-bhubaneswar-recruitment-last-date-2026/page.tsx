// ECHS Station HQ (ECHS Cell) Bhubaneswar: 25 contractual medical, para-medical and non-medical posts for ECHS Polyclinic
// Bhubaneswar (and one Clerk at MH Gopalpur). Paper form must be received by 29 Dec 2026; anything received on or after
// 30 Dec is refused (para 3). The echs.gov.in row shows 30 Dec 2026. Scanned notice; written in plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { ADDRESS, DOCS, EARLIER, FAQ, POSTS } from './content';

const ID = 'echs-bhubaneswar-dec-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const ROW_DATE = '2026-12-30';
const PAPER_DATE = '2026-11-29';
const CHECK_TIME = '2:42 PM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;

const SEATS = POSTS.reduce((a, p) => a + p.seats, 0);
const PAYS = POSTS.map((p) => p.pay);
const WEB_DAYS = daysBetween(R.start, R.end);
const PAPER_DAYS = daysBetween(PAPER_DATE, R.end);

const H1 = 'ECHS Bhubaneswar Recruitment Last Date 2026: 29 December, Not 30';
const TITLE = `ECHS Bhubaneswar Recruitment Last Date 2026: 29 Dec (Website Says 30) – ${SEATS} Polyclinic Posts`;
const DESCRIPTION = `The ECHS Bhubaneswar recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}: forms received on 30 Dec are refused, though echs.gov.in shows 30 Dec. ${SEATS} contract posts, ${rs(Math.min(...PAYS))} to ${rs(Math.max(...PAYS))} a month. Simple guide.`;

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

export default function EchsBhubaneswarLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ECHS Bhubaneswar Recruitment Last Date 2026: Countdown to 29 December and Post-by-Post Pay and Age',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to the end of 29 December 2026, the ECHS Bhubaneswar recruitment last date in the notice',
      'Why the echs.gov.in row shows 30 December instead',
      `All ${SEATS} seats with pay, and the age limits from the ECHS form appendix`,
      'What goes in the envelope, and the stale Delhi line in the ECHS form',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Ex-Servicemen Contributory Health Scheme|ECHS|ECHS Polyclinic Bhubaneswar|Station Headquarters Bhubaneswar|ECHS Cell|Bhubaneswar|BBSR|पूर्व सैनिक अंशदायी स्वास्थ्य योजना भुवनेश्वर"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'ECHS Bhubaneswar last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`Station HQ (ECHS Cell) Bhubaneswar fills ${SEATS} contractual jobs—one Clerk at MH Gopalpur and ${SEATS - 1} posts at BBSR—paying ${rs(Math.min(...PAYS))} to ${rs(Math.max(...PAYS))} fixed per month. Paper envelopes must land in Bhubaneswar by ${weekday(R.end)}, ${formatDate(R.end)}, with no hour printed. Paragraph 3 refuses mail received from 30 December onward even though echs.gov.in lists that later date; civilians get 11-month terms.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="ECHS Bhubaneswar Receipt Timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            noticeDate={PAPER_DATE}
            note="Para 3 rejects 30 Dec mail despite the 30 Dec website row"
          />
        }
        figureCaption={`Sunday Times of India printed the notice on ${formatDate(PAPER_DATE)}; echs.gov.in posted the PDF on ${formatDate(R.start)}, leaving ${WEB_DAYS} web days until ${formatDate(R.end)}.`}
        factsLabel="Bhubaneswar notice facts"
        facts={[
          { label: 'Contract seats', value: `${SEATS} (${SEATS - 1} BBSR, 1 Clerk at MH Gopalpur)` },
          { label: 'Monthly pay', value: `${rs(Math.min(...PAYS))} to ${rs(Math.max(...PAYS))} fixed` },
          { label: 'Notice deadline', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)} (no hour)`}</strong> },
          { label: 'Website row date', value: `${formatDate(ROW_DATE)} (one day later; avoid)` },
          { label: 'Tenure', value: '2 yrs ex-servicemen; 11 mos civilians' },
          { label: 'Delivery mode', value: 'Paper ECHS form to Station HQ, Bidyut Marg' },
        ]}
        listTitle="Mailing steps for Bidyut Marg"
        listItems={[
          <>Download the 9-page ECHS form from echs.gov.in; ignore its leftover 2023 Delhi Cantt line.</>,
          <>Attach self-attested educational, experience, Aadhaar and PAN copies plus the medical fitness sheet.</>,
          <>Address the cover to Station Headquarters, Unit-04, Bidyut Marg, Bhubaneswar-751001.</>,
          <>Ensure physical arrival by 29 December 2026—anything arriving 30 December onward is rejected.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Publication vs receipt dates for ECHS Bhubaneswar
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Milestone</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Date / note</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Newspaper clipping</th>
                <td className="p-2 border-b">{`${formatDate(PAPER_DATE)} (${PAPER_DAYS} days to close)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">PDF uploaded online</th>
                <td className="p-2 border-b">{`${formatDate(R.start)} (${WEB_DAYS} days left)`}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Para 3 vs website</th>
                <td className="p-2 font-semibold">{`${formatDate(R.end)} (rule) vs ${formatDate(ROW_DATE)} (row)`}</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="Jump to a section"
        jumpLinks={[
          { id: 'two-dates', label: '29 vs 30 Dec' },
          { id: 'posts', label: 'Posts and pay' },
          { id: 'age', label: 'Form age limits' },
          { id: 'envelope', label: 'Envelope & address' },
          { id: 'interview', label: 'Interview process' },
          { id: 'date-check', label: 'Check echs.gov.in' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Station HQ Bhubaneswar notice · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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
          <LastDateCountdown recruitmentId={ID} label="ECHS Polyclinic Bhubaneswar contract staff (Dec 2026)" />
        </div>

        <section id="two-dates" className={CARD} aria-labelledby="two-dates-title">
          <h2 id="two-dates-title" className={H2}>
            ECHS Bhubaneswar recruitment last date: 29 December in the notice, 30 online
          </h2>
          <p className={P}>
            Station HQ sets one firm date in para 3. Forms must reach the Station Headquarters &quot;by 29 Dec
            2026&quot;. Any application received &quot;on or after 30 Dec 2026&quot; will not be accepted.
          </p>
          <p className={P}>
            {`The echs.gov.in list shows "${formatDate(ROW_DATE)}" in its "Last date of receipt application" column. That is one day later. Go by the notice: treat ${formatDate(R.end)} as the ECHS Bhubaneswar recruitment last date.`}
          </p>
          <p className={P}>The two older rows in the same BHUBANESWAR group did match their notices:</p>
          <ul className={UL}>
            {EARLIER.map((e) => (
              <li key={e.station}>
                <a href={DOCS[e.href]} target="_blank" rel="noopener noreferrer" className={A}>
                  {e.station}
                </a>
                {`: notice ${formatDate(e.notice)}, website row ${formatDate(e.row)}.`}
              </li>
            ))}
          </ul>
          <p className={P}>
            {`The notice also ran in the Sunday Times of India, Bhubaneswar, on ${formatDate(PAPER_DATE)}; a copy is page 3 of the PDF. So newspaper readers got ${PAPER_DAYS} days. The PDF reached echs.gov.in only on ${formatDate(R.start)}, leaving ${WEB_DAYS} days.`}
          </p>
        </section>

        <section id="posts" className={CARD} aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {`${SEATS} seats in ${POSTS.length} rows, from Safaiwala to Radiologist`}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Post and need</th>
                  <th className="p-2 border-b">Seats · pay a month</th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) => (
                  <tr key={p.post + p.at} className="align-top">
                    <td className="p-2 border-b">
                      <span className="font-semibold">{p.post}</span>
                      <span className="block text-xs text-gray-600">{p.need}</span>
                    </td>
                    <td className="p-2 border-b">
                      {`${p.seats} · ${rs(p.pay)}`}
                      <span className="block text-xs text-gray-600">{p.at}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            BBSR is ECHS Polyclinic Bhubaneswar. MH Gopalpur is the Military Hospital at Gopalpur. The same Clerk job
            pays Rs 29,200 at BBSR but Rs 21,800 at MH Gopalpur, for the same qualification.
          </p>
          <p className={P}>
            Para 1 also names &quot;ECHS PC Cuttack&quot;. Yet no seat in the table is marked Cuttack.
          </p>
          <p className={P}>
            Each figure is fixed for the month. The ECHS form says contract staff get no government allowances.
            Ex-servicemen get two years (the second year only after a good yearly review). Civilians get 11 months.
          </p>
        </section>

        <section id="age" className={CARD} aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            No age limit in the notice; the ECHS form has them
          </h2>
          <p className={P}>
            The notice prints no age limit. The ECHS application form has two appendices, A and B, with an age for each
            post. They also say what share of seats goes to ex-servicemen (ESM).
          </p>
          <ul className={UL}>
            {POSTS.filter((p) => p.age !== null && p.at === 'BBSR').map((p) => (
              <li key={p.post}>{`${p.post}: up to ${p.age}; ${p.esm} for ESM`}</li>
            ))}
          </ul>
          <p className={P}>
            The appendices give no age for Clerk and DEO. They do not list the IT network post at all. The appendix pay
            figures are from 2017 and lower than this notice; the notice&apos;s pay is the one that applies.
          </p>
        </section>

        <section id="envelope" className={CARD} aria-labelledby="envelope-title">
          <h2 id="envelope-title" className={H2}>
            Copies, form and address for Station HQ, Bidyut Marg
          </h2>
          <p className={P}>Use the ECHS form from echs.gov.in. Address it to:</p>
          <address className="mt-2 not-italic rounded-xl border border-gray-200 bg-white p-4 text-gray-900 leading-relaxed">
            {ADDRESS.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <ul className={UL}>
            <li>Self-attested copies (copies you sign yourself) of your education and work certificates.</li>
            <li>Copies of your Aadhaar and PAN cards.</li>
            <li>Para 3 warns that a form missing any of these will be rejected.</li>
            <li>
              The ECHS Bhubaneswar recruitment last date counts the day your form arrives, not the day you post it.
            </li>
          </ul>
          <p className={P}>
            Careful with the form&apos;s instruction page. It still says to send forms to Delhi Cantt &quot;by 09 Jan
            2023&quot;, with interviews at HQ Delhi Area. That line is left over from an old Delhi drive. For this ECHS
            Bhubaneswar closing date, follow the notice: Bhubaneswar, 29 December.
          </p>
          <p className={P}>
            The same page says people whose earlier ECHS contract was ended or not extended need not apply.
          </p>
        </section>

        <section id="interview" className={CARD} aria-labelledby="interview-title">
          <h2 id="interview-title" className={H2}>
            A phone call for the interview, and a reserve list after it
          </h2>
          <p className={P}>
            Para 4 fixes no interview day. After the ECHS Bhubaneswar recruitment last date, shortlisted people get a
            phone call with the date, time and place. Bring your original certificates and work proof. Ex-servicemen
            also bring the Discharge Book, PPO (pension order) and service records. Add two colour passport photos,
            Aadhaar and PAN.
          </p>
          <p className={P}>
            No travel money (TA/DA) is paid. Results in this region are posted as a &quot;Result&quot; row in the same
            group. They name the people picked and a numbered reserve list (Res-1, Res-2) for later vacancies.
          </p>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Checking the ECHS Bhubaneswar closing date yourself
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, 2:42 PM IST: echs.gov.in showed "${formatDate(ROW_DATE)}" against this BHUBANESWAR row. The PDF it links to says received by ${formatDate(R.end)}. No correction was posted.`}
          </div>
          <p className={P}>
            The advertisement page groups rows by regional centre. Bhubaneswar is group 6. A change or a result would
            come as a new row in that group, as the earlier &quot;Result&quot; rows did.
          </p>

          <Shot
            src="/images/how-to-check/echs-bhubaneswar-2026-advertisement-row.jpg"
            w={784}
            h={331}
            alt="echs.gov.in advertisement list, group 6 BHUBANESWAR: the new row (1) showing 30 Dec 2026 (2), and the July row showing 29 Jul 2026 (3)"
          >
            Picture 1, echs.gov.in. (1) The newest BHUBANESWAR row; its PDF is this notice. (2) The date it shows, 30
            Dec 2026. (3) An older row whose 29 Jul 2026 matched its notice.
          </Shot>
          <Shot
            src="/images/how-to-check/echs-bhubaneswar-2026-notice-para3.jpg"
            w={1230}
            h={264}
            alt="ECHS Bhubaneswar notice para 3: submitted by 29 Dec 2026 (1); received on or after 30 Dec 2026 will not be accepted (2)"
          >
            Picture 2, from the scanned notice, para 3. (1) &quot;by 29 Dec 2026&quot;. (2) &quot;received on or after
            30 Dec 2026 will not be accepted&quot;.
          </Shot>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            The 30th, civilians, Cuttack and the right form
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
          formHost="no online form: the ECHS application form goes to Station HQ Bhubaneswar"
          sources={[
            { label: 'ECHS Bhubaneswar employment notice (3-page scan)', href: DOCS.advt },
            { label: 'echs.gov.in advertisement list', href: DOCS.page },
            { label: 'ECHS application form with Appendix A and B', href: DOCS.form },
            { label: 'Stn HQ Gopalpur notice, last date 29 Jul 2026', href: DOCS.gopalpur },
            { label: 'Stn HQ ECHS Chilka notice, last date 3 Jul 2026', href: DOCS.chilka },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
