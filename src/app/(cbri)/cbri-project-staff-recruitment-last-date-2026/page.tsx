// CSIR-CBRI Roorkee, Advertisement No. CSIR-CBRI-Project Staff-07/2026 (posted 2 Dec 2026): 58 post codes, 83 seats,
// walk-in interviews only. Each post code has its own day (16, 17, 21, 22 or 23 Dec 2026); report 08:00-10:00 AM at
// CSIR-CBRI Roorkee. The last walk-in day is Wed 23 Dec 2026. Plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DAYS, DOCS, EARLIER, FAQ, LEVELS } from './content';

const ID = 'cbri-project-staff-07-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const SEATS = DAYS.reduce((a, d) => a + d.seats, 0);
const FIRST_DAY = DAYS[0].date;
const LEAD = daysBetween(R.start, FIRST_DAY);

const H1 = 'CBRI Project Staff Recruitment Last Date 2026: Walk-ins End 23 December, Report by 10 AM';
const TITLE = `CBRI Project Staff Recruitment Last Date 2026: Walk-ins 16–23 Dec, Roorkee – ${SEATS} Posts (Advt 07/2026)`;
const DESCRIPTION = `The CBRI project staff recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}: the last walk-in day at CSIR-CBRI Roorkee. Each post code has its own day from ${formatDate(FIRST_DAY)}; report 8 to 10 AM. ${SEATS} seats. Simple guide.`;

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

export default function CbriProjectStaffLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'CBRI Project Staff Recruitment Last Date 2026: Walk-in Day Finder and Countdown to 23 December',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 10 AM on 23 December 2026, the last CBRI project staff walk-in',
      'Which of the five walk-in days fits each post code',
      'Pay and age limit for each project staff level, PA-I to PS-I',
      'How CBRI posted results and corrigenda for its six earlier 2026 walk-ins',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="CSIR-Central Building Research Institute|Central Building Research Institute|CSIR-CBRI|CBRI|CSIR|Project Staff|Project Associate|Project Assistant|सीएसआईआर-केन्द्रीय भवन अनुसंधान संस्थान"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'CBRI project staff last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          {`Advt No. CSIR-CBRI Project Staff-07/2026 · posted ${formatDate(R.start)} · read ${formatDate(R.checkedOn)}`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Read page by page from the scanned{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            CBRI advertisement
          </a>
          , its{' '}
          <a href={DOCS.form} target="_blank" rel="noopener noreferrer" className={A}>
            application form
          </a>{' '}
          and CBRI&apos;s six earlier walk-ins this year. Written by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Last walk-in day at CSIR-CBRI, Roorkee</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}, report 8–10 AM
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>{`There is nothing to post or upload. You turn up on your post code's day, from ${formatDate(FIRST_DAY)}.`}</li>
          <li>{`${SEATS} seats in 58 post codes, all temporary project jobs.`}</li>
          <li>Pay from Rs 18,000 to Rs 56,000 a month, plus HRA (house rent allowance).</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="CSIR-CBRI Project Staff-07/2026 walk-ins" />
      </div>

      <div className="max-w-3xl">
        <section id="your-day" className="mt-10 scroll-mt-6" aria-labelledby="your-day-title">
          <h2 id="your-day-title" className={H2}>
            Five walk-in days: the CBRI project staff recruitment last date depends on your post code
          </h2>
          <p className={P}>
            {`CBRI does not take forms before the day. Each post code in the table has its own "Date of Interview". So 23 December is the CBRI project staff recruitment last date only for codes 054 to 058. Miss your own day and that post is gone.`}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Walk-in day</th>
                  <th className="p-2 border-b">Post codes and subjects</th>
                </tr>
              </thead>
              <tbody>
                {DAYS.map((d) => (
                  <tr key={d.date} className="align-top">
                    <td className="p-2 border-b font-semibold">
                      {formatDate(d.date)}
                      <span className="block text-xs font-normal text-gray-600">{weekday(d.date)}</span>
                    </td>
                    <td className="p-2 border-b">
                      {`${d.codes} · ${d.seats} seats`}
                      <span className="block text-xs text-gray-600">{d.areas}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            On every day, reach CSIR-CBRI, Roorkee between 8:00 and 10:00 AM. Staff check your original certificates
            first, so the interview can start on time (instruction 3).
          </p>
        </section>

        <section id="levels" className="mt-10 scroll-mt-6" aria-labelledby="levels-title">
          <h2 id="levels-title" className={H2}>
            From PA-I at Rs 18,000 to PS-I at Rs 56,000
          </h2>
          <p className={P}>
            The table names seven levels of project staff. PA means Project Assistant; PAT means Project Associate. Each
            figure is a monthly sum, with HRA added on top.
          </p>
          <ul className={UL}>
            {LEVELS.map((l) => (
              <li key={l.level}>{`${l.level}: Rs ${l.pay}; age up to ${l.age}. For example: ${l.example}.`}</li>
            ))}
          </ul>
          <p className={P}>
            Item 6 of the form asks your age in years, months and days on the interview day itself. So age is checked on
            your own day, not on the CBRI project staff recruitment last date. SC, ST, OBC, PwD and women get age relief
            as per CSIR and government rules; the notice gives no figures.
          </p>
          <p className={P}>
            The biggest single row is post code 058: 14 seats for Diploma (Civil) holders. They will do a structural
            safety audit of 46 Eklavya Model Residential Schools (EMRSs).
          </p>
        </section>

        <section id="bag" className="mt-10 scroll-mt-6" aria-labelledby="bag-title">
          <h2 id="bag-title" className={H2}>
            What to carry into the walk-in at Roorkee
          </h2>
          <ul className={UL}>
            <li>The filled 4-page application form, with a cross-signed colour photo.</li>
            <li>
              A one-page bio-data on A4 with your latest passport photo. It must cover the 18 points listed in
              instruction 2.
            </li>
            <li>
              All original certificates and mark sheets. Also a photocopy of each, signed by you to say it is true.
            </li>
            <li>A photocopy of your Aadhaar card. The notice calls this mandatory.</li>
          </ul>
          <p className={P}>
            The selection panel may hold a short multiple-choice test before the interview, on the same day (instruction
            7). CBRI pays no travel allowance for the trip (instruction 6). The work is reviewed every six months, and a
            poor review can end the job.
          </p>
          <p className={P}>
            CSIR caps total project-staff time at 6 or 7 years across all its labs. The job ends with the project and
            gives no right to a regular CBRI post.
          </p>
        </section>

        <section id="history" className="mt-10 scroll-mt-6" aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            The seventh CBRI project staff walk-in of 2026
          </h2>
          <p className={P}>
            {`CBRI posted this advertisement on ${formatDate(R.start)}, ${LEAD} days before the first walk-in. Its six earlier project staff drives this year looked like this:`}
          </p>
          <ul className={UL}>
            {EARLIER.map((e) => (
              <li key={e.advt}>
                <a href={`https://cbri.res.in/${e.slug}/`} target="_blank" rel="noopener noreferrer" className={A}>
                  {`Advt ${e.advt}`}
                </a>
                {`: posted ${formatDate(e.posted)}; result files ${e.results}`}
                {e.firstResult ? `, the first ${daysBetween(e.posted, e.firstResult)} days after posting` : ''}
                {e.change ? `; its post also carries a ${e.change}.` : '.'}
              </li>
            ))}
          </ul>
          <p className={P}>
            Results came out subject by subject, one file per interview day, on the same CBRI page as the advertisement.
            This is history, not a promise. Codes 054 to 058 are interviewed on the CBRI project staff recruitment last
            date itself, so their result cannot come sooner.
          </p>
        </section>

        <section id="slips" className="mt-10 scroll-mt-6" aria-labelledby="slips-title">
          <h2 id="slips-title" className={H2}>
            Three slips in the scanned notice
          </h2>
          <ul className={UL}>
            <li>The 21 Eklavya schools project is GAP-09026 in rows 013 and 057, but GAP-069026 in row 034.</li>
            <li>
              The Gurugram PNB data centre project (GAP-1533) ends on 31-08-2027 in rows 006 and 017, 30-08-2027 in row
              027 and 28-02-2027 in row 024.
            </li>
            <li>
              The notice says the NOC and option forms are enclosed. The 4-page application file on the site has
              neither.
            </li>
          </ul>
          <p className={P}>The pages are also scanned sideways. Turn your phone or rotate the PDF to read them.</p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Finding Project Staff-07/2026 and its dates on cbri.res.in
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, 3:00 PM IST: the CBRI Recruitments page listed "ADVT. NO. CSIR-CBRI PROJECT STAFF-07/2026", dated ${formatDate(R.start)}. Its post had only two files: the advertisement and the form. No corrigendum yet.`}
          </div>
          <p className={P}>
            cbri.res.in may open in Hindi. The English list is under Notifications, then Recruitments. A corrigendum or
            result would be added to this same post, as it was for Advt 03/2026 and 05/2026.
          </p>

          <Shot
            src="/images/how-to-check/cbri-ps-07-2026-recruitments-row.jpg"
            w={504}
            h={322}
            alt="cbri.res.in Recruitments: ADVT. NO. CSIR-CBRI PROJECT STAFF-07/2026, December 2, 2026 (1); Archived Recruitments link (2)"
          >
            Picture 1, the Recruitments list on cbri.res.in. (1) This advertisement, dated December 2, 2026. (2)
            &quot;Archived Recruitments&quot;, where Advt 01 to 06/2026 and their results now sit.
          </Shot>
          <Shot
            src="/images/how-to-check/cbri-ps-07-2026-advt-page5.jpg"
            w={1200}
            h={392}
            alt="CBRI advertisement page 5, turned upright: post code 058 with 14 seats and interview date 23-12-2026 (1); instruction 3, report between 08.00 A.M. and 10.00 A.M. at CSIR-CBRI, Roorkee (2)"
          >
            Picture 2, advertisement page 5, turned upright. (1) Post code 058, the last row, with
            &quot;23-12-2026&quot;. (2) Instruction 3: report &quot;between 08.00 A.M. to 10.00 A.M.&quot;.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">Reading notes for Advt 07/2026</h3>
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
            Awaited results, two offers, online requests and CBRI staff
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
          formHost="no online form: bring the filled form and bio-data to the walk-in at CSIR-CBRI, Roorkee"
          sources={[
            { label: 'Advertisement CSIR-CBRI Project Staff-07/2026 (6 scanned pages)', href: DOCS.advt },
            { label: 'Application form, Advt No. CSIR-CBRI/PS-07/2026 (4 pages)', href: DOCS.form },
            { label: 'CBRI post for Project Staff-07/2026', href: DOCS.post },
            { label: 'CBRI Recruitments list', href: DOCS.list },
            { label: 'CBRI Archived Recruitments (Advt 01-06/2026)', href: DOCS.archive },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
