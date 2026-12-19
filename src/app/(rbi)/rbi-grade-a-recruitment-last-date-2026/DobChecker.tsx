'use client';

// Date-of-birth checker for RBI Grade 'A' (General) CSG cadre PY 2026: at least 21 and under 28 on 1 Dec 2026
// (notice para 4), with the category relaxations of para 4(b). Shows age on the cut-off date and on the last date.
import { useState } from 'react';

const CUTOFF = '2026-12-01';
const LAST = '2026-12-24';
const SELECT = 'mt-1 block w-full min-h-[44px] rounded-lg border border-gray-300 bg-white px-3 text-base';

function age(dob: string, on: string) {
  const [by, bm, bd] = dob.split('-').map(Number);
  const [y, m, d] = on.split('-').map(Number);
  let years = y - by;
  if (m < bm || (m === bm && d < bd)) years -= 1;
  // Last birthday, then whole days since it.
  const lastBirthday = Date.UTC(by + years, bm - 1, bd);
  const days = Math.round((Date.UTC(y, m - 1, d) - lastBirthday) / 864e5);
  return { years, days };
}

const fmt = (a: { years: number; days: number }) => `${a.years} years ${a.days} day${a.days === 1 ? '' : 's'}`;

export default function DobChecker() {
  const [dob, setDob] = useState('');
  const [cat, setCat] = useState('UR');
  const [pwbd, setPwbd] = useState('no');

  let result: React.ReactNode = 'Enter a date of birth to see the result.';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dob) && dob < CUTOFF) {
    const relax = (cat === 'OBC' ? 3 : cat === 'SC' || cat === 'ST' ? 5 : 0) + (pwbd === 'yes' ? 10 : 0);
    const limit = 28 + relax;
    const onCut = age(dob, CUTOFF);
    const onLast = age(dob, LAST);
    const ok = onCut.years >= 21 && onCut.years < limit;
    const why =
      onCut.years < 21
        ? 'Under 21 on 1 December 2026.'
        : onCut.years >= limit
          ? `${limit} or older on 1 December 2026; the limit for this choice is under ${limit}.`
          : `At least 21 and under ${limit} on 1 December 2026.`;
    result = (
      <>
        <p>
          Age on 1 December 2026 (cut-off): <strong>{fmt(onCut)}</strong>
        </p>
        <p className="mt-1">Age on 24 December 2026 (last date): {fmt(onLast)}</p>
        <p className={`mt-2 font-bold ${ok ? 'text-green-800' : 'text-red-800'}`}>
          {ok ? 'Inside the age limit.' : 'Outside the age limit.'} {why}
        </p>
      </>
    );
  } else if (dob) {
    result = 'Enter a birth date before 1 December 2026.';
  }

  return (
    <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Interactive tool</p>
      <h3 className="mt-1 text-xl font-bold text-gray-900">Date-of-birth checker</h3>
      <p className="mt-1 text-gray-800">Type a birth date. You see the age on both dates and the result.</p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="text-sm text-gray-800">
          Date of birth
          <input type="date" className={SELECT} value={dob} onChange={(e) => setDob(e.target.value)} />
        </label>
        <label className="text-sm text-gray-800">
          Category
          <select className={SELECT} value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="UR">General / Unreserved</option>
            <option value="EWS">EWS</option>
            <option value="OBC">OBC (non-creamy layer)</option>
            <option value="OBC-CL">OBC (creamy layer)</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </label>
        <label className="text-sm text-gray-800">
          Benchmark disability (PwBD)
          <select className={SELECT} value={pwbd} onChange={(e) => setPwbd(e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </label>
      </div>
      <div role="status" aria-live="polite" className="mt-4 rounded-lg bg-white p-4 text-gray-800">
        {result}
      </div>
      <p className="mt-2 text-sm text-gray-600">
        It tests age only. Relaxations for ex-servicemen, former bank staff and RBI staff are left out, and so is every
        other condition. RBI decides eligibility at the personal interaction.
      </p>
    </div>
  );
}
