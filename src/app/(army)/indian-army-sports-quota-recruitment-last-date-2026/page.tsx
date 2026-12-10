// Indian Army sports quota, Direct Entry Havildar and Naib Subedar (Sports) Intake Ser No 07/2026. A paper form goes
// by Registered post to the Army Sports Control Board, Delhi Cantt; submission closes 1700h on Thu 31 Dec 2026
// (para 4). Birth-date block 31 Mar 2002 to 01 Apr 2009. Written in plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import BirthWindowCheck from '@/components/recruitment/BirthWindowCheck';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, formatDate } from '@/lib/recruitments';
import { ADDRESS, DOCS, FAQ, MEN_HEIGHT, RANKS, SPORTS, TRIAL_DOCS } from './content';

const ID = 'army-sports-de-hav-nsub-07-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const BORN_FROM = '2002-03-31';
const BORN_TO = '2009-04-01';
const ACHIEVED_FROM = '2024-10-01';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const H1 = 'Indian Army Sports Quota Recruitment Last Date 2026: 31 December';
const TITLE = 'Indian Army Sports Quota Last Date 2026: 31 Dec, 5 PM – Havildar & Naib Subedar Intake 07/2026';
const DESCRIPTION = `The Indian Army sports quota recruitment last date for Intake 07/2026 is ${weekday(R.end)}, ${formatDate(R.end)} at 5 PM. Paper form by Registered post only, born ${formatDate(BORN_FROM)} to ${formatDate(BORN_TO)}, medals from ${formatDate(ACHIEVED_FROM)}. Simple guide.`;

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

export default function ArmySportsQuotaLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Indian Army Sports Quota Last Date 2026: Countdown to 5 PM on 31 December and Birth-Date Check',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 5 PM on 31 December 2026, the Indian Army sports quota last date for Intake 07/2026',
      'Birth-date check for the 31 March 2002 to 1 April 2009 block',
      'Which medals lead to Havildar and which to Naib Subedar',
      'Height and running standards for men and women at the trials',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Indian Army|Army Sports Control Board|ASCB|Army|Direct Entry Havildar|Naib Subedar|Havildar|Direct Entry Havildar and Naib Subedar (Sports)|Sports Quota|भारतीय सेना खेल कोटा हवलदार नायब सूबेदार"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'Indian Army sports quota last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          {`Intake Ser No 07/2026 · 15-page notice read on ${formatDate(R.checkedOn)}`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Based on the Army&apos;s{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            Intake 07/2026 advertisement
          </a>
          , paragraph by paragraph. Researched and written by{' '}
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>
          .
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Paper forms stop being taken at</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}, 5:00 PM
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>Send it by Registered post to the Army Sports Control Board in Delhi Cantt. Speed Post is refused.</li>
          <li>{`Birth date on or after ${formatDate(BORN_FROM)} and on or before ${formatDate(BORN_TO)}. Unmarried. Class 10 pass.`}</li>
          <li>{`Only results from ${formatDate(ACHIEVED_FROM)} onward count.`}</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="Army Direct Entry Havildar / Naib Subedar (Sports) 07/2026" />
      </div>

      <div className="max-w-3xl">
        <section id="by-post" className="mt-10 scroll-mt-6" aria-labelledby="by-post-title">
          <h2 id="by-post-title" className={H2}>
            The Indian Army sports quota recruitment last date is for a letter, not a website
          </h2>
          <p className={P}>
            Intake 07/2026 has no website form. The form sits at the end of the notice. Print it on A4 paper. Fill it by
            hand, sign it, add your left thumb print and paste a colour photo. Do not staple the photo. Self-attest
            means you sign the photocopy yourself to say it is true.
          </p>
          <p className={P}>
            Note (a) under the form names three things for the envelope. Put in a self-attested copy of your Class 10
            certificate. Add a copy of your Aadhaar and of your sports certificates. Your name and birth date must match
            the Class 10 certificate exactly.
          </p>
          <p className={P}>Post it to this address (para 2):</p>
          <address className="mt-2 not-italic rounded-xl border border-gray-200 bg-white p-4 text-gray-900 leading-relaxed">
            {ADDRESS.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <ul className={UL}>
            <li>
              Registered post is a post office service. You get a receipt, and the letter can be tracked. Para 2 says
              &quot;Registered post only&quot;. Speed Post is refused &quot;due to security aspects&quot;.
            </li>
            <li>Para 30.1 says &quot;Registered/ normal post&quot;. Registered post fits both rules, so use that.</li>
            <li>A form handed in by a person is rejected at Army HQ (back page).</li>
            <li>Send only one form. Two forms for this intake means you are out (para 31.1).</li>
          </ul>
          <p className={P}>
            The Indian Army sports quota recruitment last date, 5 PM on 31 December, is when intake closes. Para 4 is
            silent on one point: is it the posting date or the day the letter lands in Delhi Cantt? Post a week or more
            before it.
          </p>
        </section>

        <section id="birth" className="mt-10 scroll-mt-6" aria-labelledby="birth-title">
          <h2 id="birth-title" className={H2}>
            A birth-date block that ends on 1 April 2009
          </h2>
          <p className={P}>
            Para 5.1.1.2 gives a &quot;Date of Birth Block&quot;. Both end dates are allowed. Para 5.1.1.1 puts it
            another way: at least 17½ on the first day of enrolment, and not past 25 on the last day. The same block
            applies to Havildar and Naib Subedar.
          </p>
          <div className="mt-4">
            <BirthWindowCheck
              windows={[
                {
                  label: 'Direct Entry Havildar and Naib Subedar (Sports), Intake 07/2026',
                  from: BORN_FROM,
                  to: BORN_TO,
                  note: 'Must also be unmarried and Class 10 pass.',
                },
              ]}
              pageRef="paras 5.1.1.2 and 5.2.1.2, page 3"
            />
          </div>
          <p className={P}>
            Para 33.1 asks for a birth certificate or Class 10 mark sheet at the first document check. Your Aadhaar may
            also be checked with your fingerprint (para 33.4).
          </p>
        </section>

        <section id="rank" className="mt-10 scroll-mt-6" aria-labelledby="rank-title">
          <h2 id="rank-title" className={H2}>
            Your best result decides the rank: Havildar or Naib Subedar
          </h2>
          <p className={P}>
            A Havildar is a senior soldier rank. A Naib Subedar is a junior commissioned officer (JCO), one level higher
            in this scheme. Each needs a different level of sports result.
          </p>
          <div className="mt-4 space-y-3">
            {RANKS.map((r) => (
              <div key={r.rank} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-bold text-gray-900">
                  {r.rank} (para {r.para})
                </p>
                <p className="mt-1 text-sm text-gray-600">Any one of these:</p>
                <ul className="mt-1 space-y-1 text-sm text-gray-800 list-disc pl-5">
                  {r.needs.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={P}>
            {`The result must come from ${formatDate(ACHIEVED_FROM)} or later. An older medal does not count here, however big. Shortlisting goes by the higher results first (para 30.2). Collect these certificates before the Indian Army sports quota recruitment last date.`}
          </p>
          <p className={P}>{`Para 1 lists ${SPORTS.length} sports:`}</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-800 list-disc pl-5">
            {SPORTS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className={P}>
            The list numbers Judo and Kayaking both as 12, so it stops at 23. Most rows also name the events, positions
            or weight classes wanted.
          </p>
        </section>

        <section id="trials" className="mt-10 scroll-mt-6" aria-labelledby="trials-title">
          <h2 id="trials-title" className={H2}>
            At the trials: 1.6 km in 5:45 for men, 8 minutes for women
          </h2>
          <p className={P}>
            No trial date is printed yet. Trials come after the Indian Army sports quota recruitment last date, once
            forms are shortlisted. Shortlisted players get a call letter by email. The admit card comes from
            redsports.01@gov.in (para 34.1). Bring it printed twice. Report by 8:00 AM. Coming later without a good
            reason means you cannot take part (para 33.2).
          </p>
          <ul className={UL}>
            <li>Men: run 1.6 km in 5 minutes 45 seconds, cross a 9-foot ditch and pass a zig-zag balance (para 9).</li>
            <li>Women: run 1.6 km in 8 minutes, a 10-foot long jump and a 3-foot high jump (para 11).</li>
            <li>Then a skill test in your sport, and a medical check at the same site (para 7).</li>
            <li>The Army may waive the body standards and tests for &quot;exceptional talent&quot;.</li>
          </ul>
          <h3 className="mt-6 text-lg font-bold text-gray-900">Minimum height</h3>
          <p className={P}>
            Women need 162 cm. Some women get 4 cm off (para 10.4). This covers the North-East, Gorkhas, Garhwalis,
            Ladakhis and people from recognised tribal areas. Men&apos;s height depends on the region (para 8.1):
          </p>
          <ul className={UL}>
            {MEN_HEIGHT.map((m) => (
              <li key={m.region}>{`${m.region}: ${m.cm} cm`}</li>
            ))}
          </ul>
          <p className={P}>
            Both need a chest that expands by 5 cm. There is no travel money, and you arrange your own stay. You may
            have to come back two or three times (para 34.13).
          </p>
        </section>

        <section id="documents" className="mt-10 scroll-mt-6" aria-labelledby="documents-title">
          <h2 id="documents-title" className={H2}>
            Originals to carry on trial day, from para 29
          </h2>
          <ul className={UL}>
            {TRIAL_DOCS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className={P}>
            The character certificate must be under six months old on the day you post the form. So get it fresh before
            the Indian Army sports quota recruitment last date. Without the originals you cannot take part. Only have
            photocopies of your mark sheets? Then bring a letter from your school or college, signed in ink. It must say
            the school holds the originals.
          </p>
          <p className={P}>
            One slip in the notice: note (b) under the form sends you to &quot;Para 26 (a) to (j)&quot;. Para 26 is
            about doping. The document list is really para 29.1 to 29.10.
          </p>
        </section>

        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After selection: three years on probation
          </h2>
          <ul className={UL}>
            <li>
              Pay and pension are the same as for regular soldiers, under the Army Pay Rules 2017. No figure is printed.
            </li>
            <li>
              For 3 years you are on probation. If your sports results do not improve as expected, you can be sent home
              (para 23).
            </li>
            <li>
              NADA is India&apos;s anti-doping body. It catches players who use banned drugs. A NADA ban means you are
              sent home at once.
            </li>
            <li>You can be posted anywhere in the world. Promotion is possible up to Subedar Major.</li>
            <li>A police check of your record is needed before you join (para 30.9).</li>
          </ul>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Seeing the Army sports quota closing date in the notice yourself
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}: para 4 on page 3 gave "1700h on 31 Dec 2026" as the close. Nothing else in the 15 pages changes it.`}
          </div>
          <p className={P}>
            The notice says the form can be sent from the &quot;date of advertisement&quot;, but never prints that date.
            The PDF file itself was made and uploaded on 30 November 2026.
          </p>

          <Shot
            src="/images/how-to-check/army-sports-07-2026-notice-p3.jpg"
            w={806}
            h={378}
            alt="Intake 07/2026 notice page 3: para 4, submission closes 1700h on 31 Dec 2026 (1); para 5.1.1.2, Date of Birth Block 31 Mar 2002 to 01 Apr 2009 (2)"
          >
            Picture 1, taken from notice page 3. (1) Para 4: forms close at &quot;1700h on 31 Dec 2026&quot;, and late
            ones are not taken. (2) The birth-date block, 31 Mar 2002 to 01 Apr 2009.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">Our reading log</h3>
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
            Women players, unlisted sports, ex-soldiers and tattoos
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
          formHost="no online form: print the A4 form at the end of the notice and send it by Registered post"
          sources={[
            {
              label: 'Direct Entry Havildar and Naib Subedar (Sports) Intake Ser No 07/2026 (15 pages)',
              href: DOCS.advt,
            },
            { label: 'Join Indian Army: sports quota page', href: DOCS.listing },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
