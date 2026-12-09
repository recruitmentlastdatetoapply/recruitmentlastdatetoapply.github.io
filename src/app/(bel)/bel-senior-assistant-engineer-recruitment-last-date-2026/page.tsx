// BEL Military Communication SBU, Senior Assistant Engineer (FT) E-I on fixed tenure, advt 383/HR/MIL.COM.&NWCS
// of 09.12.2026: an online form that shuts at 23:59 on 29 Dec although the PDF prints no hour, a same-day paper
// advertisement for ex-servicemen under almost the same title, three post codes tested in three different places,
// and six points where the jobapply.in pages contradict the advertisement.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import AtAGlance from '@/components/recruitment/AtAGlance';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_POSTS, DOCS, FAQ, MISMATCHES, POST_CODES, RESERVATION, TWO_ADVERTS, UPLOADS } from './content';

const ID = 'bel-milcom-sae-ft-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '12:10 PM IST';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayOf = (iso: string) => DAY_NAMES[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const SEATS = POST_CODES.reduce((a, p) => a + p.posts, 0);
const SPLIT = RESERVATION.reduce((a, r) => a + r.n, 0);
const MAINLAND = POST_CODES[0].posts;
const OPEN_DAYS = daysBetween(R.start, R.end);
const PORTAL_SAYS_FROM = '2026-11-25';
const PHANTOM_DAYS = daysBetween(PORTAL_SAYS_FROM, R.start);
const CUT_GAP = daysBetween(R.eligibilityOn!, R.end);
const LATEST_EXPERIENCE_START = addDays(R.eligibilityOn!, -365);

// Earlier BEL notices used for the record below (all on bel-india.in).
const RADAR = {
  advert: '2026-04-28',
  close: '2026-05-18',
  moved: '2026-06-05',
};
const RADAR_GAIN = daysBetween(RADAR.close, RADAR.moved);
const DELHI = { addendum: '2026-06-30', moved: '2026-07-10' };
const OCT25 = { released: '2025-10-08', receipt: '2025-10-28', posts: 9 };
const OCT25_DAYS = daysBetween(OCT25.released, OCT25.receipt);

const H1 = `BEL Senior Assistant Engineer Recruitment Last Date 2026: Mil Com Form Shuts 29 Dec at 23:59, the Hour the PDF Leaves Out`;
const TITLE = `BEL Senior Assistant Engineer Last Date 2026: 29 Dec, 23:59 on jobapply.in – ${SEATS} Mil Com Fixed-Tenure Posts`;
const DESCRIPTION = `BEL Military Communication SBU's Sr. Asst. Engineer (E-I, fixed tenure) form closes ${dayOf(R.end)} ${formatDate(R.end)} at 23:59. ${SEATS} posts in three post codes, B.E. ECE with 1 year's experience and UR age 28 on 1 Dec 2026, Rs 472 by SBI Collect, plus the same-day paper advert for ex-servicemen.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const H2 = 'text-2xl font-black text-gray-900';
const A = 'text-blue-700 underline';
const TD = 'px-3 py-2 align-top';

function Figure({
  src,
  w,
  h,
  alt,
  wide,
  children,
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className="mt-5">
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className={`block ${wide ? 'min-w-[560px] sm:min-w-0' : ''}`}
        >
          <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
        </a>
      </div>
      {wide && (
        <span data-shared="hint" className="block mt-1 text-xs text-gray-500 sm:hidden">
          Swipe sideways or tap to open full size.
        </span>
      )}
      <figcaption className="mt-2 text-sm text-gray-700 leading-relaxed">{children}</figcaption>
    </figure>
  );
}

export default function BelMilComSaeLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'BEL Mil Com Sr. Asst. Engineer (FT) 2026: 23:59 Countdown, Age Check on 1 Dec 2026, Portal-vs-Advert Differences',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 23:59 IST on 29 December 2026, the jobapply.in cut-off for BEL advertisement 383/HR/MIL.COM.&NWCS',
      'Upper-age check on 1 December 2026 with OBC, SC/ST and PwBD relaxations from clause 2.1',
      'Side-by-side of the online advertisement and the same-day ex-servicemen paper advertisement',
      'Test city, interview city and posting places for post codes IND01, PBL01 and LKS01',
      'Six differences between the advertisement and BEL’s jobapply.in pages',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Bharat Electronics Limited|BEL|Senior Assistant Engineer|Sr. Asst. Engineer|Sr.Asst.Engineer|Military Communication|Mil Com|MILCOM|बीईएल सीनियर असिस्टेंट इंजीनियर"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'BEL Senior Assistant Engineer last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          Advt No. {R.advtNo}, dated {formatDate(R.noticeDate!)} · read on its opening day, {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Written by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>{' '}
          from the{' '}
          <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className={A}>
            seven-page advertisement
          </a>{' '}
          and BEL&apos;s{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className={A}>
            application portal
          </a>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-2xl sm:text-3xl font-black leading-snug">
          {dayOf(R.end)}, {formatDate(R.end)}, 11:59 PM
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>
            The hour comes from BEL&apos;s jobapply.in page; the PDF itself stops at the date, and the payment through
            SBI Collect shares the same cut-off.
          </li>
          <li>
            {SEATS} posts in three post codes: {MAINLAND} for the mainland, {POST_CODES[1].posts} for Port Blair,{' '}
            {POST_CODES[2].posts} for Lakshadweep.
          </li>
          <li>
            Unreserved applicants must be 28 or younger, with a year of post-B.E. work, on{' '}
            {formatDate(R.eligibilityOn!)}.
          </li>
          <li>
            Ex-servicemen with a diploma and 15 years&apos; service have their own posted form, due at Jalahalli the
            same day.
          </li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="BEL Mil Com Sr. Asst. Engineer (FT)" />
      </div>

      <div className="max-w-3xl">
        <section id="two-adverts" className="mt-10 scroll-mt-6" aria-labelledby="two-adverts-title">
          <h2 id="two-adverts-title" className={H2}>
            Two Mil Com rows on bel-india.in end on 29-12-2026; only one takes an online form
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            BEL listed this drive directly under a second Senior Assistant Engineer (E-I) call for the same Military
            Communication SBU, marked &quot;(Ex-Servicemen)&quot;. The titles differ by that one word. The ex-servicemen
            row has no Apply link because its{' '}
            <a href={DOCS.esmAdvert} target="_blank" rel="noopener noreferrer" className={A}>
              advertisement
            </a>{' '}
            wants a printed form addressed to the DGM (HR), Mil Com &amp; NWCS SBU, Jalahalli Post, Bengaluru 560013,
            sent by Ordinary or Speed Post only.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>This advertisement, online</th>
                  <th className={TD}>Ex-servicemen, by post</th>
                </tr>
              </thead>
              <tbody>
                {TWO_ADVERTS.map((r) => (
                  <tr key={r.what} className="border-t border-gray-100">
                    <td className={TD}>
                      <span className="block text-xs font-semibold text-gray-500">{r.what}</span>
                      {r.online}
                    </td>
                    <td className={TD}>
                      <span className="block text-xs font-semibold text-gray-500 sm:invisible">{r.what}</span>
                      {r.paper}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            The previous Mil Com Senior Assistant Engineer call we found on BEL&apos;s site, from October 2025, was the
            ex-servicemen kind alone:{' '}
            <a href={DOCS.oct2025} target="_blank" rel="noopener noreferrer" className={A}>
              {OCT25.posts} posts, paper applications
            </a>
            , released {formatDate(OCT25.released)} and due {formatDate(OCT25.receipt)}, {OCT25_DAYS} days later. This
            December the graduate form gets {OPEN_DAYS} days, {formatDate(R.start)} to {formatDate(R.end)}.
          </p>
        </section>

        <section id="post-codes" className="mt-10 scroll-mt-6" aria-labelledby="post-codes-title">
          <h2 id="post-codes-title" className={H2}>
            IND01, PBL01, LKS01: the post code decides your test city
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Table 1.0 on page 1 splits the {SEATS} seats by where the engineer will be stationed, and each code has its
            own test and interview venue. Mainland applicants pick one of four written-test cities but all travel to
            Bengaluru for the interview; the island codes are examined where they will serve.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Code</th>
                  <th className={TD}>Test / interview</th>
                  <th className={TD}>Posted at</th>
                </tr>
              </thead>
              <tbody>
                {POST_CODES.map((p) => (
                  <tr key={p.code} className="border-t border-gray-100">
                    <td className={TD}>
                      <span className="font-semibold">{p.code}</span>
                      <span className="block text-xs text-gray-500">{p.posts} posts</span>
                    </td>
                    <td className={TD}>
                      {p.test}
                      <span className="block text-xs text-gray-500">interview: {p.interview}</span>
                    </td>
                    <td className={TD}>{p.posting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            The reservation column is one merged cell beside all three codes:{' '}
            {RESERVATION.map((r) => `${r.cat} ${r.n}`).join(', ')}. That adds to {SPLIT}, the combined total, so the
            advertisement does not say how the categories fall within IND01 alone. PwBD and ex-servicemen reservation
            follows Government guidelines, without figures. The job list in clause 4.0 includes sailing in naval ships
            for system operations, and clause 9.0 (d) expects extensive travel anywhere in India.
          </p>
        </section>

        <section id="cutoff" className="mt-10 scroll-mt-6" aria-labelledby="cutoff-title">
          <h2 id="cutoff-title" className={H2}>
            {formatDate(R.eligibilityOn!)} sets both the age ceiling and the experience clock
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Clause 9.0 (b) makes {formatDate(R.eligibilityOn!)} the reckoning date for maximum age and for
            post-qualification experience. {`That is ${CUT_GAP} days ahead of the portal’s cut-off.`} Experience is
            counted from the month after the month of your final degree examination, so nothing before then counts. To
            reach one full year by the cut-off, that counting has to begin no later than{' '}
            {formatDate(LATEST_EXPERIENCE_START)}: a final examination in November 2025 or earlier, then work in every
            month since.
          </p>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Clause 2.2 names the work BEL wants: testing and troubleshooting electronics hardware and software, test
            instruments, installation and commissioning, servicing equipment, software porting or programming, and
            testing PCBs and units. The marks bar is 55% for GEN, EWS and OBC (NCL), and a pass for SC, ST and PwBD.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement clause 2.1, page 1–2"
              reading="Clause 2.1 prints 28 for UR, then +3 for OBC (NCL), +5 for SC/ST and +10 for PwBD with at least 40% disability, added on top of the category relaxation per note (h). EWS gets no relaxation. Ex-servicemen relaxation is 'as per Government guidelines' with no figure, so the tool leaves it out."
            />
          </div>
        </section>

        <section id="portal-vs-pdf" className="mt-10 scroll-mt-6" aria-labelledby="portal-vs-pdf-title">
          <h2 id="portal-vs-pdf-title" className={H2}>
            Six points where BEL&apos;s jobapply.in pages contradict advertisement 383
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            The form at jobapply.in carries its own Schedule page, a Clarification page and a 12-page &quot;How to
            apply&quot; guide. Read against the PDF on {formatDate(R.checkedOn)}, they disagree with it here:
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className={TD}>Advertisement</th>
                  <th className={TD}>Portal page or guide</th>
                </tr>
              </thead>
              <tbody>
                {MISMATCHES.map((m) => (
                  <tr key={m.item} className="border-t border-gray-100">
                    <td className={TD}>
                      <span className="block text-xs font-semibold text-gray-500">{m.item}</span>
                      {m.advert}
                    </td>
                    <td className={TD}>{m.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              {`The Schedule page’s start date is ${PHANTOM_DAYS} days earlier than`} the advertisement&apos;s own date
              of issue; the advertisement&apos;s table puts the opening on 09.12.2026.
            </li>
            <li>
              An OBC (NCL) certificate dated on or after 1 December 2025 satisfies both versions; one from November 2025
              satisfies only the guide.
            </li>
            <li>
              No single EWS certificate fits both 2025-26 and 2026-27. The advertisement&apos;s own query line,
              hrmilcom@bel.co.in, is where BEL says advertisement questions go.
            </li>
            <li>The fee payable is Rs 472 in both; only the guide&apos;s base figure of 450 fails the arithmetic.</li>
          </ul>
        </section>

        <section id="fee" className="mt-10 scroll-mt-6" aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            Rs 472 through SBI Collect, and the receipt then goes back into the form
          </h2>
          <ol className="mt-3 space-y-2 text-gray-800 list-decimal pl-5 leading-relaxed">
            <li>
              In{' '}
              <a href={DOCS.sbiCollect} target="_blank" rel="noopener noreferrer" className={A}>
                SBI Collect
              </a>
              , choose PSU, then Bharat Electronics Limited, then the category &quot;Recruitment of Sr.Asst.Engineers
              (FT) for Mil.Com. SBU Bangalore Complex&quot; (clause 8.0, step 5).
            </li>
            <li>
              Copy the SBI Collect Reference No. into the application and upload the receipt. SC, ST, PwBD and
              ex-servicemen pay nothing but must still submit to get an Application No. (guide, page 8).
            </li>
            <li>
              The guide warns that nothing can be changed once you have paid, and clause 7.0 bars changes after
              submission.
            </li>
          </ol>
          <h3 className="mt-6 text-lg font-bold text-gray-900">Uploads clause 9.0 (o) makes compulsory</h3>
          <ul className="mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed">
            {UPLOADS.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            The guide caps photo and signature at 50 KB (JPG/JPEG) and each PDF document at 300 KB, and asks for a live
            webcam photo inside the form. Clause 9.0 (p) disqualifies an application with a missing enclosure even when
            the fee is paid.
          </p>
        </section>

        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After 29 December: an 85-mark test, then 15 marks of interview
          </h2>
          <div className="mt-4">
            <AtAGlance
              rows={[
                {
                  label: 'Shortlist',
                  value: 'Applications scrutinised, then a written test of 85 marks',
                  ref: 'cl. 5.0',
                },
                {
                  label: 'Interview',
                  value: '15 marks, for 1 in 5 of the written-test merit list, category-wise',
                  ref: 'cl. 5.0',
                },
                {
                  label: 'Pass marks',
                  value: '35% (GEN/OBC/EWS) or 30% (SC/ST/PwBD), in the test and interview separately',
                  ref: 'cl. 5.0',
                },
                {
                  label: 'Pay',
                  value: 'Rs 30,000–3%–1,20,000; BEL puts the CTC at about Rs 10 lakh',
                  ref: 'cl. 6.0',
                },
                {
                  label: 'Admit card',
                  value: 'Portal says “to be intimated later”; the advertisement says email and bel-india.in',
                  ref: 'Schedule page; cl. 9.0 h',
                },
                {
                  label: 'PSU/Govt staff',
                  value: 'No Objection Certificate at the interview, or no interview',
                  ref: 'cl. 9.0 c',
                },
              ]}
              source={
                <>
                  From{' '}
                  <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className={A}>
                    advertisement {R.advtNo}
                  </a>{' '}
                  and{' '}
                  <a href={DOCS.schedule} target="_blank" rel="noopener noreferrer" className={A}>
                    the portal&apos;s Schedule page
                  </a>
                  .
                </>
              }
            />
          </div>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            A changed BEL date would show up as one more PDF under row 2
          </h2>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 leading-relaxed">
            {formatDate(R.checkedOn)}, {CHECK_TIME}: the row shows the advertisement, the Apply and fee-payment links
            and four certificate formats, with &quot;Last Date to Apply: 29-12-2026&quot;. Nothing labelled addendum or
            corrigendum hangs under it yet.
          </div>
          <p className="mt-4 text-gray-800 leading-relaxed">
            Clause 9.0 (q) says any revision or time extension goes on BEL&apos;s careers section and not to the press.
            On the eight pages of BEL&apos;s Job Notifications list that day, two drives carried a PDF labelled as a
            last-date extension, each listed beside that drive&apos;s advertisement:
          </p>
          <ul className="mt-2 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed">
            <li>
              Senior Assistant Engineer (ex-servicemen) for Radar SBU and SC&amp;US SBU:{' '}
              <a href={DOCS.radarAdvert} target="_blank" rel="noopener noreferrer" className={A}>
                advertised {formatDate(RADAR.advert)}
              </a>{' '}
              with {formatDate(RADAR.close)} as the last date, then moved to {formatDate(RADAR.moved)} by a{' '}
              <a href={DOCS.radarExtension} target="_blank" rel="noopener noreferrer" className={A}>
                &quot;Notice of extension of last date&quot;
              </a>
              , {RADAR_GAIN} more days.
            </li>
            <li>
              Project Officer (Finance), Delhi: an{' '}
              <a href={DOCS.delhiAddendum} target="_blank" rel="noopener noreferrer" className={A}>
                addendum of {formatDate(DELHI.addendum)}
              </a>{' '}
              moved the online deadline to {formatDate(DELHI.moved)}.
            </li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            These are past BEL drives, not a sign that this one will move. If it does, the jobapply.in landing
            page&apos;s red line (screenshot 2 below) should change with it.
          </p>

          <Figure
            src="/images/how-to-check/bel-milcom-sae-ft-2026-careers-rows.jpg"
            w={792}
            h={720}
            alt="BEL Job Notifications page with the ex-servicemen Mil Com row (1) above this drive's row (2), its 'Click below link to Apply' (3) and 'Last Date to Apply: 29-12-2026' (4)"
          >
            Screenshot 1, bel-india.in/job-notifications, {formatDate(R.checkedOn)}: (1) the ex-servicemen row, whose
            third link is a paper application form; (2) this drive&apos;s title; (3) &quot;Click below link to
            Apply&quot;, which opens jobapply.in; (4) the date shown for this row. An extension PDF would sit among this
            row&apos;s grey link boxes.
          </Figure>
          <Figure
            src="/images/how-to-check/bel-milcom-sae-ft-2026-portal-last-date.jpg"
            w={622}
            h={290}
            alt="jobapply.in/bel2026milcomsae after the Apply button: post applied for (1) and the red 'Last date for Applying Online: 29-Dec-2026 23:59' (2)"
          >
            Screenshot 2, reached by pressing &quot;Click here to Apply for Sr.Asst.Engineer(FT) E-I Grade on Fixed
            Tenure&quot; on the portal: (1) the post line; (2) the only place the 23:59 appears outside the Schedule
            page.
          </Figure>
          <Figure
            src="/images/how-to-check/bel-milcom-sae-ft-2026-schedule-page.jpg"
            w={722}
            h={240}
            alt="jobapply.in Schedule of Selection: commencement 25-Nov-2026 (1) and last date 29-Dec-2026 23:59 PM for form and payment (2)"
          >
            Screenshot 3, the portal&apos;s Schedule of Selection link: (1) the 25-Nov-2026 start that contradicts the
            advertisement; (2) form and payment both ending 29-Dec-2026 23:59.
          </Figure>

          <h3 className="mt-6 text-lg font-bold text-gray-900">What we changed on this page, and when</h3>
          <ul className="mt-2 space-y-2 text-sm text-gray-700">
            {R.changes.map((c) => (
              <li key={c.date + c.text.slice(0, 12)}>
                <span className="font-semibold">{formatDate(c.date)}:</span> {c.text}
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Fare, eligibility and timing points settled by the advertisement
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

        <RelatedLastDates excludeId={ID} />

        <PageTrail
          organisation={R.organisation}
          formHost="jobapply.in"
          sources={[
            { label: `Advertisement ${R.advtNo} (7 pages)`, href: DOCS.advert },
            {
              label: 'Ex-servicemen Mil Com advertisement, same last date',
              href: DOCS.esmAdvert,
            },
            { label: 'BEL Job Notifications', href: DOCS.careers },
            { label: 'jobapply.in Apply page', href: DOCS.portal },
            { label: 'jobapply.in Schedule of Selection', href: DOCS.schedule },
            {
              label: 'jobapply.in Clarification page',
              href: DOCS.clarification,
            },
            {
              label: 'Portal guide “How to apply” (12 pages)',
              href: DOCS.guide,
            },
            {
              label: 'Radar SBU ex-servicemen extension notice, 2026',
              href: DOCS.radarExtension,
            },
            {
              label: 'Delhi Project Officer (Finance) addendum, 30.06.2026',
              href: DOCS.delhiAddendum,
            },
            {
              label: 'Mil Com ex-servicemen advertisement, October 2025',
              href: DOCS.oct2025,
            },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
