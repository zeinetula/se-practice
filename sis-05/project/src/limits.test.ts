// R2 (SIS 05 risk register): the booking rule must use MAX_BOOKING_MINUTES and MINUTES_PER_DAY,
// the same constants the page and the messages print. With the literals 120 and 1440 in the
// rule, changing MAX_BOOKING_MINUTES to 90 made the page say "1 to 90 minutes" while a
// 100-minute request was still "available".

import { describe, expect, test } from 'vitest';
import { availabilityReason, MAX_BOOKING_MINUTES, MINUTES_PER_DAY } from './booking';

const bookingSource = Object.values(
  import.meta.glob('./booking.ts', { query: '?raw', import: 'default', eager: true }),
)[0] as string;

function ruleBody(): string {
  const start = bookingSource.indexOf('export function availabilityReason');
  const end = bookingSource.indexOf('export function canBook');
  return bookingSource.slice(start, end);
}

const at = (start: number, end: number) =>
  availabilityReason({ start, end, now: 0, blocked: false, bookings: [] });

describe('R2: the rule and the page use the same limits', () => {
  test('R2 availabilityReason has no literal 120 or 1440, only the named constants', () => {
    const body = ruleBody();
    expect(body).not.toMatch(/\b(120|1440)\b/);
    expect(body).toContain('MAX_BOOKING_MINUTES');
    expect(body).toContain('MINUTES_PER_DAY');
  });

  test('R2 exactly MAX_BOOKING_MINUTES is allowed, one minute more is too_long', () => {
    expect(at(60, 60 + MAX_BOOKING_MINUTES)).toBe('available');
    expect(at(60, 60 + MAX_BOOKING_MINUTES + 1)).toBe('too_long');
  });

  test('R2 ending at MINUTES_PER_DAY is allowed, one minute later is invalid_time', () => {
    expect(at(MINUTES_PER_DAY - 60, MINUTES_PER_DAY)).toBe('available');
    expect(at(MINUTES_PER_DAY - 60, MINUTES_PER_DAY + 1)).toBe('invalid_time');
  });
});
