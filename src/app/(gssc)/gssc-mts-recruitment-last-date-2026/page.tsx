// GSSC Advertisement No. 5 of 2026: Multi-Tasking Staff (507) and 25 other Group 'C' posts, 676 seats in all.
// Last date 04/01/2027, no hour printed; the same day is the cut-off for age, qualification, experience and papers.
// Facts from the 44-page advert and brief advert of 14/12/2026, cbes.goa.gov.in and GSSC's list, read 19 Dec 2026.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, FAQ, FEE, POSTS, WINDOWS } from './content';

const ID = 'gssc-advt5-group-c-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '2:46 PM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const OPEN_DAYS = daysBetween(R.start, R.end);
const TOTAL = POSTS.reduce((a, p) => a + p.seats, 0);
const LEVEL1 = POSTS.filter((p) => p.level === 1).reduce((a, p) => a + p.seats, 0);
const LEVEL2 = TOTAL - LEVEL1;
const MTS = POSTS.find((p) => p.n === 12)!.seats;
const HOO_BY = addDays(R.end, 30);

const H1 = 'GSSC MTS Recruitment Last Date: Monday 4 January 2027, Which Is Also Your Age Day';
const TITLE = 'GSSC MTS Recruitment Last Date 2026: 4 Jan 2027 for 507 MTS and 25 More Posts';
const DESCRIPTION = `The GSSC MTS recruitment last date under Advertisement No. 5 of 2026 is ${weekday(R.end)}, ${formatDate(R.end)}, with no closing hour. Age, experience and papers are judged that same day. ${TOTAL} Group C seats, one fee per post.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1200px] mx-auto px-4 sm:px-8';
const CARD = 'scroll-mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12 sm:py-8';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const H3 = 'mt-6 text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed';
const UL = 'mt-3 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed';
const TH = 'p-3 border-b bg-gray-50 text-left font-semibold text-gray-700';
const TD = 'p-3 border-b border-gray-100 align-top text-gray-800';

const AGE_POSTS = [
  {
    name: 'All 26 posts',
    min: 0,
    // "Not exceeding 45 years"; para (8): +5 SC/ST, +3 OBC, +10 PwD, +15 PwD SC/ST, +13 PwD OBC, capped at 56.
    max: { UR: 45, EWS: 45, OBC: 48, SC: 50, ST: 50, 'PwBD-UR': 55, 'PwBD-OBC': 56, 'PwBD-SC/ST': 56 },
  },
];

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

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

export default function GsscMtsLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'GSSC MTS Recruitment Last Date 2026: countdown to 4 January 2027 and an age check for the same day',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to the end of 4 January 2027, the last date of GSSC Advertisement No. 5 of 2026',
      'Age check on 4 January 2027 with the advert’s relaxations and the 56-year cap',
      'All 26 posts with seats and pay level',
      'How long every GSSC advert of 2025–2026 stayed open, and what notices followed',
    ],
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Goa Staff Selection Commission|GSSC|Goa|Multi-Tasking Staff|Multi Tasking Staff|MTS|गोंय कर्मचारी निवड आयोग"
      className="pb-12"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <div className="border-b border-gray-200 bg-white">
        <div className={WRAP}>
          <Breadcrumb
            items={[
              { name: 'Home', url: '/' },
              { name: 'GSSC MTS recruitment last date', url: PATH },
            ]}
          />
        </div>
      </div>

      <header className="bg-gradient-to-br from-blue-600 to-blue-900 py-12 text-white sm:py-16">
        <div className={`${WRAP} text-center`}>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{H1}</h1>
          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-blue-50">
            {`Goa Staff Selection Commission (GSSC) Advertisement No. 5 of 2026 fills ${TOTAL} Group C seats, ${MTS} of them Multi-Tasking Staff. The GSSC MTS recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}. The advert names no hour for closing. Your age, experience and papers are judged on that same day.`}
          </p>
          <p className="mt-6">
            <a
              href="#dates"
              className="inline-flex min-h-[48px] items-center rounded-full bg-orange-500 px-7 text-base font-medium text-white hover:bg-orange-600"
            >
              Dates and the 21-day window ↓
            </a>
          </p>
          <p className="mx-auto mt-6 max-w-[820px] text-sm text-blue-100">
            {`Sources opened on ${formatDate(R.checkedOn)}, from ${CHECK_TIME}: the `}
            <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className="text-white underline">
              44-page advert
            </a>
            {' and the '}
            <a href={DOCS.portalList} target="_blank" rel="noopener noreferrer" className="text-white underline">
              cbes.goa.gov.in
            </a>
            {' post pages. Page by '}
            <Link href={MAINTAINER_URL} className="text-white underline">
              {MAINTAINER}
            </Link>
            .
          </p>
        </div>
      </header>

      <div className={`${WRAP} mt-8 space-y-8`}>
        <section id="dates" className={CARD} aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            GSSC MTS recruitment last date and the other dates in Advertisement No. 5
          </h2>
          <p className={P}>
            The advert itself prints only one date: the last one. The start date comes from the post pages on the online
            portal.
          </p>
          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-[17rem_1fr] gap-x-4 gap-y-2 rounded-xl border border-gray-200 bg-white p-4 text-gray-800">
            <dt className="text-gray-600">Advert dated and uploaded</dt>
            <dd>{`${weekday(R.noticeDate!)}, ${formatDate(R.noticeDate!)}`}</dd>
            <dt className="text-gray-600">Start Date of Application (portal)</dt>
            <dd>{formatDate(R.start)}</dd>
            <dt className="text-gray-600">Last date to apply and pay</dt>
            <dd>
              <strong>{`${weekday(R.end)}, ${formatDate(R.end)}`}</strong> (no hour printed)
            </dd>
            <dt className="text-gray-600">Age and eligibility judged on</dt>
            <dd>
              <strong>{formatDate(R.eligibilityOn!)}</strong>, the same day (para 9)
            </dd>
            <dt className="text-gray-600">Government staff: Head of Office may object until</dt>
            <dd>{`${formatDate(HOO_BY)}, 30 days after closing (Instructions, 6A)`}</dd>
            <dt className="text-gray-600">Exam date</dt>
            <dd>Not given. GSSC will post it online and in a local daily (para 10).</dd>
          </dl>
          <p className={P}>
            {`That makes a ${OPEN_DAYS}-day window, from Monday to Monday. The chart below shows it beside every GSSC advert of 2025 and 2026.`}
          </p>
          <Figure
            src="/images/how-to-check/gssc-advert-windows-2025-2026.png"
            w={960}
            h={560}
            alt="Bar chart of how long each GSSC advert stayed open in 2025 and 2026: most for 21 days, No. 3 of 2025 for 26 days, No. 4 of 2026 withdrawn on 9 October, and Advertisement No. 5 open 21 days from 14 December 2026 to 4 January 2027"
          >
            Seven of the nine adverts stayed open exactly 21 days. Advertisement No. 4 of 2026 was withdrawn before its
            date.
          </Figure>
        </section>

        <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
          <LastDateCountdown
            recruitmentId={ID}
            label="GSSC Advertisement No. 5 of 2026"
            heading="GSSC MTS Last Date Countdown: Days Left to Apply Before 4 January 2027"
          />
        </div>

        <nav
          aria-label="GSSC Advertisement 5 sections"
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-12"
        >
          <p className="text-sm text-gray-600">Jump to</p>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-sm">
            {[
              ['age-day', 'Age and papers on 4 January'],
              ['posts', 'The 26 posts'],
              ['fee', 'One fee per post'],
              ['record', 'GSSC’s record of changes'],
              ['after', 'Tests after 4 January'],
              ['check', 'Check the date yourself'],
              ['faq', 'Questions'],
            ].map(([id, t]) => (
              <li key={id}>
                <a href={`#${id}`} className={A}>
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="age-day" className={CARD} aria-labelledby="age-day-title">
          <h2 id="age-day-title" className={H2}>
            Why 4 January 2027 is your age day as well as your last day
          </h2>
          <p className={P}>
            Para 9 of the advert sets one cut-off date for everything: the last date of application. So the GSSC MTS
            recruitment last date is also the day your age is counted. Your qualification, experience and every
            certificate are judged on it too.
          </p>
          <ul className={UL}>
            <li>
              Age: “not exceeding 45 years” for all 26 posts. As General, you must not have turned 46 by 4 January 2027.
            </li>
            <li>
              Relaxation (para 8): 5 years for SC and ST, 3 for OBC and 10 for PwD. PwD from SC or ST get 15, and PwD
              from OBC get 13. Nobody may go past 56.
            </li>
            <li>
              Experience: MTS, Milkman, Mess Servant and nine other Level 1 posts need one year of work. For an
              apprentice, “one year” means at least 335 days. Count those days up to 4 January.
            </li>
            <li>
              Papers to hold by then (para 7): a 15-year residence certificate from Goa, Employment Exchange
              registration, and any category proof you claim: SC, ST or OBC caste paper, EWS, PwD or ex-servicemen.
            </li>
            <li>No valid OBC certificate, or creamy layer? Apply as UR (para 7).</li>
            <li>
              PwD candidates are excused from the experience rule, under a Personnel order of 08/09/2026 (para 4).
            </li>
          </ul>
          <div className="mt-5">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advert, para 8 and the age line under each post"
              reading="“Not exceeding 45 years” is read as 45 completed years. PwD from OBC (45 + 13) and from SC or ST (45 + 15) are held to 56, the cap in para 8."
              note="Government servants and contract staff can get up to 5 more years under Goa’s orders; this check leaves that out."
            />
          </div>
        </section>

        <section id="posts" className={CARD} aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {`${POSTS.length} posts, ${TOTAL} seats, all for Class 10 pass`}
          </h2>
          <p className={P}>
            {`Every post needs the SSC (Class 10) exam or a relevant ITI course, plus Konkani. Level 2 posts (Sl. 1–11) have ${LEVEL2} seats. Level 1 posts (Sl. 12–26) have ${LEVEL1}. Multi-Tasking Staff alone has ${MTS}, spread over 47 departments.`}
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="sr-only">Posts in GSSC Advertisement No. 5 of 2026</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Sl. and post
                  </th>
                  <th scope="col" className={`${TH} text-right`}>
                    Seats
                  </th>
                  <th scope="col" className={`${TH} text-right`}>
                    Level
                  </th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) => (
                  <tr key={p.n}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      <span className="font-semibold">{`${p.n}. ${p.post}`}</span>
                      {p.where && <span className="block text-xs text-gray-500">{p.where}</span>}
                    </th>
                    <td className={`${TD} text-right`}>{p.seats}</td>
                    <td className={`${TD} text-right`}>{p.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>
              MTS seats by category: UR 273, ST 61, SC 11, OBC 122, EWS 40. Inside them, 31 are for PwD, 19 for
              ex-servicemen and 5 for sportspersons (brief advert, item 12).
            </li>
            <li>
              Two names repeat. Assistant Cook is Sl. 11 (Lok Bhavan, Level 2) and Sl. 26 (Women and Child Development,
              Level 1). Library Attendant is Sl. 16 and Sl. 20. The portal tells them apart by the department in
              brackets.
            </li>
            <li>
              Seats are “tentative”. They may rise or fall under Goa’s Contractual Employees Regularization Rules, 2026
              (para 14).
            </li>
            <li>Goa Sadan seats (LVD and MTS) mean working in New Delhi for your whole service (Note B).</li>
          </ul>
        </section>

        <section id="fee" className={CARD} aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            Each post is a separate form and a separate fee
          </h2>
          <p className={P}>
            GSSC’s Instructions to Candidates (1c) ask for a separate form for each post. The advert (para 5) charges
            the fee “per candidate for the post”. So three posts mean three forms and three fees, all paid by 4 January,
            the GSSC MTS recruitment last date.
          </p>
          <div className="mt-4 max-w-md overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="p-3 text-left text-sm text-gray-600">
                Fee for each post, Level 1 to 3 (para 5)
              </caption>
              <tbody>
                {FEE.map(([c, f]) => (
                  <tr key={c}>
                    <th scope="row" className={`${TD} text-left font-semibold`}>
                      {c}
                    </th>
                    <td className={TD}>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className={UL}>
            <li>
              Pay online only: net banking, debit card, credit card or UPI (para 6). Card charges apply to credit cards.
            </li>
            <li>Once the fee is paid, the form is final. No edits are allowed after that (Instructions, 3a).</li>
            <li>Forgot something? GSSC says to apply again before the due date. That means another fee.</li>
            <li>
              You sit one batch of CBT-I for all your posts. If you sit two batches, only your first score counts (para
              4.1).
            </li>
          </ul>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            <strong>PwD fee: Nil, not Rs 50.</strong> The Instructions PDF (updated 28/04/25) still lists Rs 50 for PwD.
            GSSC’s adverts switched to Nil from <Out href={DOCS.advt3of2026}>No. 3 of 2026</Out>;{' '}
            <Out href={DOCS.advt2of2026}>No. 2 of 2026</Out> still charged Rs 50. This advert says Nil.
          </p>
        </section>

        <section id="record" className={CARD} aria-labelledby="record-title">
          <h2 id="record-title" className={H2}>
            What GSSC changed in its last four adverts, and when
          </h2>
          <p className={P}>
            The GSSC list goes back to December 2023 and holds 22 files. Not one is an extension. The GSSC MTS last date
            has no earlier MTS advert to compare with on that list, but GSSC’s other adverts show a steady pattern.
            Changes came as separate notices, a few days after the advert:
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <caption className="sr-only">Notices GSSC issued after its recent adverts</caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    Advert
                  </th>
                  <th scope="col" className={TH}>
                    What followed
                  </th>
                </tr>
              </thead>
              <tbody>
                {WINDOWS.map((w) => (
                  <tr key={w.advt}>
                    <th scope="row" className={`${TD} text-left font-normal`}>
                      <a href={w.href} target="_blank" rel="noopener noreferrer" className={`${A} font-semibold`}>
                        {w.advt}
                      </a>
                      <span className="block text-xs text-gray-500">{`${formatDate(w.dated)} → ${formatDate(w.last)}`}</span>
                    </th>
                    <td className={TD}>{w.later}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            The withdrawal is the one to remember. Advertisement No. 4 of 2026 promised a detailed advert by 9 October.
            On 9 October a one-line <Out href={DOCS.advt4Notice}>notice</Out> withdrew it, 21 days before its last date.
            Nothing so far points the same way for No. 5; it is only GSSC’s record.
          </p>
        </section>

        <section id="after" className={CARD} aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After 4 January: two computer tests, Konkani marks and a typing test
          </h2>
          <ul className={UL}>
            <li>
              CBT-I and CBT-II: 60 marks each, 75 minutes, no negative marks. CBT-I only screens; merit comes from
              CBT-II.
            </li>
            <li>
              Konkani in CBT-I: you need at least 4 of its 10 marks, or your paper is not marked further (para 3.3).
            </li>
            <li>Pass marks: 45% for UR, 40% for OBC, 35% for SC, ST and PwD.</li>
            <li>For MTS, 2.5 times the seats in each category go on to CBT-II (para 5.1).</li>
            <li>Then a Computer Proficiency Test: type in MS Word and make a table. You need 12.5 of 25.</li>
            <li>Ties go to the older candidate (para 3.6).</li>
          </ul>
        </section>

        <section id="check" className={CARD} aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Check 4 January on GSSC’s list and on the portal
          </h2>
          <p className="mt-3 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            {`On ${formatDate(R.checkedOn)}, from ${CHECK_TIME}: no notice for Advertisement No. 5 yet. All 26 post pages on cbes.goa.gov.in gave 14-12-2026 to 04-01-2027.`}
          </p>
          <p className={P}>
            GSSC puts any addendum, corrigendum or withdrawal on its Advertisements list as a new row. It sits just
            above the advert it changes. Look there first, then on the post page.
          </p>
          <Figure
            src="/images/how-to-check/gssc-advt5-2026-advertisements-list.jpg"
            w={968}
            h={494}
            alt="GSSC Advertisements list with three rows marked: 1 Advertisement No. 5 of Year 2026 dated 14.12.2026, 2 Brief Advertisement No. 5 of Year 2026 dated 14.12.2026, 3 Notice with respect to Advertisement No. 4 of Year 2026"
          >
            {`GSSC’s Advertisements list, ${formatDate(R.checkedOn)}. 1: the 44-page advert. 2: the 2-page brief advert. 3: the notice that withdrew No. 4, the kind of row a change to No. 5 would get.`}
          </Figure>
          <Figure
            src="/images/how-to-check/gssc-advt5-2026-portal-dates.jpg"
            w={794}
            h={654}
            alt="cbes.goa.gov.in Advertisement Details page with 1 Advertisement 05 of 2026, 2 Post Name Sailor, MaxAge 45, Scale of Pay Level 2, 3 Start Date of Application 14-12-2026 and 4 Last Date of Application 04-01-2027 marked"
          >
            {`The Sailor post page on cbes.goa.gov.in, ${formatDate(R.checkedOn)}. 1: Advertisement 05 of 2026. 2: post, age limit and pay level. 3: start date. 4: last date.`}
          </Figure>
          <p className={P}>
            Do not mix it up with Advertisement No. 6 (Food Safety Officer, Veterinary Assistant). It runs one day
            longer, to 5 January 2027. Its <Out href={DOCS.advt6Brief}>brief advert</Out> even prints the year wrong, as
            2026.
          </p>
          <h3 className={H3}>Check log</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Questions this advert answers
          </h2>
          <div className="mt-4 space-y-2">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-800 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <PageTrail
          organisation="Goa Staff Selection Commission"
          formHost="cbes.goa.gov.in"
          sources={[
            { label: 'Advertisement No. 5 of 2026, dated 14/12/2026 (44 pages)', href: DOCS.advert },
            { label: 'Brief Advertisement No. 5 of 2026', href: DOCS.brief },
            { label: 'GSSC Advertisements list', href: DOCS.list },
            { label: 'Online Recruitment System: Advertisement Details', href: DOCS.portalList },
            { label: 'GSSC Instructions to Candidates (updated 28/04/25)', href: DOCS.instructions },
            { label: 'Notice withdrawing Advertisement No. 4 of 2026', href: DOCS.advt4Notice },
            { label: 'Advertisement No. 6 of 2026', href: DOCS.advt6 },
          ]}
          updates={[
            {
              date: R.checkedOn,
              text: 'Page published after reading the advert, the portal and GSSC’s earlier notices.',
            },
          ]}
        />
      </div>
    </article>
  );
}
