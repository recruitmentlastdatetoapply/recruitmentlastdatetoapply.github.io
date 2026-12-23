import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import HomeDeadlines from '@/components/home/HomeDeadlines';
import { ClosingHourBoard, DeadlineCalendar } from '@/components/home/HomeInsights';
import { siteConfig, REPORT_URL, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL } from '@/lib/config';
import { RECRUITMENTS, SITE_CHECKED_AT, daysBetween, formatDate, formatTime, type Recruitment } from '@/lib/recruitments';
import { SBI_SCO_DEADLINES } from '@/lib/sbi-extensions';
import { DRIVES as IPPB_DRIVES } from '@/app/(ippb)/ippb-cyber-security-expert-recruitment-last-date-2026/content';
import { PAST_DEADLINES as NSC_PAST } from '@/app/(nsc)/national-seeds-corporation-trainee-last-date-2026/content';

const KEYWORD = 'Recruitment Last Date to Apply';
const TITLE = `${KEYWORD} 2026: Govt Jobs Closing Soon`;
const DESCRIPTION =
  'Recruitment last date to apply for Indian govt jobs, nearest first: days left, closing time, fee date and official notice links, each checked against the notice.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'recruitment last date to apply',
    'recruitment last date to apply 2026',
    'government job last date to apply',
    'govt jobs closing this week',
    'last date to apply online',
  ],
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/`, type: 'website', siteName: siteConfig.name },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WITH_PAGE = RECRUITMENTS.filter((r) => r.pageUrl).sort((a, b) => a.end.localeCompare(b.end));
const ORGS = new Set(RECRUITMENTS.map((r) => r.organisation)).size;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const postName = (r: Recruitment) => r.shortPost ?? r.post.split(/[:,(]/)[0].trim();

// Month distribution of tracked deadlines for the centerpiece visual SVG.
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthMap = new Map<string, number>();
for (const r of RECRUITMENTS) {
  const ym = r.end.slice(0, 7);
  monthMap.set(ym, (monthMap.get(ym) ?? 0) + 1);
}
const MONTH_BARS = [...monthMap.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .slice(-5)
  .map(([ym, count]) => ({
    label: `${MONTH_NAMES[Number(ym.slice(5, 7)) - 1]} ${ym.slice(2, 4)}`,
    count,
  }));
const MAX_BAR = Math.max(1, ...MONTH_BARS.map((b) => b.count));

const CHECKED_DAY = SITE_CHECKED_AT.slice(0, 10);
const UPCOMING = [...RECRUITMENTS]
  .filter((r) => r.end >= CHECKED_DAY)
  .sort((a, b) => a.end.localeCompare(b.end));
const NEXT_FOUR = UPCOMING.slice(0, 4);

// Eligibility date against the last date, for every row whose notice we have read in full.
const CUTOFFS = WITH_PAGE.filter((r) => r.eligibilityOn)
  .map((r) => ({ r, gap: daysBetween(r.eligibilityOn!, r.end) }))
  .sort((a, b) => b.gap - a.gap);
const EARLY = CUTOFFS.filter((c) => c.gap > 0).length;

// Extension record, computed from the data behind each recruitment page.
const SBI_EXT = SBI_SCO_DEADLINES.filter((x) => x.final !== x.printed);
const SBI_ADDED = SBI_EXT.map((x) => daysBetween(x.printed, x.final));
const IPPB_EXT = IPPB_DRIVES.filter((d) => d.revised).length;
const EXTENSIONS = [
  {
    org: 'SBI',
    stat: `${SBI_EXT.length} of ${SBI_SCO_DEADLINES.length}`,
    line: `specialist officer advertisements of 2026-27 had their closing date pushed back, by ${Math.min(...SBI_ADDED)} to ${Math.max(...SBI_ADDED)} days.`,
    href: '/sbi-rajbhasha-adhikari-last-date-2026/#extension',
    tone: 'bg-amber-50 border-amber-200',
  },
  {
    org: 'IPPB',
    stat: `${IPPB_EXT} of ${IPPB_DRIVES.length}`,
    line: 'officer-level drives since January 2025 were extended; two notices appeared on the original last day.',
    href: '/ippb-cyber-security-expert-recruitment-last-date-2026/#extensions',
    tone: 'bg-amber-50 border-amber-200',
  },
  {
    org: 'NSC',
    stat: `${NSC_PAST.length} of ${NSC_PAST.length}`,
    line: `earlier Trainee drives moved their last date: ${NSC_PAST.map((p) => `${p.original} to ${p.revised}`).join(', and ')}.`,
    href: '/national-seeds-corporation-trainee-last-date-2026/#extension',
    tone: 'bg-amber-50 border-amber-200',
  },
  {
    org: 'UCO Bank',
    stat: 'None',
    line: 'on any Chief Risk Officer drive listed on its careers page.',
    href: '/uco-bank-cro-recruitment-last-date-2026/#history',
    tone: 'bg-white border-gray-200',
  },
  {
    org: 'Union Bank',
    stat: 'One',
    line: 'Chief Risk Officer extension on record, in 2020, citing the lockdown.',
    href: '/union-bank-of-india-cro-recruitment-last-date-2026/#history',
    tone: 'bg-white border-gray-200',
  },
  {
    org: 'NLC',
    stat: 'Earlier',
    line: 'In 2021 a corrigendum brought the Nurse and Paramedics closing date forward by five days.',
    href: '/nlc-nurse-paramedics-recruitment-last-date-2026/#earlier-drives',
    tone: 'bg-red-50 border-red-200',
  },
];

const PLAN = [
  {
    when: 'A week out',
    what: 'Find the eligibility date in the notice and check your age, degree and experience against that day, not the last date.',
  },
  {
    when: 'Five days out',
    what: 'Register, upload and pay in one sitting. Save the e-receipt; a payment without one has usually failed.',
  },
  {
    when: 'Last day',
    what: 'Look up the closing hour. Use it only to fix a problem with a form you have already started.',
  },
  {
    when: 'After closing',
    what: 'Print the application before the print deadline and keep the registration number for call letters.',
  },
];

const FAQS = [
  {
    q: 'Where does each recruitment last date to apply on this site come from?',
    a: 'From the recruiting organisation’s own notice, careers page or official application form, and every row links to that source. If the notice and this site ever differ, the notice is correct. Please tell us so we can fix it.',
  },
  {
    q: 'Does the form close at midnight on the last date?',
    a: 'Often not. Among the forms we track, some close at 5 PM, some at 6 PM and some at 11:59 PM, and some notices print no time at all. The closing-time board above groups them. When no time is printed, finish during the day.',
  },
  {
    q: 'If I become eligible before the last date, can I still apply?',
    a: 'Usually not. Most notices judge age, qualification and experience on a fixed cut-off date, which is often weeks before the form closes. The eligibility table above shows that date for each recruitment.',
  },
  {
    q: 'Is the last date for fee payment the same as the last date to apply?',
    a: 'Not always. Each listing shows the fee deadline beside the time left. For most bank and PSU forms the application is complete only after the fee is paid.',
  },
  {
    q: 'Will the last date be extended?',
    a: 'Only an official extension or corrigendum moves it, and we show one only with its source. Some organisations extend often and some never have; the extension record above shows which. Even where extensions are common, they are announced late, so plan for the printed date.',
  },
  {
    q: 'Why is the recruitment I am looking for not listed?',
    a: 'We add a recruitment only after reading its official notice ourselves, so the list is short on purpose. Use the report link to tell us about one and we will check it.',
  },
  {
    q: 'Do I need to sign up or share my phone number?',
    a: 'No. Everything is free and open. Reminders open in your own Google Calendar; we never see them.',
  },
  {
    q: 'Is this a government website?',
    a: 'No. This is an independent site, not run by or connected with any government body, bank or recruitment board. Always apply on the official website linked in each listing.',
  },
];

const JUMP = [
  { id: 'closing-soon', label: 'Closing soon' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'closing-hours', label: 'Closing times' },
  { id: 'eligibility-dates', label: 'Eligibility dates' },
  { id: 'extensions', label: 'Extensions' },
  { id: 'by-organisation', label: 'By organisation' },
  { id: 'faq', label: 'FAQ' },
];

const H2 = 'text-2xl sm:text-[28px] font-black text-gray-900 leading-tight';
const KICKER = 'text-xs font-bold uppercase tracking-wider text-orange-700';

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Recruitment last date to apply, nearest first',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: RECRUITMENTS.length,
    itemListElement: [...RECRUITMENTS]
      .sort((a, b) => a.end.localeCompare(b.end))
      .map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${r.orgShort} ${r.post}: last date ${formatDate(r.end)}`,
        url: r.pageUrl ? `${siteConfig.url}${r.pageUrl}` : r.noticeUrl,
      })),
  };
  const byType = [...new Set(WITH_PAGE.map((r) => r.orgType))].map((t) => ({ t, rows: WITH_PAGE.filter((r) => r.orgType === t) }));
  const earliest = NEXT_FOUR[0];

  return (
    <div data-unique-scope="home" data-names="SBI|IPPB|NSC|NLC|UCO Bank|Union Bank">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema).replace(/</g, '\\u003c') }} />

      <CenterpieceSection
        h1="Recruitment Last Date to Apply 2026: Government Jobs Closing Soon"
        centerpieceText={`Recruitment Last Date To Apply tracks ${RECRUITMENTS.length} verified Indian government job closing dates from ${ORGS} organisations, ordered nearest deadline first. Each listing links to the official notice PDF or portal, states the printed closing hour and fee deadline, flags early eligibility cut-offs, includes live IST countdowns and calendar reminders, and logs official extensions or corrigenda only.`}
        figureMedia={
          <svg
            viewBox="0 0 540 215"
            width="540"
            height="215"
            role="img"
            aria-labelledby="home-dist-title home-dist-desc"
            className="w-full h-auto block bg-white"
          >
            <title id="home-dist-title">Tracked recruitment last dates by closing month</title>
            <desc id="home-dist-desc">
              {`Bar chart showing how ${RECRUITMENTS.length} tracked government recruitment last dates fall across months: ${MONTH_BARS.map((b) => `${b.label} ${b.count}`).join(', ')}.`}
            </desc>
            <text x="18" y="26" fontSize="13" fontWeight="700" fill="#111827">
              Tracked Closing Dates by Month ({RECRUITMENTS.length} notices)
            </text>
            {MONTH_BARS.map((b, i) => {
              const barAreaW = 468;
              const gap = 14;
              const slotW = (barAreaW - gap * (MONTH_BARS.length - 1)) / MONTH_BARS.length;
              const x = 36 + i * (slotW + gap);
              const maxH = 112;
              const h = Math.max(10, Math.round((b.count / MAX_BAR) * maxH));
              const y = 166 - h;
              return (
                <g key={b.label}>
                  <rect x={x} y={y} width={slotW} height={h} rx="6" fill={i === MONTH_BARS.length - 2 ? '#1d4ed8' : '#3b82f6'} opacity={0.85} />
                  <text x={x + slotW / 2} y={y - 7} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">
                    {b.count}
                  </text>
                  <text x={x + slotW / 2} y={188} textAnchor="middle" fontSize="12" fill="#4b5563">
                    {b.label}
                  </text>
                </g>
              );
            })}
            <line x1="20" y1="166" x2="520" y2="166" stroke="#d1d5db" strokeWidth="1.5" />
          </svg>
        }
        figureCaption={`Distribution of all ${RECRUITMENTS.length} verified recruitment last dates from ${ORGS} Indian organisations, grouped by closing month.`}
        factsLabel="Directory snapshot"
        facts={[
          { label: 'Tracked notices', value: <strong>{RECRUITMENTS.length} verified notices</strong> },
          { label: 'Organisations', value: `${ORGS} banks, PSUs, defence & ministries` },
          { label: 'Full-notice guides', value: `${WITH_PAGE.length} dedicated pages` },
          { label: 'Early cut-off dates', value: `${EARLY} of ${CUTOFFS.length} judge age before closing` },
          { label: 'Nearest closing', value: earliest ? `${earliest.orgShort} (${short(earliest.end)})` : 'See list below' },
          { label: 'Time zone', value: 'Indian Standard Time (IST)' },
        ]}
        listTitle="Four-step deadline routine"
        listItems={PLAN.map((p) => (
          <span key={p.when}>
            <strong>{p.when}:</strong> {p.what}
          </span>
        ))}
        compactTable={
          <table className="w-full text-xs border border-gray-200 bg-white">
            <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
              Next closing deadlines (from {formatDate(CHECKED_DAY)})
            </caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="p-2 border-b text-left font-semibold">Recruitment</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Last date</th>
                <th scope="col" className="p-2 border-b text-left font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {NEXT_FOUR.map((r) => (
                <tr key={r.id} className="border-t border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium">
                    <a href={r.pageUrl ?? r.noticeUrl} className="text-blue-700 hover:underline">
                      {r.orgShort} {postName(r)}
                    </a>
                  </th>
                  <td className="p-2 whitespace-nowrap font-semibold">{short(r.end)}</td>
                  <td className="p-2 whitespace-nowrap">{r.endTime ? formatTime(r.endTime) : 'Not stated'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        }
        jumpLabel="On this page"
        jumpLinks={JUMP}
        checkedLine={
          <>
            Checked by{' '}
            <Link href={MAINTAINER_URL} className="font-semibold text-blue-700 underline">
              {MAINTAINER}
            </Link>
            {` · sources last checked ${formatDate(CHECKED_DAY)} · `}
            <Link href="/how-we-check-dates/" className="text-blue-700 underline">
              how we check dates
            </Link>
          </>
        }
      />

      <div className="max-w-[1120px] mx-auto px-4 sm:px-5 mt-6 pb-8">
        <div data-shared="tool">
          <HomeDeadlines />
        </div>

        <div>
          {/* Calendar */}
          <section id="calendar" aria-labelledby="calendar-title" className="mt-14 scroll-mt-6">
            <p className={KICKER}>Plan by month</p>
            <h2 id="calendar-title" className={H2}>
              Last date calendar for open and upcoming forms
            </h2>
            <p className="mt-2 mb-4 max-w-3xl text-gray-600">
              Every last date we track, on a calendar. When several forms close in the same week, the one with the earliest
              closing hour is the one to finish first.
            </p>
            <DeadlineCalendar />
          </section>

          {/* Closing hours */}
          <section id="closing-hours" aria-labelledby="hours-title" className="mt-14 scroll-mt-6">
            <p className={KICKER}>The hour matters</p>
            <h2 id="hours-title" className={H2}>
              Not every form closes at midnight
            </h2>
            <p className="mt-2 mb-4 max-w-3xl text-gray-600">
              The last date is only half the deadline. Here are the open and upcoming forms grouped by the closing time printed
              in each notice. Days left are counted in IST.
            </p>
            <ClosingHourBoard />
          </section>

          {/* Eligibility dates */}
          <section id="eligibility-dates" aria-labelledby="elig-title" className="mt-14 scroll-mt-6">
            <p className={KICKER}>The date that decides eligibility</p>
            <h2 id="elig-title" className={H2}>
              Your eligibility is usually judged before the last date
            </h2>
            <p className="mt-2 max-w-3xl text-gray-600">
              In {EARLY} of the {CUTOFFS.length} notices we have read in full, age and qualifications are counted on a cut-off date that
              comes before the form closes. A birthday or a result after that day does not help.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-left text-gray-600">
                  <tr>
                    <th className="p-3 font-semibold">Recruitment</th>
                    <th className="p-3 font-semibold">Judged on</th>
                    <th className="p-3 font-semibold text-right">Before closing</th>
                  </tr>
                </thead>
                <tbody>
                  {CUTOFFS.map(({ r, gap }) => (
                    <tr key={r.id} className="border-t border-gray-100 align-top">
                      <td className="p-3">
                        <a href={r.pageUrl} className="font-semibold text-gray-900 hover:text-blue-700 hover:underline">
                          {r.orgShort} {postName(r)}
                        </a>
                        <span className="block text-xs text-gray-500">
                          Closes {short(r.end)}
                          {r.eligibilityNote ? ` · ${r.eligibilityNote}` : ''}
                        </span>
                      </td>
                      <td className="p-3 whitespace-nowrap text-gray-900">{short(r.eligibilityOn!)}</td>
                      <td className="p-3 text-right">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-bold ${
                            gap >= 45 ? 'bg-red-100 text-red-800' : gap > 0 ? 'bg-amber-100 text-amber-900' : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {gap > 0 ? `${gap} days` : 'Same day'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Extensions */}
          <section id="extensions" aria-labelledby="ext-title" className="mt-14 scroll-mt-6">
            <p className={KICKER}>Should you wait for an extension?</p>
            <h2 id="ext-title" className={H2}>
              How often these recruiters have moved a last date
            </h2>
            <p className="mt-2 mb-4 max-w-3xl text-gray-600">
              Counted from each organisation’s own corrigenda and notices, while writing the pages linked below. Some extend
              often, some never have, and one moved a date earlier.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EXTENSIONS.map((e) => (
                <a key={e.org} href={e.href} className={`group rounded-2xl border p-4 transition hover:shadow-md ${e.tone}`}>
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-500">{e.org}</p>
                  <p className="mt-1 text-3xl font-black text-gray-900">{e.stat}</p>
                  <p className="mt-1 text-sm text-gray-700">{e.line}</p>
                  <p className="mt-2 text-xs font-semibold text-blue-700 group-hover:underline">See the record →</p>
                </a>
              ))}
            </div>
            <p className="mt-4 max-w-3xl rounded-xl bg-gray-100 p-4 text-sm text-gray-700">
              <strong className="text-gray-900">What this means for you:</strong> a past pattern is not a promise. Where extensions do
              happen, the notice tends to arrive on or after the original last day, which is too late to plan around.
            </p>
          </section>

          {/* By organisation */}
          <section id="by-organisation" aria-labelledby="org-title" className="mt-14 scroll-mt-6">
            <p className={KICKER}>Detailed guides</p>
            <h2 id="org-title" className={H2}>
              Last date guides by organisation
            </h2>
            <p className="mt-2 mb-4 max-w-3xl text-gray-600">
              Each guide covers one notice in depth: the closing hour, the eligibility date, past drives, screenshots of the
              official pages and a checklist you can tick off.
            </p>
            <div className="space-y-5">
              {byType.map(({ t, rows }) => (
                <div key={t}>
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-500">{t === 'Bank' ? 'Banks and regulators' : t === 'PSU' ? 'Public sector undertakings' : t}</h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {rows.map((r) => (
                      <li key={r.id}>
                        <a
                          href={r.pageUrl}
                          className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3 hover:border-orange-300 hover:shadow-sm"
                        >
                          <span className="min-w-0">
                            <span className="block font-semibold text-gray-900">
                              {r.orgShort} {postName(r)}
                            </span>
                            <span className="block text-xs text-gray-500">
                              {r.vacancies ? `${r.vacancies} post${r.vacancies === 1 ? '' : 's'} · ` : ''}
                              {r.location}
                            </span>
                          </span>
                          <span className="shrink-0 rounded-lg bg-gray-100 px-2 py-1 text-xs font-bold text-gray-800">{short(r.end)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* How we check */}
          <section id="how-we-check" aria-labelledby="how-title" className="mt-14 scroll-mt-6 grid gap-4 rounded-3xl bg-white p-5 sm:p-7 border border-gray-200 sm:grid-cols-[1.2fr_1fr]">
            <div>
              <p className={KICKER}>Why trust these dates</p>
              <h2 id="how-title" className={H2}>
                How each date is checked
              </h2>
              <p className="mt-2 text-gray-700">
                A date is added only from the recruiter’s own notice, careers page or official form, and each listing shows when it
                was read. Days left and status are worked out in your browser in IST. A changed date appears only with the official
                extension or corrigendum.{' '}
                <Link href="/how-we-check-dates/" className="font-semibold text-blue-700 underline">
                  Read the full method
                </Link>
                .
              </p>
            </div>
            <ul className="space-y-2 text-sm">
              {[
                'Official source linked on every listing',
                'Closing hour shown only when the notice prints one',
                'Screenshots of the official page on every guide',
                'Corrections logged with the date they were made',
              ].map((t) => (
                <li key={t} className="flex gap-2 rounded-xl bg-gray-50 p-3 text-gray-800">
                  <span className="font-black text-green-600" aria-hidden="true">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-title" className="mt-14 scroll-mt-6">
            <p className={KICKER}>FAQ</p>
            <h2 id="faq-title" className={`${H2} mb-4`}>
              Questions about recruitment last dates
            </h2>
            <div className="space-y-2">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-xl border border-gray-200 bg-white px-4">
                  <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                  <p className="pb-4 text-gray-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Report */}
          <section id="report" aria-labelledby="report-title" className="mt-14 mb-4 scroll-mt-6 rounded-3xl bg-gray-900 p-5 sm:p-7 text-white">
            <h2 id="report-title" className="text-2xl font-black">
              Found a wrong date, or a recruitment we missed?
            </h2>
            <p className="mt-2 max-w-2xl text-gray-300">
              Send the recruitment name and a link to the official notice. We check it against the notice, correct the listing and
              record the fix in its history.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-xl bg-orange-500 px-5 text-sm font-bold text-white hover:bg-orange-600"
              >
                Report it on GitHub ↗
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-gray-300 underline hover:text-white">
                or email {CONTACT_EMAIL}
              </a>
            </div>
            <p className="mt-2 text-xs text-gray-400">GitHub reports are public and need a free GitHub account.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
