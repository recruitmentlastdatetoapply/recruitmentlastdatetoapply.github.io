/**
 * Accessible inline SVG timeline for UIIC Assistant Recruitment 2026 (HO:HRM:REC:ASST:1:2026).
 * Shows the 20-day apply window, 30 Nov 2026 cut-off, and tentative 20 Feb 2027 Prelims date.
 */

export function UiicTimelineSvg() {
  const milestones = [
    { x: 54, date: '30 Nov 2026', label: 'Age & degree', sub: 'Cut-off date', color: '#d97706' },
    { x: 162, date: '24 Dec 2026', label: 'Notice date', sub: 'Chennai HQ', color: '#64748b' },
    { x: 266, date: '26 Dec 2026', label: 'Form opens', sub: 'Day 1 of 20', color: '#15803d' },
    { x: 390, date: '14 Jan 2027', label: 'Last date', sub: 'Hour not listed', color: '#dc2626' },
    { x: 518, date: '20 Feb 2027', label: 'Prelims', sub: 'Tentative Tier-I', color: '#1d4ed8' },
  ];

  return (
    <svg
      viewBox="0 0 580 220"
      width="580"
      height="220"
      role="img"
      aria-labelledby="uiic-tl-title uiic-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="uiic-tl-title">UIIC Assistant 2026 Recruitment Key Dates Timeline</title>
      <desc id="uiic-tl-desc">
        Timeline of United India Insurance Company Limited Assistant Recruitment 2026 (HO:HRM:REC:ASST:1:2026, 400 posts across 27 States and UTs): 30 November 2026 age and graduation cut-off, 24 December 2026 notice date, 26 December 2026 online registration opening, 14 January 2027 closing date for registration and fee payment (20 calendar days total; closing hour not printed), and 20 February 2027 tentative Tier-I Preliminary examination (call letters tentatively 7 days prior).
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        UIIC Assistant 2026: 20-Day Window &amp; Tentative Prelims
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        400 posts across 27 States/UTs · One State/UT only · Closing hour NOT printed · uiic.co.in
      </text>

      {/* Pre-open cut-off band */}
      <rect x="18" y="62" width="244" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="140" y="83" textAnchor="middle" fontSize="9.4" fill="#475569">
        Cut-off 45d pre-close (no post-30 Nov results)
      </text>

      {/* Active 20-day window */}
      <rect x="266" y="62" width="128" height="34" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
      <text x="330" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#14532d">
        Apply: 20 Days
      </text>
      <text x="330" y="90" textAnchor="middle" fontSize="8.8" fill="#14532d">
        14 wkdays · 6 wkend
      </text>

      {/* Exam stretch */}
      <rect x="398" y="62" width="158" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="477" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#1e3a8a">
        +37d to Prelims
      </text>
      <text x="477" y="90" textAnchor="middle" fontSize="8.8" fill="#1e3a8a">
        Admit card ~13 Feb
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
        Source: Official 24-page UIIC Assistant 2026 PDF (HO:HRM:REC:ASST:1:2026, p. 7 &amp; Annexure-I).
      </text>
    </svg>
  );
}
