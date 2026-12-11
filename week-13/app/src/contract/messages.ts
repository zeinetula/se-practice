// The sentence the student sees for each reason code (README 3.3, SC6). Wording only:
// it never decides anything. The decision and the reason code come from availability.ts.

import type { ReasonCode } from '../booking';
import { formatTime } from '../lib/availability';
import { ROOM_NAME } from './fixedData';
import type { ContractBooking } from './fixedData';
import { MAX_BOOKING_MINUTES } from './validation';
import type { InvalidField } from './validation';

const INVALID: Record<InvalidField, string> = {
  start: 'Enter the start time as HH:MM, for example 11:30.',
  now: 'Enter the current time as HH:MM, for example 09:00.',
  duration: `Enter a duration from 1 to ${MAX_BOOKING_MINUTES} minutes, as a whole number.`,
  end: 'The booking must end by 24:00. Choose an earlier start or a shorter duration.',
};

export function messageFor(details: {
  reasonCode: ReasonCode;
  field?: InvalidField;
  start?: number;
  end?: number;
  now?: number;
  clash?: ContractBooking;
}): string {
  const { reasonCode, field, start = 0, end = 0, now = 0, clash } = details;
  const span = `${formatTime(start)}-${formatTime(end)}`;
  switch (reasonCode) {
    case 'invalid_time':
      return INVALID[field ?? 'duration'];
    case 'past_time':
      return `Choose a start time later than now (${formatTime(now)}).`;
    case 'too_long':
      return `${end - start} minutes is too long: a booking can last at most ${MAX_BOOKING_MINUTES} minutes. Choose ${MAX_BOOKING_MINUTES} minutes or less.`;
    case 'room_blocked':
      return `${ROOM_NAME} is blocked.`;
    case 'overlap':
      return clash
        ? `Overlaps the booking ${clash.id} ${formatTime(clash.start)}-${formatTime(clash.end)}.`
        : 'Overlaps a booking that cannot be read, so the request is refused.';
    case 'available':
      return `${ROOM_NAME} is available ${span}.`;
  }
}
