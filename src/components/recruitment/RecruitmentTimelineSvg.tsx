import { daysBetween, formatDate, formatTime } from '@/lib/recruitments';

export interface RecruitmentTimelineSvgProps {
  id: string;
  title: string;
  start: string;
  end: string;
  endTime?: string;
  eligibilityOn?: string;
  noticeDate?: string;
  note?: string;
}

/**
 * Clean, accessible inline SVG deadline timeline rendered in Centerpiece Slot 5.
 * Uses generous fixed column anchors so labels never overlap at desktop or mobile widths.
 */
export default function RecruitmentTimelineSvg({
  id,
  title,
  start,
  end,
  endTime,
  eligibilityOn,
  noticeDate,
  note,
}: RecruitmentTimelineSvgProps) {
  const windowDays = Math.max(0, daysBetween(start, end));
  const leftDate = eligibilityOn && eligibilityOn < start ? eligibilityOn : noticeDate && noticeDate < start ? noticeDate : undefined;
  const leftLabel = eligibilityOn && eligibilityOn < start ? 'Age / work cut-off' : 'Notice dated';
  const leftGap = leftDate ? daysBetween(leftDate, start) : 0;
  const endTimeLabel = endTime ? `, ${formatTime(endTime)}` : '';
  const hasLeft = Boolean(leftDate);
  const titleId = `tl-t-${id}`;
  const descId = `tl-d-${id}`;
  const shortD = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

  return (
    <svg
      viewBox="0 0 540 205"
      width="540"
      height="205"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      className="w-full h-auto block bg-white"
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>
        {`${title}: ${hasLeft ? `${leftLabel} ${formatDate(leftDate!)}, ` : ''}form opens ${formatDate(start)}, last date ${formatDate(end)}${endTimeLabel} IST (${windowDays} days window).`}
      </desc>
      <text x="18" y="26" fontSize="13" fontWeight="700" fill="#111827">
        {title.length > 52 ? `${title.slice(0, 50)}…` : title}
      </text>

      {hasLeft ? (
        <>
          <rect x="18" y="54" width="180" height="44" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <text x="108" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">
            {leftLabel}
          </text>
          <text x="108" y="90" textAnchor="middle" fontSize="12" fill="#92400e">
            {leftGap} day{leftGap === 1 ? '' : 's'} earlier
          </text>
          <rect x="206" y="54" width="316" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="364" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
            Application Window
          </text>
          <text x="364" y="90" textAnchor="middle" fontSize="12" fill="#1e3a8a">
            {windowDays} days ({shortD(start)} – {shortD(end)})
          </text>
        </>
      ) : (
        <>
          <rect x="18" y="54" width="504" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
          <text x="270" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
            Application Window ({windowDays} days)
          </text>
          <text x="270" y="90" textAnchor="middle" fontSize="12" fill="#1e3a8a">
            {formatDate(start)} to {formatDate(end)}
            {endTimeLabel}
          </text>
        </>
      )}

      <line x1="18" y1="120" x2="522" y2="120" stroke="#d1d5db" strokeWidth="2" />

      {hasLeft ? (
        <>
          <circle cx="24" cy="120" r="6" fill="#d97706" />
          <text x="18" y="142" fontSize="12" fontWeight="700" fill="#111827">
            {shortD(leftDate!)}
          </text>
          <text x="18" y="158" fontSize="12" fill="#4b5563">
            {leftLabel}
          </text>
          <circle cx="206" cy="120" r="6" fill="#1d4ed8" />
          <text x="206" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">
            {shortD(start)}
          </text>
          <text x="206" y="158" textAnchor="middle" fontSize="12" fill="#4b5563">
            Form opens
          </text>
        </>
      ) : (
        <>
          <circle cx="24" cy="120" r="6" fill="#1d4ed8" />
          <text x="18" y="142" fontSize="12" fontWeight="700" fill="#111827">
            {formatDate(start)}
          </text>
          <text x="18" y="158" fontSize="12" fill="#4b5563">
            Form opens
          </text>
        </>
      )}

      <circle cx="516" cy="120" r="6" fill="#dc2626" />
      <text x="522" y="142" textAnchor="end" fontSize="12" fontWeight="700" fill="#111827">
        {shortD(end)}
        {endTimeLabel}
      </text>
      <text x="522" y="158" textAnchor="end" fontSize="12" fill="#4b5563">
        Last date{endTime ? ' (IST)' : ' (time not stated)'}
      </text>

      {note && (
        <>
          <rect x="18" y="172" width="504" height="24" rx="12" fill="#f3f4f6" stroke="#e5e7eb" />
          <text x="270" y="188" textAnchor="middle" fontSize="12" fill="#374151">
            {note.length > 74 ? `${note.slice(0, 72)}…` : note}
          </text>
        </>
      )}
    </svg>
  );
}
