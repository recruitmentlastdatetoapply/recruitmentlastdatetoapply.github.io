// CSIR-NPL Multi Tasking Staff, Advt Rectt./05/2026. A paper form must reach NPL, New Delhi, by Wednesday 23 Dec 2026
// (no hour printed; no extra days for far-flung areas). Age 18–25 on that date; 25 posts with no SC seat, so no SC age
// relaxation. Rs 500 demand draft; ex-servicemen exempted by the 1 Dec 2026 corrigendum. Plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, ENVELOPE, EXAM, FAQ, SEATS, TECH } from './content';

const ID = 'npl-mts-rectt-05-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '2:05 PM IST';
const CORR_DATE = '2026-12-01';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const TOTAL = SEATS.reduce((a, s) => a + s.n, 0);
const QUESTIONS = EXAM.reduce((a, e) => a + e.q, 0);
const MAX_MARKS = QUESTIONS * 3;
const FILE_WINDOW = daysBetween(R.start, R.end);
const TECH_WAIT = daysBetween(TECH.last, TECH.screening);

const H1 = 'NPL MTS Recruitment Last Date 2026: Envelope Due at the Lab on 23 December';
const TITLE = `CSIR-NPL MTS Recruitment Last Date 2026: Form Must Reach by 23 Dec – ${TOTAL} Multi Tasking Staff Posts, 10th Pass`;
const DESCRIPTION = `The NPL MTS recruitment last date is ${weekday(R.end)}, ${formatDate(R.end)}. Your paper form must reach CSIR-NPL, New Delhi, by then. ${TOTAL} Multi Tasking Staff posts, 10th pass, age 18 to 25, no SC seat. Rs 500 demand draft. Simple guide.`;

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

export default function NplMtsLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'NPL MTS Recruitment Last Date 2026: Countdown to 23 December and Age Check for 18 to 25',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 23 December 2026, the day the posted NPL MTS form must reach New Delhi',
      'Age check for 18 to 25 on 23 December 2026, with the no-SC-seat rule',
      'What goes in the envelope, step by step',
      'What happened to late forms in NPL’s Technician round of 2026',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="CSIR-National Physical Laboratory|CSIR-NPL|National Physical Laboratory|NPL|Multi Tasking Staff|Multi-Tasking Staff|MTS|सीएसआईआर-राष्ट्रीय भौतिक प्रयोगशाला मल्टी टास्किंग स्टाफ"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'NPL MTS last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          Advt {R.advtNo} · corrigendum of {formatDate(CORR_DATE)} · nplindia.in Careers opened{' '}
          {formatDate(R.checkedOn)}, {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Facts below are from the{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            NPL MTS advertisement
          </a>
          , its{' '}
          <a href={DOCS.form} target="_blank" rel="noopener noreferrer" className={A}>
            application form
          </a>{' '}
          and the{' '}
          <a href={DOCS.corrigendum} target="_blank" rel="noopener noreferrer" className={A}>
            1 December corrigendum
          </a>
          . Checked and written up by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Your envelope must be in NPL&apos;s hands by</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>
            NPL takes no online applications for this post. You post a paper form, and the notice gives no hour for that
            day.
          </li>
          <li>Age 18 to 25 on that same day. 10th pass is enough.</li>
          <li>{`${TOTAL} posts, and none of them is an SC seat.`}</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="CSIR-NPL Multi Tasking Staff (Rectt./05/2026)" />
      </div>

      <div className="max-w-3xl">
        <section id="by-post" className="mt-10 scroll-mt-6" aria-labelledby="by-post-title">
          <h2 id="by-post-title" className={H2}>
            The NPL MTS last date is a receiving date, not a posting date
          </h2>
          <p className={P}>
            CSIR-NPL is the National Physical Laboratory in New Delhi. It keeps India&apos;s official time and
            measurement standards. For these Multi Tasking Staff (MTS) jobs, it wants a paper form sent by post.
          </p>
          <p className={P}>
            The NPL MTS recruitment last date, 23 December 2026, is when your envelope must arrive. Page 10 says the
            same date applies to far-flung areas. Late, lost or wrongly delivered post is not accepted. So send it many
            days early, by a service that gives you a tracking number.
          </p>
          <p className={P}>Send it to this address, exactly as printed on page 10:</p>
          <p className="mt-2 rounded-xl border border-gray-200 bg-white p-3 text-gray-900">
            Senior Controller of Administration, CSIR-National Physical Laboratory, Dr. K.S. Krishnan Marg, New
            Delhi-110012
          </p>
          <p className={P}>
            {`The advertisement shows no issue date. Its PDF and the form are both dated ${formatDate(R.start)} in their file details. That would give about ${FILE_WINDOW} days to the last date.`}
          </p>
        </section>

        <section id="envelope" className="mt-10 scroll-mt-6" aria-labelledby="envelope-title">
          <h2 id="envelope-title" className={H2}>
            What goes in the envelope
          </h2>
          <ul className={UL}>
            {ENVELOPE.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p className={P}>
            You do not pay the Rs 500 if you are SC, ST, a person with a disability (PwBD), a woman, a transgender
            person, or living abroad. The corrigendum of 1 December added ex-servicemen to this list. A demand draft
            (DD) is a bank cheque you buy at a bank counter. It must be from a nationalised bank and valid for 3 months.
          </p>
        </section>

        <section id="age" className="mt-10 scroll-mt-6" aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            No SC seat among the 25, so SC applicants get no extra age
          </h2>
          <ul className={UL}>
            {SEATS.map((s) => (
              <li key={s.cat}>
                {s.cat}: {s.n}
              </li>
            ))}
          </ul>
          <p className={P}>
            Of these, 1 post is for a person who is deaf or hard of hearing, and 1 for a person with a locomotor
            disability. Three are for ex-servicemen.
          </p>
          <p className={P}>
            Page 6 gives SC, ST and OBC applicants extra years only on posts reserved for them. There is no SC post
            here. So an SC applicant must be 25 or younger on 23 December, like a General applicant. ST gets 5 extra
            years, and OBC gets 3.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={[
                {
                  name: 'Multi Tasking Staff',
                  min: 18,
                  max: {
                    UR: 25,
                    EWS: 25,
                    OBC: 28,
                    SC: 25,
                    ST: 30,
                    'PwBD-UR': 35,
                    'PwBD-OBC': 38,
                    'PwBD-SC/ST': 40,
                  },
                },
              ]}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement page 1 (age) and pages 6–8 (relaxation)"
              reading="Page 1 sets 18 to 25. Page 6 allows +5 for SC/ST and +3 for OBC only where posts are reserved for them, and there is no SC post, so SC stays at 25. Page 8 gives PwBD +10, or 15 for SC/ST and 13 for OBC, whether or not a post is reserved. Ex-servicemen get 3 years after taking away their service time."
            />
          </div>
        </section>

        <section id="exam" className="mt-10 scroll-mt-6" aria-labelledby="exam-title">
          <h2 id="exam-title" className={H2}>
            {`One OMR paper: ${QUESTIONS} questions in 2 hours, at Class 10 level`}
          </h2>
          <ul className={UL}>
            {EXAM.map((e) => (
              <li key={e.part}>
                {e.part}: {e.q} questions
              </li>
            ))}
          </ul>
          <p className={P}>
            {`A right answer gets 3 marks, so the paper is out of ${MAX_MARKS}. A wrong answer loses 1 mark. Questions come in Hindi and English, except the English part. There is no interview. The merit list comes from this paper alone.`}
          </p>
          <p className={P}>
            If two people tie, the one with fewer wrong answers ranks higher. Next comes the older person. Then whoever
            passed 10th first.
          </p>
          <p className={P}>
            Pay is Level 1, which begins at Rs 18,000 basic. With allowances, NPL puts the monthly total near Rs 41,040
            in Delhi, including house rent allowance. The first 2 years are probation, a trial period.
          </p>
        </section>

        <section id="technician" className="mt-10 scroll-mt-6" aria-labelledby="technician-title">
          <h2 id="technician-title" className={H2}>
            What happened to late forms in NPL&apos;s Technician round
          </h2>
          <p className={P}>
            {`NPL ran the same kind of postal application for ${TECH.posts} Technician(1) posts this year. Its last date was ${formatDate(TECH.last)}. The screening result came out on ${formatDate(TECH.screening)}, ${TECH_WAIT} days later. It called ${TECH.called} people to a trade test.`}
          </p>
          <p className={P}>
            {`In that notice's lists of rejected forms, we counted at least ${TECH.lateCodeAtLeast} marked R10, "Late received". Of the forms marked R1, "Overage", ${TECH.overageSc} were from SC applicants. That round also had no SC seat. Keep both in mind before the NPL MTS closing date.`}
          </p>
          <p className={P}>
            The Technician row on the Careers page had a Hindi advertisement and a Hindi form. The MTS row has only the
            English ones, though the advertisement itself mentions a Hindi version.
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            NPL puts changes in a new row above the MTS advertisement
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: under Job Posting, the top row was "Corrigendum against Advt. No. Rectt./05/2026". The row below it held the MTS advertisement and form. The corrigendum changes only the fee rule. The 23.12.2026 date still stands.`}
          </div>
          <p className={P}>
            The corrigendum went up as its own row, not inside the MTS row. Any change to the date would likely appear
            the same way. Page 5 also says shortlists and updates go only on nplindia.in.
          </p>

          <Shot
            src="/images/how-to-check/npl-mts-2026-careers-rows.jpg"
            w={560}
            h={346}
            alt="nplindia.in Careers, Job Posting: corrigendum row for Advt Rectt./05/2026 (1) and Recruitment for the post of MTS 2026 with Advt and Application Form links (2)"
          >
            Picture 1, nplindia.in Careers. (1) The corrigendum row for Rectt./05/2026. (2) &quot;Recruitment for the
            post of MTS – 2026&quot;, with the [Advt.] and [Application Form] links.
          </Shot>
          <Shot
            src="/images/how-to-check/npl-mts-2026-how-to-apply.jpg"
            w={800}
            h={576}
            alt="Advertisement page 10, How to Apply: Rs 500 demand draft and postal address, to reach on or before 23.12.2026 (1); back of the DD and fee exemptions (2); last date of receipt 23.12.2026, same for far-flung areas (3)"
          >
            Picture 2, para 5 of the advertisement (page 10). (1) The Rs 500 DD, the envelope line and the address,
            &quot;to reach on or before 23.12.2026&quot;. (2) What to write on the back of the DD, and who is exempt.
            (3) Points d and e: the last date of receipt, and no extra time for far-flung areas.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">Notes from our visit</h3>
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
            Posting day, SC age, handwriting and government staff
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
          formHost="Paper form by post to CSIR-NPL, New Delhi-110012 (form downloaded from nplindia.in)"
          sources={[
            { label: 'MTS advertisement Rectt./05/2026 (27-page PDF)', href: DOCS.advt },
            { label: 'MTS application form (5 pages)', href: DOCS.form },
            { label: 'Corrigendum No. 20/7(257)/2026-R&A, 1 Dec 2026', href: DOCS.corrigendum },
            { label: 'CSIR-NPL Careers: Job Postings and Result', href: DOCS.careers },
            { label: 'Technician(1) advertisement Rectt./02/2026', href: DOCS.techAdvt },
            { label: 'Technician(1) screening notice, 18 Nov 2026', href: DOCS.techScreening },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
