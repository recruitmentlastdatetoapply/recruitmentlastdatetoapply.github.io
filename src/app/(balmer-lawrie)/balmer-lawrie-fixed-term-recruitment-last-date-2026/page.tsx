// Balmer Lawrie fixed-term (FTC) posts, Ref BL/HR/CHR/RECT/RECFT/202627/0004 dated 2 Dec 2026. Online window 10:00
// on 2 Dec to 23:59 on 25 Dec 2026 (Christmas Day); age and experience counted on 25 Dec. 13 posts, one seat each,
// 3-year contract; two Chittoor posts pay less than their grade elsewhere; one SC seat shared across posts 8–10.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { DOCS, FAQ, POSTS, RESERVATION, STEPS } from './content';

const ID = 'balmer-lawrie-ftc-0004-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const CHECK_TIME = '12:39 PM IST';
const FILE_MADE = '2026-12-09';

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;

const WINDOW = daysBetween(R.start, R.end);
const LATE = daysBetween(R.start, FILE_MADE);
const LEFT = daysBetween(FILE_MADE, R.end);
const LOW = Math.min(...POSTS.map((p) => p.takeHome));
const HIGH = Math.max(...POSTS.map((p) => p.takeHome));
const byNo = (n: number) => POSTS.find((p) => p.n === n)!;
const HR_GAP = byNo(7).takeHome - byNo(6).takeHome;
const QA_GAP = byNo(8).takeHome - byNo(9).takeHome;
const FRESHER = POSTS.filter((p) => p.need.includes('Freshers')).length;

const H1 = 'Balmer Lawrie Recruitment Last Date 2026: 25 December, Christmas Night, for 13 Contract Posts';
const TITLE = `Balmer Lawrie Recruitment Last Date 2026: 25 Dec, 11:59 PM – 13 Fixed-Term Posts, Rs ${LOW.toLocaleString('en-IN')} to ${HIGH.toLocaleString('en-IN')} a Month`;
const DESCRIPTION = `The Balmer Lawrie recruitment last date for 13 fixed-term posts is ${weekday(R.end)}, ${formatDate(R.end)} at 11:59 PM, Christmas Day. Age and experience are counted that same day. Assistant Manager (Civil, IT, HR, Sales), Officer and Junior Officer posts. Plain guide.`;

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

const lim = (base: number) => ({
  UR: base,
  EWS: base,
  OBC: base + 3,
  SC: base + 5,
  ST: base + 5,
  'PwBD-UR': base + 10,
  'PwBD-OBC': base + 13,
  'PwBD-SC/ST': base + 15,
});

export default function BalmerLawrieFixedTermLastDatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Balmer Lawrie Recruitment Last Date 2026: Countdown to 25 December and Age Check on the Same Day',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 11:59 PM on 25 December 2026, the Balmer Lawrie recruitment last date for fixed-term posts',
      'All 13 posts with grade, place, age limit and maximum take-home pay',
      'Age check on 25 December 2026 for the 35, 32 and 30 year limits',
      'How the fixed-term and regular advertisements of 2 December differ',
    ],
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Balmer Lawrie & Co. Ltd.|Balmer Lawrie & Co Ltd|Balmer Lawrie|BALMER LAWRIE & CO LTD|BL|बामर लॉरी एंड कं. लिमिटेड"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'Balmer Lawrie recruitment last date', url: PATH },
        ]}
      />

      <header className="mt-3">
        <p className="text-xs font-semibold text-gray-500">
          Ref {R.advtNo}, dated {formatDate(R.noticeDate!)} · Current Openings table read {formatDate(R.checkedOn)},{' '}
          {CHECK_TIME}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-black text-gray-900 leading-tight">{H1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          <Link href={MAINTAINER_URL} className={A}>
            {MAINTAINER}
          </Link>{' '}
          went through all 12 pages of the{' '}
          <a href={DOCS.advt} target="_blank" rel="noopener noreferrer" className={A}>
            fixed-term advertisement
          </a>{' '}
          and the{' '}
          <a href={DOCS.openings} target="_blank" rel="noopener noreferrer" className={A}>
            Current Openings table
          </a>{' '}
          to write this.
        </p>
      </header>

      <div className="mt-5 rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
        <p className="text-sm font-semibold text-gray-300">Online forms shut at</p>
        <p className="mt-1 text-2xl sm:text-3xl font-black leading-snug">
          {weekday(R.end)}, {formatDate(R.end)}, 11:59 PM
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-gray-200 list-disc pl-5">
          <li>That is Christmas Day, a public holiday.</li>
          <li>Your age and work years are both counted on that same day.</li>
          <li>13 posts with one seat each, on a 3-year contract. No fee is mentioned.</li>
        </ul>
      </div>

      <div className="mt-5">
        <LastDateCountdown recruitmentId={ID} label="Balmer Lawrie fixed-term posts (Ref 0004)" />
      </div>

      <div className="max-w-3xl">
        <section id="window" className="mt-10 scroll-mt-6" aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            The Balmer Lawrie recruitment last date falls on Christmas night
          </h2>
          <p className={P}>
            Balmer Lawrie &amp; Co. Ltd. is a government company under the Ministry of Petroleum and Natural Gas. It
            makes steel barrels and greases, and runs travel and logistics businesses. Page 9 of its advertisement says
            the form is open from 10 AM on 2 December to 11:59 PM on 25 December 2026.
          </p>
          <p className={P}>
            {`So the Balmer Lawrie recruitment last date is a holiday. Offices may be shut that day. If something goes wrong, the only help route on page 9 is the portal's "Feedback" link. The careers page also says the receipt email can take up to 30 minutes, so finish well before 11:30 PM.`}
          </p>
          <p className={P}>
            {`On paper the window is ${WINDOW} days. But this PDF was made on ${formatDate(FILE_MADE)}, ${LATE} days into the window. The table links to it carry the same date. We found no earlier copy. If there was none, readers had ${LEFT} days from that point.`}
          </p>
        </section>

        <section id="posts" className="mt-10 scroll-mt-6" aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            {`13 posts, one seat each, paying ${rs(LOW)} to ${rs(HIGH)} a month`}
          </h2>
          <p className={P}>
            The pay below is the most you can take home each month, before tax (page 9). The second figure is the yearly
            cost to the company (CTC). FTE means fixed-term executive. FTO means fixed-term officer.
          </p>
          <div className="mt-4 space-y-2">
            {POSTS.map((p) => (
              <div key={p.n} className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="font-bold text-gray-900">
                  {p.n}. {p.role}
                </p>
                <p className="mt-1 text-sm text-gray-700">
                  {`${p.grade} · ${p.place} · age up to ${p.age} · up to ${rs(p.takeHome)} a month (CTC Rs ${p.ctc} lakh)`}
                </p>
                <p className="mt-1 text-sm text-gray-700">{p.need}</p>
              </div>
            ))}
          </div>
          <p className={P}>
            {`Freshers can apply to only ${FRESHER} posts, the Junior Officer ones. Every other post asks for at least 2 years of work.`}
          </p>
        </section>

        <section id="chittoor" className="mt-10 scroll-mt-6" aria-labelledby="chittoor-title">
          <h2 id="chittoor-title" className={H2}>
            Same grade, lower pay at Chittoor
          </h2>
          <p className={P}>
            {`Two posts at the Chittoor Industrial Packaging plant pay less than the same grade elsewhere. The FTE-1 Assistant Manager [HR & Administration] there gets ${rs(byNo(6).takeHome)}. That is ${rs(HR_GAP)} below the FTE-1 Civil post in Chennai. The FTO-2 Officer [Quality] gets ${rs(byNo(9).takeHome)}, ${rs(QA_GAP)} below the FTO-2 Officer in Chennai.`}
          </p>
          <p className={P}>
            The advertisement does not explain the gap. Condition 15 also lets the company offer a lower grade and pay
            than the one you applied for.
          </p>
        </section>

        <section id="age" className="mt-10 scroll-mt-6" aria-labelledby="age-title">
          <h2 id="age-title" className={H2}>
            Age limits of 35, 32 and 30, counted on 25 December itself
          </h2>
          <p className={P}>
            Age and work years are both measured on 25.12.2026 (note 1, page 3). That is the closing day, not an earlier
            date. So work you do in December still counts.
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={R.eligibilityOn!}
              posts={[
                { name: 'Deputy Manager (FTE-2)', min: 0, max: lim(35) },
                { name: 'Assistant Manager (FTE-1)', min: 0, max: lim(32) },
                { name: 'Officer or Junior Officer (FTO-2, FTO-1)', min: 0, max: lim(30) },
              ]}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="advertisement pages 1–3 (Max. Age) and page 10 (relaxation table)"
              reading="Pages 1–3 give only an upper age. Page 10 adds 3 years for OBC, 5 for SC and ST, and 10, 13 or 15 for PwBD. It does not say whether these extra years apply to unreserved seats."
            />
          </div>
        </section>

        <section id="seats" className="mt-10 scroll-mt-6" aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            One SC seat, shared by three Officer posts
          </h2>
          <p className={P}>Page 10 does not reserve seats post by post. It groups the posts, like this:</p>
          <ul className={UL}>
            {RESERVATION.map((r) => (
              <li key={r.posts}>
                <strong>{r.posts}:</strong> {r.seats}
              </li>
            ))}
          </ul>
          <p className={P}>
            So one of the three Officer posts (Electrical, Quality or SCM) is for an SC candidate. The page does not say
            which one.
          </p>
        </section>

        <section id="apply" className="mt-10 scroll-mt-6" aria-labelledby="apply-title">
          <h2 id="apply-title" className={H2}>
            Applying on the SAP careers portal
          </h2>
          <p className={P}>
            Balmer Lawrie uses an SAP e-recruitment site, careers.balmerlawrie.com. Making a profile is not enough (page
            9, point 3).
          </p>
          <ol className="mt-2 space-y-1.5 text-gray-800 list-decimal pl-5 leading-relaxed">
            {STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className={P}>
            Shortlisted people get an email for a test and/or interview. Bring original papers and photocopies. Without
            them, you cannot sit the interview and get no travel money (condition 26).
          </p>
        </section>

        <section id="two-ads" className="mt-10 scroll-mt-6" aria-labelledby="two-ads-title">
          <h2 id="two-ads-title" className={H2}>
            Two Balmer Lawrie advertisements close on 25 December
          </h2>
          <p className={P}>
            The same table also lists advertisement 0003, also dated 2 December. It has 5 regular posts, from grade E1
            to E8. Its file is dated 1 December. The Balmer Lawrie closing date 2026 for both is 25 December at 11:59
            PM.
          </p>
          <p className={P}>
            Both offer an Assistant Manager [Sales &amp; Marketing] post. In 0003 it is a regular E1 post (pay scale Rs
            40,000–1,40,000) at Cold Chain, Kolkata, for people up to 27 with 1 year of experience. In this contract
            round it is FTE-1 at Okhla, up to age 32, with 2 years.
          </p>
          <p className={P}>
            The Okhla FTE-1 Sales post was tried before. Balmer Lawrie&apos;s Selected Candidates list shows &quot;No
            Selection&quot; against it.
          </p>
        </section>

        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="date-check-title">
          <h2 id="date-check-title" className={H2}>
            Where an extension of the Balmer Lawrie last date would show
          </h2>
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 leading-relaxed">
            {`${formatDate(R.checkedOn)}, ${CHECK_TIME}: Current Openings showed 18 entries. Each of the 13 FTC rows said "December 25, 2026", and its Corrigendum cell was empty.`}
          </div>
          <p className={P}>
            Page 9, point 9 and condition 28 say any extension or cancellation will appear only on the company website.
            The table has its own Corrigendum column, so look there first. The site may ask for a language when it
            opens; choose Eng.
          </p>

          <Shot
            src="/images/how-to-check/balmer-lawrie-ftc-2026-openings-row.jpg"
            w={711}
            h={308}
            alt="balmerlawrie.com Current Openings filtered for Civil: row 12 Assistant Manager [Civil] (1), December 25, 2026 and View File (2), empty Corrigendum cell (3), 1 of 18 entries (4)"
          >
            Picture 1, the Current Openings table, searched for &quot;Civil&quot;. (1) Row 12, Assistant Manager
            [Civil]. (2) &quot;December 25, 2026&quot; and the View File link. (3) The empty Corrigendum cell. (4) One
            row out of 18. All 13 FTC rows open the same PDF.
          </Shot>
          <Shot
            src="/images/how-to-check/balmer-lawrie-ftc-2026-how-to-apply.jpg"
            w={1000}
            h={244}
            alt="Advertisement page 9, How to Apply: Employment Opportunities tab (1), 1000 hours on 02.12.2026 till 2359 hours on 25.12.2026 (2), changes on the company website only (3)"
          >
            Picture 2, &quot;How to Apply&quot; on page 9. (1) Point 2: apply under the Employment Opportunities tab.
            (2) Point 5: the window, which the PDF itself marks in yellow. (3) Point 9: any change goes on the company
            website only.
          </Shot>

          <h3 className="mt-6 text-lg font-bold text-gray-900">Our record for this page</h3>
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
            Fee, scribe help, posting place and the waiting list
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
          formHost="careers.balmerlawrie.com (SAP e-recruitment), linked from balmerlawrie.com/careers/current-openings"
          sources={[
            { label: 'Fixed-term advertisement 0004, 2 Dec 2026 (12 pages)', href: DOCS.advt },
            { label: 'Balmer Lawrie Current Openings', href: DOCS.openings },
            { label: 'Candidate registration (SAP portal)', href: DOCS.register },
            { label: 'Employment Opportunities (SAP portal)', href: DOCS.portal },
            { label: 'Regular-post advertisement 0003, 2 Dec 2026', href: DOCS.regular },
            { label: 'Selected Candidates list', href: DOCS.selected },
          ]}
          updates={R.changes}
        />
      </div>
    </article>
  );
}
