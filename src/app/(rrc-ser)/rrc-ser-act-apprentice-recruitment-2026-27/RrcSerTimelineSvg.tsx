/**
 * Accessible inline SVG timeline for South Eastern Railway (RRC/SER) Act Apprentice 2026-27
 * (Notice SER/P-HQ/RRC/PERS/ACT APPRENTICES/2026-27, dated 30/12/2026).
 */

export function RrcSerTimelineSvg() {
  const milestones = [
    { x: 66, date: '30 Dec 2026', label: 'Form opens', sub: 'Day 1 of 31', color: '#15803d' },
    { x: 194, date: '01 Jan 2027', label: 'Age cut-off', sub: '15 to <24 yrs', color: '#d97706' },
    { x: 356, date: '29 Jan 2027', label: 'Last date', sub: '23:59 Hrs (IST*)', color: '#dc2626' },
    { x: 498, date: 'TBA', label: '1.5× DV call', sub: '~5,348 + medical', color: '#1d4ed8' },
  ];

  return (
    <svg
      viewBox="0 0 580 220"
      width="580"
      height="220"
      role="img"
      aria-labelledby="rrcser-tl-title rrcser-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="rrcser-tl-title">RRC SER Act Apprentice 2026-27 Key Dates Timeline</title>
      <desc id="rrcser-tl-desc">
        Timeline for South Eastern Railway Act Apprentice Recruitment 2026-27 (3,565 printed unit-total training slots across 34 workshops and depots): 30 December 2026 online registration opening, 1 January 2027 age cut-off (15 completed to under 24 completed years), 29 January 2027 closing deadline at 23:59 Hrs (31 calendar days total), and merit-based document verification for 1.5 times the notified slots (dates to be announced).
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        RRC SER Apprentice 2026-27: 31-Day Window &amp; DV Process
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        3,565 slots · 34 units · 10th-only merit (no exam) · South Eastern Railway · rrcser.co.in
      </text>

      {/* Active 31-day window */}
      <rect x="66" y="62" width="290" height="34" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
      <text x="211" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#14532d">
        Online Window: 31 Days (30 Dec – 29 Jan 23:59)
      </text>
      <text x="211" y="90" textAnchor="middle" fontSize="8.8" fill="#14532d">
        23 weekdays · 8 weekend days · *TZ unprinted (IST implied)
      </text>

      {/* Merit & DV stretch */}
      <rect x="364" y="62" width="192" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="460" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#1e3a8a">
        Merit → 1.5× DV &amp; Medical
      </text>
      <text x="460" y="90" textAnchor="middle" fontSize="8.8" fill="#1e3a8a">
        No written test · Email/SMS alert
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
              fontSize="9.4"
              fontWeight="600"
              fill={m.color}
            >
              {m.label}
            </text>
            <text
              x={m.x}
              y={isBottom ? 201 : 179}
              textAnchor="middle"
              fontSize="8.7"
              fill="#6b7280"
            >
              {m.sub}
            </text>
          </g>
        );
      })}

      <text x="18" y="214" fontSize="9.2" fill="#6b7280">
        Source: Official 20-page RRC/SER notification (Notice dt. 30/12/2026, pp. 1–2; 7 scanned annexures pp. 14–20).
      </text>
    </svg>
  );
}
