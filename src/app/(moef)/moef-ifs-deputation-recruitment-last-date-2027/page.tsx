// MoEFCC First Vacancy Circular (vacancy year 2027) for IFS officers on tenure deputation under the Central
// Staffing Scheme. Circular of 13 Oct 2026 said 1 Dec 2026; a letter dated 30 Nov 2026 moved it to 1 Jan 2027.
// Applications go by email to ifs@nic.in through the State/UT. 81 tentative posts at 17 stations. Plain language.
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
import { DOCS, EMAIL_PACK, FAQ, JT_CEO_DATES, LEVELS, LEVELS_2026, NTCA } from './content';

const ID = 'moef-ifs-css-2027';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '10:17 AM IST';
const LETTER_DATE = '2026-11-30';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = LEVELS.reduce((a, l) => a + l.count, 0);
const STATIONS = new Set(LEVELS.flatMap((l) => l.stations.map((s) => s[0]))).size;
const FIRST_WINDOW = daysBetween(R.start, R.extendedFrom!);
const ADDED = daysBetween(R.extendedFrom!, R.end);
const TOTAL_2026_BEFORE = LEVELS_2026.reduce((a, l) => a + l.before, 0);
const TOTAL_2026_AFTER = LEVELS_2026.reduce((a, l) => a + l.after, 0);
const WINDOW_2026 = daysBetween('2026-03-27', '2026-06-01');
const JT_CEO_EXTENSIONS = JT_CEO_DATES.length - 1;

const H1 = 'MoEFCC IFS Deputation Last Date 2027: Moved to 1 January';
const TITLE = `MoEFCC IFS Deputation Last Date 2027: 1 Jan (extended from 1 Dec) – ${TOTAL} CSS Posts, ADGF to AIGF`;
const DESCRIPTION = `The MoEFCC IFS deputation last date under the Central Staffing Scheme is now ${weekday(R.end)}, ${formatDate(R.end)}, moved from ${formatDate(R.extendedFrom!)}. ${TOTAL} tentative ADGF, DDGF, IGF, DIGF and AIGF posts at ${STATIONS} stations. Forms go to ifs@nic.in through your State. Plain guide.`;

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

export default function MoefIfsDeputationLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'MoEFCC IFS Deputation Last Date 2027: Countdown to 1 January and Posts by Station',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 1 January 2027, the extended MoEFCC IFS deputation last date',
      'All 81 tentative ADGF, DDGF, IGF, DIGF and AIGF posts by station',
      'What the email to ifs@nic.in must hold, in plain words',
      'How the 2026 cycle and NA-CAMPA circulars changed after they were posted',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Ministry of Environment, Forest and Climate Change|MoEFCC|MoEF&CC|MoEF|Indian Forest Service|IFS|पर्यावरण, वन और जलवायु परिवर्तन मंत्रालय भारतीय वन सेवा प्रतिनियुक्ति"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'MoEFCC IFS deputation last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`The Ministry of Environment, Forest and Climate Change (MoEFCC) IFS deputation circular (${R.advtNo}, ${TOTAL} tentative ADGF to AIGF posts at ${STATIONS} stations for 2027) now closes ${weekday(R.end)}, ${formatDate(R.end)}, moved by a 30 Nov letter from ${formatDate(R.extendedFrom!)} with no closing time printed. States/UTs email packs to ifs@nic.in; service counts on 1 Jan 2027.`}
        figureMedia={
          <RecruitmentTimelineSvg
            id={ID}
            title="MoEFCC IFS deputation 2027 extension timeline"
            start={R.start}
            end={R.end}
            endTime={R.endTime ?? undefined}
            eligibilityOn={R.eligibilityOn}
            noticeDate={R.noticeDate}
            note="Original close 1 Dec 2026 extended +31 days to 1 Jan 2027."
          />
        }
        figureCaption="MoEFCC IFS circular timeline: issued 13 October 2026 with a 1 December deadline, then extended by the 30 November letter to 1 January 2027 (no hour printed)."
        factsLabel="MoEFCC IFS 2027 key facts"
        facts={[
          { label: 'Tentative posts', value: `${TOTAL} across ${STATIONS} stations` },
          {
            label: 'Extended last date',
            value: (
              <>
                <strong>{`${weekday(R.end)}, ${formatDate(R.end)}`}</strong> (no hour)
              </>
            ),
          },
          { label: 'Original last date', value: `${formatDate(R.extendedFrom!)} (+${ADDED} days)` },
          { label: 'Submission mode', value: 'Email to ifs@nic.in via State/UT' },
          { label: 'Service cut-off', value: '1 January 2027 (para 3)' },
          { label: 'Station choices', value: 'Up to 3 ordered preferences (para 5)' },
        ]}
        listTitle="Required in the State/UT email to ifs@nic.in"
        listItems={[
          <>Ensure your State or UT government forwards the nomination with its formal consent before 1 January.</>,
          <>Include vigilance clearance, penalty status, and attested APARs matching Annexure-III.</>,
          <>Attach Annexure-I (up to three ordered stations) plus Part II, Part III and the Executive Record Sheet.</>,
          <>Applying for NTCA posts (Delhi, Nagpur, Bangalore, Guwahati)? Record wildlife years in Part I item 14.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              MoEFCC IFS 2027 circular revisions &amp; ranks
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Item</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">First circular (Archive)</th>
                <td className="p-2 border-b">13 Oct 2026 (closed 1 Dec 2026)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Extension letter (Active)</th>
                <td className="p-2 border-b">{formatDate(LETTER_DATE)}</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Revised deadline</th>
                <td className="p-2 border-b font-semibold">1 Jan 2027 (no hour printed)</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">CSS ranks covered</th>
                <td className="p-2">ADGF, DDGF, IGF, DIGF, AIGF</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="In this MoEFCC IFS guide"
        jumpLinks={[
          { id: 'what', label: '81 posts & stations' },
          { id: 'moved', label: '1 Dec → 1 Jan move' },
          { id: 'email', label: 'Email pack' },
          { id: 'ntca', label: 'NTCA wildlife rules' },
          { id: 'history', label: '2026 cycle changes' },
          { id: 'date-check', label: 'Two moef.gov.in tabs' },
          { id: 'faq', label: 'FAQ' },
        ]}
        checkedLine={
          <>
            {`Circular ${R.advtNo} · Last checked ${formatDate(R.checkedOn)}, ${CHECK_TIME} by `}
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
          <LastDateCountdown recruitmentId={ID} label="MoEFCC IFS deputation, vacancy year 2027" />
        </div>

        <section id="what" className={CARD} aria-labelledby="what-title">
          <h2 id="what-title" className={H2}>
            {TOTAL} forest posts in central offices for vacancy year 2027
          </h2>
          <p className={P}>
            Indian Forest Service (IFS) officers work for a state or UT cadre. Under the Central Staffing Scheme of 6
            May 2011, some go to central offices for a fixed term. This is called tenure deputation. The Ministry of
            Environment, Forest and Climate Change (MoEFCC) asks states to send names each year. From these it makes an
            &quot;offer list&quot; for 2027.
          </p>
          <p className={P}>
            The MoEFCC IFS deputation last date for this list is now 1 January 2027. Your minimum years of service are
            also counted on 1 January 2027 (para 3). So are the years you have left before retirement, where a post asks
            for them.
          </p>
          <div className="mt-4 space-y-2">
            {LEVELS.map((l) => (
              <div key={l.code} className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="text-gray-900">
                  <span className="font-bold">
                    {l.code}: {l.count} posts
                  </span>{' '}
                  <span className="text-sm text-gray-600">({l.name})</span>
                </p>
                <p className="mt-1 text-sm text-gray-700">{l.stations.map(([s, n]) => `${s}\u00a0${n}`).join(' · ')}</p>
              </div>
            ))}
          </div>
          <p className={P}>
            You name up to three stations, in order, in column 3 of Annexure-I (para 5). The Ministry still decides the
            final posting.
          </p>
        </section>

        <section id="moved" className={CARD} aria-labelledby="moved-title">
          <h2 id="moved-title" className={H2}>
            How the MoEFCC IFS deputation last date moved from 1 December to 1 January
          </h2>
          <p className={P}>
            {`The circular of 13 October gave ${FIRST_WINDOW} days, up to 1 December 2026. The extension letter is dated 30 November, one day before that date. On the website its row shows an opening date of 1 December. Its PDF file was made at 10:33 AM that same day.`}
          </p>
          <p className={P}>
            The letter itself is one page. The whole 13 October circular and its annexures come after it, so the file
            has 12 pages. The letter says &quot;Other terms and conditions mentioned in the Circular will remain the
            same.&quot; So the {TOTAL} posts, the papers and the email address have not changed.
          </p>
        </section>

        <section id="email" className={CARD} aria-labelledby="email-title">
          <h2 id="email-title" className={H2}>
            One email to ifs@nic.in, sent with your state&apos;s consent
          </h2>
          <p className={P}>
            Para 8 lists what the email must hold. The Annexure-III check list asks the same things as yes-or-no
            questions:
          </p>
          <ul className="mt-3 space-y-2">
            {EMAIL_PACK.map((e) => (
              <li key={e.item} className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="font-semibold text-gray-900">{e.item}</p>
                <p className="mt-1 text-sm text-gray-700">{e.plain}</p>
              </li>
            ))}
          </ul>
          <p className={P}>
            The blank Part II, Part III and record sheet are inside both PDFs. Para 8 says the parts for each level are
            also on ifs.nic.in and moef.gov.in/ifs.
          </p>
        </section>

        <section id="ntca" className={CARD} aria-labelledby="ntca-title">
          <h2 id="ntca-title" className={H2}>
            Tiger authority (NTCA) posts need wildlife years
          </h2>
          <p className={P}>
            Para 12 says NTCA posts at Delhi, Nagpur, Bangalore and Guwahati have extra rules. NTCA is the National
            Tiger Conservation Authority. Annexure-IV lists them:
          </p>
          <ul className={UL}>
            {NTCA.map((n) => (
              <li key={n.level}>
                <strong>{n.level}:</strong> {n.rule}
              </li>
            ))}
          </ul>
          <p className={P}>
            Write this experience in item 14 of Part I. That item asks only about wildlife, tiger reserve or NTCA work.
          </p>
        </section>

        <section id="history" className={CARD} aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            Last year&apos;s numbers changed in the middle of the window
          </h2>
          <p className={P}>
            {`The Second Vacancy Circular for 2026 was dated 27 March 2026 and closed on 1 June 2026, after ${WINDOW_2026} days. On 15 April a corrigendum raised the posts from ${TOTAL_2026_BEFORE} to ${TOTAL_2026_AFTER}. It added one DDGF post at Shillong and two IGF posts, at Bangalore and Delhi. That circular had no ADGF posts; this one has 2.`}
          </p>
          <p className={P}>
            {`Other IFS circulars on the same page were moved many times. The Joint CEO post at NA-CAMPA (the national afforestation fund body) first closed on ${formatDate(JT_CEO_DATES[0])}. It was then extended ${JT_CEO_EXTENSIONS} times, up to ${formatDate(JT_CEO_DATES[JT_CEO_DATES.length - 1])}. That is history, not a promise. Plan for the MoEFCC IFS deputation closing date of 1 January 2027.`}
          </p>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Check the MoEFCC IFS deputation last date on moef.gov.in in two tabs
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: under Active Tenders, row 2 is the 30-11-2026 letter with closing date 2027-01-01. The 13-10-2026 circular is only under Archive, still showing 2026-12-01.`}
          </div>
          <p className={P}>
            The site may open in Hindi. Use the अ/A button at the top to switch to English. When MoEFCC changes a date,
            it posts the new letter as a fresh row under Active Tenders and moves the old row to Archive. So a search on
            the Archive tab can show a date that no longer applies.
          </p>

          <Shot
            src="/images/how-to-check/moef-ifs-css-2027-active-row.jpg"
            w={728}
            h={330}
            alt="moef.gov.in Active Tenders: row 2, First Vacancy Circular (Vacancy Year: 2027) dated 30-11-2026 (1), opening 2026-12-01 and closing 2027-01-01 (2)"
          >
            Picture 1, Active Tenders. (1) Row 2. Its title ends &quot;dated 30-11-2026&quot;, but it does not say
            &quot;extension&quot;. (2) Opening 2026-12-01, closing 2027-01-01.
          </Shot>
          <Shot
            src="/images/how-to-check/moef-ifs-css-2027-extension-letter.jpg"
            w={710}
            h={612}
            alt="Extension letter page 1: dated 30th November 2026 (1); last date extended up to 01.01.2027 (2)"
          >
            Picture 2, the first page of the 30 November PDF. (1) The date, 30 November 2026, written by hand. (2) The
            line that moves the date: &quot;extended up to 01.01.2027&quot;.
          </Shot>
          <Shot
            src="/images/how-to-check/moef-ifs-css-2027-archive-row.jpg"
            w={728}
            h={277}
            alt="moef.gov.in Archive filtered by Vacancy Year: 2027: row 12, circular dated 13-10-2026 (1), opening 2026-10-13 and closing 2026-12-01 (2)"
          >
            Picture 3, the Archive tab, searched for &quot;Vacancy Year: 2027&quot;. (1) The first circular of 13
            October. (2) Its old closing date, 2026-12-01. Go by picture 1, not this row.
          </Shot>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            State consent, not joining, cooling-off and SFS officers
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
          formHost="Email to ifs@nic.in, through the State/UT government"
          sources={[
            { label: 'Extension letter, 30 Nov 2026, with annexures (12 pages)', href: DOCS.extension },
            { label: 'First Vacancy Circular, 13 Oct 2026 (11 pages)', href: DOCS.circular },
            { label: 'Central Staffing Scheme of MoEF, 6 May 2011', href: DOCS.scheme },
            { label: 'MoEFCC recruitment: Active Tenders', href: DOCS.active },
            { label: 'MoEFCC recruitment: Archive', href: DOCS.archive },
            { label: 'Second Vacancy Circular for 2026, 27 Mar 2026', href: DOCS.second2026 },
            { label: 'Corrigendum to the 2026 circular, 15 Apr 2026', href: DOCS.corrigendum2026 },
            { label: 'NA-CAMPA Joint CEO extension letter, 21 Apr 2026', href: DOCS.jtCeoExt },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
