// Indian Army sports quota, Direct Entry Havildar and Naib Subedar (Sports) Intake Ser No 07/2026. A paper form goes
// by Registered post to the Army Sports Control Board, Delhi Cantt; submission closes 1700h on Thu 31 Dec 2026
// (para 4). Birth-date block 31 Mar 2002 to 01 Apr 2009. Written in plain language.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import BirthWindowCheck from '@/components/recruitment/BirthWindowCheck';
import PageTrail from '@/components/recruitment/PageTrail';
import RecruitmentTimelineSvg from '@/components/recruitment/RecruitmentTimelineSvg';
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

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const UL = 'mt-2 space-y-1.5 text-gray-800 list-disc pl-5 leading-relaxed max-w-[72ch]';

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
    <>
      <article
        data-unique-scope={`recruitment:${ID}`}
        data-names="Indian Army|Army Sports Control Board|ASCB|Army|Direct Entry Havildar|Naib Subedar|Havildar|Direct Entry Havildar and Naib Subedar (Sports)|Sports Quota|भारतीय सेना खेल कोटा हवलदार नायब सूबेदार"
        className="pb-6"
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'Indian Army sports quota last date', url: PATH },
          ]}
          h1={H1}
          centerpieceText="The Indian Army closes paper intake for Direct Entry Havildar and Naib Subedar (Sports), Intake Ser No 07/2026, at 5:00 PM on Thursday, 31 December 2026. No online portal exists; mail the A4 form by Registered post to the Army Sports Control Board, Delhi Cantt, as Speed Post is declined. Unmarried Class 10 passers born 31 March 2002 to 1 April 2009 with medals from 1 October 2024 onward qualify."
          figureMedia={
            <RecruitmentTimelineSvg
              id={ID}
              title="Army Sports Quota Intake 07/2026 window"
              start={R.start}
              end={R.end}
              endTime={R.endTime ?? undefined}
              note="Registered post only; Speed Post refused at Delhi Cantt"
            />
          }
          figureCaption="Army Sports Quota Intake 07/2026 timeline: PDF uploaded 30 November 2026, with paper applications closing at 5:00 PM IST on Thursday, 31 December 2026."
          factsLabel="Intake 07/2026 key details"
          facts={[
            { label: 'Paper intake closes', value: <strong>{`${weekday(R.end)}, ${formatDate(R.end)}, 5:00 PM`}</strong> },
            { label: 'Mode', value: 'Registered post only (no Speed Post or hand delivery)' },
            { label: 'Recipient', value: 'Army Sports Control Board, Delhi Cantt' },
            { label: 'Birth-date block', value: `${formatDate(BORN_FROM)} to ${formatDate(BORN_TO)}` },
            { label: 'Eligible medal period', value: `${formatDate(ACHIEVED_FROM)} onward` },
            { label: 'Probation', value: '3 years after enrolment' },
          ]}
          listTitle="Checklist before posting the A4 envelope"
          listItems={[
            <>Print the form from the end of the 15-page PDF on A4 paper, fill by hand, thumb-print and paste (never staple) a colour photo.</>,
            <>Enclose self-attested copies of Class 10 certificate, Aadhaar and sports certificates from October 2024 onward.</>,
            <>Send one envelope only via Registered post to Delhi Cantt well before 31 December; avoid Speed Post.</>,
            <>Prepare originals plus a fresh character certificate under six months old for trial day.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                Army sports quota trial benchmarks &amp; key rules
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Trial / item</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Standard</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Men 1.6 km run</th>
                  <td className="p-2 border-b">5 min 45 sec + 9-ft ditch</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Women 1.6 km run</th>
                  <td className="p-2 border-b">8 min + 10-ft long, 3-ft high jump</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Reporting time (trials)</th>
                  <td className="p-2 border-b">8:00 AM via redsports.01@gov.in email</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Sports disciplines</th>
                  <td className="p-2">{`${SPORTS.length} listed (numbered to 23)`}</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this Army sports guide"
          jumpLinks={[
            { id: 'by-post', label: 'Registered post' },
            { id: 'birth', label: 'Birth-date block' },
            { id: 'rank', label: 'Ranks & medals' },
            { id: 'trials', label: 'Trial standards' },
            { id: 'documents', label: 'Originals' },
            { id: 'after', label: 'Probation' },
            { id: 'date-check', label: 'Notice proof' },
            { id: 'faq', label: 'FAQ' },
          ]}
          checkedLine={
            <>
              {`${R.advtNo} · Last checked ${formatDate(R.checkedOn)} by `}
              <Link href={MAINTAINER_URL} className={A}>
                {MAINTAINER}
              </Link>
              {' · '}
              <a href="#sources-trail" className={A}>
                Official sources &amp; update log ↓
              </a>
            </>
          }
        />

        <div className={`${WRAP} mt-5 space-y-8`}>
          <div className="lg:[&>section]:grid-cols-1 lg:[&>section>div]:col-span-1">
            <LastDateCountdown recruitmentId={ID} label="Army Direct Entry Havildar / Naib Subedar (Sports) 07/2026" />
          </div>

          <section id="by-post" className={CARD} aria-labelledby="by-post-title">
          <h2 id="by-post-title" className={H2}>
            The Indian Army sports quota last date is for a letter, not a website
          </h2>
          <p className={P}>
            Intake 07/2026 has no website form. The form sits at the end of the notice. Print it on A4 paper. Fill it by
            hand, sign it, add your left thumb print and paste a colour photo. Do not staple the photo.
          </p>
          <p className={P}>
            Note (a) under the form names three things for the envelope. Self-attest a copy of each: Class 10
            certificate, Aadhaar, sports certificates. Your name and birth date must match the Class 10 certificate
            exactly.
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
              Para 2 says &quot;Registered post only&quot;. Speed Post is refused &quot;due to security aspects&quot;.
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

        <section id="birth" className={CARD} aria-labelledby="birth-title">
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

        <section id="rank" className={CARD} aria-labelledby="rank-title">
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
            {`The result must come from ${formatDate(ACHIEVED_FROM)} or later. An older medal does not count here, however big. Shortlisting goes by the higher results first (para 30.2).`}
          </p>
          <p className={P}>
            {`Para 1 lists ${SPORTS.length} sports: ${SPORTS.join(', ')}. The list numbers Judo and Kayaking both as 12, so it stops at 23. Most rows also name the events, positions or weight classes wanted.`}
          </p>
        </section>

        <section id="trials" className={CARD} aria-labelledby="trials-title">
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
            Women need 162 cm. Women from the North-East, Gorkhas, Garhwalis, Ladakhis and recognised tribal areas get 4
            cm off (para 10.4). Men&apos;s height depends on the region (para 8.1):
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

        <section id="documents" className={CARD} aria-labelledby="documents-title">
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
            the Indian Army sports quota recruitment last date. Without the originals you cannot take part. Photocopies
            of mark sheets are allowed only with an ink-signed letter from your school or college saying it holds the
            originals.
          </p>
          <p className={P}>
            One slip in the notice: note (b) under the form sends you to &quot;Para 26 (a) to (j)&quot;. Para 26 is
            about doping. The document list is really para 29.1 to 29.10.
          </p>
        </section>

        <section id="after" className={CARD} aria-labelledby="after-title">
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
            <li>A ban by the anti-doping body NADA means discharge at once.</li>
            <li>You can be posted anywhere in the world. Promotion is possible up to Subedar Major.</li>
            <li>A police check of your record is needed before you join (para 30.9).</li>
          </ul>
        </section>

        <section id="date-check" className={CARD} aria-labelledby="date-check-title">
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
        </section>

        <section id="faq" className={CARD} aria-labelledby="faq-title">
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
    <RelatedAside excludeId={ID} />
    </>
  );
}
