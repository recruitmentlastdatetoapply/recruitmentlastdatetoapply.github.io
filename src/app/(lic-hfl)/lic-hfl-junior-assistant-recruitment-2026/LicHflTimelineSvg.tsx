/**
 * Accessible inline SVG overview strip for LIC HFL Junior Assistant Recruitment 2026.
 * Honestly marks live application dates as "Check lichousing.com" because the 5-page PDF omits them.
 */

export function LicHflTimelineSvg() {
  const milestones = [
    { x: 56, date: '01 Dec 2026', label: 'Age & degree', sub: 'Cut-off date', color: '#d97706' },
    { x: 168, date: '23 Dec 2026', label: 'Notice date', sub: '5-page PDF', color: '#64748b' },
    { x: 292, date: 'TBA / Check', label: 'Apply window', sub: 'lichousing.com', color: '#dc2626' },
    { x: 414, date: '5 Sections', label: 'Online exam', sub: 'Date TBA', color: '#1d4ed8' },
    { x: 520, date: '6 Months', label: 'Probation', sub: 'After interview', color: '#15803d' },
  ];

  return (
    <svg
      viewBox="0 0 580 220"
      width="580"
      height="220"
      role="img"
      aria-labelledby="lichfl-tl-title lichfl-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="lichfl-tl-title">LIC HFL Junior Assistant 2026 Process &amp; Cut-Off Overview</title>
      <desc id="lichfl-tl-desc">
        Overview of LIC Housing Finance Limited Junior Assistant Recruitment 2026 (16 city-wise posts across 14 cities in 9 states): 1 December 2026 age and graduation cut-off, 23 December 2026 notice date, live application start and closing dates omitted from the 5-page PDF (check www.lichousing.com), 5-section online examination and interview, and 6-month probation after joining.
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        LIC HFL Junior Assistant 2026: Cut-Off &amp; Selection Strip
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        16 city-wise posts · 14 cities (9 states) · Start date, last date &amp; fee NOT in 5-page PDF
      </text>

      {/* Cut-off to notice band */}
      <rect x="18" y="62" width="186" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="111" y="83" textAnchor="middle" fontSize="9.4" fill="#475569">
        22 days: cut-off → PDF date
      </text>

      {/* Pending date alert band */}
      <rect x="210" y="62" width="160" height="34" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
      <text x="290" y="77" textAnchor="middle" fontSize="9.7" fontWeight="700" fill="#78350f">
        Apply Dates: Check Portal
      </text>
      <text x="290" y="90" textAnchor="middle" fontSize="8.8" fill="#78350f">
        Not printed in notice PDF
      </text>

      {/* Selection band */}
      <rect x="376" y="62" width="180" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="466" y="77" textAnchor="middle" fontSize="9.7" fontWeight="700" fill="#1e3a8a">
        Exam + Interview + BGV
      </text>
      <text x="466" y="90" textAnchor="middle" fontSize="8.8" fill="#1e3a8a">
        Then 6-month probation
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
        Source: Official 5-page LIC HFL Junior Assistant PDF (dated 23 Dec 2026). Check www.lichousing.com for dates.
      </text>
    </svg>
  );
}
