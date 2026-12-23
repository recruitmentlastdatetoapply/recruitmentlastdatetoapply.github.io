import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import { siteConfig, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate } from '@/lib/recruitments';

export const metadata: Metadata = {
  title: 'About: who runs this site and how dates are checked',
  description:
    'Recruitment Last Date To Apply is an independent site that lists last dates for Indian government recruitments, checked against official notices.',
  alternates: { canonical: `${siteConfig.url}/about/` },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const A = 'text-blue-700 underline';

export default function AboutPage() {
  const orgs = [...new Set(RECRUITMENTS.map((r) => r.organisation))];

  return (
    <>
      <article className="pb-6">
        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'About', url: '/about/' },
          ]}
          h1="About Recruitment Last Date To Apply"
          centerpieceText={`Recruitment Last Date To Apply is an independent directory showing ${RECRUITMENTS.length} verified Indian government recruitment closing dates across ${orgs.length} organisations. Run by ${MAINTAINER} (B.Tech), the site reads official advertisements directly, notes closing times and missing details honestly, charges nothing, and is not connected with any government body or bank.`}
          figureMedia={
            <svg
              viewBox="0 0 540 190"
              width="540"
              height="190"
              role="img"
              aria-labelledby="about-flow-title about-flow-desc"
              className="w-full h-auto block bg-white"
            >
              <title id="about-flow-title">Independent date verification workflow</title>
              <desc id="about-flow-desc">Three steps: read official notice PDF, record dates and gaps honestly, and publish with source link and public correction log.</desc>
              <text x="18" y="26" fontSize="13" fontWeight="700" fill="#111827">How Every Listing Is Published</text>
              <rect x="18" y="52" width="156" height="92" rx="10" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
              <text x="96" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">1. Official PDF</text>
              <text x="96" y="106" textAnchor="middle" fontSize="12" fill="#374151">Careers page or</text>
              <text x="96" y="122" textAnchor="middle" fontSize="12" fill="#374151">application portal</text>
              <rect x="192" y="52" width="156" height="92" rx="10" fill="#f0fdf4" stroke="#15803d" strokeWidth="1.5" />
              <text x="270" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">2. Verify Dates</text>
              <text x="270" y="106" textAnchor="middle" fontSize="12" fill="#374151">Time, fee, cut-off</text>
              <text x="270" y="122" textAnchor="middle" fontSize="12" fill="#374151">and stated gaps</text>
              <rect x="366" y="52" width="156" height="92" rx="10" fill="#fefce8" stroke="#b45309" strokeWidth="1.5" />
              <text x="444" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">3. Public Log</text>
              <text x="444" y="106" textAnchor="middle" fontSize="12" fill="#374151">Link source PDF</text>
              <text x="444" y="122" textAnchor="middle" fontSize="12" fill="#374151">&amp; track fixes</text>
            </svg>
          }
          figureCaption="Every deadline passes three steps: reading the primary notice, recording explicit closing times or gaps, and keeping an open correction trail."
          factsLabel="Site overview"
          facts={[
            { label: 'Maintainer', value: <Link href={MAINTAINER_URL} className={A}>{MAINTAINER} (B.Tech)</Link> },
            { label: 'Independence', value: 'Not a government or bank site' },
            { label: 'Listings tracked', value: `${RECRUITMENTS.length} verified notices` },
            { label: 'Organisations', value: `${orgs.length} recruiters` },
            { label: 'Last checked', value: formatDate(SITE_CHECKED_AT) },
            { label: 'Cost to visitors', value: 'Free (no accounts or sign-ups)' },
          ]}
          listTitle="Quick principles"
          listItems={[
            <>Copy dates strictly from official PDFs, corrigenda, or portals.</>,
            <>Label unprinted closing times as not stated instead of guessing.</>,
            <>Accept corrections openly by email or public GitHub issue.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">Key site pages</caption>
              <tbody>
                <tr className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-normal"><Link href="/how-we-check-dates/" className={A}>How we check dates</Link></th>
                  <td className="p-2">Full checking method &amp; tool rules</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-normal"><Link href={MAINTAINER_URL} className={A}>{MAINTAINER}</Link></th>
                  <td className="p-2">Maintainer profile &amp; checked list</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal"><Link href="/privacy-policy/" className={A}>Privacy policy</Link></th>
                  <td className="p-2">No accounts, forms or analytics</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLinks={[
            { id: 'who-runs', label: 'Who runs it' },
            { id: 'coverage', label: 'What we cover' },
            { id: 'how-we-check', label: 'How we check dates' },
            { id: 'corrections', label: 'Corrections & contact' },
            { id: 'not', label: 'What this site is not' },
          ]}
          checkedLine={
            <>
              {`Sources last checked ${formatDate(SITE_CHECKED_AT)} by `}
              <Link href={MAINTAINER_URL} className={A}>{MAINTAINER}</Link>
              {' · '}
              <a href="#corrections" className={A}>Corrections &amp; contact ↓</a>
            </>
          }
        />

        <div className={`${WRAP} mt-6 space-y-6`}>
          <section id="who-runs" className={CARD}>
            <h2 className={H2}>Who runs it</h2>
            <p className={P}>
              The site is run and its dates are checked by{' '}
              <Link href={MAINTAINER_URL} className={A}>{MAINTAINER}</Link>{' '}
              (B.Tech). It is an independent site. It is not run by, or connected with, any government body, bank or
              recruitment board, and it does not charge or collect anything from visitors.
            </p>
          </section>

          <section id="coverage" className={CARD}>
            <h2 className={H2}>What we cover</h2>
            <p className={P}>
              We list a recruitment only after checking its official notice ourselves, so the list is deliberately small
              and grows as we verify more. Organisations listed right now: {orgs.join(', ')}.
            </p>
          </section>

          <section id="how-we-check" className={CARD}>
            <h2 className={H2}>How we check dates</h2>
            <p className={P}>
              In short: dates come only from the recruiting organisation’s own sources, each listing records where and
              when it was checked, and gaps in a notice are stated rather than guessed. The full method, including how
              the countdown and age check work, is on{' '}
              <Link href="/how-we-check-dates/" className={A}>How we check dates</Link>.
            </p>
          </section>

          <section id="corrections" className={CARD}>
            <h2 className={H2}>Corrections and contact</h2>
            <p className={P}>
              If a date here does not match the official notice, or a recruitment is missing, email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={A}>{CONTACT_EMAIL}</a> or{' '}
              <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={A}>report it on GitHub</a>{' '}
              with a link to the notice. Reports are public. We check each one against the notice and record the fix in
              the listing’s history.
            </p>
          </section>

          <section id="not" className={CARD}>
            <h2 className={H2}>What this site is not</h2>
            <p className={P}>
              It is not an application portal and does not give exam coaching, eligibility rulings or job guarantees.
              The official notice is always the final word. Read it fully before you apply.
            </p>
            <p className="mt-4">
              <Link href="/" className={`${A} font-semibold`}>See the last dates</Link>
            </p>
          </section>
        </div>
      </article>
      <RelatedAside />
    </>
  );
}
