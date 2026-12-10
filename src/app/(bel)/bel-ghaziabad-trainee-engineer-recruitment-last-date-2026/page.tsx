// BEL Ghaziabad Trainee Engineer-I / Trainee Officer-I, Advt 12949/HR/GAD/TE/09 dated 10 Dec 2026. Pre-registration
// for a walk-in written test closes Sunday 20 Dec 2026 at 23:59 (fee too); the test is Sunday 27 Dec at Sahibabad,
// gate shuts 9 AM, no call letter. 155 posts, 110 of them Electronics with only 9 UR. Written in plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, FAQ, PANCHKULA, PAY, PLACES, SEATS } from './content';

const ID = 'bel-gzb-te-to-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '12:12 PM IST';
const TEST_DAY = '2026-12-27';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;

const TOTAL = SEATS.reduce((a, s) => a + s.total, 0);
const TE = SEATS.filter((s) => s.post === 'TE-I').reduce((a, s) => a + s.total, 0);
const TO = TOTAL - TE;
const ELEC = SEATS.find((s) => s.field === 'Electronics')!;
const WINDOW = daysBetween(R.start, R.end);
const TO_TEST = daysBetween(R.end, TEST_DAY);
const PK_WINDOW = daysBetween(PANCHKULA.released, PANCHKULA.last);
const FEE = Math.round(150 * 1.18);

const H1 =
  'BEL Ghaziabad Trainee Engineer Recruitment Last Date 2026: Register by 20 December for a 27 December Walk-in Test';
const TITLE = `BEL Ghaziabad Trainee Engineer Last Date 2026: 20 Dec, 11:59 PM – ${TOTAL} TE-I/TO-I Posts, Test 27 Dec`;
const DESCRIPTION = `The BEL Ghaziabad Trainee Engineer-I / Trainee Officer-I last date is ${weekday(R.end)}, ${formatDate(R.end)} at 11:59 PM, for both the form and the fee. ${TOTAL} posts (${ELEC.total} Electronics). Walk-in written test on ${formatDate(TEST_DAY)} at Sahibabad, no call letter. Simple guide.`;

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

const splitText = (s: (typeof SEATS)[number]['split']) =>
  (['UR', 'EWS', 'OBC', 'SC', 'ST'] as const)
    .filter((k) => s[k])
    .map((k) => `${k} ${s[k]}`)
    .join(' · ');

const AGE = { UR: 28, EWS: 28, OBC: 31, SC: 33, ST: 33, 'PwBD-UR': 38, 'PwBD-OBC': 41, 'PwBD-SC/ST': 43 };

export default function BelGhaziabadTraineeEngineerLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'BEL Ghaziabad Trainee Engineer Last Date 2026: Countdown to 20 December and Age Check for 1 December',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 11:59 PM on 20 December 2026, the BEL Ghaziabad Trainee Engineer recruitment last date',
      'All 155 Trainee Engineer-I and Trainee Officer-I seats by field and category',
      'Age check on 1 December 2026 with OBC, SC, ST and PwBD relaxation',
      'Ghaziabad and Panchkula trainee drives of 2026 side by side',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Bharat Electronics Limited|Bharat Electronics|BEL|BEL-Ghaziabad|BEL Ghaziabad|Trainee Engineer-I|Trainee Officer-I|Trainee Engineer|भारत इलेक्ट्रॉनिक्स लिमिटेड गाज़ियाबाद ट्रेनी इंजीनियर"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'BEL Ghaziabad Trainee Engineer last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          Advt {R.advtNo} of {formatDate(R.noticeDate!)} · BEL page and jobapply.in form opened{' '}
          {formatDate(R.checkedOn)}, {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Prepared by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>
          . Every figure below comes from the{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            7-page BEL Ghaziabad advertisement
          </a>{' '}
          or the{' '}
          <a href={DOCS.schedule} target="_blank" rel="noopener noreferrer" className={A}>
            form&apos;s Schedule of Selection
          </a>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Register and pay before midnight on</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}, 11:59 PM
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>{`The form opened on ${formatDate(R.start)}, the same day the advertisement is dated. That gives ${WINDOW} days.`}</li>
          <li>
            {`Written test: ${weekday(TEST_DAY)}, ${formatDate(TEST_DAY)}, in Sahibabad, Ghaziabad. Report at 8:30 AM. The gate shuts at 9:00 AM.`}
          </li>
          <li>{`${TOTAL} posts: ${TE} Trainee Engineer-I and ${TO} Trainee Officer-I.`}</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="BEL Ghaziabad Trainee Engineer-I / Trainee Officer-I" />
      </div>

      <div className="max-w-3xl">
        <section id="walk-in" className="mt-10 scroll-mt-6" aria-labelledby="walk-in-title">
          <h2 id="walk-in-title" className={H2}>
            The BEL Ghaziabad Trainee Engineer last date is for signing up to a walk-in test
          </h2>
          <p className={P}>
            Bharat Electronics Limited (BEL) makes radars, naval systems and other defence electronics. It works under
            the Ministry of Defence. Its Ghaziabad unit calls this a &quot;pre-registered walk-in&quot;. You fill the
            form online first. Then you walk in to the test centre on 27 December. If you do not register, you cannot
            sit the test (page 4).
          </p>
          <p className={P}>
            So the BEL Ghaziabad Trainee Engineer recruitment last date, 20 December at 11:59 PM, is really the last
            minute to sign up. The fee has the same deadline. The Schedule of Selection page puts both in one row:
            &quot;filling Online Application Form and / or making payment&quot;.
          </p>
          <p className={P}>
            {`The test comes ${TO_TEST} days later. The notice says no separate call letter will be sent. Print your submitted form and bring it with a government photo ID, such as Aadhaar, PAN or a driving licence.`}
          </p>
        </section>

        <section id="seats" className="mt-10 scroll-mt-6" aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            {`${ELEC.total} Electronics seats, and only ${ELEC.split.UR} of them are unreserved`}
          </h2>
          <p className={P}>
            Page 2 says these posts include backlog vacancies. A backlog seat is a reserved seat that was not filled
            before, so it is offered again. That is why the Electronics list has more EWS and OBC seats than UR seats.
          </p>
          <div className="mt-4 space-y-2">
            {SEATS.map((s) => (
              <div key={s.field} className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="text-gray-900">
                  <span className="font-bold">
                    {s.post} {s.field}: {s.total}
                  </span>{' '}
                  <span className="text-sm text-gray-600">({splitText(s.split)})</span>
                </p>
                <p className="mt-1 text-sm text-gray-700">{s.degree}</p>
              </div>
            ))}
          </div>
          <p className={P}>
            Engineers need a 4-year degree with at least a pass class. No work experience is needed. Your degree
            certificate must name one of the branches listed above. If it names a different branch, you will not be
            considered. People still studying cannot apply.
          </p>
          <p className={P}>Page 2 also says 4% of these posts are kept for people with disabilities (PwBD).</p>
        </section>

        <section id="age" className="mt-10 scroll-mt-6" aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Age 28 on 1 December 2026, nine days before the form opened
          </h2>
          <p className={P}>
            Page 2 sets 28 years for General and EWS. OBC gets 3 more years, SC and ST get 5 more. A disability of 40%
            or more adds 10 years on top of that. Your 10th mark sheet is the proof of birth date.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={[{ name: 'Trainee Engineer-I / Trainee Officer-I', min: 0, max: AGE }]}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement page 2, item 2"
              reading="Page 2 gives only an upper limit of 28 for General and EWS, plus 3 years for OBC, 5 for SC and ST, and 10 more for PwBD. Page 2 also says relaxed age is allowed only where the field has a seat in that category."
            />
          </div>
          <p className={P}>
            One catch: an older SC or ST applicant gets the extra years only where that field has an SC or ST seat. For
            example, Finance has no ST seat.
          </p>
        </section>

        <section id="pay" className="mt-10 scroll-mt-6" aria-labelledby="pay-title">
          <h2 id="pay-title" className={H2}>
            Rs 40,000 a month, posted far from Ghaziabad
          </h2>
          <ul className={UL}>
            {PAY.map((p) => (
              <li key={p.year}>{`${p.year}: ${rs(p.amount)} a month, a fixed amount.`}</li>
            ))}
          </ul>
          <p className={P}>
            {`The job lasts 2 years. BEL may add a third year if the project needs you. You also get ${rs(12000)} a year for insurance, uniform, stitching and shoes.`}{' '}
            In a &quot;tough location&quot; you get 10% extra each month.
          </p>
          <p className={P}>
            Table-01 says you may be sent to customer sites anywhere in India. It names {PLACES.join(', ')}. You must
            also be ready to travel often.
          </p>
        </section>

        <section id="fee" className="mt-10 scroll-mt-6" aria-labelledby="fee-title">
          <h2 id="fee-title" className={H2}>
            {`Rs ${FEE} through SBI Collect, under the "BEL-GAD" trainee category`}
          </h2>
          <p className={P}>
            {`Rs 150 plus 18% GST adds up to Rs ${FEE}. SC, ST and PwBD applicants do not pay. Everyone else pays online through SBI Collect.`}
          </p>
          <ul className={UL}>
            <li>
              Pick the category &quot;Recruitment of Trainee Engineer-I BEL-GAD&quot;. Section 5 says money paid under
              any other post will not count. The notice names only this one category, for both posts.
            </li>
            <li>Use the same mobile number and email in SBI Collect as in your form.</li>
            <li>
              After paying, SBI Collect shows a reference number. Copy it into your application. Attach the e-challan
              too.
            </li>
            <li>Once paid, the Rs {FEE} stays with BEL.</li>
          </ul>
          <p className={P}>
            The BEL row has a help file for SBI Collect, but no direct payment link. Its label says docx, but the file
            is an older .doc. The Panchkula row on the same page does have a direct SBI Collect link.
          </p>
        </section>

        <section id="test" className="mt-10 scroll-mt-6" aria-labelledby="test-title">
          <h2 id="test-title" className={H2}>
            100 marks on 27 December, with a quarter mark cut for each wrong answer
          </h2>
          <ul className={UL}>
            <li>The written test alone decides who is picked. There is no interview in this notice.</li>
            <li>To pass: 35% for General, EWS and OBC. 30% for SC, ST and PwBD.</li>
            <li>If two people score the same, the one with the higher degree percentage ranks first.</li>
            <li>
              Venue: Indraprastha Engineering College, Plot 63, Site-IV, Surya Nagar, Sahibabad. No travel money is
              paid.
            </li>
            <li>If you work in a PSU or government office, bring a No Objection Certificate (NOC) to the test.</li>
          </ul>
        </section>

        <section id="panchkula" className="mt-10 scroll-mt-6" aria-labelledby="panchkula-title">
          <h2 id="panchkula-title" className={H2}>
            BEL&apos;s Panchkula trainee drive, closed on 10 December, set beside this one
          </h2>
          <p className={P}>
            {`BEL's Panchkula unit asked for Trainee Engineers just before this. Its advertisement ${PANCHKULA.advt} closed on the day the Ghaziabad form opened. It gave ${PK_WINDOW} days. The BEL Ghaziabad Trainee Engineer closing date gives ${WINDOW}.`}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-2 border-b">Point</th>
                  <th className="p-2 border-b">Panchkula</th>
                  <th className="p-2 border-b">Ghaziabad</th>
                </tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className="p-2 border-b font-semibold">Trainee Engineer seats</td>
                  <td className="p-2 border-b">{PANCHKULA.te}</td>
                  <td className="p-2 border-b">{TE}</td>
                </tr>
                <tr className="align-top">
                  <td className="p-2 border-b font-semibold">Age counted on</td>
                  <td className="p-2 border-b">{formatDate(PANCHKULA.ageOn)}</td>
                  <td className="p-2 border-b">{formatDate(R.eligibilityOn!)}</td>
                </tr>
                <tr className="align-top">
                  <td className="p-2 border-b font-semibold">Ex-servicemen fee</td>
                  <td className="p-2 border-b">Exempt</td>
                  <td className="p-2 border-b">Must pay</td>
                </tr>
                <tr className="align-top">
                  <td className="p-2 border-b font-semibold">Pay in year 1</td>
                  <td className="p-2 border-b">{rs(40000)}</td>
                  <td className="p-2 border-b">{rs(40000)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={P}>
            If you applied at Panchkula, you can still apply here. The bar on page 5 is only for people already working
            as BEL Trainee or Project Engineers.
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Two places show the BEL Trainee Engineer-I last date: the BEL row and the form&apos;s schedule
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: this drive was the first entry on BEL's Job Notifications page, with "Last Date to Apply: 20-12-2026". A minute later the jobapply.in schedule gave 20-Dec-2026 23:59 for both form and fee.`}
          </div>
          <p className={P}>
            The BEL row shows only a date. The hour, 11:59 PM, is on the form side and in section 4 of the PDF. The PDF
            on BEL&apos;s server is time-stamped 10:45 AM IST on 10 December. If BEL changes anything, look for a new
            PDF in this same row first.
          </p>

          <Shot
            src="/images/how-to-check/bel-gzb-te-to-2026-notification-row.jpg"
            w={780}
            h={408}
            alt="bel-india.in Job Notifications: Trainee Engineer-I / Trainee Officer-I for BEL-Ghaziabad (1), advertisement PDF (2), SBI Collect instructions (3), online application link (4), Last Date to Apply 20-12-2026 (5)"
          >
            Picture 1, bel-india.in/job-notifications. (1) The Ghaziabad row title. (2) The advertisement PDF. (3) The
            SBI Collect help file, marked docx. (4) The link to the jobapply.in form. (5) &quot;Last Date to Apply:
            20-12-2026&quot;, with no hour.
          </Shot>
          <Shot
            src="/images/how-to-check/bel-gzb-te-to-2026-schedule.jpg"
            w={754}
            h={482}
            alt="jobapply.in Schedule of Selection: last date for form and payment 20-Dec-2026 23:59 (1), walk-in written test 27-Dec-2026 Sunday, reporting 08:30 AM (2), bring printed form, no separate call letters (3)"
          >
            Picture 2, the form&apos;s Schedule of Selection page. (1) Form and fee both close at 20-Dec-2026 23:59. (2)
            The test on 27-Dec-2026, a Sunday, reporting at 8:30 AM. (3) Bring a printed copy of your form; no call
            letter is sent.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">What we saw on 10 December</h3>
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
            Admit card, BEL staff, ex-servicemen and joining-day insurance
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
          formHost="jobapply.in/bel2026gzbteto (two buttons: Trainee Engineer-I and Trainee Officer-I)"
          sources={[
            { label: 'BEL Ghaziabad advertisement 12949/HR/GAD/TE/09, 10 Dec 2026 (7 pages)', href: DOCS.advt },
            { label: 'BEL Job Notifications page', href: DOCS.jobs },
            { label: 'Online form: jobapply.in/bel2026gzbteto', href: DOCS.form },
            { label: 'Schedule of Selection on the form site', href: DOCS.schedule },
            { label: 'SBI Collect payment instructions (.doc)', href: DOCS.feeHelp },
            { label: 'BEL Panchkula Trainee Engineer advertisement, 25 Nov 2026', href: DOCS.panchkula },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
