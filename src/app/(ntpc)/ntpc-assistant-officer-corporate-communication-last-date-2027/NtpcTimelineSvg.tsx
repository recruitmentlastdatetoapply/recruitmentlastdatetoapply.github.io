/**
 * Accessible inline SVG timeline for NTPC Limited Assistant Officer (Corporate Communication) — Advt. No. 20/26.
 * Plain-English timeless labels showing the 15-day window closing at 6:00 PM on 12 January 2027.
 */

export function NtpcTimelineSvg() {
  const milestones = [
    { x: 58, date: '22 Dec 2026', label: 'Title date', sub: '7 days early', color: '#64748b' },
    { x: 162, date: '28 Dec 2026', label: 'PDF saved', sub: 'File date', color: '#64748b' },
    { x: 268, date: '29 Dec 2026', label: 'Form opens', sub: 'Time not listed', color: '#15803d' },
    { x: 392, date: '9–10 Jan', label: 'Last weekend', sub: 'SBI closed (2nd Sat)', color: '#d97706' },
    { x: 514, date: '12 Jan 2027', label: '6:00 PM close', sub: 'All 8 scans due', color: '#dc2626' },
  ];

  return (
    <svg
      viewBox="0 0 580 220"
      width="580"
      height="220"
      role="img"
      aria-labelledby="ntpc-tl-title ntpc-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="ntpc-tl-title">NTPC Advt. No. 20/26 Application Window Timeline</title>
      <desc id="ntpc-tl-desc">
        Timeline of NTPC Assistant Officer (Corporate Communication) Advt. No. 20/26: title date 22 December 2026, PDF saved 28 December 2026, online form opens 29 December 2026, final weekend 9 to 10 January 2027 (Saturday 9 January is a second Saturday bank holiday so SBI branches are closed), and single closing deadline 12 January 2027 at 6:00 PM (15 calendar days total: 11 weekdays and 4 weekend days).
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        NTPC Advt. No. 20/26: 15 Days Closing at 6:00 PM
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        20 posts (Corp. Comm., E0) · One deadline for form, fee, age &amp; all 8 uploads
      </text>

      {/* Pre-open metadata band */}
      <rect x="18" y="62" width="246" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="141" y="83" textAnchor="middle" fontSize="9.8" fill="#475569">
        PDF prepared before opening (7d &amp; 1d early)
      </text>

      {/* Active 15-day window bar */}
      <rect x="268" y="62" width="268" height="34" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
      <text x="402" y="77" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#14532d">
        Open Window: 15 Days Total
      </text>
      <text x="402" y="90" textAnchor="middle" fontSize="9.2" fill="#14532d">
        11 weekdays · 4 weekend days (2–3 &amp; 9–10 Jan)
      </text>

      {/* Spine */}
      <line x1="24" y1="124" x2="554" y2="124" stroke="#cbd5e1" strokeWidth="2.5" />

      {milestones.map((m, i) => {
        const isBottom = i % 2 === 1;
        return (
          <g key={m.date}>
            <line
              x1={m.x}
              y1="124"
              x2={m.x}
              y2={isBottom ? 164 : 142}
              stroke={m.color}
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
            <circle cx={m.x} cy="124" r="6" fill={m.color} stroke="#ffffff" strokeWidth="1.5" />
            <text
              x={m.x}
              y={isBottom ? 176 : 154}
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fill="#111827"
            >
              {m.date}
            </text>
            <text
              x={m.x}
              y={isBottom ? 189 : 167}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill={m.color}
            >
              {m.label}
            </text>
            <text
              x={m.x}
              y={isBottom ? 201 : 179}
              textAnchor="middle"
              fontSize="8.8"
              fill="#6b7280"
            >
              {m.sub}
            </text>
          </g>
        );
      })}

      <text x="18" y="214" fontSize="9.2" fill="#6b7280">
        Source: Official 1-page NTPC Advt. 20/26 notice (careers.ntpc.co.in). Read 6:00 PM as IST.
      </text>
    </svg>
  );
}
