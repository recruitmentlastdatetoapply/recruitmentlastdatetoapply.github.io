// ESIC Insurance Medical Officer Gr.-II through UPSC's CMSE-2025 PRATIBHA Setu list: a posted application that must
// reach ESIC HQ by 01.02.2027, 871 seats against 764 names on ESIC's copy of the list, merit on CMSE marks, the
// eligibility dates that are not the closing date, and the January 2026 round for comparison.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AGE_POSTS, CHECKLIST, DOCS, FAQ, JAN, LIST, PWBD, SEATS } from './content';

const ID = 'esic-imo-gr2-cmse-2025';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const FAR_CLOSE = '2027-02-08';
const CMSE_CLOSE = '2025-03-11';
const ROW_READ = '4:06 PM IST';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wd = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];

const FRESH = SEATS.reduce((a, s) => a + s.fresh, 0);
const BACKLOG = SEATS.reduce((a, s) => a + s.backlog, 0);
const TOTAL = FRESH + BACKLOG;
const SHORT = TOTAL - LIST.names;
const WINDOW = daysBetween(R.start, R.end);
const J_WINDOW = daysBetween(JAN.advert, JAN.close);
const J_TO_LIST = daysBetween(JAN.close, JAN.selectList);
const J_TO_DV = daysBetween(JAN.close, JAN.dvFrom);

const H1 = `ESIC IMO Grade 2 Recruitment Last Date 2027: Posted Form Must Reach Delhi by 1 February`;
const TITLE = `ESIC IMO Grade 2 Last Date 2027: 1 Feb by Speed Post – ${TOTAL} Seats, ${LIST.names} Names on the CMSE-2025 List`;
const DESCRIPTION = `ESIC's Insurance Medical Officer Gr.-II round for UPSC CMSE-2025 PRATIBHA Setu doctors: the signed form must reach ESIC HQ, New Delhi by ${wd(R.end)} ${formatDate(R.end)} (${formatDate(FAR_CLOSE)} for remote areas). ${TOTAL} seats, ${LIST.names} listed names, merit on CMSE marks, age on 1 Aug 2025.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const H2 = 'text-2xl font-black text-gray-900';
const LINK = 'text-blue-700 underline';
const CELL = 'px-3 py-2 align-top';

function Shot({ src, w, h, alt, scroll }: { src: string; w: number; h: number; alt: string; scroll?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <a href={src} target="_blank" rel="noopener noreferrer" className={`block ${scroll ? 'min-w-[560px] sm:min-w-0' : ''}`}>
        <Image src={src} width={w} height={h} loading="lazy" alt={alt} className="w-full h-auto" />
      </a>
    </div>
  );
}

export default function EsicImoLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ESIC IMO Gr.-II (CMSE-2025): Postal Deadline, Seats vs Listed Doctors, Age on 1 Aug 2025',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to the ${formatDate(R.end)} receipt date`,
      'Seats by category with backlog, set against the number of names on the CMSE-2025 list',
      'Age check on 01.08.2025',
      'The January 2026 round: seats, list size, select list and dossier verification',
      'Checklist for the posted application',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/esic-imo-gr2-cmse-2025-recruitments-row.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Employees' State Insurance Corporation|Employees’ State Insurance Corporation|ESI Corporation|ESIC|Insurance Medical Officer Grade-II|Insurance Medical Officers Grade-II|IMO Gr.-II|IMO Gr. II|IMO Grade 2|IMO|ईएसआईसी"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
      />

      <header className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-700">
          Level 10 · ₹56,100–1,77,500 + NPA · no exam of its own
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={DOCS.advert} target="_blank" rel="noopener noreferrer" className={LINK}>
            Advertisement (26 pages)
          </a>{' '}
          ·{' '}
          <a href={DOCS.list} target="_blank" rel="noopener noreferrer" className={LINK}>
            CMSE-2025 list ESIC posted
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className={LINK}>
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-sm text-orange-300 font-bold">In the Joint Director&apos;s hands by</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {wd(R.end)}, {formatDate(R.end)}
        </p>
        <p className="text-base text-gray-100 mt-1">
          This is a paper form sent by Speed Post to Panchdeep Bhawan, New Delhi, and the date is for receipt, not posting.
          The notice gives no hour.
        </p>
        <ul className="mt-3 space-y-1 text-gray-100 text-base leading-relaxed list-disc pl-5">
          <li>
            {`${formatDate(FAR_CLOSE)} for applicants living in the North-East, Ladakh, the Andaman & Nicobar Islands, Lakshadweep, Lahaul & Spiti or Pangi.`}
          </li>
          <li>Only doctors on UPSC&apos;s CMSE-2025 PRATIBHA Setu list qualify, and rank comes from CMSE marks alone.</li>
        </ul>
      </div>

      <LastDateCountdown recruitmentId={ID} label="ESIC IMO Gr.-II (CMSE-2025)" />

      <div className="max-w-3xl">
        <section id="seats" className="mt-10 scroll-mt-6" aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            {TOTAL} seats, but ESIC&apos;s copy of the list has {LIST.names} names
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className={CELL}>Category</th>
                  <th className={`${CELL} text-right`}>Seats</th>
                </tr>
              </thead>
              <tbody>
                {SEATS.map((s) => (
                  <tr key={s.cat} className="border-t border-gray-200">
                    <td className={CELL}>{s.cat}</td>
                    <td className={`${CELL} text-right`}>
                      <span className="font-bold">{s.fresh + s.backlog}</span>
                      {s.backlog ? <span className="block text-xs text-gray-500">incl. {s.backlog} backlog</span> : null}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td className={CELL}>
                    PwBD, within the above
                    <span className="block text-xs text-gray-500">Category C (locomotor etc.) and D (specific learning disability)</span>
                  </td>
                  <td className={`${CELL} text-right`}>
                    {PWBD.catC} + {PWBD.catD}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-gray-800 leading-relaxed">
            The candidate list ESIC uploaded alongside is a printout from the PRATIBHA Setu portal dated {LIST.printed}. Its
            last line reads &quot;Showing 1 to {LIST.names} of {LIST.names} entries&quot;, {SHORT} fewer than the seats on
            offer, with the PERCENT column running from {LIST.top} down to {LIST.bottom}. The advertisement counts the list
            &quot;as on&quot; {formatDate(R.end)}, so the portal on that date, not this printout, decides who is eligible.
          </p>
        </section>

        <section id="merit" className="mt-10 scroll-mt-6" aria-labelledby="merit-title">
          <h2 id="merit-title" className={H2}>
            No ESIC test: rank is your CMSE-2025 score, released only with your consent
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Clause E: ESIC writes to listed candidates, applicants sign a consent for UPSC to share their CMSE-2025 marks,
            and a merit list is drawn from those marks. A form without the consent is rejected. The printed form leaves the
            exam year blank (&quot;final score in CMSE ____&quot;); write 2025.
          </p>
          <p className="mt-3 text-gray-800 leading-relaxed">
            You may apply before finishing the compulsory rotating internship, provided it is complete before appointment. A
            recognised MBBS under the Indian Medical Council Act schedules is the only degree asked for.
          </p>
        </section>

        <section id="dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            Age is fixed on 1 August 2025, and two lines still carry last round&apos;s labels
          </h2>
          <ul className="mt-3 space-y-2 text-gray-800 leading-relaxed list-disc pl-5">
            <li>Clause B caps age at 35, counted on 01.08.2025 (the January round used 01.08.2024).</li>
            <li>
              Other eligibility: as on {formatDate(CMSE_CLOSE)}, the CMSE-2025 application close (clause L-2); OBC and EWS
              certificates are judged against {formatDate(R.end)}.
            </li>
            <li>
              The OBC declaration in clause H(v) still says &quot;closing date i.e. 17.02.2026&quot;, which was the January
              2026 round&apos;s close; and the heading on page 1 says &quot;Combined Medical Services Examination - 2026&quot;
              while every other line says 2025.
            </li>
          </ul>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement clauses B and E(d)"
              reading="The notice gives 35 and says SC/ST/OBC/PwBD relaxation follows Government of India rules; the +5 (SC/ST), +3 (OBC) and +10 (PwBD) used here are our reading of those rules, not figures printed in the advertisement. ESIC staff and Government servants get up to 5 more years, which the tool does not add."
            />
          </div>
        </section>

        <section id="january" className="mt-10 scroll-mt-6" aria-labelledby="january-title">
          <h2 id="january-title" className={H2}>
            The CMSE-2024 round: {JAN.seats} seats, {JAN.names} names, {JAN.dvCalled} called for verification
          </h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            ESIC ran this same route ten months ago with the{' '}
            <a href={DOCS.janList} target="_blank" rel="noopener noreferrer" className={LINK}>
              CMSE-2024 list
            </a>
            . Its{' '}
            <a href={DOCS.janAdvert} target="_blank" rel="noopener noreferrer" className={LINK}>
              advertisement
            </a>{' '}
            of {formatDate(JAN.advert)} gave {J_WINDOW} days to {formatDate(JAN.close)} ({formatDate(JAN.farClose)} for remote
            areas). The select list followed on {formatDate(JAN.selectList)}, {J_TO_LIST} days after the close, and the{' '}
            <a href={DOCS.janDv} target="_blank" rel="noopener noreferrer" className={LINK}>
              dossier verification
            </a>{' '}
            of {JAN.dvCalled} candidates ran {formatDate(JAN.dvFrom)}–{formatDate(JAN.dvTo)} in Mayur Vihar, Delhi,{' '}
            {J_TO_DV} days after the close.
          </p>
          <p className="mt-3 text-gray-800 leading-relaxed">
            This round is almost four times larger in seats ({TOTAL} against {JAN.seats}) and gives {WINDOW} days from upload to
            receipt. What happened last time is a record, not a promise of the same timing.
          </p>
        </section>

        <section id="on-esic" className="mt-10 scroll-mt-6" aria-labelledby="on-esic-title">
          <h2 id="on-esic-title" className={H2}>
            On esic.gov.in/recruitments, row 2 under a Chennai ICMR notice
          </h2>
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-gray-800">
            <p className="font-bold text-gray-900">8 December 2026, {ROW_READ}</p>
            <p className="mt-1">
              Office &quot;Recruitment Branch&quot;, console 12827/2026, published 2026-12-08, last date shown as
              &quot;(2027-02-01)&quot;, with two PDFs: the advertisement (602.68 KB) and the CMSE-2025 list (572.22 KB). Row 1
              above it, from ESIC Medical College &amp; Hospital, K K Nagar, Chennai, is an unrelated ICMR project interview
              on 17 Dec.
            </p>
          </div>
          <div className="mt-4 space-y-5">
            <figure>
              <Shot
                src="/images/how-to-check/esic-imo-gr2-cmse-2025-recruitments-row.jpg"
                w={547}
                h={384}
                alt="esic.gov.in Recruitments table: 1 the K K Nagar Chennai row above, 2 the IMO Gr.-II advertisement and CMSE-2025 list links, 3 last date 2027-02-01"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                (1) the K K Nagar, Chennai row that sits on top and is not this recruitment; (2) the two links for this round;
                (3) the Last Date cell. In past IMO rounds ESIC added later notices (select list, dossier schedule) as new
                rows rather than editing this one, so search the table for &quot;Insurance Medical Officer&quot;.
              </figcaption>
            </figure>
            <figure>
              <Shot
                src="/images/how-to-check/esic-imo-gr2-cmse-2025-advert-page1.jpg"
                w={740}
                h={572}
                scroll
                alt="Advertisement page 1: 1 heading saying CMSE 2026, 2 body text saying CMSE-2025 and 01.02.2027, 3 vacancy row SC 81+48, ST 49+38, OBC 90+53, EWS 74, UR 438, total 871"
              />
              <figcaption className="mt-2 text-sm text-gray-700">
                <span className="text-xs text-gray-500" data-shared="hint">
                  Swipe sideways or tap to open full size.
                </span>{' '}
                (1) the heading&apos;s &quot;2026&quot;; (2) the body&apos;s CMSE-2025 and the {formatDate(R.end)} close; (3)
                the seat row, with backlog after each plus sign.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="envelope" className="mt-10 scroll-mt-6" aria-labelledby="envelope-title">
          <h2 id="envelope-title" className={H2}>
            What goes in the Speed Post cover
          </h2>
          <div className="mt-4">
            <PriorityTracker groups={CHECKLIST} storageKey={`tracker:${ID}`} />
          </div>
        </section>

        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Missing from the list, email, internship and the marks consent
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <summary className="font-bold text-gray-900 cursor-pointer">{f.q}</summary>
                <div className="mt-2 text-gray-800 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <RelatedLastDates excludeId={ID} />

        <PageTrail
          organisation="ESIC"
          sources={[
            { label: 'IMO Gr.-II advertisement, signed 03.12.2026 (PDF)', href: DOCS.advert },
            { label: 'CMSE-2025 candidate list as posted by ESIC (PDF)', href: DOCS.list },
            { label: `esic.gov.in Recruitments (${ROW_READ})`, href: DOCS.page },
            { label: 'January 2026 round: advertisement (PDF)', href: DOCS.janAdvert },
            { label: 'January 2026 round: dossier verification notice (PDF)', href: DOCS.janDv },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
