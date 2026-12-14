// IFFCO Management Trainee (F&A): one-page advertisement dated 11 Dec 2026, online form on IFFCO's new careers site,
// last date Friday 25 Dec 2026 (Christmas Day), no hour printed. CA (Final) + 60% graduation, age 30 on 1 Nov 2026.
// Compared with IFFCO's April 2026 Trainee (Accounts) and MT (HR) notices. Written in plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, DRIVES, FAQ, UPLOADS } from './content';

const ID = 'iffco-mt-fa-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const JOB_CREATED = '2026-12-09';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;

const OPEN_DAYS = daysBetween(R.start, R.end);
const EARLY = daysBetween(JOB_CREATED, R.start);
const ACCOUNTS = DRIVES[0];

const H1 = 'IFFCO Management Trainee (F&A) Recruitment Last Date: 25 December 2026';
const TITLE = 'IFFCO Management Trainee (F&A) Recruitment Last Date 2026: 25 Dec – CA Final, Rs 65,000 Stipend';
const DESCRIPTION = `The IFFCO Management Trainee (F&A) recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}, Christmas Day. CA Final + 60% graduation, age 30 on ${formatDate(R.eligibilityOn!)}, four CA mark sheets to upload. Simple guide.`;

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

export default function IffcoMtFaLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'IFFCO Management Trainee (F&A) Last Date 2026: Countdown to 25 December and Age Check for 1 November',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to the end of 25 December 2026, the IFFCO Management Trainee (F&A) recruitment last date',
      'Age check on 1 November 2026 for General, OBC, SC and ST',
      'The seven uploads the new IFFCO careers form asks for',
      'Side-by-side with IFFCO’s April 2026 Trainee (Accounts) and MT (HR) drives',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Indian Farmers Fertiliser Cooperative Limited|IFFCO|Management Trainee (F&A)|Management Trainee|MT (F&A)|MT|इफको मैनेजमेंट ट्रेनी"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'IFFCO Management Trainee (F&A) last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          {`Advertisement file of 11-12-2026 · careers site read ${formatDate(R.checkedOn)}, 1:47 PM IST`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Built from the{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            IFFCO advertisement
          </a>
          , the{' '}
          <a href={DOCS.job} target="_blank" rel="noopener noreferrer" className={A}>
            job page on IFFCO&apos;s careers site
          </a>{' '}
          and two older IFFCO notices. Compiled by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Online form, last day</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)} (Christmas Day)
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>No hour is printed. The careers site is set to take the post down at midnight IST that night.</li>
          <li>Four CA mark sheets must be uploaded: both groups of Intermediate and of Final.</li>
          <li>{`Age limit 30 on ${formatDate(R.eligibilityOn!)}. OBC up to 33, SC and ST up to 35.`}</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="IFFCO Management Trainee (F&A) 2026" />
      </div>

      <div className="max-w-3xl">
        <section id="window" className="mt-10 scroll-mt-6" aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            {`IFFCO Management Trainee recruitment last date: ${OPEN_DAYS} days, ending on a holiday`}
          </h2>
          <p className={P}>
            {`The PDF prints no date of its own. Its file name ends in 11-12-2026, and IFFCO put it on its server at 1:55 PM that day. The IFFCO Management Trainee recruitment last date is ${OPEN_DAYS} days later, on ${formatDate(R.end)}.`}
          </p>
          <p className={P}>
            That day is Christmas, a national holiday, and a Friday. The notice says only &quot;latest by 25th December,
            2026&quot;. It gives no closing hour.
          </p>
          <p className={P}>
            The careers site has its own setting for this job. It ends at 26 December, 00:00 IST, which is midnight
            after Christmas Day. Our countdown uses the same end.
          </p>
          <p className={P}>
            {`One more detail from that setting: the job was created on ${formatDate(JOB_CREATED)}. So the site entry is ${EARLY} days older than the PDF.`}
          </p>
        </section>

        <section id="portal" className="mt-10 scroll-mt-6" aria-labelledby="portal-title">
          <h2 id="portal-title" className={H2}>
            A new IFFCO careers website, with an account to make
          </h2>
          <p className={P}>
            IFFCO&apos;s April 2026 trainee forms ran on aavedan.iffco.coop. This one uses IFFCO&apos;s new careers
            site. Press &quot;Apply Now&quot; and the site asks you to sign in or create an account first. So make the
            account well before the IFFCO Management Trainee recruitment last date.
          </p>
          <p className={P}>The form then asks three things about you:</p>
          <ul className={UL}>
            <li>
              A tick box: &quot;I have passed the CA (Final) examination&quot;. The site marks a &quot;no&quot; here as
              making you ineligible.
            </li>
            <li>Your ICAI membership number. A registration number works if you are not a member yet.</li>
            <li>A YES or NO: do you have working knowledge of ERP / SAP? These are accounting and business software used by big companies.</li>
          </ul>
          <p className={P}>Then come the uploads. The job settings list seven:</p>
          <ul className={UL}>
            {UPLOADS.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p className={P}>
            The PDF never mentions these mark sheets. Only the job page says so, in its &quot;How to Apply&quot; box.
            Final or provisional mark sheets are both accepted. A provisional one is the temporary sheet given before the final copy.
          </p>
        </section>

        <section id="eligible" className="mt-10 scroll-mt-6" aria-labelledby="eligible-title">
          <h2 id="eligible-title" className={H2}>
            CA Final, a 60% degree, and 30 on 1 November
          </h2>
          <p className={P}>
            You need CA (Final) from ICAI, the institute that runs the CA exams. You also need a degree in any subject
            with at least 60% marks. The university must be recognised by UGC, the body that approves universities in India.
          </p>
          <p className={P}>
            The careers site adds that a diploma or ITI course does not count as the degree. Nobody gets a lower mark
            limit: the 60% applies to SC, ST and OBC too. Your age is counted on 1 November 2026, not on the IFFCO
            Management Trainee recruitment last date.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={[
                {
                  name: 'Management Trainee (F&A)',
                  min: 0,
                  max: { UR: 30, EWS: 30, OBC: 33, SC: 35, ST: 35, 'PwBD-UR': 30, 'PwBD-OBC': 33, 'PwBD-SC/ST': 35 },
                },
              ]}
              categories={['UR', 'OBC', 'SC', 'ST']}
              pageRef="advertisement, Upper Age limit row"
              reading="The notice prints only an upper limit of 30 years on 1 November 2026, relaxable by 5 years for SC/ST and 3 years for OBC. It says nothing about EWS or PwBD, so they are not listed here."
            />
          </div>
        </section>

        <section id="pay" className="mt-10 scroll-mt-6" aria-labelledby="pay-title">
          <h2 id="pay-title" className={H2}>
            How this drive compares with IFFCO&apos;s April trainee posts
          </h2>
          <p className={P}>
            {`Training lasts one year. You get about ${rs(65000)} a month in total. That sum already counts HRA (house rent), canteen, washing and PF (provident fund).`}
          </p>
          <p className={P}>
            After training, IFFCO may appoint you in the pay scale Rs 55,000–1,30,000. In that scale, Rs 55,000 is the
            lowest basic pay and Rs 1,30,000 the top. You must sign a bond, a written promise to stay at least three years after training.
            The bond amount is not printed.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Post (2026)</th>
                  <th className="p-2 border-b">Stipend and dates</th>
                </tr>
              </thead>
              <tbody>
                {DRIVES.map((d) => (
                  <tr key={d.post} className="align-top">
                    <td className="p-2 border-b">
                      <a href={DOCS[d.href]} target="_blank" rel="noopener noreferrer" className={A}>
                        {d.post}
                      </a>
                      <span className="block text-xs text-gray-600">{d.needs}</span>
                    </td>
                    <td className="p-2 border-b">
                      {`about ${rs(d.stipend)}`}
                      <span className="block text-xs text-gray-600">{`scale: ${d.scale}`}</span>
                      <span className="block text-xs text-gray-600">{`open ${daysBetween(d.posted, d.last)} days, to ${formatDate(d.last)}`}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            {`The open days count from the day each PDF reached IFFCO's server to its last date. The April posts gave ${daysBetween(ACCOUNTS.posted, ACCOUNTS.last)} and ${daysBetween(DRIVES[1].posted, DRIVES[1].last)} days. This IFFCO MT (F&A) last date gives more time than either.`}
          </p>
        </section>

        <section id="selection" className="mt-10 scroll-mt-6" aria-labelledby="selection-title">
          <h2 id="selection-title" className={H2}>
            After the IFFCO MT (F&amp;A) last date: online test, interview, medical
          </h2>
          <ul className={UL}>
            <li>First a computer-based online test. Your score decides who is called for interview.</li>
            <li>The notice adds &quot;Or as decided by IFFCO depending on the number of candidates&quot;.</li>
            <li>People picked after the interview go through IFFCO&apos;s medical check.</li>
            <li>The job can be anywhere in India, at IFFCO or one of its group companies.</li>
            <li>Knowing more than one Indian language besides your mother tongue is a plus.</li>
          </ul>
          <p className={P}>
            The PDF&apos;s selection line has a word missing. It says &quot;Computer based On-line&quot; and stops. The
            job page fills it in as &quot;Computer Based On-line Test&quot;.
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            The IFFCO Management Trainee recruitment last date sits on only one of two IFFCO sites
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, 1:47 PM IST: the job's "How to Apply" box said "latest by 25th December, 2026". iffco.in listed the post first under "Current Openings". No change notice was on either site.`}
          </div>
          <p className={P}>
            iffco.in links the post straight to the PDF. The careers site&apos;s job list shows only the stipend and
            place, with no date. The IFFCO Management Trainee recruitment last date appears in two places: the PDF and
            the job page&apos;s &quot;How to Apply&quot; box.
          </p>
          <p className={P}>
            Both say IFFCO may change the advertisement &quot;at its sole discretion&quot;. A change would most likely
            show on the job page or as a new PDF in this row. Old notices move to Archived Jobs.
          </p>

          <Shot
            src="/images/how-to-check/iffco-mt-fa-2026-careers-row.jpg"
            w={750}
            h={258}
            alt="iffco.in careers: Current Openings item 1 Management Trainee (F&A) (1), Archived Jobs Read More link (2)"
          >
            Picture 1, iffco.in careers. (1) &quot;Management Trainee (F&amp;A)&quot;, first under Current Openings. It
            opens the PDF. (2) &quot;Archived Jobs: Read More&quot;, where the April 2026 notices now sit.
          </Shot>
          <Shot
            src="/images/how-to-check/iffco-mt-fa-2026-how-to-apply.jpg"
            w={670}
            h={350}
            alt="careers.iffco-recruitments.in job page How to Apply: apply online latest by 25th December, 2026 (1); CA Intermediate and CA Final mark sheets must be uploaded (2)"
          >
            Picture 2, the job page on careers.iffco-recruitments.in. (1) &quot;latest by 25th December, 2026&quot;. (2)
            The mark-sheet rule that the PDF leaves out.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">Pages opened for this check</h3>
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
            ICAI numbers, 57% degrees, SAP and fee calls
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
          formHost="careers.iffco-recruitments.in (sign in or create an account, then Apply Now)"
          sources={[
            { label: 'IFFCO advertisement, Management Trainee (F&A), dated 11-12-2026', href: DOCS.advt },
            { label: 'Job page on careers.iffco-recruitments.in', href: DOCS.job },
            { label: 'iffco.in Careers: Current Openings', href: DOCS.careers },
            { label: 'iffco.in Archived Jobs', href: DOCS.archive },
            { label: 'Trainee (Accounts) notice, April 2026', href: DOCS.accounts },
            { label: 'Management Trainee (HR) notice, April 2026', href: DOCS.hr },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
