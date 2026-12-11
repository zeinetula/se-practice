// User-facing output: messages and drawing. User text only ever goes through textContent.
import { MIN_NAME, MAX_NAME, MIN_SEATS, MAX_SEATS } from './config.js';

const seatWord = (n) => (n === 1 ? 'seat' : 'seats');

export function messageFor({ code, name, seats, left }) {
  switch (code) {
    case 'reserved':
      return `Reserved ${seats} ${seatWord(seats)} for ${name}. ${left} ${seatWord(left)} left.`;
    case 'invalid_name':
      return `Enter a name of ${MIN_NAME} to ${MAX_NAME} characters.`;
    case 'invalid_seats':
      return `Choose a whole number of seats from ${MIN_SEATS} to ${MAX_SEATS}.`;
    case 'storage_error':
      return 'The seat list cannot be read. Nothing was saved.';
    case 'duplicate':
      return `${name} already has a reservation. Nothing was changed.`;
    case 'not_enough_seats':
      return `Only ${left} ${seatWord(left)} left. Nothing was saved.`;
    default:
      throw new Error(`Unknown result code: ${code}`);
  }
}

export function showResult(doc, result) {
  const box = doc.getElementById('result');
  box.dataset.code = result.code;
  box.textContent = messageFor(result);
}

// reservations === null means the saved list could not be read.
export function showList(doc, reservations, left) {
  doc.getElementById('left').textContent = reservations ? String(left) : 'unknown';
  const rows = (reservations ?? []).map((r) => {
    const row = doc.createElement('tr');
    for (const value of [r.name, r.seats]) {
      const cell = doc.createElement('td');
      cell.textContent = String(value);
      row.append(cell);
    }
    return row;
  });
  doc.getElementById('rows').replaceChildren(...rows);
}
