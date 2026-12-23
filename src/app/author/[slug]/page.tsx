import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CenterpieceSection from '@/components/CenterpieceSection';
import RelatedAside from '@/components/RelatedAside';
import { authors, getAuthorBySlug, siteConfig, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { generateAuthorSchema } from '@/lib/seo';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate } from '@/lib/recruitments';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};
  const title = `${author.name}: who checks the last dates on this site`;
  return {
    title,
    description: author.bio,
    alternates: { canonical: `${siteConfig.url}/author/${author.slug}/` },
    openGraph: { title, description: author.bio, type: 'profile' },
  };
}

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const A = 'text-blue-700 underline';

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const schema = generateAuthorSchema(author);
  const checked = [...RECRUITMENTS].sort((a, b) => b.checkedOn.localeCompare(a.checkedOn) || a.end.localeCompare(b.end));
  const initials = author.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

  return (
    <>
      <article className="pb-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <CenterpieceSection
          breadcrumb={[
            { name: 'Home', url: '/' },
            { name: author.name, url: `/author/${author.slug}/` },
          ]}
          h1={author.name}
          centerpieceText={`${author.name} (${author.credentials.join(', ')}) runs Recruitment Last Date To Apply and checks every published deadline against the recruiting organisation’s official notice PDF, careers page, or application form. Across ${checked.length} tracked listings, she records exact start dates, closing times, missing notice details, corrigenda, and open corrections.`}
          figureMedia={
            <div className="flex items-center gap-4 bg-white p-5">
              <span
                className="w-16 h-16 shrink-0 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-2xl font-black"
                aria-hidden="true"
              >
                {initials}
              </span>
              <div className="text-sm">
                <p className="font-bold text-gray-900">{author.name}</p>
                <p className="text-gray-600">{author.role}</p>
                <p className="text-xs text-gray-500 mt-1">{author.credentials.join(', ')}</p>
              </div>
            </div>
          }
          figureCaption={`Maintainer profile badge for ${author.name}, responsible for source verification across ${checked.length} recruitment listings.`}
          factsLabel="Profile facts"
          facts={[
            { label: 'Role', value: author.role },
            { label: 'Education', value: author.credentials.join(', ') },
            { label: 'Listings checked', value: `${checked.length} notices` },
            { label: 'Last site check', value: formatDate(SITE_CHECKED_AT) },
            { label: 'Contact', value: <a href={`mailto:${CONTACT_EMAIL}`} className={A}>{CONTACT_EMAIL}</a> },
          ]}
          listTitle="Checking responsibilities"
          listItems={[
            <>Find new notices directly on official careers pages and portals.</>,
            <>Copy start date, last date, fee deadline and printed closing time exactly.</>,
            <>Re-check open listings and log every extension or correction openly.</>,
          ]}
          compactTable={
            <table className="w-full text-xs border border-gray-200 bg-white">
              <caption className="caption-top text-left font-semibold text-gray-700 pb-1.5">Most recently checked</caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Recruitment</th>
                  <th scope="col" className="p-2 border-b text-left font-semibold">Checked</th>
                </tr>
              </thead>
              <tbody>
                {checked.slice(0, 3).map((r) => (
                  <tr key={r.id} className="border-t border-gray-100">
                    <th scope="row" className="p-2 text-left font-normal">{r.orgShort}</th>
                    <td className="p-2 whitespace-nowrap">{formatDate(r.checkedOn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          }
          jumpLinks={[
            { id: 'responsibilities', label: 'What she does' },
            { id: 'checked-list', label: 'Listings checked' },
            { id: 'disclaimers', label: 'What she does not claim' },
            { id: 'report-error', label: 'Spotted a wrong date?' },
          ]}
          checkedLine={
            <>
              {`Sources last checked ${formatDate(SITE_CHECKED_AT)} · `}
              <Link href="/how-we-check-dates/" className={A}>Read the checking method</Link>
              {' · '}
              <a href="#report-error" className={A}>Report a correction ↓</a>
            </>
          }
        />

        <div className={`${WRAP} mt-6 space-y-6`}>
          <section id="responsibilities" className={CARD}>
            <h2 className={H2}>What she does on this site</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-gray-800 leading-relaxed max-w-[72ch]">
              <li>Finds new recruitment notices on the organisations’ own careers pages and official application portals.</li>
              <li>Reads the full advertisement and copies the dates exactly: start date, last date, fee deadline and closing time if one is printed.</li>
              <li>Notes what a notice leaves out, such as a closing time or print deadline, instead of guessing it.</li>
              <li>Re-checks open listings, adds an extension only with the official corrigendum, and records every change.</li>
              <li>Checks every report of a wrong date against the notice and corrects the page openly.</li>
            </ul>
            <p className={P}>
              The full method is on <Link href="/how-we-check-dates/" className={A}>How we check dates</Link> and the{' '}
              <Link href="/about/" className={A}>About page</Link>.
            </p>
          </section>

          <section id="checked-list" className={CARD}>
            <h2 className={H2}>Listings she has checked</h2>
            <p className="mt-2 text-sm text-gray-600">Sources last checked: {formatDate(SITE_CHECKED_AT)}.</p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-left text-gray-900">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">Recruitment</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Last date</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {checked.map((r) => (
                    <tr key={r.id} className="border-t border-gray-100 align-top">
                      <td className="px-3 py-2">
                        {r.pageUrl ? (
                          <Link href={r.pageUrl} className="font-semibold text-blue-700 underline">
                            {r.orgShort} {r.post}
                          </Link>
                        ) : (
                          <span className="font-semibold text-gray-900">
                            {r.orgShort} {r.post}
                          </span>
                        )}
                        <br />
                        <span className="text-xs text-gray-500">
                          Advt. {r.advtNo} · checked {formatDate(r.checkedOn)}
                        </span>
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">{formatDate(r.end)}</td>
                      <td className="px-3 py-2">
                        <a href={r.noticeUrl} target="_blank" rel="noopener noreferrer" className={A}>
                          Notice ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="disclaimers" className={CARD}>
            <h2 className={H2}>What she does not claim</h2>
            <p className={P}>
              She is not a recruitment official and is not connected with any government body, bank or recruitment
              board. This site does not give eligibility rulings, coaching or job guarantees. The official notice is
              always the final word.
            </p>
          </section>

          <section id="report-error" className={CARD}>
            <h2 className={H2}>Spotted a wrong date?</h2>
            <p className={P}>
              Email <a href={`mailto:${CONTACT_EMAIL}`} className={A}>{CONTACT_EMAIL}</a> or{' '}
              <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className={A}>report it on GitHub</a>{' '}
              with a link to the official notice.
            </p>
          </section>
        </div>
      </article>
      <RelatedAside />
    </>
  );
}
