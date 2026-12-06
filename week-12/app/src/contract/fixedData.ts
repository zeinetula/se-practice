// The fixed data of the Week 12 contract (README 3.1). Fictional only: one room, two bookings,
// no people, no real timetable. Times are minutes after midnight (600 = 10:00).
// Everything here is frozen, so a check cannot change it even by mistake (SC5, T8).

export interface ContractBooking {
  readonly id: string;
  readonly start: number;
  readonly end: number;
}

export const ROOM_NAME = 'Room A-101';

export const BOOKINGS: readonly ContractBooking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }), // 10:00-11:00
  Object.freeze({ id: 'B2', start: 840, end: 900 }), // 14:00-15:00
]);

// The current time every test case uses (an input on the page, so nothing reads the clock).
export const DEFAULT_NOW = '09:00';
