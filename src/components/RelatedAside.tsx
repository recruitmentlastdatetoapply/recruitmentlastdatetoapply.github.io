import Link from 'next/link';
import { RECRUITMENTS, formatDate, formatTime } from '@/lib/recruitments';

/**
 * Zero-heading supplementary <aside> linking to other active recruitment pages.
 * Rendered outside <article data-unique-scope> so it stays supplementary and clean.
 */
export default function RelatedAside({ excludeId }: { excludeId?: string }) {
  const items = RECRUITMENTS.filter((r) => r.pageUrl && r.id !== excludeId)
    .sort((a, b) => a.end.localeCompare(b.end))
    .slice(0, 3);

  if (items.length === 0) return null;

  return (
    <aside
      aria-label="Other recruitment last dates"
      className="border-t border-gray-200 bg-gray-50 py-8 mt-10"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-5">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Other verified last dates
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {items.map((r) => (
            <li key={r.id}>
              <Link
                href={r.pageUrl!}
                className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-blue-300 hover:shadow-xs transition-all"
              >
                <span className="block font-bold text-sm text-gray-900 leading-snug">
                  {r.orgShort} {r.shortPost ?? r.post.split(/[:,(]/)[0].trim()}
                </span>
                <span className="block mt-1 text-xs text-gray-600">
                  Last date: {formatDate(r.end)}
                  {r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
