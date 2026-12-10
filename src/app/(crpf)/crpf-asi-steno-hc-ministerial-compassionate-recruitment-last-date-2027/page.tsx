// CRPF special recruitment drive, ASI (Stenographer) 4 and HC (Ministerial) 26 on compassionate ground, notice of
// 03/12/2026. Paper form to the unit where the employee last served, received by Thursday 07/01/2027. Age 18–25 on
// the day you apply (relaxable to 38, widow 40). In 2024 a corrigendum pulled the HC (Min) drive's test dates in
// before its own closing date. Plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, DRIVE_2024, FAQ, PHYSICAL, POSTS, ROUTE, WHO, WRITTEN } from './content';

const ID = 'crpf-asi-steno-hcmin-compassionate-2027';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '2:24 PM IST';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = POSTS.reduce((a, p) => a + p.seats, 0);
const WINDOW = daysBetween(R.start, R.end);
const OLD_WINDOW = daysBetween(DRIVE_2024.notice, DRIVE_2024.close);
const CORR_AFTER = daysBetween(DRIVE_2024.notice, DRIVE_2024.corrigendum);
const EARLY = daysBetween(DRIVE_2024.report, DRIVE_2024.close);
const LIST_AFTER = daysBetween(DRIVE_2024.notice, DRIVE_2024.list);
const HC_NOW = POSTS.find((p) => p.name.startsWith('Head'))!.seats;

const H1 = 'CRPF ASI Steno and HC Ministerial Recruitment Last Date 2027: 7 January, for Families of CRPF Staff';
const TITLE = `CRPF ASI Steno & HC Ministerial Compassionate Recruitment Last Date 2027: 7 Jan – ${TOTAL} Posts, Offline`;
const DESCRIPTION = `The CRPF compassionate recruitment last date for ASI (Stenographer) and HC (Ministerial) is ${weekday(R.end)}, ${formatDate(R.end)}. Only for dependants of CRPF staff. Paper form to the employee's last unit. ${TOTAL} posts, 12th pass, age 18 to 25 with relaxation. Plain guide.`;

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

export default function CrpfAsiStenoHcMinCompassionateLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'CRPF ASI Steno and HC Ministerial Last Date 2027: Countdown to 7 January',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 7 January 2027, the CRPF compassionate recruitment last date for ASI (Steno) and HC (Ministerial)',
      'Who counts as a dependant, and where the paper form goes',
      'Skill, physical and written tests for each post, in plain words',
      'How the 2024 HC (Ministerial) compassionate drive moved its dates',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Central Reserve Police Force|CRPF|Assistant Sub Inspector (Stenographer)|Assistant Sub-Inspector (Stenographer)|ASI (Steno)|ASI Steno|Head Constable (Ministerial)|HC (Ministerial)|HC Ministerial|HC (Min)|केन्द्रीय रिजर्व पुलिस बल सहायक उप निरीक्षक (आशुलिपिक) और हेड कांस्टेबल (मंत्रालयिक) अनुकंपा"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'CRPF ASI Steno and HC Ministerial last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          Notice signed by DIG (Recruitment) on {formatDate(R.noticeDate!)} · rect.crpf.gov.in opened{' '}
          {formatDate(R.checkedOn)}, {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>{' '}
          read the{' '}
          <a href={DOCS.notice} target="_blank" rel="noopener noreferrer" className={A}>
            11-page CRPF notice
          </a>{' '}
          and the 2024 drive on the{' '}
          <a href={DOCS.archived} target="_blank" rel="noopener noreferrer" className={A}>
            Archived page
          </a>{' '}
          to put this together.
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">The unit must receive your form by</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>Only for family members of CRPF staff who died, went missing, or left on medical grounds before 55.</li>
          <li>Paper form only, by registered post, speed post or by hand. No hour is given.</li>
          <li>{`${TOTAL} posts: ${POSTS.map((p) => `${p.seats} ${p.name}`).join(', ')}.`}</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="CRPF ASI (Steno) / HC (Ministerial), compassionate" />
      </div>

      <div className="max-w-3xl">
        <section id="who" className="mt-10 scroll-mt-6" aria-labelledby="who-title">
          <h2 id="who-title" className={H2}>
            This CRPF compassionate recruitment is for one group of families
          </h2>
          <p className={P}>
            &quot;Compassionate&quot; means the job is offered to help a family that lost its CRPF earner's income. Para
            1 lists four cases: killed in action, died while in service, sent home on medical grounds before age 55, or
            missing while in service.
          </p>
          <p className={P}>
            {`The CRPF compassionate recruitment last date for this drive is ${formatDate(R.end)}. Forms can be given from ${formatDate(R.start)}, so the window is ${WINDOW} days. These dependants can apply (para 4.2):`}
          </p>
          <ul className={UL}>
            {WHO.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <p className={P}>
            A widow who has married again cannot apply (para 4.3). The other dependants must sign a no-objection letter
            (NOC) on stamp paper (Appendix A, item 4).
          </p>
        </section>

        <section id="route" className="mt-10 scroll-mt-6" aria-labelledby="route-title">
          <h2 id="route-title" className={H2}>
            Your form goes to the last unit, not to Delhi
          </h2>
          <p className={P}>
            Para 4.1 says the unit or office must have your form by 7 January 2027. Forms that come later are not looked
            at. Then the form travels like this (para 6):
          </p>
          <ol className="mt-2 space-y-1.5 text-gray-800 list-decimal pl-5 leading-relaxed">
            {ROUTE.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
          <p className={P}>
            On the form, write the training centre nearest your home: Delhi, Guwahati, Lucknow or Hyderabad. If picked,
            you get 15 days of training there before the tests. The form is Annexure A, Part A, at the end of the PDF.
          </p>
        </section>

        <section id="posts" className="mt-10 scroll-mt-6" aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {`${TOTAL} seats: ${POSTS[0].seats} for shorthand, ${POSTS[1].seats} for typing`}
          </h2>
          <div className="mt-4 space-y-3">
            {POSTS.map((p) => (
              <div key={p.name} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-bold text-gray-900">
                  {p.name}: {p.seats} seats
                </p>
                <p className="mt-1 text-sm text-gray-700">
                  {`Pay Level ${p.level}, Group C. Basic pay range ${p.pay}.`}
                </p>
                <p className="mt-1 text-sm text-gray-700">{p.skill}</p>
              </div>
            ))}
          </div>
          <p className={P}>
            Both tests are done on a computer the centre gives you. Hindi typing uses the Remington Gail layout with the
            Mangal font. There is no re-test.
          </p>
        </section>

        <section id="age" className="mt-10 scroll-mt-6" aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Age is counted on the day you apply, not on 7 January
          </h2>
          <p className={P}>
            The limit is 18 to 25. Note I under para 7 says age is checked on the date of your application. It is not
            checked on the last date, and not on the joining date. So if you turn 26 soon, apply before your birthday.
          </p>
          <p className={P}>
            The DG of CRPF can relax the upper age by up to 15 years. The notice then says this means &quot;up to 38
            years&quot;. But 25 plus 15 is 40, so the two numbers do not match. For a widow, the notice allows up to 40.
            Nobody can be younger than 18. Height can be relaxed by up to 7.5 cm, and chest by up to 6 cm.
          </p>
          <p className={P}>You need Class 12 (10+2) or equal. A diploma after Class 10 does not count.</p>
        </section>

        <section id="tests" className="mt-10 scroll-mt-6" aria-labelledby="tests-title">
          <h2 id="tests-title" className={H2}>
            Running, typing, then a 100-mark paper
          </h2>
          <p className={P}>
            The tests come in this order: body measurement and race, document check, skill test, written test, medical.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Test</th>
                  <th className="p-2 border-b">Men</th>
                  <th className="p-2 border-b">Women</th>
                </tr>
              </thead>
              <tbody>
                {PHYSICAL.map((r) => (
                  <tr key={r.item} className="align-top">
                    <td className="p-2 border-b font-semibold text-gray-900">{r.item}</td>
                    <td className="p-2 border-b">{r.men}</td>
                    <td className="p-2 border-b">{r.women}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            {`The written paper has ${WRITTEN.length} parts of 20 questions each: ${WRITTEN.join(', ')}. You get 1 hour 40 minutes. To pass, UR, EWS and OBC need 45%. SC and ST need 40%. Ranks are set by marks in this paper alone.`}
          </p>
        </section>

        <section id="2024" className="mt-10 scroll-mt-6" aria-labelledby="y2024-title">
          <h2 id="y2024-title" className={H2}>
            In 2024, the HC (Ministerial) drive moved its dates forward
          </h2>
          <p className={P}>
            {`CRPF ran a smaller drive like this in 2024, for ${DRIVE_2024.seats} Head Constable (Ministerial) seats only. Its notice came on ${formatDate(DRIVE_2024.notice)} and gave ${OLD_WINDOW} days, until ${formatDate(DRIVE_2024.close)}.`}
          </p>
          <p className={P}>
            {`Then, ${CORR_AFTER} days in, a corrigendum told applicants to report at a centre on ${formatDate(DRIVE_2024.report)}. That was ${EARLY} days before the old closing date. The written test was on ${formatDate(DRIVE_2024.written)}. A list of ${DRIVE_2024.seats} selected people went up on ${formatDate(DRIVE_2024.list)}, ${LIST_AFTER} days after the notice.`}
          </p>
          <p className={P}>
            {`This year there are ${HC_NOW} HC (Ministerial) seats and ${POSTS[0].seats} ASI (Steno) seats. Do not wait for the CRPF ASI Steno and HC Ministerial last date of 7 January. A change like 2024's could come with little warning.`}
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Watching rect.crpf.gov.in for a corrigendum to the CRPF compassionate last date
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: the notice was item 1 under "2 ) Compassionate Appointment in CRPF 2026", marked NEW and dated 03-Dec-2026. No corrigendum was listed yet.`}
          </div>
          <p className={P}>
            In 2024, the two corrigenda were posted as separate notices, not inside the first PDF. They now sit next to
            that notice on the Archived page. So check this section often, not only the PDF you already have. The notice
            gives the help line 011-24368630.
          </p>

          <Shot
            src="/images/how-to-check/crpf-asi-steno-hc-min-2026-listing.jpg"
            w={778}
            h={314}
            alt="rect.crpf.gov.in: section 2 Compassionate Appointment in CRPF 2026 (1), the ASI (Stenographer) and HC (Ministerial) advertisement notice (2), date 03-Dec-2026 (3), PDF link 464 KB (4)"
          >
            Picture 1, rect.crpf.gov.in. (1) Section 2, &quot;Compassionate Appointment in CRPF 2026&quot;. (2) The
            notice for ASI (Stenographer) and HC (Ministerial). (3) Its date, 03-Dec-2026. (4) The PDF link. Any
            corrigendum should appear as a new line here.
          </Shot>
          <Shot
            src="/images/how-to-check/crpf-asi-steno-hc-min-2026-notice-p1.jpg"
            w={800}
            h={834}
            alt="Notice page 1: opening date 07/12/2026 and closing date 07/01/2027 (1), 4 ASI (Stenographer) and 26 HC (Ministerial) vacancies (2), para 4.1 on submitting to unit/offices by 07/01/2027 (3)"
          >
            Picture 2, the dates and seats at the top of the CRPF notice. (1) Opening 07/12/2026 and closing 07/01/2027.
            (2) The seat table, where both rows are numbered &quot;01&quot;. (3) Para 4.1: hand in or post the form to
            the unit by 07/01/2027.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">What we checked, and when</h3>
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
            Where to send it, glasses, diplomas and papers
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
          formHost="Paper form (Annexure A, Part A) to the unit/office where the employee last served"
          sources={[
            {
              label: 'CRPF notice: ASI (Steno) and HC (Ministerial) on compassionate ground, 03/12/2026',
              href: DOCS.notice,
            },
            { label: 'CRPF recruitment website', href: DOCS.rect },
            { label: 'CRPF Archived recruitment notices', href: DOCS.archived },
            { label: '2024 HC (Ministerial) compassionate drive notice', href: DOCS.notice2024 },
            { label: '2024 corrigendum (new reporting date)', href: DOCS.corr2024 },
            { label: '2024 corrigendum/addendum (qualifying marks)', href: DOCS.addendum2024 },
            { label: '2024 list of 17 selected candidates', href: DOCS.list2024 },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
