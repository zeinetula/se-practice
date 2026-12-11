// The saved reservation list: JSON text in localStorage.
import { SAMPLE_RESERVATIONS, MIN_SEATS, MAX_SEATS } from './config.js';

export const STORAGE_KEY = 'cinema-club.reservations';

const isReservation = (r) =>
  typeof r?.name === 'string' && Number.isInteger(r.seats) && r.seats >= MIN_SEATS && r.seats <= MAX_SEATS;

// Returns the list, or null when the saved text is damaged or the storage cannot be read.
export function load(storage) {
  try {
    const text = (storage ?? localStorage).getItem(STORAGE_KEY);
    if (text === null) return [...SAMPLE_RESERVATIONS];
    const list = JSON.parse(text);
    return Array.isArray(list) && list.every(isReservation) ? list : null;
  } catch {
    return null;
  }
}

// Returns false when the browser refuses to save (storage blocked or full).
export function save(reservations, storage) {
  try {
    (storage ?? localStorage).setItem(STORAGE_KEY, JSON.stringify(reservations));
    return true;
  } catch {
    return false;
  }
}

export function reset(storage) {
  return save(SAMPLE_RESERVATIONS, storage);
}
