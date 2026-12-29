/**
 * Accessible inline SVG timeline for PSPCL Clerk CRA 319/2026 (Post Code 11, 450 posts).
 * Shows the 4 distinct reference dates + PDF creation date verbatim from the 30-page official PDF.
 */

export function PspclTimelineSvg() {
  const milestones = [
    { x: 52, date: '01 Jan 2026', label: 'Age cut-off', sub: '382 days earlier', color: '#d97706' },
    { x: 168, date: '23 Dec 2026', label: 'PDF created', sub: 'Metadata date', color: '#64748b' },
    { x: 268, date: '29 Dec 2026', label: 'Opens today', sub: 'Form & fee start', color: '#15803d' },
    { x: 374, date: '18 Jan 2027', label: 'Reg closes', sub: '21 days incl.', color: '#dc2626' },
    { x: 454, date: '23 Jan 2027', label: 'Fee closes', sub: '+5 days gap', color: '#b45309' },
    { x: 528, date: '31 Jan 2027', label: 'Qual / Punjabi', sub: 'Note 5 lock', color: '#1d4ed8' },
  ];

  return (
    <svg
      viewBox="0 0 580 226"
      width="580"
      height="226"
      role="img"
      aria-labelledby="pspcl-tl-title pspcl-tl-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="pspcl-tl-title">PSPCL Clerk CRA 319/2026 Key Deadline Timeline</title>
      <desc id="pspcl-tl-desc">
        Timeline of PSPCL Clerk CRA 319/2026 reference dates: 1 January 2026 age cut-off (382 days earlier), 23 December 2026 PDF creation metadata, 29 December 2026 online opening, 18 January 2027 registration closing (21 days inclusive), 23 January 2027 fee closing (5 days later), and 31 January 2027 qualification and Matric Punjabi crucial date (Punjabi locked by Note 5).
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        PSPCL Clerk (CRA 319/2026): Four Distinct Cut-Off Dates
      </text>
      <text x="18" y="43" fontSize="10.8" fill="#4b5563">
        450 posts (Post Code 11) · Closing hour NOT printed in 30-page PDF · Check www.pspcl.in
      </text>

      {/* Highlighted window bars */}
      <rect x="268" y="64" width="106" height="34" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
      <text x="321" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#14532d">
        Registration
      </text>
      <text x="321" y="91" textAnchor="middle" fontSize="9.2" fill="#14532d">
        21 days incl.
      </text>

      <rect x="376" y="64" width="78" height="34" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
      <text x="415" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#78350f">
        Fee only
      </text>
      <text x="415" y="91" textAnchor="middle" fontSize="9.2" fill="#78350f">
        +5 days
      </text>

      <rect x="456" y="64" width="78" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
      <text x="495" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1e3a8a">
        Qual. buffer
      </text>
      <text x="495" y="91" textAnchor="middle" fontSize="9.2" fill="#1e3a8a">
        to 31 Jan
      </text>

      <rect x="18" y="64" width="246" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="141" y="85" textAnchor="middle" fontSize="9.6" fill="#475569">
        Age fixed on 01 Jan 2026 (382 days pre-close)
      </text>

      {/* Main spine */}
      <line x1="24" y1="126" x2="554" y2="126" stroke="#cbd5e1" strokeWidth="2.5" />

      {milestones.map((m, i) => {
        const isBottom = i % 2 === 1;
        return (
          <g key={m.date}>
            <line
              x1={m.x}
              y1="126"
              x2={m.x}
              y2={isBottom ? 168 : 144}
              stroke={m.color}
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
            <circle cx={m.x} cy="126" r="6" fill={m.color} stroke="#ffffff" strokeWidth="1.5" />
            <text
              x={m.x}
              y={isBottom ? 180 : 155}
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fill="#111827"
            >
              {m.date}
            </text>
            <text
              x={m.x}
              y={isBottom ? 193 : 168}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill={m.color}
            >
              {m.label}
            </text>
            <text
              x={m.x}
              y={isBottom ? 205 : 180}
              textAnchor="middle"
              fontSize="8.8"
              fill="#6b7280"
            >
              {m.sub}
            </text>
          </g>
        );
      })}

      <text x="18" y="219" fontSize="9.2" fill="#6b7280">
        Sources: CRA 319/2026 PDF p. 1 (dates), pp. 4–5 (Cl. 3.2–3.3), p. 14 (Note 4 &amp; Note 5 Punjabi lock).
      </text>
    </svg>
  );
}
