// ITAT Member (Judicial 10, Accountant 11), Department of Legal Affairs circular of 27 Nov 2026. The online form on
// limbs.gov.in/ITAT closes on Sunday 27 Dec 2026 with no hour printed; serving officers get two more weeks for their
// proper-channel papers; the circular reached itat.gov.in only on 8 Dec; the itat.gov.in and limbs.gov.in copies
// differ; salary Rs 2.25 lakh under the 2026 rules. Written in plain, short sentences.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { BUNDLE, DECLARATION, DOCS, FAQ, ROUTES } from './content';

const ID = 'itat-member-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '3:13 PM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const SEATS = ROUTES.reduce((a, r) => a + r.seats, 0);
const OFFICER_END = addDays(R.end, 14);
const UPLOADED = '2026-12-08';
const LATE_UPLOAD = daysBetween(R.noticeDate!, UPLOADED);
const LEFT_AFTER_UPLOAD = daysBetween(UPLOADED, R.end);

const H1 = `ITAT Member Recruitment 2026 Last Date: Online by 27 December, Officers' Papers by 10 January`;
const TITLE = `ITAT Member Recruitment Last Date 2026: 27 Dec (Sunday) – ${SEATS} Judicial and Accountant Member Posts`;
const DESCRIPTION = `The ITAT Member recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}, on limbs.gov.in/ITAT. Serving officers get till ${formatDate(OFFICER_END)} for papers sent through their office. ${SEATS} posts: 10 Judicial, 11 Accountant; salary Rs 2.25 lakh a month. Simple guide.`;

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

function Snap({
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

export default function ItatMemberLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ITAT Member Recruitment Last Date 2026: Countdown to 27 Dec and the Officers’ 10 Jan Date',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 27 December 2026, the ITAT Member recruitment last date on limbs.gov.in/ITAT',
      'The extra two weeks, to 10 January 2027, for serving officers’ proper-channel papers',
      'Who qualifies as Judicial or Accountant Member, in plain words',
      'What the proper-channel bundle must contain and what the declaration commits you to',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Income Tax Appellate Tribunal|ITAT|Member (Judicial)|Member (Accountant)|Judicial Member|Accountant Member|आयकर अपीलीय अधिकरण सदस्य"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'ITAT Member recruitment last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          Circular No. {R.advtNo}, dated {formatDate(R.noticeDate!)} · looked at {formatDate(R.checkedOn)}, {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Prepared by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>{' '}
          using the{' '}
          <a href={DOCS.circular} target="_blank" rel="noopener noreferrer" className={A}>
            vacancy circular
          </a>{' '}
          and the{' '}
          <a href={DOCS.portal} target="_blank" rel="noopener noreferrer" className={A}>
            ITAT online portal
          </a>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">ITAT Member recruitment last date</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>
            This is the last day for the online form on limbs.gov.in/ITAT. It falls on a Sunday, and no time is given.
          </li>
          <li>
            Judges, government officers and serving Members get until {formatDate(OFFICER_END)} for papers their office
            sends. They must still apply online by 27 Dec.
          </li>
          <li>{SEATS} posts: 10 Judicial Members and 11 Accountant Members.</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="ITAT Member (Judicial / Accountant)" />
      </div>

      <div className="max-w-3xl">
        <section id="what" className="mt-10 scroll-mt-6" aria-labelledby="what-title">
          <h2 id="what-title" className={H2}>
            What an ITAT Member does, and who is hiring
          </h2>
          <p className={P}>
            The Income Tax Appellate Tribunal (ITAT) works like a court, but only for tax fights. If you think the tax
            office got your tax wrong, you can appeal here. Its main office is in Mumbai, and it sits in many cities. A
            Member can be sent to any of them. The ITAT Member recruitment last date this time is 27 December 2026.
          </p>
          <p className={P}>
            The Department of Legal Affairs in the Law Ministry runs this hiring, not the tribunal. A
            Search-cum-Selection Committee reads the forms. It calls some people for a talk, called a personal
            interaction. Then it picks people based on their qualifications, experience and that talk (paragraph 4).
          </p>
          <p className={P}>
            Under rule 31 of the 2026 Tribunal rules, a Member is paid Rs 2,25,000 a month. Any pension from earlier
            service is taken off this amount. Members may also get government housing or up to Rs 1,25,000 a month for
            rent (rule 32).
          </p>
        </section>

        <section id="who" className="mt-10 scroll-mt-6" aria-labelledby="who-title">
          <h2 id="who-title" className={H2}>
            Three ways to be a Judicial Member, two ways to be an Accountant Member
          </h2>
          {ROUTES.map((r) => (
            <div key={r.post} className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">
                {r.post} · {r.seats} posts
              </p>
              <p className="mt-1 text-sm text-gray-600">You must be, or have been, one of these:</p>
              <ul className="mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed">
                {r.ways.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className={P}>
            The circular gives no age limit and no reserved seats. Are you a serving judge or government officer? Then
            rule 28 says you must resign or retire from that service before you join.
          </p>
        </section>

        <section id="two-dates" className="mt-10 scroll-mt-6" aria-labelledby="two-dates-title">
          <h2 id="two-dates-title" className={H2}>
            ITAT Member recruitment last date for officers: a second date, 10 January 2027
          </h2>
          <p className={P}>
            Paragraph 5(a) says everyone must apply online by 27.12.2026. Paragraph 5(b) gives one more task to people
            who already work for the government or as judges. Their office must also send a bundle of papers through the
            &quot;proper channel&quot;, which means through their own department. The circular allows one month from its
            date for this. Serving Members, judges and government staff who have already applied online get two more
            weeks.
          </p>
          <p
            className={P}
          >{`By our count, two weeks after 27 December, the papers through the office are due by ${formatDate(OFFICER_END)}. The bundle has:`}</p>
          <ul className="mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed">
            {BUNDLE.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className={P}>
            Annexures II and III go in after you submit. The portal FAQ says to add them on your dashboard, under
            &quot;Employer Annexures&quot;. Paragraph 8 warns that forms still missing these papers after the due date
            will be ignored.
          </p>
        </section>

        <section id="declaration" className="mt-10 scroll-mt-6" aria-labelledby="declaration-title">
          <h2 id="declaration-title" className={H2}>
            Read the Annexure I promises before you press Final Submit
          </h2>
          <p className={P}>
            The portal says a submitted form cannot be edited. The declaration at the end of Annexure I also binds you
            to these points:
          </p>
          <ul className="mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed">
            {DECLARATION.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className={P}>
            The form also asks for short write-ups. One is about 200 words on any judging work you have done. Five more,
            of about 200 words each, describe your biggest wins. Not a judge or officer? Then show proof of your work,
            such as your advocate or CA number. You must also give your yearly income and your latest income-tax return
            (ITR).
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Two websites show the ITAT Member recruitment last date; check both
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: itat.gov.in's Recruitment News lists this circular with "Last date for submission of application is 27.12.2026", uploaded 08-Dec-2026. The limbs.gov.in/ITAT banner says the same date for both Vice-President and Member.`}
          </div>
          <p className={P}>
            {`The circular is dated ${formatDate(R.noticeDate!)}, but itat.gov.in shows it as uploaded on ${formatDate(UPLOADED)}, ${LATE_UPLOAD} days later. Anyone who found it there had ${LEFT_AFTER_UPLOAD} days left.`}
          </p>
          <p className={P}>
            The two copies are not the same file. itat.gov.in has a 7-page scan with Annexures I–III at the back (they
            come from pages 26 to 30 of a Gazette). limbs.gov.in splits it in two: a 2-page circular and a PDF of the
            annexures. If the ITAT Member recruitment last date ever moves, look first at the portal banner and the
            Recruitment News list. This circular does not say where a corrigendum would go.
          </p>

          <Snap
            src="/images/how-to-check/itat-member-2026-recruitment-news.jpg"
            w={754}
            h={409}
            alt="itat.gov.in Recruitment News: Vice President circular (1), Member (Judicial / Accountant) circular with last date 27.12.2026 (2), uploaded 08-Dec-2026 (3)"
          >
            Picture 1, itat.gov.in/page/recruitment_news on {formatDate(R.checkedOn)}: (1) the Vice-President circular,
            which has the same date; (2) the Member circular and its last date; (3) the upload date, 08-Dec-2026.
          </Snap>
          <Snap
            src="/images/how-to-check/itat-member-2026-limbs-portal.jpg"
            w={800}
            h={352}
            alt="limbs.gov.in/ITAT portal: banner 'The last date for receipt of applications is 27th December, 2026' (1) and the Member registration button (2)"
          >
            Picture 2, limbs.gov.in/ITAT: (1) the moving banner with the 27th December date; (2) the &quot;Member&quot;
            button where you register.
          </Snap>
          <Snap
            src="/images/how-to-check/itat-member-2026-circular-para5.jpg"
            w={737}
            h={492}
            alt="Circular page 2, paragraph 5(a) online by 27.12.2026 (1) and the two weeks additional time for proper-channel applications (2)"
          >
            Picture 3, page 2 of the circular: (1) the online date for everyone; (2) the two extra weeks for officers.
          </Snap>

          <h3 className="mt-6 text-lg font-bold text-gray-900">When we looked</h3>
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
            Fee, travel costs, a wrong post and the officers&apos; date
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
          formHost="limbs.gov.in (Department of Legal Affairs)"
          sources={[
            { label: 'Vacancy circular with Annexures I–III (itat.gov.in, 7 pages)', href: DOCS.circular },
            { label: 'ITAT Recruitment News', href: DOCS.news },
            { label: 'ITAT online portal (limbs.gov.in/ITAT)', href: DOCS.portal },
            { label: 'Vacancy circular, portal copy (2 pages)', href: DOCS.portalCircular },
            { label: 'Annexures I, II and III (portal)', href: DOCS.annexures },
            { label: 'Short advertisement for newspapers', href: DOCS.shortAd },
            { label: 'National Tribunals Commission rules, 2026', href: DOCS.rules },
            { label: 'Tribunal Reforms Act, 2026', href: DOCS.act },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
