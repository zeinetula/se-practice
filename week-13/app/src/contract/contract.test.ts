// Week 12 contract (README 3): the eight shared cases T1-T8, then extra cases for the rule order
// and the edges of rule 1. Expected values come from README 3.3 and 3.5, never from the code.
// Fixed data (README 3.1): now 09:00, B1 10:00-11:00, B2 14:00-15:00, not blocked unless stated.

import { describe, expect, test } from 'vitest';
import { checkAvailability, contractRequest } from './availability';
import type { AvailabilityRequest } from './availability';
import { BOOKINGS, ROOM_NAME } from './fixedData';
import { messageFor } from './messages';
import { parseDuration } from './validation';

const B1_B2 = [
  { id: 'B1', start: 600, end: 660 },
  { id: 'B2', start: 840, end: 900 },
];

describe('README 3.5: the eight shared cases', () => {
  test('T1 valid free interval: 11:30, 60 min -> Available, available', () => {
    const r = checkAvailability(contractRequest('11:30', 60));
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe('available');
    expect(r.message).toBe(`${ROOM_NAME} is available 11:30-12:30.`);
  });

  test('T2 overlap with an existing booking: 10:30, 60 min -> Unavailable, overlap', () => {
    const r = checkAvailability(contractRequest('10:30', 60));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('overlap');
    expect(r.message).toContain('B1 10:00-11:00');
  });

  test('T3 blocked room: 11:30, 60 min, blocked = yes -> Unavailable, room_blocked', () => {
    const r = checkAvailability(contractRequest('11:30', 60, { roomBlocked: true }));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('room_blocked');
    expect(r.message).toBe(`${ROOM_NAME} is blocked.`);
  });

  test('T4 duration = 0: 11:30, 0 min -> validation error, invalid_time', () => {
    const r = checkAvailability(contractRequest('11:30', 0));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('invalid_time');
    expect(r.message).toMatch(/duration from 1 to 120 minutes/);
  });

  test('T5 duration = 121: 11:30, 121 min -> validation error, too_long', () => {
    const r = checkAvailability(contractRequest('11:30', 121));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('too_long');
    expect(r.message).toMatch(/at most 120 minutes/);
  });

  test('T6 past start time: 08:00, 30 min -> validation error, past_time', () => {
    const r = checkAvailability(contractRequest('08:00', 30));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('past_time');
    expect(r.message).toMatch(/later than now \(09:00\)/);
  });

  test('T7 adjacent, non-overlapping: 13:00, 60 min (ends when B2 starts) -> Available', () => {
    const r = checkAvailability(contractRequest('13:00', 60));
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe('available');
  });

  test('T8 booking data unchanged after T1-T7: still exactly B1 and B2', () => {
    const before = JSON.stringify(BOOKINGS);
    const cases: AvailabilityRequest[] = [
      contractRequest('11:30', 60),
      contractRequest('10:30', 60),
      contractRequest('11:30', 60, { roomBlocked: true }),
      contractRequest('11:30', 0),
      contractRequest('11:30', 121),
      contractRequest('08:00', 30),
      contractRequest('13:00', 60),
    ];
    cases.forEach((c) => checkAvailability(c));
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(BOOKINGS).toEqual(B1_B2);
    expect(Object.isFrozen(BOOKINGS)).toBe(true);
    BOOKINGS.forEach((b) => expect(Object.isFrozen(b)).toBe(true));
  });

  test('T8 also holds for an unfrozen copy of the list: a check does not write to it', () => {
    const bookings = B1_B2.map((b) => ({ ...b }));
    for (const [start, d] of [['11:30', 60], ['10:30', 60], ['13:00', 60], ['14:30', 30]] as const) {
      checkAvailability(contractRequest(start, d, { bookings }));
    }
    expect(bookings).toEqual(B1_B2);
  });
});

describe('Week 13 regression: the message for a request over 120 minutes', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const r = checkAvailability(contractRequest('11:30', 121));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('too_long');
    expect(r.message).toBe(
      '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.',
    );
  });

  test('C3: the message names the duration that was entered, not a fixed 121', () => {
    const r = checkAvailability(contractRequest('11:30', 300));
    expect(r.reasonCode).toBe('too_long');
    expect(r.message).toMatch(/^300 minutes is too long/);
  });

  test('C2: 120 minutes, the limit, is still available', () => {
    const r = checkAvailability(contractRequest('11:30', 120));
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe('available');
    expect(r.message).toBe(`${ROOM_NAME} is available 11:30-13:30.`);
  });

  test('messageFor words too_long from the start and end it is given', () => {
    expect(messageFor({ reasonCode: 'too_long', start: 690, end: 811 })).toMatch(/^121 minutes is too long/);
  });

  test('121 minutes at the end of the day: too_long up to 24:00, invalid_time after it', () => {
    expect(checkAvailability(contractRequest('21:59', 121)).reasonCode).toBe('too_long');
    expect(checkAvailability(contractRequest('23:30', 121)).reasonCode).toBe('invalid_time');
  });
});

describe('README 3.3: the rule order (first failing rule wins)', () => {
  test('past and too long -> past_time (rule 2 before rule 3)', () => {
    expect(checkAvailability(contractRequest('08:00', 150)).reasonCode).toBe('past_time');
  });

  test('too long and overlapping -> too_long (rule 3 before rule 5)', () => {
    expect(checkAvailability(contractRequest('09:30', 121)).reasonCode).toBe('too_long');
  });

  test('blocked and overlapping -> room_blocked (rule 4 before rule 5)', () => {
    const r = checkAvailability(contractRequest('10:30', 60, { roomBlocked: true }));
    expect(r.reasonCode).toBe('room_blocked');
  });

  test('duration 0 and in the past -> invalid_time (rule 1 before rule 2)', () => {
    expect(checkAvailability(contractRequest('08:00', 0)).reasonCode).toBe('invalid_time');
  });

  test('end after 24:00 and too long -> invalid_time (rule 1 before rule 3)', () => {
    expect(checkAvailability(contractRequest('23:00', 121)).reasonCode).toBe('invalid_time');
  });
});

describe('rule 1 (invalid_time) and SC6 feedback', () => {
  test.each([
    ['negative duration', -30],
    ['not a whole number', 30.5],
    ['not a number', Number.NaN],
  ])('%s -> invalid_time with the duration message', (_name, d) => {
    const r = checkAvailability(contractRequest('11:30', d));
    expect(r.reasonCode).toBe('invalid_time');
    expect(r.isAvailable).toBe(false);
    expect(r.message).toMatch(/whole number/);
  });

  test('ending exactly at 24:00 is allowed; one minute later is invalid_time', () => {
    expect(checkAvailability(contractRequest('23:00', 60)).reasonCode).toBe('available');
    const r = checkAvailability(contractRequest('23:00', 61));
    expect(r.reasonCode).toBe('invalid_time');
    expect(r.message).toMatch(/end by 24:00/);
  });

  test('a start that is not HH:MM -> invalid_time naming the start', () => {
    for (const start of ['', 'noon', '25:00', '11:75']) {
      const r = checkAvailability(contractRequest(start, 60));
      expect(r.reasonCode).toBe('invalid_time');
      expect(r.message).toMatch(/start time as HH:MM/);
    }
  });

  test('a current time that is not HH:MM -> invalid_time naming the current time', () => {
    const r = checkAvailability(contractRequest('11:30', 60, { now: 'later' }));
    expect(r.reasonCode).toBe('invalid_time');
    expect(r.message).toMatch(/current time as HH:MM/);
  });

  test('a start equal to now is past_time ("not after the current time")', () => {
    expect(checkAvailability(contractRequest('09:00', 30)).reasonCode).toBe('past_time');
  });

  test('120 minutes exactly is allowed (SC2 upper bound)', () => {
    expect(checkAvailability(contractRequest('11:00', 120)).reasonCode).toBe('available');
  });

  test('touching B1 on both sides is available; overlapping B2 by one minute is not', () => {
    expect(checkAvailability(contractRequest('09:30', 30)).reasonCode).toBe('available');
    expect(checkAvailability(contractRequest('11:00', 30)).reasonCode).toBe('available');
    const r = checkAvailability(contractRequest('13:00', 61));
    expect(r.reasonCode).toBe('overlap');
    expect(r.message).toContain('B2 14:00-15:00');
  });

  test('isAvailable is true exactly when reasonCode is available', () => {
    for (const [s, d] of [['11:30', 60], ['10:30', 60], ['08:00', 30], ['11:30', 0]] as const) {
      const r = checkAvailability(contractRequest(s, d));
      expect(r.isAvailable).toBe(r.reasonCode === 'available');
    }
  });
});

describe('parseDuration (the page turns the typed duration into a number)', () => {
  test.each([
    ['60', 60],
    [' 120 ', 120],
    ['0', 0],
    ['-5', -5],
    ['30.5', 30.5],
  ])('"%s" -> %s', (text, n) => {
    expect(parseDuration(text)).toBe(n);
  });

  test.each(['', 'abc', '1e2', '60min'])('"%s" -> NaN (refused by rule 1)', (text) => {
    expect(Number.isNaN(parseDuration(text))).toBe(true);
  });
});
