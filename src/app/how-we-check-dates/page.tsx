import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import { siteConfig, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { SITE_CHECKED_AT, formatDate, formatTime } from '@/lib/recruitments';

const TITLE = 'How We Check Last Dates and How the Countdown, Age Check and Reminders Work';
const DESCRIPTION =
  'The one place that explains our method: which sources a date may come from, how the days-left countdown counts in IST, how the age check reads “not above 32 years”, and how corrections are made.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/how-we-check-dates/` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/how-we-check-dates/`, type: 'article' },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const UL = 'mt-3 list-disc pl-5 space-y-2 text-gray-800 leading-relaxed max-w-[72ch]';
const A = 'text-blue-700 underline';

export default function HowWeCheckPage() {
  return (
    <>
      <article data-unique-scope="method" data-names="" className="pb-6">
        <CenterpieceSection
          breadcrumb={[
            { name: 'Last dates', url: '/' },
            { name: 'How we check dates', url: '/how-we-check-dates/' },
          ]}
          h1={TITLE}
          centerpieceText="Every recruitment guide on this site links here instead of repeating shared rules. Dates come strictly from the recruiting organisation’s official advertisement PDF, corrigendum, careers page or application form—never job portals or Telegram. This page documents how IST countdowns, days-left labels, age checks, extension records, screenshots, reminders and corrections work."
          figureMedia={
            <svg
              viewBox="0 0 540 190"
              width="540"
              height="190"
              role="img"
              aria-labelledby="method-svg-t method-svg-d"
              className="w-full h-auto block bg-white"
            >
              <title id="method-svg-t">Source verification and IST clock rules</title>
              <desc id="method-svg-d">Allowed sources are advertisement PDFs, corrigenda, careers pages and official forms; disallowed sources are job portals, news sites and Telegram.</desc>
              <text x="18" y="26" fontSize="13" fontWeight="700" fill="#111827">Allowed vs. Rejected Date Sources</text>
              <rect x="18" y="48" width="244" height="118" rx="10" fill="#f0fdf4" stroke="#15803d" strokeWidth="1.5" />
              <text x="34" y="72" fontSize="12" fontWeight="700" fill="#166534">Accepted primary sources</text>
              <text x="34" y="96" fontSize="12" fill="#1f2937">• Official advertisement PDF</text>
              <text x="34" y="116" fontSize="12" fill="#1f2937">• Corrigendum / addendum</text>
              <text x="34" y="136" fontSize="12" fill="#1f2937">• Careers page &amp; portal form</text>
              <rect x="278" y="48" width="244" height="118" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
              <text x="294" y="72" fontSize="12" fontWeight="700" fill="#991b1b">Never copied from</text>
              <text x="294" y="96" fontSize="12" fill="#1f2937">• Job portals &amp; blogs</text>
              <text x="294" y="116" fontSize="12" fill="#1f2937">• News websites</text>
              <text x="294" y="136" fontSize="12" fill="#1f2937">• Telegram channels</text>
            </svg>
          }
          figureCaption="Dates are copied exclusively from the recruiting organisation’s own documents, never from third-party job portals or messaging channels."
          factsLabel="Method summary"
          facts={[
            { label: 'Time zone', value: 'Indian Standard Time (IST)' },
            { label: 'Default close time', value: '11:59 PM IST (only if unprinted)' },
            { label: 'Refresh cadence', value: 'Live clock every 30s in browser' },
            { label: 'Urgency highlight', value: '3 days left or less (orange)' },
            { label: 'Privacy', value: 'DOB and reminders stay on device' },
          ]}
          listTitle="Verification rules at a glance"
          listItems={[
            <>Keep advertisement number, official link, page number, and check date.</>,
            <>State missing closing times honestly rather than guessing.</>,
            <>Track post-deadline steps (admit cards, exams, results) on the same URL.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">Tool behaviour</caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Tool</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Runs where</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-normal">Countdown</th>
                  <td className="p-2">Device clock (IST)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-normal">Age check</th>
                  <td className="p-2">Browser only (DOB never sent)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Reminders</th>
                  <td className="p-2">Your Google Calendar</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLinks={[
            { id: 'sources', label: 'Allowed sources' },
            { id: 'countdown', label: 'Countdown' },
            { id: 'days-left', label: 'Days left' },
            { id: 'age', label: 'Age check' },
            { id: 'extensions', label: 'Extensions' },
            { id: 'screenshots', label: 'Screenshots' },
            { id: 'after', label: 'After closing' },
            { id: 'reminders', label: 'Reminders & privacy' },
            { id: 'which-pages', label: 'Page criteria' },
            { id: 'corrections', label: 'Corrections' },
          ]}
          checkedLine={
            <>
              {`Written by `}
              <Link href={MAINTAINER_URL} className={A}>{MAINTAINER}</Link>
              {` · Sources last checked ${formatDate(SITE_CHECKED_AT)}, ${formatTime(SITE_CHECKED_AT.slice(11))} IST · `}
              <a href="#corrections" className={A}>Corrections ↓</a>
            </>
          }
        />

        <div className={`${WRAP} mt-6 space-y-6`}>
          <section id="sources" className={CARD}>
            <h2 className={H2}>Where a date may come from</h2>
            <p className={P}>
              Only from the recruiting organisation itself: its advertisement PDF, a corrigendum or addendum, its careers
              page, or the official application form that the careers page links to (often hosted by IBPS). Job portals,
              news sites and Telegram channels only tell us that a notice exists; nothing is copied from them.
            </p>
            <p className={P}>
              Every listing keeps its proof: the advertisement number, the link to the notice, the page where the date
              was read, and the date of that check. When a notice is silent on something, such as a closing time, the
              listing says so instead of filling the gap.
            </p>
          </section>

          <section id="countdown" className={CARD}>
            <h2 className={H2}>How the countdown counts</h2>
            <ul className={UL}>
              <li>It counts to the closing time printed in the notice, in Indian Standard Time. UPSC, for example, prints 6 PM (1800 hrs).</li>
              <li>When the notice and the form print no time, it counts to 11:59 PM IST on the last date. That is the latest the form could close, not a promise that it stays open until then.</li>
              <li>Where a notice says registration is complete only after the fee is paid, the fee deadline is treated as part of the last date.</li>
              <li>It runs in your browser from your device’s clock and refreshes every 30 seconds. The page as first delivered shows the count as of our last check, labelled that way, until your browser takes over.</li>
              <li>If an official extension appears, the date is changed with a link to it, and the countdown and reminders follow.</li>
            </ul>
          </section>

          <section id="days-left" className={CARD}>
            <h2 className={H2}>How “days left” is worked out for each deadline</h2>
            <p className={P}>
              Days left is the number of calendar days from today in IST to the deadline date. On the deadline itself it
              shows “Today”, and the day after it shows “Passed”. A deadline three days away or less turns orange. A
              date the notice calls tentative, such as an exam month, is marked “Tentative” and never counted down.
            </p>
          </section>

          <section id="age" className={CARD}>
            <h2 className={H2}>How the age check works</h2>
            <p className={P}>
              Your age is worked out in completed years, months and days on the cut-off date printed in the notice.
              “Not above 32 years” is read the usual way: you are eligible until the day before your 33rd birthday. The
              birth-date window shown under the check comes from the same rule: born on or after the day after you
              would turn the upper limit plus one, and on or before the day you turn the minimum age.
            </p>
            <p className={P}>
              Category relaxations are typed from the notice’s own table, post by post. If you are within a month of a
              limit, the check tells you to confirm with the notice, because organisations sometimes word the boundary
              differently. The check runs in your browser; your date of birth is not sent anywhere.
            </p>
          </section>

          <section id="extensions" className={CARD}>
            <h2 className={H2}>How extension records are built</h2>
            <p className={P}>
              For an organisation that publishes many advertisements, we compare the last date printed in each
              advertisement PDF with the final last date shown on its careers page, an extension notice or a
              corrigendum. Only advertisements that have closed are counted, and the date the record was read is shown
              under it. A record shows what happened, not what will happen; nobody outside the organisation knows
              whether a deadline will move.
            </p>
          </section>

          <section id="screenshots" className={CARD}>
            <h2 className={H2}>How the screenshots are made</h2>
            <p className={P}>
              Screenshots are taken from the official page on the date written under them. The fields that matter are
              outlined and numbered, and the rest is dimmed. Browser tabs, bookmarks and anything personal are cropped
              out and replaced with a plain address bar showing the official address. Nothing on the page itself is
              edited.
            </p>
          </section>

          <section id="after" className={CARD}>
            <h2 className={H2}>What a page does after the last date</h2>
            <p className={P}>
              The page stays at the same address. The countdown changes to a closed notice, shows any print deadline
              that is still open, and points to the next official step. Admit cards, exam dates and results are added
              with the date they were checked, so the page stays useful for people who applied.
            </p>
          </section>

          <section id="reminders" className={CARD}>
            <h2 className={H2}>Reminders and your privacy</h2>
            <p className={P}>
              “Remind me” buttons open a pre-filled event in your own Google Calendar. We never see it. The site has no
              accounts, forms or analytics; see the{' '}
              <Link href="/privacy-policy/" className={A}>privacy policy</Link>.
            </p>
          </section>

          <section id="which-pages" className={CARD}>
            <h2 className={H2}>Which recruitments get their own page</h2>
            <p className={P}>
              Every verified recruitment appears on the <Link href="/" className={A}>last dates list</Link>. A separate
              page is made only when the notice gives readers something worth a page: several deadlines that are easy to
              confuse, a careers page that hides the post, an extension history, an unusual rule, or a large number of
              applicants. A page is never made just because a notice exists.
            </p>
          </section>

          <section id="corrections" className={CARD}>
            <h2 className={H2}>Corrections</h2>
            <p className={P}>
              If a date here differs from the official source, the official source is right. Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={A}>{CONTACT_EMAIL}</a> or{' '}
              <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={A}>report it on GitHub</a>{' '}
              with the official link. Each fix is written into the update log of the page it affects, including what
              was wrong.
            </p>
          </section>
        </div>
      </article>
      <RelatedAside />
    </>
  );
}
