// RBI Grade 'A' (DR) (General) CSG Cadre PY 2026 — Syllabus & Exam Pattern Guide (Tier-1 EAV+QPR).
// Primary source: Advt. No. RBISB/DA/03/2026-27 (47-page official PDF, Appendix-II pp. 31–32).
// Layout matches the site-wide CenterpieceSection + max-w-[1120px] card architecture and Split Role #sources-trail.
import type { Metadata } from 'next';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { ExamPacingSvg, MeritSymmetrySvg } from './MeritSymmetrySvg';
import {
  CBT_TESTS,
  CENTERPIECE_TEXT,
  EXAM_CENTRES,
  FAQ_ITEMS,
  JUMP_LINKS,
  MERIT_PILLARS,
  MISSING_SPECS_ROWS,
  OFFICIAL_SYLLABUS_ROWS,
  PDF_META,
  PWBD_ROWS,
  PWBD_SCALED_DURATIONS,
  REFUTED_CLAIMS,
  SCHEDULE_ROWS,
  SHORTLIST_ROWS,
  UNOFFICIAL_PREP_GUIDE,
} from './content';

const PATH = '/rbi-grade-a-syllabus-exam-pattern-2026/';
const LAST_DATE_PATH = '/rbi-grade-a-recruitment-last-date-2026/';
const H1 = 'RBI Grade A Syllabus and Exam Pattern 2026: Paper-I, Paper-II, Marking & Merit Guide';
const TITLE = 'RBI Grade A Syllabus & Exam Pattern 2026: Paper-I, II & Marking';
const DESCRIPTION =
  'Official RBI Grade A 2026 (RBISB/DA/03/2026-27) exam pattern & syllabus audit: 170 Paper-I objective + 3 Paper-II typed English tasks (173 items, 200 marks, 180 min), -1/3 penalty, 240-mark merit symmetry, and Appendix-II gaps.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: `${siteConfig.url}${PATH}`,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const H3 = 'mt-6 text-xl font-bold text-gray-900';
const A = 'text-blue-700 underline';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[74ch]';
const UL = 'mt-3 space-y-2 text-gray-800 list-disc pl-5 leading-relaxed max-w-[74ch]';
const TABLE = 'mt-4 overflow-x-auto rounded-xl border border-gray-200';
const TH = 'p-3 border-b bg-gray-50 text-left font-semibold text-gray-700';
const TD = 'p-3 border-b border-gray-100 align-top text-gray-800';

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  const cls =
    s.includes('OPEN')
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : s.includes('SCHEDULED')
        ? 'bg-blue-50 text-blue-800 border-blue-200'
        : s.includes('CLOSED') || s.includes('REFUTED')
          ? 'bg-rose-50 text-rose-800 border-rose-200'
          : s.includes('UNSUPPORTED') || s.includes('TBA')
            ? 'bg-amber-50 text-amber-800 border-amber-200'
            : 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-bold ${cls}`}>
      {status}
    </span>
  );
}

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={A}>
      {children}
    </a>
  );
}

export default function RbiGradeASyllabusExamPatternPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: H1,
        description: CENTERPIECE_TEXT,
        inLanguage: 'en-IN',
        datePublished: PDF_META.checkedDate,
        dateModified: PDF_META.checkedDate,
        author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
        publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
        mainEntityOfPage: `${siteConfig.url}${PATH}`,
        about: {
          '@type': 'Event',
          name: "RBI Grade 'A' (DR) (General) CSG Cadre PY 2026 Online/CBT Examination",
          startDate: '2027-01-18',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          organizer: {
            '@type': 'Organization',
            name: 'Reserve Bank of India Services Board',
            url: PDF_META.rbiHome,
          },
        },
        citation: [
          {
            '@type': 'DigitalDocument',
            name: `Advt. No. ${PDF_META.advtNo}: Recruitment for Officers in Grade 'A' (DR) (General) in CSG Cadre - PY 2026 (${PDF_META.pages} pp., Appendix-II pp. 31-32)`,
            url: PDF_META.officialPdfUrl,
            encodingFormat: 'application/pdf',
            publisher: {
              '@type': 'Organization',
              name: 'Reserve Bank of India Services Board',
            },
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <article
        data-unique-scope="syllabus:rbi-grade-a-general-2026"
        data-names="RBI|Reserve Bank of India|Reserve Bank of India Services Board|RBISB|Grade ‘A’|Grade 'A'|Grade A|CSG|Combined Seniority Group|RPwD|Appendix-II|RBISB/DA/03/2026-27|IBPS"
        className="pb-6"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: 'RBI Grade A 2026', url: LAST_DATE_PATH },
            { name: 'Syllabus & exam pattern 2026', url: PATH },
          ]}
          h1={H1}
          centerpieceText={CENTERPIECE_TEXT}
          figureMedia={<MeritSymmetrySvg />}
          figureCaption="Exam weightage for RBI Grade ‘A’ (General) CSG PY 2026 (Advt. No. RBISB/DA/03/2026-27): each of the four written subject pillars holds 50 marks (20.83% of the 240-mark final merit), while Group Activities and the Interview hold 40 marks (16.67%). Source: Appendix-II, PDF p. 31."
          factsLabel="Key exam facts at a glance"
          facts={[
            { label: 'Post & cadre', value: 'Grade ‘A’ (DR) (OP) (General), CSG Cadre — PY 2026 (40 posts)' },
            { label: 'Advt. number', value: PDF_META.advtNo },
            { label: 'Application status', value: <StatusBadge status="CLOSED" /> },
            { label: 'Printout deadline', value: <><strong>10 January 2027</strong> (Sunday · 12 days left)</> },
            { label: 'CBT exam date', value: <><strong>18 January 2027</strong> (Monday · 20 days left)</> },
            { label: 'CBT structure', value: '170 obj. Qs (170 m, 135 min) + 3 typed tasks (30 m, 45 min) = 173 items, 200 m, 180 min' },
            { label: 'Negative marking', value: '1/3rd mark per wrong answer in Paper-I only' },
            { label: 'Final merit total', value: '240 marks (200 CBT + 20 Group Activities + 20 Interview)' },
            { label: 'Chapter-wise syllabus', value: 'Not printed in PDF — test titles & Paper-II tasks only' },
            { label: 'Exam medium', value: 'Hindi & English (except Paper-I & II English); PI in Hindi or English' },
          ]}
          listTitle="What registered candidates must do next"
          listItems={[
            <>Download and save the fee-bearing application printout up to <strong>10 January 2027</strong> (PDF p. 26).</>,
            <>Track <Out href={PDF_META.rbiHome}>www.rbi.org.in</Out> for the 2-day Edit Window if updating Exam Centre, Medium of Exam, parents’ names, or 10th/12th % (₹200 incl. GST).</>,
            <>Fetch the Admit Card and <strong>Information Handout</strong> together once notified by SMS/email to verify shift timing, MCQ option count, and rough-sheet rules.</>,
            <>Rehearse keyboard typing for Paper-II (2 short essays + 1 precis in 45 min) alongside sectional mocks timed at 36–54 sec per question.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">
                Exam milestone status as of {PDF_META.checkedDisplay}
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Milestone</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Status</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Date / note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Online application &amp; fee</th>
                  <td className="p-2 border-b"><StatusBadge status="CLOSED" /></td>
                  <td className="p-2 border-b">24 Dec 2026, 6:00 PM</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">Print form with fee</th>
                  <td className="p-2 border-b"><StatusBadge status="OPEN" /></td>
                  <td className="p-2 border-b font-semibold">10 Jan 2027 (Sunday)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 border-b text-left font-normal">2-day Edit Window (₹200)</th>
                  <td className="p-2 border-b"><StatusBadge status="TBA" /></td>
                  <td className="p-2 border-b">Dates unannounced</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 text-left font-normal">Online CBT (Paper-I &amp; II)</th>
                  <td className="p-2"><StatusBadge status="SCHEDULED" /></td>
                  <td className="p-2 font-semibold">18 Jan 2027 (Monday)</td>
                </tr>
              </tbody>
            </table>
          }
          jumpLabel="In this syllabus guide"
          jumpLinks={JUMP_LINKS}
          checkedLine={
            <>
              {`Advt. No. ${PDF_META.advtNo} · Verified against uploaded 47-page RBISB PDF on ${PDF_META.checkedDisplay} by `}
              <Link href={MAINTAINER_URL} className={A}>
                {MAINTAINER}
              </Link>
              {' · '}
              <Link href={LAST_DATE_PATH} className={A}>
                Last-date &amp; fee guide
              </Link>
              {' · '}
              <a href="#sources-trail" className={A}>
                Official sources &amp; update log ↓
              </a>
            </>
          }
        />

        <div className={`${WRAP} mt-6 space-y-8`}>
          {/* 1. Selection Scheme & 240-Mark Symmetry */}
          <section id="selection-scheme" className={CARD} aria-labelledby="selection-title">
            <h2 id="selection-title" className={H2}>
              Selection Scheme and 240-Mark Final Merit Symmetry
            </h2>
            <p className={P}>
              The Reserve Bank of India Services Board (RBISB) fills 40 Officers in Grade ‘A’ (Direct Recruit) (General)
              posts in the CSG Cadre for Panel Year 2026 through two sequential stages totalling{' '}
              <strong>240 marks</strong>: an Online/Computer-Based Test (CBT) carrying <strong>200 marks</strong> and a
              Personal Interaction carrying <strong>40 marks</strong> (PDF p. 11, Cl. 10; p. 31, Appendix-II). Final
              merit adds a candidate’s scores from Paper-I, Paper-II, Group Activities, and the Interview (PDF p. 32,
              Appendix-II(iv)).
            </p>
            <p className={P}>
              What rarely stands out in summary guides is the <strong>exact four-pillar symmetry</strong> across
              written subjects. Combining Paper-I objective English (20 marks) with Paper-II descriptive English (30
              marks) gives English 50 marks—matching Reasoning, Quantitative Aptitude, and General Awareness identically:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[620px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Final merit weightage across written pillars and Personal Interaction (derived from PDF p. 31)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Subject pillar / stage</th>
                    <th scope="col" className={TH}>Paper / component</th>
                    <th scope="col" className={TH}>Max marks</th>
                    <th scope="col" className={TH}>Share of CBT (200)</th>
                    <th scope="col" className={TH}>Share of final merit (240)</th>
                  </tr>
                </thead>
                <tbody>
                  {MERIT_PILLARS.map(([pillar, comp, max, cbt, merit], idx) => {
                    const isTotal = idx === MERIT_PILLARS.length - 1;
                    return (
                      <tr key={pillar} className={isTotal ? 'bg-slate-50 font-semibold' : ''}>
                        <th scope="row" className={`${TD} text-left ${isTotal ? 'font-bold' : 'font-semibold'}`}>
                          {pillar}
                        </th>
                        <td className={TD}>{comp}</td>
                        <td className={TD}>{max}</td>
                        <td className={TD}>{cbt}</td>
                        <td className={TD}>{merit}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className={P}>
              Because Paper-II descriptive English alone represents <strong>12.50% of final merit</strong> (30 of 240
              marks), it outweighs both Group Activities (8.33%) and the Interview (8.33%) individually. Under-preparing
              keyboard typing speed therefore costs more than neglecting either half of the Personal Interaction stage.
            </p>
          </section>

          {/* 2. CBT Exam Pattern */}
          <section id="exam-pattern" className={CARD} aria-labelledby="pattern-title">
            <h2 id="pattern-title" className={H2}>
              CBT Exam Pattern: Paper-I Objective and Paper-II Descriptive
            </h2>
            <p className={P}>
              RBI Grade ‘A’ (General) CSG PY 2026 schedules its Online/CBT examination for{' '}
              <strong>Monday, 18 January 2027</strong>, pairing <strong>170 objective questions in Paper-I</strong>{' '}
              (170 marks, 135 minutes) with <strong>3 descriptive English tasks in Paper-II</strong> (30 marks, 45
              minutes), for a combined total of <strong>173 items, 200 marks, and 180 minutes</strong> (PDF p. 31,
              Appendix-II(i)). Although the total answering window spans three hours, <strong>separate time is allotted
              to each test</strong>, so leftover minutes from General Awareness cannot carry over to Quantitative
              Aptitude or Reasoning (PDF p. 32).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[700px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Official Paper-I and Paper-II structure (Appendix-II, PDF p. 31) with derived pacing metrics
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Paper &amp; mode</th>
                    <th scope="col" className={TH}>Official test title</th>
                    <th scope="col" className={TH}>Items / Qs</th>
                    <th scope="col" className={TH}>Marks</th>
                    <th scope="col" className={TH}>Minutes</th>
                    <th scope="col" className={TH}>Derived time / item</th>
                    <th scope="col" className={TH}>Marks / min</th>
                  </tr>
                </thead>
                <tbody>
                  {CBT_TESTS.map((r) => (
                    <tr
                      key={`${r.paper}-${r.test}`}
                      className={r.bold ? 'bg-blue-50/70 font-semibold' : r.derived ? 'bg-gray-50 italic' : ''}
                    >
                      <th scope="row" className={`${TD} text-left font-semibold`}>
                        {r.paper}
                      </th>
                      <td className={TD}>{r.test}</td>
                      <td className={TD}>{r.items}</td>
                      <td className={TD}>{r.marks}</td>
                      <td className={TD}>{r.minutes}</td>
                      <td className={TD}>{r.pace}</td>
                      <td className={TD}>{r.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-600 max-w-[74ch]">
              *Footnote verbatim from PDF p. 31: “Short Essay Writing - 2 Essays of 10 marks each and 1 Precis Writing
              of 10 marks.”
            </p>

            <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-950 max-w-[74ch]">
              <p className="font-bold">Primary-source reconciliation: why the PDF prints “173”</p>
              <p className="mt-1 leading-relaxed">
                Appendix-II (PDF p. 31) sums <strong>170 Paper-I objective questions</strong> (50 + 50 + 20 + 50) plus{' '}
                <strong>3 Paper-II descriptive tasks</strong> (2 short essays + 1 precis) and literally displays{' '}
                <strong>173</strong> in the combined Total row. Calling that “173 objective questions” is inaccurate, and
                summaries citing “150 + 50 marks” contradict the official PDF outright.
              </p>
            </div>

            <figure className="mt-6">
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <div className="min-w-[540px]">
                  <ExamPacingSvg />
                </div>
              </div>
              <figcaption className="mt-2 text-sm text-gray-600 leading-relaxed">
                General Awareness compresses 50 marks into 30 minutes (36 seconds per question, 1.67 marks/min), the
                highest mark yield per minute in the exam, while Paper-II typed tasks yield 0.67 marks/min.
              </figcaption>
            </figure>

            <h3 className={H3}>Multiple Shifts, Single-Session Rule, and Equipercentile Normalization</h3>
            <p className={P}>
              Depending on candidate volume and administrative exigencies, RBISB may run the RBI Grade ‘A’ 2026 CBT in{' '}
              <strong>multiple shifts and on additional days</strong>, while restricting each candidate to{' '}
              <strong>one shift only</strong> on their allotted day (PDF pp. 31–32). When more than one session is held,
              corrected scores are <strong>normalized via the equipercentile method</strong> under IBPS’ standard
              practice to adjust for slight difficulty variations across test batteries (PDF p. 32).
            </p>
          </section>

          {/* 3. Official Syllabus vs. PDF Gaps + Unofficial Prep Guide */}
          <section id="syllabus" className={CARD} aria-labelledby="syllabus-title">
            <h2 id="syllabus-title" className={H2}>
              Official Appendix-II Syllabus Coverage vs. What the PDF Leaves Out
            </h2>
            <p className={P}>
              Although Appendix-II carries the heading <em>“SCHEME OF SELECTION AND SYLLABUS”</em>, the 47-page RBISB
              advertisement <strong>does not publish a chapter-by-chapter or sub-topic syllabus</strong> (PDF pp.
              31–32). It lists only the four Paper-I test titles, the Paper-II keyboard-typed task count, and the two
              Personal Interaction Group Activity formats—deferring further examination mechanics to the{' '}
              <strong>Information Handout</strong> downloaded with the Admit Card (PDF p. 32).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[640px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Verbatim scope printed in RBISB/DA/03/2026-27 (Appendix-II, PDF pp. 31–32)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Stage / test</th>
                    <th scope="col" className={TH}>Exact wording printed in official PDF</th>
                    <th scope="col" className={TH}>Granular sub-topics in PDF?</th>
                  </tr>
                </thead>
                <tbody>
                  {OFFICIAL_SYLLABUS_ROWS.map(([stage, exact, sub]) => (
                    <tr key={stage}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>
                        {stage}
                      </th>
                      <td className={TD}>{exact}</td>
                      <td className={TD}>{sub}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className={H3}>Missing Specifications Audit (novalue and somevalue Items)</h3>
            <p className={P}>
              Distinguishing rules that are absent from the PDF (<code>novalue</code>) from dates or cut-offs awaiting a
              later release (<code>somevalue</code>) stops candidates from treating bank-exam habits as official RBI
              Grade ‘A’ regulations:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[640px] text-sm">
                <caption className="sr-only">Specifications absent or pending in RBISB/DA/03/2026-27</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Unspecified detail</th>
                    <th scope="col" className={TH}>Tag</th>
                    <th scope="col" className={TH}>Observed status in 47-page PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {MISSING_SPECS_ROWS.map(([detail, tag, note]) => (
                    <tr key={detail}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>
                        {detail}
                      </th>
                      <td className={TD}>
                        <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-semibold text-gray-700">
                          {tag}
                        </code>
                      </td>
                      <td className={TD}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <details className="mt-6 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-4 sm:p-5">
              <summary className="cursor-pointer font-bold text-amber-950 min-h-[44px] flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full border border-amber-400 bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-amber-900">
                  Unofficial prep reference
                </span>
                <span>Common banking-exam study topics by section (NOT printed in RBISB/DA/03/2026-27)</span>
              </summary>
              <p className="mt-3 text-sm text-amber-950 leading-relaxed max-w-[74ch]">
                <strong>Provenance notice:</strong> The topic list below is an <strong>unofficial Tier-3 study aid</strong>{' '}
                compiled for candidate planning around the official test titles—it is <strong>not</strong> verbatim
                syllabus text from the RBISB notification and is excluded from the official structured data on this page.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-amber-200 bg-white">
                <table className="w-full min-w-[560px] text-sm">
                  <caption className="sr-only">Unofficial topic-level preparation checklist</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="p-3 border-b bg-amber-50 text-left font-semibold text-amber-950">
                        Section (official title)
                      </th>
                      <th scope="col" className="p-3 border-b bg-amber-50 text-left font-semibold text-amber-950">
                        Typical preparation topics (unofficial)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {UNOFFICIAL_PREP_GUIDE.map(([sec, topics]) => (
                      <tr key={sec}>
                        <th scope="row" className={`${TD} text-left font-semibold`}>
                          {sec}
                        </th>
                        <td className={TD}>{topics}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          {/* 4. Negative Marking & Shortlisting Funnel */}
          <section id="marking-shortlisting" className={CARD} aria-labelledby="marking-title">
            <h2 id="marking-title" className={H2}>
              Negative Marking, Sectional Cut-offs, and Shortlisting Ceilings
            </h2>
            <p className={P}>
              Paper-I applies <strong>negative marking of 1/3rd (−0.3333) of the marks assigned to each question</strong>{' '}
              for every incorrect objective response (PDF p. 31, Appendix-II(i) Note). Because each Paper-I item carries
              1 mark, <strong>one correct answer (+1) offsets exactly three incorrect answers (−1)</strong>. The PDF
              records no negative-marking rule for Paper-II descriptive writing.
            </p>
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-950 max-w-[74ch]">
              <p className="font-bold">Conditional blind-guess expected value (confirm MCQ option count first)</p>
              <p className="mt-1 leading-relaxed">
                Because the notification leaves MCQ option count unstated (<code>novalue</code>), check the forthcoming
                Information Handout before tuning risk appetite: if <strong>4 options</strong> apply, blind guessing
                breaks even at (1/4 × 1) − (3/4 × 1/3) = <strong>0.000 marks</strong>; if <strong>5 options</strong>{' '}
                apply, blind guessing loses (1/5 × 1) − (4/5 × 1/3) = <strong>−0.067 marks (−1/15)</strong> per guess.
              </p>
            </div>

            <h3 className={H3}>Two-Gate Shortlisting Funnel: 15× for Paper-II, 3× for Personal Interaction</h3>
            <p className={P}>
              High aggregate marks alone do not unlock Paper-II evaluation. Under Appendix-II(ii)–(iii) (PDF p. 32),
              RBISB applies two sequential filters, both subject to candidate availability:
            </p>
            <ol className="mt-3 list-decimal pl-5 space-y-2 text-gray-800 leading-relaxed max-w-[74ch]">
              <li>
                <strong>Gate 1 — Paper-II evaluation (15× vacancies per category):</strong> Candidates must secure
                minimum marks separately in <em>every</em> Paper-I test <em>and</em> in Paper-I aggregate prescribed by
                the Board. Only candidates clearing both thresholds inside the 15× category band have their typed
                Paper-II scripts checked.
              </li>
              <li>
                <strong>Gate 2 — Personal Interaction shortlist (3× vacancies per category):</strong> Shortlisting for
                Group Activities (20 marks) and Interview (20 marks) uses the combined Paper-I + Paper-II aggregate up to
                three times category vacancies. Certificates for age, degree, and reservation are checked at this Personal
                Interaction stage only (PDF p. 12, Cl. 11; p. 17).
              </li>
            </ol>
            <div className={TABLE}>
              <table className="w-full min-w-[580px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Illustrative shortlist ceilings derived from PDF p. 1 vacancies × Appendix-II multipliers (p. 32)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Category (PDF p. 1)</th>
                    <th scope="col" className={TH}>Vacancies</th>
                    <th scope="col" className={TH}>Gate 1: Paper-II eval cap (15×)</th>
                    <th scope="col" className={TH}>Gate 2: PI shortlist cap (3×)</th>
                  </tr>
                </thead>
                <tbody>
                  {SHORTLIST_ROWS.map(([cat, vac, g1, g2], idx) => {
                    const isTotal = idx === SHORTLIST_ROWS.length - 1;
                    return (
                      <tr key={cat} className={isTotal ? 'bg-slate-50 font-semibold' : ''}>
                        <th scope="row" className={`${TD} text-left ${isTotal ? 'font-bold' : 'font-semibold'}`}>
                          {cat}
                        </th>
                        <td className={TD}>{vac}</td>
                        <td className={TD}>{g1}</td>
                        <td className={TD}>{g2}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-600 max-w-[74ch]">
              Two PwBD vacancies (1 Category B HH, 1 Category C locomotor/CP/etc.) are reserved horizontally inside the
              40 total posts (PDF p. 1; p. 8, Cl. 8). Separate PwBD shortlist counts are not tabulated in the PDF.
            </p>
          </section>

          {/* 5. Language, Attempts & PwBD */}
          <section id="language-attempts-pwbd" className={CARD} aria-labelledby="pwbd-title">
            <h2 id="pwbd-title" className={H2}>
              Exam Medium, Attempt Limits, and PwBD Scribe &amp; Extra-Time Rules
            </h2>
            <p className={P}>
              <strong>Question-paper medium:</strong> Paper-I Reasoning, Quantitative Aptitude incl. DA&amp;I, and
              General Awareness are set bilingually in <strong>Hindi and English</strong>, while Paper-I objective
              English and Paper-II typed descriptive English remain <strong>English only</strong> (PDF p. 31,
              Appendix-II(i) Note). For the Personal Interaction—covering both Group Activities and the Interview—you
              may choose <strong>Hindi or English</strong> (PDF p. 32). Candidates needing to revise{' '}
              <code>Medium of Exam</code> can do so once during the 2-day Edit Window (PDF p. 13, Cl. 15).
            </p>
            <p className={P}>
              <strong>Attempt cap (Clause 6, PDF p. 6):</strong> General and EWS applicants face a maximum of{' '}
              <strong>six (06) attempts</strong> in the Online/CBT Mode Examination. No attempt cap applies to SC, ST,
              OBC, or PwBD applicants when the post is reserved for their category—which holds for all four categories
              in PY 2026 (PDF p. 1).
            </p>

            <h3 className={H3}>PwBD and PwD Accommodations Under RPwD Act, 2016 (Clause 9, PDF pp. 9–11)</h3>
            <div className={TABLE}>
              <table className="w-full min-w-[660px] text-sm">
                <caption className="sr-only">Scribe and compensatory time eligibility by disability group</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Disability category</th>
                    <th scope="col" className={TH}>Scribe eligibility</th>
                    <th scope="col" className={TH}>Forms required</th>
                    <th scope="col" className={TH}>Compensatory time (20 min/hr)</th>
                  </tr>
                </thead>
                <tbody>
                  {PWBD_ROWS.map(([cat, elig, forms, comp]) => (
                    <tr key={cat}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>
                        {cat}
                      </th>
                      <td className={TD}>{elig}</td>
                      <td className={TD}>{forms}</td>
                      <td className={TD}>{comp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              Candidates using a scribe must arrange their <strong>own scribe at their own cost</strong>, whose
              qualification must be <strong>one step below</strong> the candidate’s qualification (PDF pp. 9–10). Scribe
              or extra-time requirements had to be flagged inside the online form; later requests “may not be favourably
              entertained” (PDF p. 11, Note II). If a scribe answers independently, the exam session is terminated and
              candidature is cancelled—with summary removal if discovered post-joining (PDF p. 11, Note I(c)).
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[560px] text-sm">
                <caption className="p-3 text-left text-xs sm:text-sm text-gray-600">
                  Illustrative section durations scaled at +20 min/hr (+33.33%); verify exact timer UI on Admit Card
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Section</th>
                    <th scope="col" className={TH}>Standard time</th>
                    <th scope="col" className={TH}>Extra time (+1/3)</th>
                    <th scope="col" className={TH}>Illustrative scaled total</th>
                  </tr>
                </thead>
                <tbody>
                  {PWBD_SCALED_DURATIONS.map(([sec, std, extra, total], idx) => {
                    const isTotal = idx === PWBD_SCALED_DURATIONS.length - 1;
                    return (
                      <tr key={sec} className={isTotal ? 'bg-slate-50 font-semibold' : ''}>
                        <th scope="row" className={`${TD} text-left ${isTotal ? 'font-bold' : 'font-semibold'}`}>
                          {sec}
                        </th>
                        <td className={TD}>{std}</td>
                        <td className={TD}>{extra}</td>
                        <td className={TD}>{total}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Exam Centres & Exam-Day Rules */}
          <section id="centres-rules" className={CARD} aria-labelledby="centres-title">
            <h2 id="centres-title" className={H2}>
              CBT Examination Centres, Reporting Proofs, and Banned Devices
            </h2>
            <p className={P}>
              RBISB lists <strong>179 CBT centre slots across 34 State/UT/NCR rows</strong> (PDF pp. 15–16, Cl. 24),
              yielding <strong>178 unique text labels</strong> because <code>Bilaspur</code> denotes separate cities in
              Chhattisgarh and Himachal Pradesh, while <code>Mohali (SAS Nagar)</code> appears under Chandigarh (UT) and{' '}
              <code>Mohali</code> under Punjab. Applicants selected four preferences nationwide, though the Board may
              allot any centre due to demand or capacity and entertains <strong>no centre, date, or session change</strong>{' '}
              requests (PDF pp. 16, 20–21). Personal Interaction venues appear in the Call Letter (Cl. 25(d), p. 16).
            </p>

            <details className="mt-4 rounded-xl border border-gray-200 bg-gray-50 px-4">
              <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">
                View all 34 State/UT/NCR rows and 179 listed CBT centre slots (PDF spelling verbatim)
              </summary>
              <div className="pb-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm bg-white rounded-lg border border-gray-200">
                  <caption className="sr-only">Complete list of CBT exam centres across India</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={TH}>State / UT / NCR</th>
                      <th scope="col" className={TH}>Listed centres (PDF pp. 15–16)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXAM_CENTRES.map(([st, list]) => (
                      <tr key={st}>
                        <th scope="row" className={`${TD} text-left font-semibold whitespace-nowrap`}>
                          {st}
                        </th>
                        <td className={TD}>{list}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            <h3 className={H3}>Admit Card, Photo ID Proof, Gate Closure, and Prohibited Items</h3>
            <ul className={UL}>
              <li>
                <strong>Admit Card download (Cl. 27, p. 19):</strong> Download from{' '}
                <Out href={PDF_META.rbiHome}>www.rbi.org.in</Out> using Registration/Roll No. and Password/Date of
                Birth—none is sent by email or post (email/SMS alert only). Affix a recent recognizable photo; raise
                download errors at <Out href={PDF_META.grievanceUrl}>cgrs.ibps.in</Out> citing{' '}
                <em>“RBI Officers in Grade ‘A’ (DR) (GENERAL) in CSG Cadre - PY 2026”</em> in the subject line.
              </li>
              <li>
                <strong>Mandatory ID documents (Cl. 28, pp. 19–20):</strong> Bring Admit Card plus a{' '}
                <strong>currently valid original photo ID and its photocopy</strong> (PAN, Passport, Driving Licence,
                Voter’s Card, photo Bank Passbook, Gazetted Officer / People’s Representative letterhead photo ID,
                college/university ID, Aadhaar/e-Aadhaar with photo, Employee ID, or Bar Council ID).{' '}
                <strong>Ration Card and Learner’s Driving License are rejected.</strong>
              </li>
              <li>
                <strong>Name mismatch &amp; Aadhaar check:</strong> Admit Card name must match photo ID exactly; name
                changes (including post-marriage) require the original Gazette Notification, marriage certificate, or
                affidavit plus photocopy. Online Aadhaar verification of candidate or scribe may be performed.
              </li>
              <li>
                <strong>Gate closure &amp; single sitting (pp. 20–21):</strong> Late arrival after the Gate Closure Time
                on the Admit Card bars entry. Even with duplicate Admit Cards, sit once only. Technical re-exams remain
                strictly at the Board’s discretion (Cl. 29(g)).
              </li>
              <li>
                <strong>Banned items (Cl. 17, p. 14):</strong> Mobile phones (even switched off), pagers, programmable
                devices, pen drives, <strong>smart watches</strong>, <strong>meta glasses</strong>, cameras, Bluetooth
                accessories, and <strong>physical calculators</strong> (possession banned inside exam premises). Safe
                keeping is not assured.
              </li>
              <li>
                <strong>Response similarity check (Cl. 26 &amp; 29(a), pp. 18, 20):</strong> Responses are analysed for
                abnormal similarity; shared or non-genuine scores risk cancellation and permanent debarment.
              </li>
            </ul>
          </section>

          {/* 7. Schedule & Marks Policy */}
          <section id="schedule-marks" className={CARD} aria-labelledby="schedule-title">
            <h2 id="schedule-title" className={H2}>
              Exam Schedule, Edit Window, and Marks Disclosure Policy
            </h2>
            <p className={P}>
              As of <strong>{PDF_META.checkedDisplay}</strong>, new applications and pre-exam training email requests
              have closed, leaving the <strong>10 January 2027 printout facility</strong> as the sole active portal
              deadline ahead of the <strong>18 January 2027 CBT</strong>:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[680px] text-sm">
                <caption className="sr-only">RBI Grade A 2026 exam milestones and current status</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Event / milestone</th>
                    <th scope="col" className={TH}>Status</th>
                    <th scope="col" className={TH}>Date / window</th>
                    <th scope="col" className={TH}>Key rule &amp; PDF source</th>
                  </tr>
                </thead>
                <tbody>
                  {SCHEDULE_ROWS.map(([ev, st, dt, rule]) => (
                    <tr key={ev}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>
                        {ev}
                      </th>
                      <td className={TD}>
                        <StatusBadge status={st} />
                      </td>
                      <td className={TD}>{dt}</td>
                      <td className={TD}>{rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed max-w-[74ch]">
              Any corrigendum or addendum appears exclusively on <Out href={PDF_META.rbiHome}>www.rbi.org.in</Out> (Cl.
              18, p. 14; Cl. 29(p), pp. 22–23). Any resultant dispute falls under the sole jurisdiction of the{' '}
              <strong>Courts situated at Mumbai</strong> (Cl. 29(q), p. 23).
            </p>
          </section>

          {/* 8. Refuted / Deprecated Claims */}
          <section id="clarifications" className={CARD} aria-labelledby="clarifications-title">
            <h2 id="clarifications-title" className={H2}>
              Common Misconceptions and Refuted Exam Figures
            </h2>
            <p className={P}>
              Exam-prep articles frequently blend prior RBI cycles or misread the Appendix-II table. The table below
              contrasts circulated claims against the verified PY 2026 advertisement:
            </p>
            <div className={TABLE}>
              <table className="w-full min-w-[640px] text-sm">
                <caption className="sr-only">Misleading or outdated claims refuted by RBISB/DA/03/2026-27</caption>
                <thead>
                  <tr>
                    <th scope="col" className={TH}>Circulated / outdated claim</th>
                    <th scope="col" className={TH}>Verdict</th>
                    <th scope="col" className={TH}>Official position in {PDF_META.advtNo}</th>
                  </tr>
                </thead>
                <tbody>
                  {REFUTED_CLAIMS.map(([claim, verdict, truth]) => (
                    <tr key={claim}>
                      <th scope="row" className={`${TD} text-left font-semibold`}>
                        {claim}
                      </th>
                      <td className={TD}>
                        <StatusBadge status={verdict} />
                      </td>
                      <td className={TD}>{truth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 9. Unique-heading FAQ matching JSON-LD 1:1 */}
          <section id="faq" className={CARD} aria-labelledby="faq-title">
            <h2 id="faq-title" className={H2}>
              RBI Grade A Syllabus &amp; Exam Pattern 2026 FAQ
            </h2>
            <div className="mt-4 space-y-2">
              {FAQ_ITEMS.map((item) => (
                <details key={item.q} className="rounded-xl border border-gray-200 bg-white px-4">
                  <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{item.q}</summary>
                  <p className="pb-4 text-gray-800 leading-relaxed max-w-[74ch]">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <PageTrail
            organisation="Reserve Bank of India"
            formHost="IBPS"
            sources={[
              {
                label: `RBISB Advt. No. ${PDF_META.advtNo} (47 pp., Appendix-II pp. 31–32, PDF)`,
                href: PDF_META.officialPdfUrl,
              },
              { label: 'Reserve Bank of India official website', href: PDF_META.rbiHome },
              { label: 'IBPS Candidate Grievance Portal (Admit Card / exam issues)', href: PDF_META.grievanceUrl },
            ]}
            updates={[
              {
                date: PDF_META.checkedDate,
                text: `Published from verbatim 47-page audit of uploaded RBISB PDF (metadata created ${PDF_META.createdUtc}; SHA-256 ${PDF_META.sha256.slice(0, 12)}…). Next review triggers: 10 Jan 2027 (print deadline), Edit Window / Admit Card + Information Handout release, and 18 Jan 2027 CBT.`,
              },
            ]}
          />
        </div>
      </article>
      <RelatedAside excludeId="rbi-grade-a-general-2026" />
    </>
  );
}
