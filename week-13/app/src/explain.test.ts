// Tests E1-E9 for Explain availability (Practice #11, README Part 5).
// The decision always comes from the real availabilityReason / canBook (src/booking.ts);
// the explanation goes through the real explainAvailability with the real mockAdapter,
// or with a fake adapter written here (one that never answers, one that throws).
// Times in the booking requests are minutes after midnight (540 = 09:00).

import { describe, expect, test } from 'vitest';
import { availabilityReason, canBook } from './booking';
import type { BookingRequest } from './booking';
import { explainAvailability, mockAdapter } from './explain';
import type { ExplanationAdapter, ExplanationInput } from './explain';

const NOW = 540; // 09:00
const BOOKING = { start: 600, end: 660 }; // 10:00-11:00
const ROOM = 'Turing Lecture 305';

function request(start: number, end: number, changes: Partial<BookingRequest> = {}): BookingRequest {
  return { start, end, now: NOW, blocked: false, bookings: [{ ...BOOKING }], ...changes };
}

function hhmm(m: number): string {
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

// The page's path: decide with the deterministic code, then ask for an explanation.
function inputFor(req: BookingRequest, roomLabel = ROOM): ExplanationInput {
  return {
    roomLabel,
    start: hhmm(req.start),
    end: hhmm(req.end),
    isAvailable: canBook(req),
    reasonCode: availabilityReason(req),
  };
}

const valid: ExplanationInput = {
  roomLabel: ROOM,
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
};

// Fake adapters for the failure cases.
const neverAnswers: ExplanationAdapter = () => new Promise(() => {});
const throws: ExplanationAdapter = async () => {
  throw new Error('503 Service Unavailable');
};
function counting(): { adapter: ExplanationAdapter; calls: () => number } {
  let n = 0;
  return {
    adapter: async (input) => {
      n += 1;
      return mockAdapter(input, new AbortController().signal);
    },
    calls: () => n,
  };
}

describe('normal cases: the reason code comes from the deterministic checker', () => {
  test('E1 F2: 11:00-12:00 after a 10:00-11:00 booking is available and the explanation says so', async () => {
    const req = request(660, 720);
    expect(availabilityReason(req)).toBe('available');
    expect(canBook(req)).toBe(true);
    const r = await explainAvailability(inputFor(req), mockAdapter);
    expect(r.ok && r.source).toBe('model');
    if (!r.ok) return;
    expect(r.isAvailable).toBe(true);
    expect(r.explanation).toMatch(/\bavailable\b/i);
    expect(r.explanation).not.toMatch(/unavailable/i);
  });

  test('E2 F2: 10:30-11:30 overlaps the booking; the explanation says unavailable and names the overlap', async () => {
    const req = request(630, 690);
    expect(availabilityReason(req)).toBe('overlap');
    const r = await explainAvailability(inputFor(req), mockAdapter);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.isAvailable).toBe(false);
    expect(r.explanation).toMatch(/unavailable/i);
    expect(r.explanation).toMatch(/overlap/i);
  });

  test('E3 F2: a blocked room gives room_blocked and an unavailable explanation', async () => {
    const req = request(840, 900, { blocked: true });
    expect(availabilityReason(req)).toBe('room_blocked');
    const r = await explainAvailability(inputFor(req, 'Curie Lab 202'), mockAdapter);
    expect(r.ok && r.reasonCode).toBe('room_blocked');
    expect(r.ok && r.explanation).toMatch(/unavailable.*blocked/i);
  });

  test('E4 F1: 12:30-12:00 is invalid_time and is explained as unavailable', async () => {
    const req = request(750, 720);
    expect(availabilityReason(req)).toBe('invalid_time');
    expect(canBook(req)).toBe(false);
    const r = await explainAvailability(inputFor(req), mockAdapter);
    expect(r.ok && r.reasonCode).toBe('invalid_time');
    expect(r.ok && r.isAvailable).toBe(false);
  });

  test('E5 F1: 08:00-08:30 at 09:00 is past_time', async () => {
    const req = request(480, 510);
    expect(availabilityReason(req)).toBe('past_time');
    const r = await explainAvailability(inputFor(req), mockAdapter);
    expect(r.ok && r.reasonCode).toBe('past_time');
    expect(r.ok && r.explanation).toMatch(/unavailable/i);
  });
});

describe('input checks (F3): rejected before any adapter is called', () => {
  test('E6 F3: a blank room label is rejected and the adapter is never called', async () => {
    const { adapter, calls } = counting();
    const r = await explainAvailability({ ...valid, roomLabel: '   ' }, adapter);
    expect(r.ok).toBe(false);
    expect(calls()).toBe(0);
  });

  test('E7 F3: a 500-character room label is rejected', async () => {
    const { adapter, calls } = counting();
    const r = await explainAvailability({ ...valid, roomLabel: 'x'.repeat(500) }, adapter);
    expect(r.ok).toBe(false);
    expect(calls()).toBe(0);
  });

  test('E7b F3: a malformed time and an unknown reason code are rejected', async () => {
    const { adapter, calls } = counting();
    expect((await explainAvailability({ ...valid, start: '11h00' }, adapter)).ok).toBe(false);
    expect((await explainAvailability({ ...valid, reasonCode: 'maybe' }, adapter)).ok).toBe(false);
    expect((await explainAvailability({ ...valid, isAvailable: false }, adapter)).ok).toBe(false);
    expect(calls()).toBe(0);
  });
});

describe('failures (F4): the page still gets a safe fallback', () => {
  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const t0 = Date.now();
    const r = await explainAvailability(valid, neverAnswers, 50);
    const elapsed = Date.now() - t0;
    expect(r.ok && r.source).toBe('fallback');
    expect(r.ok && r.isAvailable).toBe(true);
    expect(r.ok && r.explanation).toMatch(/available/i);
    expect(elapsed).toBeLessThan(1000);
  });

  test('E9 F4: an adapter that throws gives the fallback, status unchanged', async () => {
    const input = { ...valid, start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap' as const };
    const r = await explainAvailability(input, throws);
    expect(r.ok && r.source).toBe('fallback');
    expect(r.ok && r.isAvailable).toBe(false);
    expect(r.ok && r.explanation).toMatch(/unavailable.*overlap/i);
  });

  test('E9b F2: an answer that contradicts the decision is replaced by the fallback', async () => {
    const liar: ExplanationAdapter = async () => ({ explanation: 'Good news, the room is available!' });
    const r = await explainAvailability({ ...valid, isAvailable: false, reasonCode: 'overlap' }, liar);
    expect(r.ok && r.source).toBe('fallback');
    expect(r.ok && r.explanation).toMatch(/unavailable/i);
  });

  test('E9c F2: an answer that invents a time is replaced by the fallback', async () => {
    const inventor: ExplanationAdapter = async () => ({
      explanation: 'The room is available from 11:00 to 12:00. It is also free at 15:00.',
    });
    const r = await explainAvailability(valid, inventor);
    expect(r.ok && r.source).toBe('fallback');
  });
});
