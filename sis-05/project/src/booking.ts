// The booking decision, extracted from checkAvailability() in src/lib/availability.ts
// (Practice #07, Task 1). The conditions are copied as they were, in the same order.
// start, end, now: minutes after midnight on the same day (600 = 10:00, 1440 = 24:00).

import { isWellFormed, overlaps } from './intervals';
import type { Interval } from './intervals';

export type { Interval };

export interface BookingRequest {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
}

export const MINUTES_PER_DAY = 1440;
export const MAX_BOOKING_MINUTES = 120;

// The reason behind a decision (Practice #11, README 3.1). Spelled exactly as in the contract.
export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

// The rules of canBook, in the same order, returning the first one that fails.
// This is the only place the rules live; canBook only asks whether the answer is 'available'.
export function availabilityReason({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): ReasonCode {
  if (!(0 <= start && start < end && end <= MINUTES_PER_DAY)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > MAX_BOOKING_MINUTES) return 'too_long';
  if (blocked) return 'room_blocked';
  for (const b of bookings) {
    // A malformed booking fails closed (Week 10, R4): the room's list cannot be trusted,
    // so the request is treated as conflicting with it.
    if (!isWellFormed(b)) return 'overlap';
    if (overlaps({ start, end }, b)) return 'overlap';
  }
  return 'available';
}

export function canBook(request: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  return availabilityReason(request) === 'available';
}
