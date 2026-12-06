// The page (Week 12 contract, README 3). Layout only: the checker is in
// src/components/AvailabilityChecker.tsx, the rules in src/contract/ and src/booking.ts.

import { CalendarClock, CheckCircle2 } from 'lucide-react';
import AvailabilityChecker from './components/AvailabilityChecker';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        <AvailabilityChecker />
        <Rules />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="mb-6 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-blue-600 text-white">
            <CalendarClock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Smart Campus Room Availability
            </h1>
            <p className="text-sm text-slate-500">
              Check whether the room is free for your requested start time and duration.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

// SC1-SC6, the shared acceptance criteria (README 3.4), worded for the student.
function Rules() {
  const items = [
    'The start time must be later than the current time.',
    'The duration must be a whole number from 1 to 120 minutes, ending by 24:00.',
    'A request that overlaps a booking is unavailable; ending as one starts is allowed.',
    'A blocked room is always unavailable.',
    'Checking never changes the existing bookings.',
    'Invalid input gets a message saying what to fix.',
  ];
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Booking rules
      </h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((t) => (
          <li key={t} className="inline-flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
