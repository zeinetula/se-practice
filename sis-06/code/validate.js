// Input validation: typed text in, clean values or an error code out. No page, no storage.
import { MIN_NAME, MAX_NAME, MIN_SEATS, MAX_SEATS } from './config.js';

export function validateRequest(rawName, rawSeats) {
  const name = String(rawName ?? '').trim().replace(/\s+/g, ' ');
  if (name.length < MIN_NAME || name.length > MAX_NAME) {
    return { ok: false, code: 'invalid_name' };
  }

  const text = String(rawSeats ?? '').trim();
  const seats = Number(text);
  if (text !== String(seats) || !Number.isInteger(seats) || seats < MIN_SEATS || seats > MAX_SEATS) {
    return { ok: false, code: 'invalid_seats' };
  }

  return { ok: true, name, seats };
}
