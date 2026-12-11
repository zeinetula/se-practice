// Part 3 of 3 (README Part 3, deck slide 25): the UI DISPLAY.
// Holds the form state (text the student typed), turns it into the contract's request, asks
// checkAvailability (src/contract/availability.ts) for the decision and shows it. No booking
// rule lives here.

import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Ban, Clock, DoorClosed } from 'lucide-react';
import { checkAvailability } from '../contract/availability';
import { BOOKINGS, DEFAULT_NOW, ROOM_NAME } from '../contract/fixedData';
import { MAX_BOOKING_MINUTES, MINUTES_PER_DAY, parseDuration } from '../contract/validation';
import { formatTime, parseTime } from '../lib/availability';
import DecisionCard from './DecisionCard';
import ExplainPanel from './ExplainPanel';

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

export default function AvailabilityChecker() {
  const [startText, setStartText] = useState('');
  const [durationText, setDurationText] = useState('');
  const [nowText, setNowText] = useState(DEFAULT_NOW);
  const [roomBlocked, setRoomBlocked] = useState(false);

  // Nothing is decided until both start and duration have been typed.
  const result = useMemo(() => {
    if (startText.trim() === '' || durationText.trim() === '') return null;
    return checkAvailability({
      start: startText,
      durationMinutes: parseDuration(durationText),
      roomBlocked,
      now: nowText,
      bookings: BOOKINGS,
    });
  }, [startText, durationText, nowText, roomBlocked]);

  // The explanation needs a well-formed HH:MM interval; it is offered only when there is one.
  const start = parseTime(startText);
  const duration = parseDuration(durationText);
  const end = start !== null && Number.isInteger(duration) ? start + duration : null;
  const span =
    start !== null && end !== null && end >= start && end <= MINUTES_PER_DAY
      ? { start: formatTime(start), end: formatTime(end) }
      : null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Check availability
      </h2>
      <p className="mt-1 text-lg font-medium text-slate-900">
        {ROOM_NAME} <span className="text-sm font-normal text-slate-500">(fictional)</span>
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Start (HH:MM)" htmlFor="start-input">
          <input
            id="start-input"
            type="text"
            inputMode="numeric"
            placeholder="11:30"
            value={startText}
            onChange={(e) => setStartText(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Duration (minutes)" htmlFor="duration-input">
          <input
            id="duration-input"
            type="text"
            inputMode="numeric"
            placeholder="60"
            value={durationText}
            onChange={(e) => setDurationText(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Current time (HH:MM)" htmlFor="now-input">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 flex-none text-slate-400" />
            <input
              id="now-input"
              type="text"
              inputMode="numeric"
              value={nowText}
              onChange={(e) => setNowText(e.target.value)}
              className={inputClass}
            />
          </div>
        </Field>
        <fieldset className="block">
          <legend className="mb-1 block text-xs font-medium text-slate-600">Room blocked</legend>
          <div className="flex gap-4 py-2 text-sm text-slate-700">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="room-blocked"
                checked={!roomBlocked}
                onChange={() => setRoomBlocked(false)}
              />
              No
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="room-blocked"
                checked={roomBlocked}
                onChange={() => setRoomBlocked(true)}
              />
              Yes
            </label>
          </div>
        </fieldset>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        A booking lasts 1 to {MAX_BOOKING_MINUTES} whole minutes, starts after the current time
        and ends by 24:00. Ending exactly when another booking starts is allowed.
      </p>

      <div className="mt-5">
        {result ? (
          <DecisionCard result={result} />
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            Enter a start time and a duration to see the decision.
          </div>
        )}
      </div>

      {result && span && (
        <ExplainPanel
          roomLabel={ROOM_NAME}
          start={span.start}
          end={span.end}
          isAvailable={result.isAvailable}
          reasonCode={result.reasonCode}
        />
      )}

      <div className="mt-6">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Existing bookings today
        </h3>
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
          {BOOKINGS.map((b) => (
            <li key={b.id} className="flex items-center justify-between px-3 py-2 text-sm">
              <span className="inline-flex items-center gap-2 text-slate-700">
                <DoorClosed className="h-4 w-4 text-slate-400" />
                {b.id}
              </span>
              <span className="font-mono text-xs text-slate-500">
                {formatTime(b.start)}-{formatTime(b.end)}
              </span>
            </li>
          ))}
        </ul>
        {roomBlocked && (
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-red-600">
            <Ban className="h-3.5 w-3.5" />
            {ROOM_NAME} is marked as blocked for this check.
          </p>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="block">
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}
