// Wiring: form -> validate -> load -> decide -> save -> show.
import { validateRequest } from './validate.js';
import { decide, seatsLeft } from './logic.js';
import { load, save, reset } from './store.js';
import { showResult, showList } from './view.js';

function refresh() {
  const reservations = load();
  showList(document, reservations, reservations && seatsLeft(reservations));
}

function reserve(rawName, rawSeats) {
  const request = validateRequest(rawName, rawSeats);
  if (!request.ok) return { code: request.code };

  const reservations = load();
  if (!reservations) return { code: 'storage_error' };

  const result = decide(reservations, request.name, request.seats);
  if (result.code === 'reserved' && !save(result.reservations)) return { code: 'storage_error' };
  return { ...result, name: request.name, seats: request.seats };
}

document.getElementById('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  showResult(document, reserve(form.elements.name.value, form.elements.seats.value));
  refresh();
});

document.getElementById('reset').addEventListener('click', () => {
  if (reset()) {
    const box = document.getElementById('result');
    delete box.dataset.code;
    box.textContent = 'Sample data restored.';
  } else {
    showResult(document, { code: 'storage_error' });
  }
  refresh();
});

refresh();
