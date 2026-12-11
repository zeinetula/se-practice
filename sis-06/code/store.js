// The saved reservation list: JSON text in localStorage.
import { SAMPLE_RESERVATIONS } from './config.js';

export const STORAGE_KEY = 'cinema-club.reservations';

// Returns the list, or null when the saved text is damaged.
export function load(storage = localStorage) {
  const text = storage.getItem(STORAGE_KEY);
  if (text === null) return [...SAMPLE_RESERVATIONS];
  try {
    const list = JSON.parse(text);
    return Array.isArray(list) ? list : null;
  } catch {
    return null;
  }
}

export function save(reservations, storage = localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

export function reset(storage = localStorage) {
  save(SAMPLE_RESERVATIONS, storage);
}
