/**
 * Accessible inline SVG timeline for OICL Administrative Officer (Scale-I) — OICL/RECRT/DR-AO 2026.
 * Shows the key dates verbatim from the 27-page official notification (dated 29 Dec 2026).
 */

export function OiclTimelineSvg() {
  const milestones = [
    { x: 54, date: '30 Nov 2026', label: 'Age & degree', sub: 'Cut-off date', color: '#d97706' },
    { x: 168, date: '29 Dec 2026', label: 'Form opens', sub: 'Fee 6:30 PM+', color: '#15803d' },
    { x: 292, date: '12 Jan 2027', label: 'Last date', sub: 'Fee till midnight', color: '#dc2626' },
    { x: 412, date: '25 Jan 2027', label: 'Prelims', sub: 'Tentative Tier I', color: '#1d4ed8' },
    { x: 522, date: '7 Mar 2027', label: 'Mains', sub: 'Tentative Tier II', color: '#7c3aed' },
  ];

  return (
    <svg
      viewBox="0 0 580 220"
      width="580"
      height="220"
      role="img"
      aria-labelledby="oicl-tl-title oicl-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="oicl-tl-title">OICL AO 2026 Recruitment Key Dates Timeline</title>
      <desc id="oicl-tl-desc">
        Timeline of OICL Administrative Officer Scale-I recruitment (OICL/RECRT/DR-AO 2026, 596 posts): 30 November 2026 age and degree cut-off, 29 December 2026 online registration opening (fee payment from 6:30 PM onwards), 12 January 2027 closing date (fee payment till midnight), 25 January 2027 tentative Preliminary exam, and 7 March 2027 tentative Mains exam.
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        OICL AO 2026 (DR-AO): Cut-Off, Apply Window &amp; Exam Dates
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        596 Scale-I posts (200 Generalist + 396 Specialist) · One discipline only · orientalinsurance.org.in
      </text>

      {/* Pre-open cut-off band */}
      <rect x="18" y="62" width="146" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="91" y="83" textAnchor="middle" fontSize="9.4" fill="#475569">
        Cut-off 43d pre-close
      </text>

      {/* Apply window */}
      <rect x="168" y="62" width="124" height="34" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
      <text x="230" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#14532d">
        Apply: 15 Days
      </text>
      <text x="230" y="90" textAnchor="middle" fontSize="8.9" fill="#14532d">
        Fee: 341.5 hrs
      </text>

      {/* Exam stretch */}
      <rect x="296" y="62" width="242" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="417" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#1e3a8a">
        Tentative Exam Schedule
      </text>
      <text x="417" y="90" textAnchor="middle" fontSize="8.9" fill="#1e3a8a">
        +13d Prelims · +41d Mains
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
        Source: Official 27-page OICL/RECRT/DR-AO 2026 PDF (pp. 1, 3–6, 14). Exam dates are tentative.
      </text>
    </svg>
  );
}
