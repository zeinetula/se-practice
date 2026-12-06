// Part 2 of 3 (README Part 3, deck slide 25): the AVAILABILITY CALCULATION.
// checkAvailability takes the contract's inputs (README 3.2) and returns its three outputs.
// Rules in the order of README 3.3:
//   1 invalid_time  - validateRequest (src/contract/validation.ts)
//   2 past_time, 3 too_long, 4 room_blocked, 5 overlap, 6 available
//                   - availabilityReason (src/booking.ts), used as it is, not copied or changed
// Pure and deterministic: no clock, no I/O, and the bookings are only read (SC5, T8).

import { availabilityReason } from '../booking';
import type { ReasonCode } from '../booking';
import { overlaps } from '../intervals';
import { BOOKINGS, DEFAULT_NOW } from './fixedData';
import type { ContractBooking } from './fixedData';
import { validateRequest } from './validation';
import { messageFor } from './messages';

export type { ReasonCode };

// Field names exactly as in README 3.2.
export interface AvailabilityRequest {
  start: string; // HH:MM, the same day
  durationMinutes: number; // a whole number of minutes
  roomBlocked: boolean; // yes / no
  now: string; // HH:MM
  bookings: readonly ContractBooking[]; // the fixed list, never changed by a check
}

export interface AvailabilityResult {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

export function checkAvailability(request: AvailabilityRequest): AvailabilityResult {
  const valid = validateRequest(request);
  if (!valid.ok) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: messageFor({ reasonCode: 'invalid_time', field: valid.field }),
    };
  }
  const { start, end, now } = valid;
  const reasonCode = availabilityReason({
    start,
    end,
    now,
    blocked: request.roomBlocked,
    // A copy of the list: availabilityReason only reads it, and the original stays untouched.
    bookings: request.bookings.map((b) => ({ start: b.start, end: b.end })),
  });
  const clash =
    reasonCode === 'overlap'
      ? request.bookings.find((b) => overlaps({ start, end }, b))
      : undefined;
  return {
    isAvailable: reasonCode === 'available',
    reasonCode,
    message: messageFor({ reasonCode, start, end, now, clash }),
  };
}

// The request the page and the tests start from: the fixed data of README 3.1.
export function contractRequest(
  start: string,
  durationMinutes: number,
  changes: Partial<Omit<AvailabilityRequest, 'start' | 'durationMinutes'>> = {},
): AvailabilityRequest {
  return { start, durationMinutes, roomBlocked: false, now: DEFAULT_NOW, bookings: BOOKINGS, ...changes };
}
