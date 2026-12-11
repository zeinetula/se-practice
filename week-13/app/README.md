# Smart Campus Room Availability Checker

A React + TypeScript page (Vite). It tells a student whether the fictional Room A-101 is free for
a start time and a duration, and shows the reason code. All data is fictional and lives in the code:
no database, no key and no `.env` file is needed.

## Setup

You need Node.js 20 or newer. From the repository root:

```bash
cd week-13/app
npm ci
```

Start the page with `npm run dev` and open the address it prints (normally http://localhost:5173).

## Tests

```bash
npm test
```

This runs the whole suite once with Vitest. Every test must pass. Also useful: `npm run typecheck`,
`npm run lint` and `npm run build`.

## Where things are

| File | What it holds |
| --- | --- |
| `src/booking.ts` | the booking rules and the reason codes |
| `src/contract/availability.ts` | the decision for a start and a duration |
| `src/contract/messages.ts` | the sentence shown for each reason code (wording only) |
| `src/contract/fixedData.ts` | the room, bookings B1 and B2, the default current time |
| `src/contract/contract.test.ts` | the shared cases and the edge cases |
