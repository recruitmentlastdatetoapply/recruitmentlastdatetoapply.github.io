'use client';

// Fee calculator for RBI Grade 'A' (General) CSG cadre PY 2026. Amounts from the notice (para 13 and para 15):
// ₹850 + 18% GST, or ₹100 + 18% GST for SC, ST and PwBD; nil for eligible staff; ₹200 incl. GST per edit-window correction.
import { useState } from 'react';

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const SELECT = 'mt-1 block w-full min-h-[44px] rounded-lg border border-gray-300 bg-white px-3 text-base';

export default function FeeCalculator() {
  const [cat, setCat] = useState('UR');
  const [pwbd, setPwbd] = useState('no');
  const [staff, setStaff] = useState('no');
  const [edit, setEdit] = useState('no');

  const low = pwbd === 'yes' || cat === 'SC' || cat === 'ST';
  const base = staff === 'yes' ? 0 : low ? 100 : 850;
  const gst = Math.round(base * 0.18);
  const label =
    staff === 'yes'
      ? 'Fee waived for eligible RBI staff'
      : low
        ? 'Intimation charges only'
        : 'Application fee including intimation charges';

  return (
    <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Interactive tool</p>
      <h3 className="mt-1 text-xl font-bold text-gray-900">Fee calculator</h3>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-sm text-gray-800">
          Category
          <select className={SELECT} value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="UR">General / Unreserved</option>
            <option value="EWS">EWS</option>
            <option value="OBC">OBC</option>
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
        <label className="text-sm text-gray-800">
          RBI staff candidate eligible for the waiver
          <select className={SELECT} value={staff} onChange={(e) => setStaff(e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </label>
        <label className="text-sm text-gray-800">
          Add one edit-window correction
          <select className={SELECT} value={edit} onChange={(e) => setEdit(e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </label>
      </div>
      <div role="status" aria-live="polite" className="mt-4 rounded-lg bg-white p-4 text-gray-800">
        <p className="text-lg">
          Payable by 6:00 PM on 24 December 2026: <strong>{rupees(base + gst)}</strong>
        </p>
        <p className="mt-1 text-sm">
          {label}: {rupees(base)}. GST at 18%: {rupees(gst)}.
        </p>
        {edit === 'yes' && (
          <p className="mt-2 text-sm">
            Later, in the two-day edit window: <strong>₹200</strong> including GST, for one correction. Total with it:{' '}
            {rupees(base + gst + 200)}.
          </p>
        )}
      </div>
      <p className="mt-2 text-sm text-gray-600">Totals use 18% GST and leave out bank and transaction charges.</p>
    </div>
  );
}
