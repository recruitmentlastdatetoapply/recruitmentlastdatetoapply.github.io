'use client';

// For notices that print eligibility as a birth-date range ("born not earlier than X and not later than Y"),
// where converting to completed years would be off by a day at the edges. Both ends are inclusive.
import { useState } from 'react';
import { formatDate } from '@/lib/recruitments';

export interface BirthWindow {
  label: string;
  /** Earliest allowed date of birth (YYYY-MM-DD), inclusive. */
  from: string;
  /** Latest allowed date of birth (YYYY-MM-DD), inclusive. */
  to: string;
  /** Short extra condition shown under the row. */
  note?: string;
}

export default function BirthWindowCheck({ windows, pageRef }: { windows: BirthWindow[]; pageRef: string }) {
  const [dob, setDob] = useState('');
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(dob);

  return (
    <div data-shared="tool" className="rounded-2xl border border-gray-200 bg-white p-5">
      <label className="block max-w-xs">
        <span className="text-sm font-bold text-gray-900">Date of birth (as on your Class 10 certificate)</span>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="mt-1 w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900"
        />
      </label>
      <ul className="mt-4 divide-y divide-gray-200 rounded-xl border border-gray-200">
        {windows.map((w) => {
          const inside = valid && dob >= w.from && dob <= w.to;
          const tone = !valid ? 'text-gray-500' : inside ? 'text-green-800' : 'text-red-700';
          return (
            <li key={w.label} className="p-3 text-sm">
              <span className="font-bold text-gray-900">{w.label}</span>
              <span className="block text-gray-700">
                {formatDate(w.from)} to {formatDate(w.to)}, both days included
              </span>
              {w.note && <span className="block text-xs text-gray-500">{w.note}</span>}
              <span role="status" className={`block font-bold mt-1 ${tone}`}>
                {!valid ? 'Enter a date of birth' : inside ? 'Inside this range' : dob < w.from ? 'Born too early' : 'Born too late'}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-gray-500 mt-2">Ranges copied from {pageRef}. Nothing you enter leaves your browser.</p>
    </div>
  );
}
