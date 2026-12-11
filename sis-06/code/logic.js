// Core logic: the rules of one reservation. Pure functions, no page and no storage.
import { CAPACITY } from './config.js';

export function seatsLeft(reservations) {
  return CAPACITY - reservations.reduce((sum, r) => sum + r.seats, 0);
}

export function decide(reservations, name, seats) {
  const left = seatsLeft(reservations);
  const key = name.toLowerCase();

  if (reservations.some((r) => r.name.toLowerCase() === key)) {
    return { code: 'duplicate', left, reservations };
  }
  if (seats > left) {
    return { code: 'not_enough_seats', left, reservations };
  }
  return {
    code: 'reserved',
    left: left - seats,
    reservations: [...reservations, { name, seats }],
  };
}
