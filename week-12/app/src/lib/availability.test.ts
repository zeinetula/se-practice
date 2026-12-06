// Regression tests for review finding V2 (lab-report.md 7.3): the status card's wording
// (describeDecision) must give the same reason as availabilityReason, the one place the
// rules live. Times are minutes after midnight (540 = 09:00).

import { describe, expect, test } from 'vitest';
import { availabilityReason, canBook } from '../booking';
import { describeDecision } from './availability';
import type { CheckInput } from './availability';

const MESSAGE = {
  invalid_time: 'Interval is not valid.',
  past_time: 'Start time is not in the future.',
  too_long: 'Booking is too long.',
  room_blocked: 'Room is blocked.',
  overlap: 'Interval overlaps an existing booking.',
} as const;

function card(req: CheckInput) {
  return describeDecision(canBook(req), req);
}

describe('V2: the status card and the reason code agree', () => {
  test('V2 F2: 00:00-01:00 at 09:00 is past_time on the card too, not "Interval is not valid"', () => {
    const req = { start: 0, end: 60, now: 540, blocked: false, bookings: [] };
    expect(availabilityReason(req)).toBe('past_time');
    expect(card(req).message).toBe(MESSAGE.past_time);
  });

  test('V2 F2: a malformed booking (fail closed, overlap) is worded as an overlap on the card', () => {
    const req = {
      start: 660,
      end: 720,
      now: 540,
      blocked: false,
      bookings: [{ id: 'x', start: 700, end: 600, bookedBy: 'Fictional' }],
    };
    expect(availabilityReason(req)).toBe('overlap');
    expect(card(req).message).toBe(MESSAGE.overlap);
  });

  test('V2 F1: 11:00-13:01 is too_long on the card and in the reason code', () => {
    const req = { start: 660, end: 781, now: 540, blocked: false, bookings: [] };
    expect(availabilityReason(req)).toBe('too_long');
    expect(card(req).message).toBe(MESSAGE.too_long);
  });
});
