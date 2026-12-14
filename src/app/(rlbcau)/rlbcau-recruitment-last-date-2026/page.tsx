// Rani Lakshmi Bai Central Agricultural University (RLBCAU), Jhansi, Advt No. RLBCAU/09/2026 dated 17.11.2026:
// Comptroller and 81 teaching posts (Professor, Associate Professor, Assistant Professor). Online 18.11.2026 10:00 AM
// to 24.12.2026 05:00 PM on the Samarth portal; the signed printout must reach the Registrar, Jhansi, by 31.12.2026
// through India Post. Plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_EDGE, DOCS, EARLIER, FAQ, GROUPS } from './content';

const ID = 'rlbcau-teaching-advt09-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const HARD_COPY = '2026-12-31';
const POST_GAP = daysBetween(R.end, HARD_COPY);
const SEATS = GROUPS.reduce((a, g) => a + g.seats, 0);
const TEACHING = SEATS - 1;

const H1 = 'RLBCAU Recruitment Last Date 2026: Online Till 24 Dec, Printout by 31 Dec';
const TITLE = `RLBCAU Recruitment Last Date 2026: 24 Dec Online, Printout by 31 Dec – ${SEATS} Jhansi Faculty Posts`;
const DESCRIPTION = `The RLBCAU recruitment last date for Advt 09/2026 is ${formatDate(R.end)}, 5 PM, online. The signed printout must then reach Jhansi by India Post by ${formatDate(HARD_COPY)}. ${TEACHING} teaching posts and a Comptroller. Simple guide.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const H2 = 'text-2xl font-black text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed';
const UL = 'mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed';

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
      'Seats by post and category for Comptroller, Professor, Associate Professor and Assistant Professor',
      'Birth dates that meet the "preferably below" age for each post',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Rani Lakshmi Bai Central Agricultural University|Rani Lakshmi Bai|RLBCAU|Jhansi|Comptroller|Professor|Associate Professor|Assistant Professor|Samarth|रानी लक्ष्मी बाई केंद्रीय कृषि विश्वविद्यालय"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'RLBCAU recruitment last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          {`Advt No. RLBCAU/09/2026 · dated ${formatDate(R.noticeDate!)} · read ${formatDate(R.checkedOn)}`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>{' '}
          made this page from the 31-page{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            RLBCAU advertisement
          </a>
          , the{' '}
          <a href={DOCS.list} target="_blank" rel="noopener noreferrer" className={A}>
            Regular recruitment list
          </a>{' '}
          on rlbcau.ac.in and the university&apos;s January 2026 call.
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Online form closes on the Samarth portal</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}, 5:00 PM
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>{`Then the signed printout must reach the Registrar in Jhansi by ${weekday(HARD_COPY)}, ${formatDate(HARD_COPY)}.`}</li>
          <li>{`${SEATS} posts: ${TEACHING} teaching seats in RLBCAU's colleges and one Comptroller.`}</li>
          <li>Fee Rs 1,000; Rs 500 for SC, ST and PwBD; no fee for women or for the Comptroller post.</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="RLBCAU Advt 09/2026 online form" />
      </div>

      <div className="max-w-3xl">
        <section id="two-dates" className="mt-10 scroll-mt-6" aria-labelledby="two-dates-title">
          <h2 id="two-dates-title" className={H2}>
            The RLBCAU recruitment last date has two parts
          </h2>
          <p className={P}>
            The online form is only step one. The RLBCAU recruitment last date for that step is 24 December at 5 PM.
            Step two is paper. You print the filled form, sign every page, add every document you uploaded, and post it.
          </p>
          <p className={P}>
            {`That envelope must reach the university by ${formatDate(HARD_COPY)}. The notice says "reach". So the day it lands in Jhansi counts, not the day you post it. You get ${POST_GAP} days between the two dates, and Christmas Day falls inside them.`}
          </p>
          <ul className={UL}>
            <li>Send it only through India Post. The notice rejects forms that come any other way.</li>
            <li>Address: Registrar, Rani Lakshmi Bai Central Agricultural University, Gwalior Road, Jhansi-284003.</li>
            <li>
              The envelope needs two things on it: the words &quot;Application for the post of …&quot; and your post
              code, like AP-7. Leave them off and the form can be rejected.
            </li>
            <li>One post code means one form, one fee and one envelope.</li>
          </ul>
          <p className={P}>
            The paper date has no clock time. Item 2 of the dates table prints only &quot;31.12.2026&quot;. Plan for it
            to reach in office hours, a few days early.
          </p>
        </section>

        <section id="posts" className="mt-10 scroll-mt-6" aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {`${SEATS} posts: one Comptroller and ${TEACHING} teaching seats`}
          </h2>
          <p className={P}>
            Each row in the notice is one subject with one seat. Your post code tells RLBCAU which subject you want. The
            split below is UR / OBC / SC / ST / EWS.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Post and codes</th>
                  <th className="p-2 border-b">Seats and split</th>
                </tr>
              </thead>
              <tbody>
                {GROUPS.map((g) => (
                  <tr key={g.post} className="align-top">
                    <td className="p-2 border-b font-semibold">
                      {g.post}
                      <span className="block text-xs font-normal text-gray-600">{`${g.codes} · pay Level ${g.level}`}</span>
                    </td>
                    <td className="p-2 border-b">
                      {`${g.seats} · ${g.split}`}
                      <span className="block text-xs text-gray-600">{g.note}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            A star (*) marks a backlog seat: one left unfilled from an earlier round. A hash (#) means the seat was
            advertised before and is being offered again. Six seats in all are marked PwBD.
          </p>
        </section>

        <section id="age" className="mt-10 scroll-mt-6" aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            &quot;Preferably below&quot; 40, 47 or 57
          </h2>
          <p className={P}>
            The notice does not give a hard upper age. It says &quot;preferably below&quot;. Instruction 11 fixes your
            age on the advertisement&apos;s own last date. If that means the RLBCAU recruitment last date, 24 December
            2026, these birthdays fit:
          </p>
          <ul className={UL}>
            {AGE_EDGE.map((e) => (
              <li key={e.post}>{`${e.post}, under ${e.below}: birthday ${formatDate(e.bornOnOrAfter)} or later.`}</li>
            ))}
          </ul>
          <p className={P}>
            SC, ST, OBC and PwBD candidates get age relief by UGC and central rules. The Board may also relax age for
            women and for staff of RLBCAU and other government bodies. Up to five years of project or contract work can
            count too.
          </p>
        </section>

        <section id="selection" className="mt-10 scroll-mt-6" aria-labelledby="selection-title">
          <h2 id="selection-title" className={H2}>
            Score card first, interview later
          </h2>
          <p className={P}>
            Each post has a score card out of 70 or 80 marks in the notice. You fill it in yourself, with proof for each
            line. A screening committee checks it. You need at least 60% in screening to get an interview call. This 60%
            rule does not apply to the Comptroller.
          </p>
          <ul className={UL}>
            <li>Professor and Associate Professor: score card 70, interview 30.</li>
            <li>Assistant Professor: score card 80, interview 20.</li>
            <li>The online total is only a guide. The committee&apos;s own count is final.</li>
            <li>Up to 20 candidates per seat may be called; at least 3, if enough people pass.</li>
          </ul>
          <p className={P}>
            For Assistant Professor, you need a Master&apos;s with 60% and NET, or a PhD with two papers in journals
            rated above 4.0 by NAAS. Veterinary subjects also need a B.V.Sc. &amp; A.H. with 55% and council
            registration.
          </p>
        </section>

        <section id="history" className="mt-10 scroll-mt-6" aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            RLBCAU recruitment last date in January 2026, and what changed
          </h2>
          <p className={P}>
            {`The earlier call was Advt ${EARLIER.advt}, dated ${formatDate(EARLIER.dated)}. It ran online from ${formatDate(EARLIER.onlineFrom)} to ${formatDate(EARLIER.onlineTo)}. Its printout had to reach by ${formatDate(EARLIER.hardCopy)}, "till ${EARLIER.hardCopyTime}". It had ${EARLIER.seats} seats: ${EARLIER.posts}.`}
          </p>
          <ul className={UL}>
            <li>Then, too, the printout came a week after the online close. The two-step plan is the same.</li>
            <li>This time the paper date has no &quot;till 5 PM&quot;. The January notice had one.</li>
            <li>January had no Professor seats. This call has 33.</li>
            <li>
              Of the 11 Associate Professor subjects marked # now, 10 were in the January list. Veterinary Microbiology
              was not; in January it was an Assistant Professor seat.
            </li>
          </ul>
          <p className={P}>
            Both calls sit on the same Regular list. The January row has no apply links any more, only its two PDFs.
          </p>
        </section>

        <section id="slips" className="mt-10 scroll-mt-6" aria-labelledby="slips-title">
          <h2 id="slips-title" className={H2}>
            Small gaps in the notice
          </h2>
          <ul className={UL}>
            <li>
              Associate Professor rules ask for &quot;a minimum of publications&quot;. The number is missing. The
              Professor rule says 10.
            </li>
            <li>Row AP-12 (Veterinary Surgery &amp; Radiology) has no &quot;Direct&quot; in its mode column.</li>
            <li>
              Instruction 3 says to apply through www.rlbcau.ac.in. The real form is on a Samarth site linked from the
              Regular list.
            </li>
            <li>
              The list has two links: one for teaching and one for non-teaching. The Comptroller is not a teaching post,
              and the notice does not say which link it uses.
            </li>
          </ul>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Seeing the RLBCAU recruitment last date on rlbcau.ac.in
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, 3:17 PM IST: the Regular list showed RLBCAU/09/2026 with "Last Date to Apply" 24-12-2026. Both Samarth links opened a login page. No corrigendum was listed.`}
          </div>
          <p className={P}>
            rlbcau.ac.in can load in Hindi first. Tap &quot;English&quot; in the top bar. Then go to Vacancies and open
            the Regular &quot;View&quot; tab. Any corrigendum will be posted on this website only (instruction 15).
          </p>

          <Shot
            src="/images/how-to-check/rlbcau-09-2026-regular-row.jpg"
            w={680}
            h={354}
            alt="rlbcau.ac.in Regular list: RLBCAU/09/2026 with Last Date to Apply 24-12-2026 (1); Apply Here links for teaching and non-teaching positions (2)"
          >
            Picture 1, the Regular list on rlbcau.ac.in. (1) &quot;24-12-2026&quot; for RLBCAU/09/2026. (2) The two
            &quot;Apply Here&quot; links, for teaching and non-teaching posts.
          </Shot>
          <Shot
            src="/images/how-to-check/rlbcau-09-2026-advt-page1.jpg"
            w={950}
            h={502}
            alt="RLBCAU Advt 09/2026 page 1, Important Dates: online 18.11.2026 (10:00 AM) to 24.12.2026 (Till 05.00PM) (1); printout to be received by 31.12.2026 (2)"
          >
            Picture 2, the Important Dates box on advertisement page 1. (1) Online from 18.11.2026 to &quot;24.12.2026
            (Till 05.00PM)&quot;. (2) Printout with documents by &quot;31.12.2026&quot;, with no time.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">What the RLBCAU files showed on 14 December</h3>
          <ul className="mt-2 space-y-2 text-sm text-gray-700">
            {R.changes.map((c) => (
              <li key={c.date + c.text.slice(0, 16)}>
                <span className="font-semibold">{formatDate(c.date)}:</span> {c.text}
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Speed post, two subjects, fees and NOCs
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
  );
}
