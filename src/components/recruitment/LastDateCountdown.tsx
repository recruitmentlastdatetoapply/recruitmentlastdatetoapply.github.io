'use client';

import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import {
  RECRUITMENTS,
  addDays,
  daysBetween,
  deadlineMs,
  formatDate,
  formatTime,
  istToday,
  statusOf,
  SITE_CHECKED_AT,
  SNAPSHOT_MS,
} from '@/lib/recruitments';

// Ticks every 30 seconds in the browser. The static HTML is rendered as of our last check
// (SNAPSHOT_MS), so it never shows a blank tool; the browser then switches to the live clock.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default function LastDateCountdown({
  recruitmentId,
  label,
  heading,
}: {
  recruitmentId: string;
  label: string;
  /** Optional H2 for the countdown, written with the page's main keyword. */
  heading?: string;
}) {
  const r = RECRUITMENTS.find((x) => x.id === recruitmentId)!;
  const endMs = deadlineMs(r);
  const startMs = deadlineMs({ ...r, end: addDays(r.start, -1), endTime: '23:59' }) + 60_000;
  const windowDays = daysBetween(r.start, r.end) + 1;
  const closing = r.endTime ? `${formatTime(r.endTime)} IST` : '11:59 PM IST';

  const now: number | null = useSyncExternalStore(subscribe, minuteNow, () => SNAPSHOT_MS);
  const isSnapshot = now === SNAPSHOT_MS;
  const [copied, setCopied] = useState(false);

  const live = useMemo(() => {
    if (now === null) return null;
    const st = statusOf(r, now);
    const left = Math.max(0, endMs - now);
    const totalMin = Math.floor(left / 60_000);
    const today = istToday(now);
    const daysToLast = daysBetween(today, r.end);
    let headline: string;
    let tone: 'open' | 'today' | 'closed' | 'soon';
    if (st === 'closed') {
      headline = `Closed. The last date was ${formatDate(r.end)}.`;
      tone = 'closed';
    } else if (st === 'opening-soon') {
      headline = `Not open yet. Registration opens on ${formatDate(r.start)}.`;
      tone = 'soon';
    } else if (st === 'closes-today') {
      headline = r.feeEnd
        ? 'Last day today. Finish registration and fee payment now.'
        : 'Last day today. Finish and submit the form now.';
      tone = 'today';
    } else {
      headline = `Open. ${plural(daysToLast, 'day')} to go until the last date.`;
      tone = 'open';
    }
    return {
      tone,
      headline,
      days: Math.floor(totalMin / 1440),
      hours: Math.floor((totalMin % 1440) / 60),
      mins: totalMin % 60,
      elapsed: Math.min(1, Math.max(0, (now - startMs) / (endMs - startMs))),
      today,
    };
  }, [now, r, endMs, startMs]);

  const toneBox = {
    open: 'border-green-300 bg-gradient-to-br from-green-50 to-white',
    today: 'border-orange-400 bg-gradient-to-br from-orange-50 to-white',
    closed: 'border-gray-300 bg-gray-50',
    soon: 'border-blue-300 bg-gradient-to-br from-blue-50 to-white',
  } as const;
  const toneNum = {
    open: 'text-green-700',
    today: 'text-orange-600',
    closed: 'text-gray-500',
    soon: 'text-blue-700',
  } as const;

  async function share() {
    const text = `${label} last date to apply: ${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}.`;
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: label, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  return (
    <section data-shared="tool" aria-labelledby="ldc-title" className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      <div
        className={`lg:col-span-3 rounded-2xl border-2 p-5 sm:p-7 shadow-sm ${live ? toneBox[live.tone] : 'border-orange-300 bg-orange-50'}`}
      >
        <h2 id="ldc-title" className="text-2xl sm:text-3xl font-extrabold leading-tight text-gray-900 scroll-mt-6">
          {heading ?? `${label} last date countdown: time left to apply`}
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          {live && !isSnapshot
            ? `Today is ${formatDate(live.today)} (IST). The clock updates on its own.`
            : `As of our last check, ${formatDate(SITE_CHECKED_AT)}, ${formatTime(SITE_CHECKED_AT.slice(11))} IST`}
        </p>
        {/* The status word is bold and the rest is plain, so the line reads as a sentence, not a heading. */}
        <p className="text-xl text-gray-900 mt-3" aria-live="polite">
          {live ? (
            <>
              <strong className="font-black">{live.headline.slice(0, live.headline.indexOf('. ') + 1)}</strong>{' '}
              {live.headline.slice(live.headline.indexOf('. ') + 2)}
            </>
          ) : (
            `The last date is ${formatDate(r.end)}.`
          )}
        </p>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-5 max-w-2xl">
          {[
            { n: live?.days, u: 'days' },
            { n: live?.hours, u: 'hours' },
            { n: live?.mins, u: 'minutes' },
          ].map((c) => (
            <div key={c.u} className="rounded-2xl bg-white border border-gray-200 py-4 sm:py-6 text-center shadow-sm">
              {/* Number and unit share one block: "9 days" is one value. */}
              <p className="text-sm sm:text-base leading-tight text-gray-600">
                <span
                  className={`text-5xl sm:text-7xl leading-none font-black tabular-nums ${live ? toneNum[live.tone] : 'text-gray-900'}`}
                >
                  {c.n ?? '–'}
                </span>
                <br />
                {c.u}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-base text-gray-800">
          Closes on <strong>{`${formatDate(r.end)}, ${closing}`}</strong>.{' '}
          {r.endTime ? '' : 'The notice gives no closing time, so treat the evening of the last day as risky.'}
        </p>
        <p className="mt-1 text-xs text-gray-600">
          <Link href="/how-we-check-dates/#countdown" className="underline">
            How the countdown works
          </Link>
        </p>

        <div className="mt-5">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Opened {formatDate(r.start)}</span>
            <span>Closes {formatDate(r.end)}</span>
          </div>
          <div className="h-2.5 rounded-full bg-white border border-gray-200 overflow-hidden">
            <div className="h-full bg-orange-500" style={{ width: `${Math.round((live?.elapsed ?? 0) * 100)}%` }} />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {live
              ? `${Math.round(live.elapsed * 100)}% of the ${windowDays}-day window has gone.`
              : `The window is ${windowDays} days long.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {r.applyUrl && live?.tone !== 'closed' && (
            <a
              href={r.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[48px] px-5 rounded-xl bg-orange-600 text-white font-bold hover:bg-orange-700"
            >
              Apply online ↗
            </a>
          )}
          <a
            href={r.noticeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[48px] px-4 rounded-xl border border-gray-300 bg-white font-semibold text-gray-900"
          >
            Notification PDF ↗
          </a>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center min-h-[48px] px-4 rounded-xl border border-gray-300 bg-white font-semibold text-gray-900"
          >
            {copied ? 'Link copied' : 'Share the last date'}
          </button>
        </div>
      </div>

      {live?.tone === 'closed' ? (
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7 h-fit shadow-sm">
          <h2 id="plan-title" className="text-2xl font-bold leading-snug text-gray-900 scroll-mt-6">
            Applications are closed. What happens next
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            {r.printEnd && r.printEnd >= live.today && (
              <li>
                You can still print your submitted application until <strong>{formatDate(r.printEnd)}</strong>.
              </li>
            )}
            <li>{r.nextStep ?? 'The notice does not give the next step yet.'}</li>
            <li>
              Call letters, results and any notice come on the{' '}
              <a href={r.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                official careers page
              </a>
              . This page will add them with the date we checked.
            </li>
            <li>
              Missed it? There is no late route unless an extension is published.{' '}
              <Link href="/" className="text-blue-700 underline">
                See last dates that are still open
              </Link>
              .
            </li>
          </ul>
        </div>
      ) : null}
    </section>
  );
}
