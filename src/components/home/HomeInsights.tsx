'use client';

// Two homepage views built only from the checked rows in recruitments.ts:
// a month calendar of last dates, and the open forms grouped by the closing hour the notice prints.
// Both re-render in the browser every 30 seconds; the static HTML shows the state at SNAPSHOT_MS.
import { useSyncExternalStore } from 'react';
import {
  RECRUITMENTS,
  SNAPSHOT_MS,
  daysBetween,
  deadlineMs,
  formatDate,
  formatTime,
  istToday,
  statusOf,
  type Recruitment,
} from '@/lib/recruitments';

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const useNow = () => useSyncExternalStore(subscribe, minuteNow, () => SNAPSHOT_MS);

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const label = (r: Recruitment) => `${r.orgShort} ${r.shortPost ?? r.post.split(/[:,(]/)[0].trim()}`;
const href = (r: Recruitment) => r.pageUrl ?? r.noticeUrl;

function notClosed(now: number) {
  return RECRUITMENTS.filter((r) => statusOf(r, now) !== 'closed').sort((a, b) => deadlineMs(a) - deadlineMs(b));
}

/** Month grids with every last date marked. Months run from the current month to the last month with a deadline. */
export function DeadlineCalendar() {
  const now = useNow();
  const today = istToday(now);
  const rows = notClosed(now);
  const byDay = new Map<string, Recruitment[]>();
  for (const r of rows) byDay.set(r.end, [...(byDay.get(r.end) ?? []), r]);

  const months: { y: number; m: number }[] = [];
  if (rows.length) {
    let y = Number(today.slice(0, 4));
    let m = Number(today.slice(5, 7)) - 1;
    const lastY = Number(rows.at(-1)!.end.slice(0, 4));
    const lastM = Number(rows.at(-1)!.end.slice(5, 7)) - 1;
    while (y < lastY || (y === lastY && m <= lastM)) {
      months.push({ y, m });
      m += 1;
      if (m === 12) {
        m = 0;
        y += 1;
      }
    }
  }

  if (!months.length) {
    return (
      <p data-shared="tool" className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600">
        No tracked form is open or about to open right now.
      </p>
    );
  }

  return (
    <div data-shared="tool" className="grid gap-4 md:grid-cols-2">
      {months.map(({ y, m }) => {
        const first = new Date(Date.UTC(y, m, 1));
        const lead = (first.getUTCDay() + 6) % 7;
        const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
        const cells: (string | null)[] = [...Array(lead).fill(null)];
        for (let d = 1; d <= days; d++) cells.push(`${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
        const inMonth = rows.filter((r) => r.end.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`));
        return (
          <figure key={`${y}-${m}`} className="rounded-2xl border border-gray-200 bg-white p-4">
            <figcaption className="flex items-baseline justify-between">
              <span className="font-black text-gray-900">
                {MONTHS[m]} {y}
              </span>
              <span className="text-xs text-gray-500">
                {inMonth.length} last date{inMonth.length === 1 ? '' : 's'}
              </span>
            </figcaption>
            <div className="mt-3 grid grid-cols-7 gap-1 text-center" role="grid" aria-label={`Last dates in ${MONTHS[m]} ${y}`}>
              {DOW.map((d) => (
                <span key={d} className="text-[10px] font-bold uppercase text-gray-400">
                  {d.slice(0, 2)}
                </span>
              ))}
              {cells.map((c, i) => {
                if (!c) return <span key={`b${i}`} />;
                const hits = byDay.get(c) ?? [];
                const isToday = c === today;
                const past = c < today;
                return (
                  <span
                    key={c}
                    title={hits.length ? hits.map(label).join(' · ') : undefined}
                    className={`relative flex aspect-square items-center justify-center rounded-lg text-sm ${
                      hits.length
                        ? 'bg-orange-500 font-black text-white'
                        : past
                          ? 'text-gray-300'
                          : 'text-gray-700'
                    } ${isToday ? 'ring-2 ring-gray-900 ring-offset-1' : ''}`}
                  >
                    {Number(c.slice(8))}
                    {hits.length > 1 && (
                      <span className="absolute -top-1 -right-1 rounded-full bg-gray-900 px-1 text-[9px] font-bold leading-4 text-white">
                        {hits.length}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
            {inMonth.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 text-sm">
                {inMonth.map((r) => (
                  <li key={r.id} className="flex gap-2">
                    <span className="w-14 shrink-0 whitespace-nowrap font-bold text-orange-700">{formatDate(r.end).replace(/ \d{4}$/, '')}</span>
                    <a href={href(r)} className="min-w-0 text-gray-800 hover:text-blue-700 hover:underline">
                      {label(r)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </figure>
        );
      })}
      <p className="md:col-span-2 text-xs text-gray-500">
        Orange days are last dates; the dark ring is today (IST). A number on a day means more than one form closes then.
      </p>
    </div>
  );
}

const HOUR_GROUPS: { key: string; title: string; hint: string; tone: string }[] = [
  { key: '17:00', title: '5:00 PM', hint: 'Office hours close. The evening is already too late.', tone: 'border-red-300 bg-red-50' },
  { key: '18:00', title: '6:00 PM', hint: 'Shuts at six in the evening, not at midnight.', tone: 'border-orange-300 bg-orange-50' },
  { key: '23:59', title: '11:59 PM', hint: 'Open till the last minute of the day.', tone: 'border-green-300 bg-green-50' },
  { key: 'none', title: 'No time printed', hint: 'Only the date is printed. Do not leave it to the night.', tone: 'border-gray-300 bg-gray-50' },
];

/** Open and upcoming forms grouped by the closing hour printed in each notice. */
export function ClosingHourBoard() {
  const now = useNow();
  const today = istToday(now);
  const rows = notClosed(now);
  const groups = HOUR_GROUPS.map((g) => ({
    ...g,
    items: rows.filter((r) => (g.key === 'none' ? !r.endTime : r.endTime === g.key)),
  })).filter((g) => g.items.length);
  const other = rows.filter((r) => r.endTime && !HOUR_GROUPS.some((g) => g.key === r.endTime));

  return (
    <div data-shared="tool" className="grid gap-3 sm:grid-cols-2">
      {groups.map((g) => (
        <div key={g.key} className={`rounded-2xl border p-4 ${g.tone}`}>
          <p className="text-2xl font-black text-gray-900">{g.title}</p>
          <p className="text-xs text-gray-600">{g.hint}</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {g.items.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between gap-2">
                <a href={href(r)} className="min-w-0 font-semibold text-gray-900 hover:underline">
                  {label(r)}
                </a>
                <span className="shrink-0 text-xs text-gray-600">
                  {formatDate(r.end).replace(/ \d{4}$/, '')}
                  {r.end >= today ? ` · ${daysBetween(today, r.end)}d` : ''}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {other.map((r) => (
        <div key={r.id} className="rounded-2xl border border-gray-300 bg-white p-4 text-sm">
          <a href={href(r)} className="font-semibold text-gray-900 hover:underline">
            {label(r)}
          </a>{' '}
          closes at {formatTime(r.endTime!)} on {formatDate(r.end)}.
        </div>
      ))}
    </div>
  );
}
