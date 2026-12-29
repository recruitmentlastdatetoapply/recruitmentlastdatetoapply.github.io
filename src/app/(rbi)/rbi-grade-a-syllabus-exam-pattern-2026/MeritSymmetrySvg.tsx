/**
 * Accessible inline SVGs for the RBI Grade 'A' (DR) (General) CSG PY 2026 syllabus & exam pattern page.
 * All numbers come verbatim from Advt. No. RBISB/DA/03/2026-27, Appendix-II (PDF pp. 31–32).
 */

export function MeritSymmetrySvg() {
  const pillars = [
    { label: 'Reasoning', sub: 'Paper-I Obj.', marks: 50, pct: '20.83%', fill: '#1d4ed8', w: 105 },
    { label: 'Quant & DA&I', sub: 'Paper-I Obj.', marks: 50, pct: '20.83%', fill: '#2563eb', w: 105 },
    { label: 'Gen. Awareness', sub: 'Paper-I Obj.', marks: 50, pct: '20.83%', fill: '#0284c7', w: 105 },
    { label: 'English (I+II)', sub: '20 Obj + 30 Desc', marks: 50, pct: '20.83%', fill: '#0f766e', w: 105 },
    { label: 'PI (GA+Int)', sub: '20 + 20 marks', marks: 40, pct: '16.67%', fill: '#d97706', w: 84 },
  ];
  // Total bar width = 105*4 + 84 = 504 (from x=18 to x=522)
  let xCursor = 18;

  return (
    <svg
      viewBox="0 0 540 236"
      width="540"
      height="236"
      role="img"
      aria-labelledby="rbi-merit-svg-title rbi-merit-svg-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="rbi-merit-svg-title">
        RBI Grade A 2026 Final Merit Weightage (240 Marks)
      </title>
      <desc id="rbi-merit-svg-desc">
        Stacked horizontal bar chart of the 240-mark final merit: Reasoning 50 marks (20.83%), Quantitative Aptitude including Data Analysis and Interpretation 50 marks (20.83%), General Awareness 50 marks (20.83%), Combined English 20 Paper-I plus 30 Paper-II equals 50 marks (20.83%), and Personal Interaction 20 Group Activities plus 20 Interview equals 40 marks (16.67%).
      </desc>

      <text x="18" y="26" fontSize="13.5" fontWeight="700" fill="#111827">
        240-Mark Final Merit: Four Equal 50-Mark Subject Pillars
      </text>
      <text x="18" y="44" fontSize="11" fill="#4b5563">
        Advt. No. RBISB/DA/03/2026-27 · Appendix-II (PDF p. 31) · CBT = 83.33% · PI = 16.67%
      </text>

      {/* Bracket labels above bar */}
      <line x1="18" y1="62" x2="438" y2="62" stroke="#1e40af" strokeWidth="1.5" />
      <line x1="18" y1="62" x2="18" y2="68" stroke="#1e40af" strokeWidth="1.5" />
      <line x1="438" y1="62" x2="438" y2="68" stroke="#1e40af" strokeWidth="1.5" />
      <text x="228" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">
        Online CBT: 200 Marks (170 Obj + 30 Desc · 180 min)
      </text>

      <line x1="440" y1="62" x2="522" y2="62" stroke="#b45309" strokeWidth="1.5" />
      <line x1="440" y1="62" x2="440" y2="68" stroke="#b45309" strokeWidth="1.5" />
      <line x1="522" y1="62" x2="522" y2="68" stroke="#b45309" strokeWidth="1.5" />
      <text x="481" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">
        PI: 40
      </text>

      {/* Stacked bar segments */}
      {pillars.map((p, idx) => {
        const x = xCursor;
        xCursor += p.w;
        const isFirst = idx === 0;
        const isLast = idx === pillars.length - 1;
        return (
          <g key={p.label}>
            <rect
              x={x + (isFirst ? 0 : 1)}
              y="74"
              width={p.w - (isFirst || isLast ? 1 : 2)}
              height="52"
              rx={isFirst || isLast ? 6 : 2}
              fill={p.fill}
            />
            <text
              x={x + p.w / 2}
              y="97"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="800"
              fill="#ffffff"
            >
              {p.marks}
            </text>
            <text
              x={x + p.w / 2}
              y="114"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#f8fafc"
            >
              {p.pct}
            </text>
          </g>
        );
      })}

      {/* Clean legend grid below bar */}
      {pillars.map((p, idx) => {
        const col = idx < 3 ? idx : idx - 3;
        const row = idx < 3 ? 0 : 1;
        const lx = row === 0 ? 18 + col * 172 : 18 + col * 258;
        const ly = row === 0 ? 152 : 192;
        return (
          <g key={`leg-${p.label}`}>
            <rect x={lx} y={ly - 9} width="12" height="12" rx="3" fill={p.fill} />
            <text x={lx + 18} y={ly + 1} fontSize="11.5" fontWeight="700" fill="#111827">
              {p.label}
            </text>
            <text x={lx + 18} y={ly + 15} fontSize="10.2" fill="#4b5563">
              {`${p.marks} marks · ${p.sub}`}
            </text>
          </g>
        );
      })}

      <text x="18" y="226" fontSize="9.8" fill="#6b7280">
        Note: Paper-I English (20) + Paper-II Descriptive English (30) = 50 marks (20.83%), matching each other written subject.
      </text>
    </svg>
  );
}

export function ExamPacingSvg() {
  const rows = [
    { name: 'General Awareness (P-I)', rate: 1.67, detail: '50 Qs / 30 min · 36 sec/Q', fill: '#0284c7' },
    { name: 'English Language (P-I)', rate: 1.33, detail: '20 Qs / 15 min · 45 sec/Q', fill: '#0f766e' },
    { name: 'Reasoning (P-I)', rate: 1.11, detail: '50 Qs / 45 min · 54 sec/Q', fill: '#1d4ed8' },
    { name: 'Quant incl. DA&I (P-I)', rate: 1.11, detail: '50 Qs / 45 min · 54 sec/Q', fill: '#2563eb' },
    { name: 'Descriptive English (P-II)', rate: 0.67, detail: '3 tasks / 45 min · 15 min/task', fill: '#d97706' },
  ];
  const maxRate = 1.8;
  const barMaxW = 265;

  return (
    <svg
      viewBox="0 0 640 218"
      width="640"
      height="218"
      role="img"
      aria-labelledby="rbi-pacing-svg-title rbi-pacing-svg-desc"
      className="w-full h-auto block bg-white"
    >
      <title id="rbi-pacing-svg-title">
        RBI Grade A 2026 CBT Marks per Minute by Section
      </title>
      <desc id="rbi-pacing-svg-desc">
        Horizontal bar chart comparing derived marks per minute across all five CBT sections: General Awareness 1.67 marks/min (36 sec/Q), Paper-I English 1.33 marks/min (45 sec/Q), Reasoning 1.11 marks/min (54 sec/Q), Quantitative Aptitude including Data Analysis and Interpretation 1.11 marks/min (54 sec/Q), and Paper-II Descriptive English 0.67 marks/min (15 min/task).
      </desc>
      <text x="16" y="24" fontSize="13" fontWeight="700" fill="#111827">
        Derived Section Yield: Marks per Minute Inside Separate Sectional Timers
      </text>
      <text x="16" y="40" fontSize="10.5" fill="#4b5563">
        Calculated from Appendix-II durations &amp; marks (PDF p. 31) · Overall CBT average: 1.11 marks/min (200 m / 180 min)
      </text>
      {rows.map((r, i) => {
        const y = 58 + i * 30;
        const w = Math.round((r.rate / maxRate) * barMaxW);
        return (
          <g key={r.name}>
            <text x="16" y={y + 15} fontSize="11.5" fontWeight="600" fill="#1f2937">
              {r.name}
            </text>
            <rect x="200" y={y + 2} width={barMaxW} height="19" rx="4" fill="#f3f4f6" />
            <rect x="200" y={y + 2} width={w} height="19" rx="4" fill={r.fill} />
            <text x={200 + w - 6} y={y + 15} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#ffffff">
              {r.rate.toFixed(2)}
            </text>
            <text x="476" y={y + 15} fontSize="10.5" fill="#4b5563">
              {r.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
