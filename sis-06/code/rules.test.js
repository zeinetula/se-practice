// T1-T11 of report.md section 5 on the modules, without the page. Run: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateRequest } from './validate.js';
import { decide, seatsLeft } from './logic.js';
import { load, save, STORAGE_KEY } from './store.js';
import { messageFor } from './view.js';
import { SAMPLE_RESERVATIONS } from './config.js';

const MSG_SEATS = 'Choose a whole number of seats from 1 to 4.';

function fakeStorage(text = null) {
  const data = new Map(text === null ? [] : [[STORAGE_KEY, text]]);
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
}

// One press of Reserve, in the order of the contract.
function press(storage, name, seats) {
  const request = validateRequest(name, seats);
  if (!request.ok) return messageFor(request);
  const list = load(storage);
  if (!list) return messageFor({ code: 'storage_error' });
  const result = decide(list, request.name, request.seats);
  if (result.code === 'reserved') save(result.reservations, storage);
  return messageFor({ ...result, name: request.name, seats: request.seats });
}

test('T1 a valid request is saved', () => {
  const s = fakeStorage();
  assert.equal(press(s, 'Timur', '2'), 'Reserved 2 seats for Timur. 3 seats left.');
  assert.deepEqual(load(s).at(-1), { name: 'Timur', seats: 2 });
});

test('T2 one seat is accepted', () => {
  assert.equal(press(fakeStorage(), 'Timur', '1'), 'Reserved 1 seat for Timur. 4 seats left.');
});

test('T3 four seats are accepted', () => {
  assert.equal(press(fakeStorage(), 'Timur', '4'), 'Reserved 4 seats for Timur. 1 seat left.');
});

for (const [id, value] of [['T4', '0'], ['T4', '5'], ['T5', '2.5'], ['T7', 'two'], ['T7', '']]) {
  test(`${id} seats "${value}" are rejected and nothing is saved`, () => {
    const s = fakeStorage();
    assert.equal(press(s, 'Timur', value), MSG_SEATS);
    assert.deepEqual(load(s), SAMPLE_RESERVATIONS);
  });
}

test('T6 a name of spaces is rejected', () => {
  assert.equal(press(fakeStorage(), '   ', '2'), 'Enter a name of 2 to 40 characters.');
});

test('T8 the same request twice keeps one reservation', () => {
  const s = fakeStorage();
  press(s, 'Timur', '2');
  assert.equal(press(s, 'Timur', '2'), 'Timur already has a reservation. Nothing was changed.');
  assert.equal(seatsLeft(load(s)), 3);
});

test('T9 letter case and outer spaces do not make a new person', () => {
  const s = fakeStorage();
  press(s, 'Timur', '2');
  assert.equal(press(s, ' TIMUR ', '1'), 'TIMUR already has a reservation. Nothing was changed.');
});

test('T10 more seats than are left', () => {
  const s = fakeStorage();
  press(s, 'Timur', '4');
  assert.equal(press(s, 'Aliya', '2'), 'Only 1 seat left. Nothing was saved.');
  assert.equal(load(s).length, 3);
});

test('T11 a damaged list is reported and kept', () => {
  const s = fakeStorage('[{"name":');
  assert.equal(press(s, 'Timur', '2'), 'The seat list cannot be read. Nothing was saved.');
  assert.equal(s.getItem(STORAGE_KEY), '[{"name":');
});

for (const text of ['null', '{}', '[null]', '[{}]', '[{"name":"Aigerim","seats":"4"}]', '[{"name":"Aigerim","seats":-100}]']) {
  test(`finding 1: saved text ${text} counts as damaged`, () => {
    const s = fakeStorage(text);
    assert.equal(press(s, 'Timur', '2'), 'The seat list cannot be read. Nothing was saved.');
    assert.equal(s.getItem(STORAGE_KEY), text);
  });
}

for (const value of ['01', '0003']) {
  test(`finding 3: seats "${value}" are rejected`, () => {
    assert.equal(press(fakeStorage(), 'Timur', value), MSG_SEATS);
  });
}

test('finding 2: storage that throws is reported, not thrown', () => {
  const broken = {
    getItem: () => { throw new Error('blocked'); },
    setItem: () => { throw new Error('full'); },
  };
  assert.equal(load(broken), null);
  assert.equal(save(SAMPLE_RESERVATIONS, broken), false);
  assert.equal(save(SAMPLE_RESERVATIONS, fakeStorage()), true);
});
