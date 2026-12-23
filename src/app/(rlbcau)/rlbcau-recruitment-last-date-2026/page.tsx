// Rani Lakshmi Bai Central Agricultural University (RLBCAU), Jhansi, Advt No. RLBCAU/09/2026 dated 17.11.2026.
// Last-date page only: online 18.11.2026 10:00 AM to 24.12.2026 05:00 PM on the Samarth portal; the signed printout
// must reach the Registrar, Jhansi, by 31.12.2026 through India Post. Laid out block by block: H1, answer-first lead,
// dates list with a timeline picture, countdown, then one section per date question. Plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_EDGE, COMPARE, DOCS, FAQ, OPENS, PRINTOUT_BY } from './content';

const ID = 'rlbcau-teaching-advt09-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const OPEN_DAYS = daysBetween(OPENS, R.end);
const POST_GAP = daysBetween(R.end, PRINTOUT_BY);

const H1 = 'RLBCAU Recruitment Last Date 2026: 24 Dec Online, Printout by 31 Dec';
const TITLE = 'RLBCAU Recruitment Last Date 2026:24 Dec Online, Printout by 31 Dec';
const DESCRIPTION = `The RLBCAU recruitment last date for Advt 09/2026 is ${formatDate(R.end)}, 5 PM, online. The signed printout must then reach Jhansi by India Post by ${formatDate(PRINTOUT_BY)}. Both dates, the 7-day gap and the rules they fix.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed max-w-[72ch]';
const TH = 'p-2 border-b text-left font-semibold';
const TD = 'p-2 border-b';

function Figure({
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

export default function RlbcauRecruitmentLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RLBCAU Recruitment Last Date 2026: Countdown to 24 December, 5 PM, and the 31 December Printout Date',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 5 PM on 24 December 2026, when the RLBCAU online form closes',
      'The second date: the signed printout must reach Jhansi by India Post by 31 December 2026',
      'A day-by-day picture of the 7 days between the two dates',
      'Birth dates that meet the "preferably below" age under both readings of the last date',
    ],
  };

  return (
    <>
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Rani Lakshmi Bai Central Agricultural University|Rani Lakshmi Bai|RLBCAU|Jhansi|Comptroller|Professor|Associate Professor|Assistant Professor|Samarth|रानी लक्ष्मी बाई केंद्रीय कृषि विश्वविद्यालय"
      className="pb-6"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <CenterpieceSection
        breadcrumb={[
          { name: 'Home', url: '/' },
          { name: 'RLBCAU recruitment last date', url: PATH },
        ]}
        h1={H1}
        centerpieceText={`The RLBCAU recruitment last date 2026 for Advt No. RLBCAU/09/2026 (82 posts at Rani Lakshmi Bai Central Agricultural University, Jhansi) is ${weekday(R.end)}, ${formatDate(R.end)}, at 5:00 PM IST for the online Samarth form and fee payment. Your signed printout must then reach the Registrar, Jhansi, via India Post by ${weekday(PRINTOUT_BY)}, ${formatDate(PRINTOUT_BY)} (no time printed), leaving ${POST_GAP} calendar days including Christmas Day.`}
        figureMedia={
          <a
            href="/images/how-to-check/rlbcau-09-2026-last-dates-timeline.png"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Image
              src="/images/how-to-check/rlbcau-09-2026-last-dates-timeline.png"
              width={760}
              height={300}
              priority
              alt="Timeline of RLBCAU Advt 09/2026: online form open 36 days from 18 November 2026 to 24 December, 5 PM; then 7 days for the printout to reach Jhansi by 31 December"
              className="w-full h-auto"
            />
          </a>
        }
        figureCaption={`RLBCAU Advt 09/2026 timeline to scale: the Samarth form stays open for ${OPEN_DAYS} days until 5 PM on 24 December, then the signed printout has ${POST_GAP} days to reach Jhansi.`}
        factsLabel="Key RLBCAU Advt 09/2026 facts"
        facts={[
          { label: 'Online form opened', value: `${weekday(OPENS)}, ${formatDate(OPENS)}, 10 AM` },
          { label: 'Online form closes', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 5 PM`}</strong> },
          { label: 'Printout must reach', value: <strong>{`${weekday(PRINTOUT_BY)}, ${formatDate(PRINTOUT_BY)}`}</strong> },
          { label: 'Paper closing time', value: 'No time printed in notice' },
          { label: 'Total posts', value: '82 posts (online + printout required)' },
          { label: 'Delivery mode', value: 'India Post only (post code on cover)' },
        ]}
        listTitle="Four steps for both RLBCAU deadlines"
        listItems={[
          <>Finish one Samarth form per post code and pay online before <strong>5 PM, 24 December</strong>.</>,
          <>Upload NOC or forwarding letter plus OBC-NCL/EWS certificate issued from 1 April 2026.</>,
          <>Print the submitted form, sign every page, and attach all uploaded documents.</>,
          <>Post via India Post to the Registrar, Jhansi-284003, so it reaches by <strong>31 December</strong>.</>,
        ]}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Key dates: Advt 01/2026 vs 09/2026 (page 1)
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Date item</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Advt 01/2026</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Advt 09/2026</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="p-2 border-b text-left font-normal">Online close</th>
                <td className="p-2 border-b">21 Feb 2026, 5 PM</td>
                <td className="p-2 border-b font-semibold">24 Dec 2026, 5 PM</td>
              </tr>
              <tr>
                <th scope="row" className="p-2 text-left font-normal">Printout due</th>
                <td className="p-2">28 Feb 2026, till 5 PM</td>
                <td className="p-2 font-semibold">31 Dec 2026, no time</td>
              </tr>
            </tbody>
          </table>
        }
        jumpLabel="On this page"
        jumpLinks={[
          { id: 'online', label: 'Online step by 24 December' },
          { id: 'printout', label: 'Printout step by 31 December' },
          { id: 'cut-off', label: 'Age, NOC and certificate cut-offs' },
          { id: 'january', label: 'January 2026 dates compared' },
          { id: 'check', label: 'Checking the date yourself' },
          { id: 'faq', label: 'Date questions' },
        ]}
        checkedLine={
          <>
            {`Advt dated ${formatDate(R.noticeDate!)}. Last checked ${formatDate(R.checkedOn)}, 8:31 AM IST, by `}
            <Link href={MAINTAINER_URL} className={A}>
              {MAINTAINER}
            </Link>
            {', against the '}
            <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
              31-page advertisement
            </a>
            {' and the '}
            <a href={DOCS.list} target="_blank" rel="noopener noreferrer" className={A}>
              Regular list
            </a>
            {' on rlbcau.ac.in.'}
          </>
        }
      />

      <div className={`${WRAP} mt-5 space-y-8`}>
        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="RLBCAU Advt 09/2026 online form"
            heading="RLBCAU Recruitment Last Date Countdown: Time Left Until 24 Dec, 5 PM"
          />
        </div>

        <section id="online" className={CARD} aria-labelledby="online-title">
          <h2 id="online-title" className={H2}>
            Online step: what must be done by 5 PM on 24 December
          </h2>
          <p className={P}>
            The form is on a Samarth portal, linked from the Regular list on rlbcau.ac.in. Teaching posts use{' '}
            <a href={DOCS.teaching} target="_blank" rel="noopener noreferrer" className={A}>
              rlbcaurec.samarth.edu.in
            </a>
            . All of these must be done before the form closes:
          </p>
          <ul className={UL}>
            <li>Submit one form for each post code. Two codes means two forms.</li>
            <li>Pay the fee inside the form. The notice takes online payment only, no DD or postal order.</li>
            <li>Upload your NOC or forwarding letter if you work in a government body.</li>
            <li>Upload an OBC (non-creamy layer) or EWS certificate issued from 1 April 2026 up to this date.</li>
          </ul>
          <p className={P}>
            The notice gives no grace time after 5 PM and no edit window. Aim to finish a day or two early.
          </p>
        </section>

        <section id="printout" className={CARD} aria-labelledby="printout-title">
          <h2 id="printout-title" className={H2}>
            Printout step: the envelope must be in Jhansi by 31 December
          </h2>
          <p className={P}>
            Print the submitted form and sign every page. Add every document you uploaded. The notice says the envelope
            must &quot;reach&quot; the university. So the day it lands in Jhansi counts, not the day you post it.
          </p>
          <ul className={UL}>
            <li>Send it only by India Post. Forms that come any other way will be rejected.</li>
            <li>
              Address it to the Registrar, Rani Lakshmi Bai Central Agricultural University, Gwalior Road,
              Jhansi-284003.
            </li>
            <li>
              The cover needs the words &quot;Application for the post of …&quot; plus your post code. Leave them off
              and the form can be rejected.
            </li>
            <li>RLBCAU is not responsible if the post is late or the envelope is lost.</li>
          </ul>
          <p className={P}>
            {`The week picture below shows the ${POST_GAP} days between the two dates. Christmas falls on Friday 25 December, and 27 December is a Sunday. That leaves fewer working days for the post.`}
          </p>
          <Figure
            src="/images/how-to-check/rlbcau-09-2026-gap-week.png"
            w={760}
            h={250}
            alt="Day-by-day strip from Thursday 24 December 2026, online form closes 5 PM, to Thursday 31 December, printout must reach; Christmas on Friday 25 and Sunday 27 marked"
          >
            The 7 days from 24 to 31 December 2026. Christmas and a Sunday fall inside them, so post on 24 or 26
            December if you can.
          </Figure>
          <p className={P}>
            The paper date has no clock time. The dates table prints only &quot;31.12.2026&quot;. Plan for the envelope
            to arrive in office hours, a few days early.
          </p>
        </section>

        <section id="cut-off" className={CARD} aria-labelledby="cut-off-title">
          <h2 id="cut-off-title" className={H2}>
            Cut-off rules that hang on the last date
          </h2>
          <p className={P}>Some rules in the notice are measured on the last date. These are the ones to plan for:</p>
          <ul className={UL}>
            <li>
              Degrees and experience count only up to the last date of filling applications (special instruction 10).
            </li>
            <li>A NOC or forwarded form sent after the online last date is rejected (instruction 8).</li>
            <li>OBC and EWS certificates must be dated from 1 April 2026 up to the online last date.</li>
          </ul>
          <p className={P}>
            Age is the unclear one. Instruction 11 fixes it on the &quot;last date of advertisement&quot;, but this
            notice has two last dates. The age limits are soft too: &quot;preferably below&quot; 40, 47 or 57. If the
            RLBCAU recruitment last date of 24 December is the one meant, the first column applies. If the 31 December
            printout date is meant, the second does.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <caption className="caption-top text-left text-sm text-gray-700 pb-2">
                First birth date that is still under the age, by post and by which last date counts
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={TH}>
                    Post (under)
                  </th>
                  <th scope="col" className={TH}>
                    Age on 24 Dec 2026
                  </th>
                  <th scope="col" className={TH}>
                    Age on 31 Dec 2026
                  </th>
                </tr>
              </thead>
              <tbody>
                {AGE_EDGE.map((e) => (
                  <tr key={e.post}>
                    <th scope="row" className={`${TD} text-left font-normal`}>{`${e.post} (${e.below})`}</th>
                    <td className={TD}>{`born ${formatDate(e.if24)} or later`}</td>
                    <td className={TD}>{`born ${formatDate(e.if31)} or later`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            Only people born between 25 and 31 December of those years are touched by the difference. If that is you,
            ask RLBCAU which date it uses before you apply.
          </p>
        </section>

        <section id="january" className={CARD} aria-labelledby="january-title">
          <h2 id="january-title" className={H2}>
            January 2026 call: the same 7-day gap, but a time on the paper date
          </h2>
          <p className={P}>
            RLBCAU&apos;s previous regular call was{' '}
            <a href={DOCS.earlier} target="_blank" rel="noopener noreferrer" className={A}>
              Advt RLBCAU/01/2026
            </a>
            . It also had an online date and a later printout date, a week apart. The table sets its dates beside this
            call&apos;s.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <caption className="caption-top text-left text-sm text-gray-700 pb-2">
                Dates in Advt 01/2026 and Advt 09/2026, from page 1 of each notice
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className={TH}>
                    Date
                  </th>
                  <th scope="col" className={TH}>
                    Advt 01/2026
                  </th>
                  <th scope="col" className={TH}>
                    Advt 09/2026
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((c) => (
                  <tr key={c.what}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      {c.what}
                    </th>
                    <td className={TD}>{c.jan}</td>
                    <td className={TD}>{c.dec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The one change: January&apos;s paper date said &quot;till 5.00 PM&quot;. This call&apos;s paper date gives
            no time at all.
          </p>
        </section>

        <section id="check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Checking the last date on rlbcau.ac.in yourself
          </h2>
          <p className={P}>
            {`On ${formatDate(R.checkedOn)} at 8:31 AM IST, the Regular list still showed RLBCAU/09/2026 with "Last Date to Apply" 24-12-2026. No corrigendum was listed. The notice PDF was the same file as on 18 November.`}
          </p>
          <ol className="mt-3 space-y-1.5 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>Open rlbcau.ac.in. If it loads in Hindi, tap &quot;English&quot; in the top bar.</li>
            <li>Go to Vacancies and open the Regular &quot;View&quot; tab.</li>
            <li>Find RLBCAU/09/2026 and read the &quot;Last Date to Apply&quot; column.</li>
            <li>Any corrigendum will be posted on this website only, says the notice.</li>
          </ol>
          <p className={P}>
            Picture 1 shows the Regular list with the RLBCAU/09/2026 row and its two Apply Here links.
          </p>
          <Figure
            src="/images/how-to-check/rlbcau-09-2026-regular-row.jpg"
            w={680}
            h={354}
            alt="rlbcau.ac.in Regular list: RLBCAU/09/2026 with Last Date to Apply 24-12-2026 (1); Apply Here links for teaching and non-teaching positions (2)"
          >
            Picture 1, the Regular list. (1) &quot;24-12-2026&quot; for RLBCAU/09/2026. (2) The Apply Here links for
            teaching and non-teaching posts.
          </Figure>
          <p className={P}>
            Picture 2 is the Important Dates box on page 1 of the advertisement, where both deadlines are printed.
          </p>
          <Figure
            src="/images/how-to-check/rlbcau-09-2026-advt-page1.jpg"
            w={950}
            h={502}
            alt="RLBCAU Advt 09/2026 page 1, Important Dates: online 18.11.2026 (10:00 AM) to 24.12.2026 (Till 05.00PM) (1); printout to be received by 31.12.2026 (2)"
          >
            Picture 2, the dates box on advt page 1. (1) Online from 18.11.2026 to &quot;24.12.2026 (Till
            05.00PM)&quot;. (2) Printout with documents by &quot;31.12.2026&quot;, with no time.
          </Figure>

          <h3 className="mt-6 text-xl font-semibold text-gray-900">What the RLBCAU files showed, by date</h3>
          <ul className="mt-2 space-y-2 text-gray-700">
            {R.changes.map((c) => (
              <li key={c.date + c.text.slice(0, 16)}>
                {formatDate(c.date)}: {c.text}
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Late post, Christmas week and other date questions
          </h2>
          <p className={P}>Tap a question to see the answer from the notice.</p>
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
          formHost="rlbcaurec.samarth.edu.in (teaching posts), then a signed printout by India Post"
          sources={[
            { label: 'Advertisement No. RLBCAU/09/2026 (31 pages)', href: DOCS.advt },
            { label: 'Short vacancy notice, RLBCAU/09/2026', href: DOCS.short },
            { label: 'RLBCAU Regular recruitment list', href: DOCS.list },
            { label: 'Samarth portal for teaching posts', href: DOCS.teaching },
            { label: 'Advertisement No. RLBCAU/01/2026, for comparison', href: DOCS.earlier },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
    <RelatedAside excludeId={ID} />
    </>
  );
}
