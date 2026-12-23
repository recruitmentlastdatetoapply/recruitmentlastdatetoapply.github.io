import { Fragment } from 'react';
import Breadcrumb from '@/components/Breadcrumb';
import type { BreadcrumbItem } from '@/lib/types';

export interface FactItem {
  label: string;
  value: React.ReactNode;
}

export interface JumpItem {
  id: string;
  label: string;
}

interface CenterpieceSectionProps {
  /** Optional quiet breadcrumb rendered above H1 (marked data-shared="nav"). */
  breadcrumb?: BreadcrumbItem[];
  /** [3] Full-width H1 heading (data-block-type="header"). Directly followed by centerpiece <p> with zero intervening meta line. */
  h1: string;
  /** [4] Pure ~400-character centerpiece annotation <p> text containing the main entity. */
  centerpieceText: string;
  /** [5] Focal visual (<img>/<Image> or accessible <svg>) placed inside <figure>. */
  figureMedia: React.ReactNode;
  /** [6] Single crisp SPO caption placed directly under figureMedia inside the same <figure>. */
  figureCaption: React.ReactNode;
  /** [7] Key EAV facts rendered as semantic <dl> (<dt>/<dd>) on the left of Row 3. */
  facts: FactItem[];
  /** Accessible label for the Facts <dl> section. */
  factsLabel?: string;
  /** [8a] Action checklist (<ol>) heading. */
  listTitle: string;
  /** [8a] Action checklist items (<ol>). */
  listItems: React.ReactNode[];
  /** [8b] Compact key dates / comparison table rendered directly below the <ol> inside Slot 8. */
  compactTable: React.ReactNode;
  /** [9] Jump-link pill navigation (<nav data-shared="nav" aria-label="On this page">). */
  jumpLinks: JumpItem[];
  /** Accessible label for the jump links nav. */
  jumpLabel?: string;
  /** Option A: single quiet author-checking / freshness line rendered immediately after [9] <nav>. */
  checkedLine: React.ReactNode;
}

/**
 * Shared site-wide centerpiece layout shell enforcing exact DOM & reading order:
 * 1. Logo (Header) -> 2. Mobile Menu (Header) -> 3. H1 -> 4. Centerpiece <p> (~400 chars, pure)
 * -> 5. Picture <figure> -> 6. <figcaption> -> 7. Facts <dl> -> 8. List <ol> + compact <table>
 * -> 9. Jump <nav> -> Option A Author Checking Line.
 *
 * Contains NO heading tags outside <h1>, NO meta line between <h1> and <p>, and NO ?bbox=1 debug script.
 */
export default function CenterpieceSection({
  breadcrumb,
  h1,
  centerpieceText,
  figureMedia,
  figureCaption,
  facts,
  factsLabel = 'Key facts',
  listTitle,
  listItems,
  compactTable,
  jumpLinks,
  jumpLabel = 'On this page',
  checkedLine,
}: CenterpieceSectionProps) {
  return (
    <>
      <div className="centerpiece border-b border-gray-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-5 pt-4 pb-6 sm:pt-5 sm:pb-7">
          {breadcrumb && breadcrumb.length > 0 && <Breadcrumb items={breadcrumb} />}

          {/* [3] H1 — immediately followed by [4] centerpiece <p> with ZERO meta/byline between them */}
          <h1
            data-block-type="header"
            className="mt-1 text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] font-extrabold leading-[1.14] tracking-tight text-gray-900"
          >
            {h1}
          </h1>

          {/* Row 2: [4] Lead <p> (Left) | [5] Picture <figure> + [6] Caption (Right) */}
          <div className="mt-4 grid grid-cols-1 min-[960px]:grid-cols-[1.22fr_1fr] gap-5 min-[960px]:gap-8 items-start">
            <div className="rounded-xl border border-gray-200 border-l-4 border-l-blue-700 bg-white p-4 sm:p-5 shadow-xs">
              <p
                data-block-type="paragraph"
                className="text-[1.03rem] sm:text-[1.08rem] leading-[1.68] text-gray-900 m-0"
              >
                {centerpieceText}
              </p>
            </div>

            <figure className="m-0">
              <div
                data-block-type="image"
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                {figureMedia}
              </div>
              <figcaption
                data-block-type="caption"
                className="mt-2 px-0.5 text-[0.825rem] italic leading-relaxed text-gray-600"
              >
                {figureCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Row 3: [7] Facts <dl> (Left) | [8] List <ol> + compact <table> (Right) */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-5 mt-6">
        <div className="grid grid-cols-1 min-[960px]:grid-cols-[0.92fr_1.08fr] gap-5 min-[960px]:gap-7 items-start">
          {/* [7] Facts <dl> */}
          <section
            aria-label={factsLabel}
            data-block-type="table"
            className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              {factsLabel}
            </p>
            <dl className="m-0 grid grid-cols-[42%_1fr] text-sm">
              {facts.map((f, idx) => (
                <Fragment key={f.label}>
                  <dt
                    className={`py-2 pr-3 font-semibold text-gray-600 ${
                      idx > 0 ? 'border-t border-gray-100' : ''
                    }`}
                  >
                    {f.label}
                  </dt>
                  <dd
                    className={`m-0 py-2 text-gray-900 break-words ${
                      idx > 0 ? 'border-t border-gray-100' : ''
                    }`}
                  >
                    {f.value}
                  </dd>
                </Fragment>
              ))}
            </dl>
          </section>

          {/* [8] List + compact Table */}
          <section
            aria-label={listTitle}
            data-block-type="list"
            className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-2">
              {listTitle}
            </p>
            <ol className="m-0 pl-5 list-decimal space-y-1.5 text-sm leading-relaxed text-gray-900">
              {listItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
            <div className="mt-4 pt-3 border-t border-gray-200 overflow-x-auto">
              {compactTable}
            </div>
          </section>
        </div>

        {/* [9] Nav sections */}
        <nav
          data-shared="nav"
          aria-label={jumpLabel}
          className="mt-5 rounded-xl border border-gray-200 bg-white px-4 py-3"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
            {jumpLabel}
          </p>
          <ul className="flex flex-wrap gap-2 text-sm">
            {jumpLinks.map((j) => (
              <li key={j.id}>
                <a
                  href={`#${j.id}`}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-gray-200 bg-gray-50 px-3 text-xs sm:text-sm font-medium text-gray-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 transition-colors"
                >
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Option A: Author checking line immediately after [9] <nav> */}
        <p data-shared="source" className="mt-3 px-1 text-xs sm:text-[13px] text-gray-600 leading-relaxed">
          {checkedLine}
        </p>
      </div>
    </>
  );
}
