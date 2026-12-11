// Part 1 of 3 (README Part 3, deck slide 25): VALIDATION.
// Turns the contract's inputs into minutes and applies rule 1 of README 3.3 (invalid_time).
// No booking knowledge here and no wording: it only says whether the request is well formed
// and, if not, which field is wrong.

import { MAX_BOOKING_MINUTES, MINUTES_PER_DAY } from '../booking';
import { parseTime } from '../lib/availability';

export { MAX_BOOKING_MINUTES, MINUTES_PER_DAY };

// Which input made the request invalid. Used only to word the invalid_time message.
export type InvalidField = 'start' | 'now' | 'duration' | 'end';

export type Validation =
  | { ok: true; start: number; end: number; now: number }
  | { ok: false; field: InvalidField };

// A duration typed on the page. Digits only (an optional sign and decimals are kept so that
// "-5" and "30.5" reach rule 1 as numbers and are refused there, not silently rounded).
// Anything else, including an empty field, is NaN, which rule 1 also refuses.
export function parseDuration(text: string): number {
  const t = text.trim();
  if (!/^-?\d+(\.\d+)?$/.test(t)) return Number.NaN;
  return Number(t);
}

// Rule 1: start and now are HH:MM times of the day, the duration is a whole number greater
// than 0, and the end (start + duration) is not after 24:00.
export function validateRequest(input: {
  start: string;
  durationMinutes: number;
  now: string;
}): Validation {
  const start = parseTime(input.start);
  if (start === null) return { ok: false, field: 'start' };
  const now = parseTime(input.now);
  if (now === null) return { ok: false, field: 'now' };
  const d = input.durationMinutes;
  if (!Number.isInteger(d) || d <= 0) return { ok: false, field: 'duration' };
  const end = start + d;
  if (end > MINUTES_PER_DAY) return { ok: false, field: 'end' };
  return { ok: true, start, end, now };
}
