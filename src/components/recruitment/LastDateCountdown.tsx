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
  reminderLink,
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
  hideReminder = false,
}: {
  recruitmentId: string;
  label: string;
  /** Optional H2 for the countdown, written with the page's main keyword. */
  heading?: string;
  /** Leave out the "Set a reminder" planner (the after-closing note still shows). */
  hideReminder?: boolean;
}) {
  const r = RECRUITMENTS.find((x) => x.id === recruitmentId)!;
  const endMs = deadlineMs(r);
  const startMs = deadlineMs({ ...r, end: addDays(r.start, -1), endTime: '23:59' }) + 60_000;
  const windowDays = daysBetween(r.start, r.end) + 1;
  const closing = r.endTime ? `${formatTime(r.endTime)} IST` : '11:59 PM IST';

  const now: number | null = useSyncExternalStore(subscribe, minuteNow, () => SNAPSHOT_MS);
  const isSnapshot = now === SNAPSHOT_MS;
  const [plan, setPlan] = useState('');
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

  const planResult = useMemo(() => {
    if (!plan || !live) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(plan)) return { kind: 'error', text: 'Pick a full date.' } as const;
    if (plan < live.today)
      return { kind: 'error', text: 'That date has already passed. Pick today or a later day.' } as const;
    if (plan > r.end) {
      return {
        kind: 'bad',
        text: `${formatDate(plan)} is after the last date (${formatDate(r.end)}). The form will be closed by then.`,
      } as const;
    }
    const buffer = daysBetween(plan, r.end);
    if (buffer <= 1) {
      return {
        kind: 'warn',
        text: `${formatDate(plan)} leaves ${buffer === 0 ? 'no spare day' : 'only 1 spare day'} before the last date. If the payment fails or the site is slow, there is no time to retry. Pick an earlier day if you can.`,
      } as const;
    }
    return {
      kind: 'ok',
      text: `${formatDate(plan)} leaves ${plural(buffer, 'spare day')} before the last date, enough to retry a failed payment.`,
    } as const;
  }, [plan, live, r.end]);

  // Reminder choices: Google Calendar all-day events, shown only while they are still ahead of today.
  const reminders = [
    { days: 7, why: 'time to gather documents' },
    { days: 3, why: 'time to retry a failed payment' },
    { days: 1, why: 'the last safe day' },
    { days: 0, why: 'the last day' },
  ]
    .map((x) => {
      const day = addDays(r.end, -x.days);
      const what = x.days === 0 ? 'last day to apply' : `${plural(x.days, 'day')} left to apply`;
      return {
        key: x.days,
        title:
          x.days === 0 ? `On the last day, ${formatDate(day)}` : `${plural(x.days, 'day')} before, ${formatDate(day)}`,
        why: x.why,
        day,
        href: reminderLink(r, day, what),
      };
    })
    .filter((x) => !live || live.today <= x.day);

  // One .ics file for Apple Calendar, Outlook and any other calendar app: an event at the closing time with
  // alerts 3 days and 1 day before. Built as a data: link, so nothing is stored or sent anywhere.
  const icsHref = useMemo(() => {
    const esc = (t: string) =>
      t
        .replace(/\\/g, '\\\\')
        .replace(/([,;])/g, '\\$1')
        .replace(/\n/g, '\\n');
    const utc = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const details = `Last date to apply: ${formatDate(r.end)}, ${closing}. Advt. ${r.advtNo}. Official notice: ${r.noticeUrl}`;
    const when = r.endTime
      ? [`DTSTART:${utc(endMs - 60 * 60_000)}`, `DTEND:${utc(endMs)}`]
      : [`DTSTART;VALUE=DATE:${r.end.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${addDays(r.end, 1).replace(/-/g, '')}`];
    const alarm = (d: number) => [
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(`${r.orgShort}: ${plural(d, 'day')} left to apply`)}`,
      `TRIGGER:-P${d}D`,
      'END:VALARM',
    ];
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//recruitmentlastdatetoapply.github.io//last date//EN',
      'BEGIN:VEVENT',
      `UID:${r.id}@recruitmentlastdatetoapply.github.io`,
      `DTSTAMP:${utc(SNAPSHOT_MS)}`,
      ...when,
      `SUMMARY:${esc(`${r.orgShort} last date: ${label}`)}`,
      `DESCRIPTION:${esc(details)}`,
      `URL:${r.noticeUrl}`,
      ...alarm(3),
      ...alarm(1),
      'END:VEVENT',
      'END:VCALENDAR',
    ];
    // RFC 5545: lines longer than 75 characters are folded with CRLF plus a space.
    const fold = (l: string) => (l.match(/.{1,74}/g) ?? ['']).join('\r\n ');
    return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.map(fold).join('\r\n'))}`;
  }, [r, label, closing, endMs]);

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

  const H3 = 'text-xl font-bold text-gray-900';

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
      ) : hideReminder ? null : (
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7 h-fit shadow-sm">
          <h2 id="plan-title" className="text-2xl font-bold leading-snug text-gray-900 scroll-mt-6">
            {`Set a reminder before ${formatDate(r.end)}`}
          </h2>
          <p className="text-gray-700 mt-2">Two quick steps, so the last date can&apos;t slip past you.</p>

          <h3 className={`${H3} mt-5`}>1. Pick the day you&apos;ll apply</h3>
          <label htmlFor="ldc-plan" className="block text-sm text-gray-700 mt-2 mb-1">
            I plan to apply on
          </label>
          <input
            id="ldc-plan"
            type="date"
            value={plan}
            min={live?.today}
            max={r.end}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          {/^\d{4}-\d{2}-\d{2}$/.test(plan) && (
            <p className="text-xs text-gray-500 mt-1">You picked {formatDate(plan)}</p>
          )}
          {planResult && (
            <p
              role="status"
              className={`text-sm mt-3 rounded-xl p-3 border ${
                planResult.kind === 'ok'
                  ? 'bg-green-50 text-green-900 border-green-200'
                  : planResult.kind === 'warn'
                    ? 'bg-amber-50 text-amber-900 border-amber-200'
                    : 'bg-red-50 text-red-900 border-red-200'
              }`}
            >
              {planResult.text}
            </p>
          )}
          {plan && planResult && (planResult.kind === 'ok' || planResult.kind === 'warn') && (
            <a
              href={reminderLink(r, plan, 'apply today')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center min-h-[44px] px-4 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 font-semibold text-sm"
            >
              Add {formatDate(plan)} to Google Calendar
            </a>
          )}

          <h3 className={`${H3} mt-6`}>2. Get a last date reminder</h3>
          {reminders.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {reminders.map((x) => (
                <li key={x.key}>
                  <a
                    href={x.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] flex-col justify-center rounded-xl border border-gray-200 px-3 py-2 hover:border-blue-300 hover:bg-blue-50"
                  >
                    <span className="text-sm font-semibold text-blue-700">{x.title}</span>
                    <span className="text-xs text-gray-600">{`Google Calendar · ${x.why}`}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={icsHref}
                  download={`${r.id}-last-date.ics`}
                  className="flex min-h-[48px] flex-col justify-center rounded-xl border border-gray-200 px-3 py-2 hover:border-blue-300 hover:bg-blue-50"
                >
                  <span className="text-sm font-semibold text-blue-700">Other calendar app (.ics file)</span>
                  <span className="text-xs text-gray-600">
                    Apple Calendar, Outlook and more · alerts 3 days and 1 day before
                  </span>
                </a>
              </li>
            </ul>
          ) : (
            <p className="mt-2 text-sm text-gray-600">The last date has passed.</p>
          )}
          <p className="text-xs text-gray-500 mt-3">
            Reminders go into your own calendar. Nothing is stored on this site or sent to us.
          </p>
        </div>
      )}
    </section>
  );
}
