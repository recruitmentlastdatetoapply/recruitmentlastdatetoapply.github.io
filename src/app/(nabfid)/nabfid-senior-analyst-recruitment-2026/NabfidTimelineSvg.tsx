/**
 * Accessible inline SVG timeline for NaBFID Senior Analyst Recruitment 2026
 * (Advt. No. NaBFID/REC/SNA/2026-27/01).
 * Shows the 30 Nov 2026 cut-off, 22-day window (31 Dec 2026 - 21 Jan 2027), and Feb/Mar 2027 exam window.
 */

export function NabfidTimelineSvg() {
  const milestones = [
    { x: 56, date: '30 Nov 2026', label: 'Eligibility', sub: 'Age & degree cut-off', color: '#d97706' },
    { x: 168, date: '31 Dec 2026', label: 'Form opens', sub: 'Live · Day 1 of 22', color: '#15803d' },
    { x: 296, date: '21 Jan 2027', label: 'Last date', sub: 'Hour not printed', color: '#dc2626' },
    { x: 416, date: '-10 Days', label: 'Call letter', sub: 'Online + Handout', color: '#0369a1' },
    { x: 518, date: 'Feb/Mar 2027', label: 'Online exam', sub: 'Tentative (70%)', color: '#1d4ed8' },
  ];

  return (
    <svg
      viewBox="0 0 580 220"
      width="580"
      height="220"
      role="img"
      aria-labelledby="nabfid-tl-title nabfid-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="nabfid-tl-title">NaBFID Senior Analyst 2026 Key Dates Timeline</title>
      <desc id="nabfid-tl-desc">
        Timeline for National Bank for Financing Infrastructure and Development Senior Analyst Recruitment 2026 (NaBFID/REC/SNA/2026-27/01, 19 regular posts across 8 streams): 30 November 2026 age and degree cut-off, 31 December 2026 online registration opening, 21 January 2027 closing date for registration and fee payment (22 calendar days total; closing hour not printed), call letter download 10 days before the test, and tentative Online Examination in February or March 2027 followed by Mumbai-only interviews.
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        NaBFID Senior Analyst 2026: 22-Day Window &amp; Exam Schedule
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        19 regular posts · 8 streams · One stream only · Closing hour NOT printed · nabfid.org/careers
      </text>

      {/* Pre-open cut-off band */}
      <rect x="18" y="62" width="146" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="91" y="83" textAnchor="middle" fontSize="9.2" fill="#475569">
        Cut-off 31d pre-open
      </text>

      {/* Active 22-day window */}
      <rect x="168" y="62" width="128" height="34" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
      <text x="232" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#14532d">
        Apply: 22 Days
      </text>
      <text x="232" y="90" textAnchor="middle" fontSize="8.8" fill="#14532d">
        16 wkdays · 6 wkend
      </text>

      {/* Exam & Interview stretch */}
      <rect x="300" y="62" width="256" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="428" y="77" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="#1e3a8a">
        Exam Feb/Mar 2027 (70%) → Mumbai PI (30%)
      </text>
      <text x="428" y="90" textAnchor="middle" fontSize="8.8" fill="#1e3a8a">
        11–69d after close · Exact date TBA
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
              fontSize="10.0"
              fontWeight="700"
              fill="#111827"
            >
              {m.date}
            </text>
            <text
              x={m.x}
              y={isBottom ? 189 : 167}
              textAnchor="middle"
              fontSize="9.3"
              fontWeight="600"
              fill={m.color}
            >
              {m.label}
            </text>
            <text
              x={m.x}
              y={isBottom ? 201 : 179}
              textAnchor="middle"
              fontSize="8.6"
              fill="#6b7280"
            >
              {m.sub}
            </text>
          </g>
        );
      })}

      <text x="18" y="214" fontSize="9.2" fill="#6b7280">
        Source: Official 20-page NaBFID Senior Analyst 2026 PDF (NaBFID/REC/SNA/2026-27/01, pp. 1–2, 16).
      </text>
    </svg>
  );
}
