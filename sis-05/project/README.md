# Smart Campus Room Availability Checker

A small React + TypeScript page (Vite) that tells a student whether the fictional room
**Room A-101** is free for a start time and a duration. It also offers a short "Explain
availability" text from a mock adapter (no network, no API key). All data is fictional.

## Requirements

- Node.js 20 or newer (checked with Node 24.13.0) and npm.
- No `.env` file and no keys: the app makes no network calls.

## Setup

```text
npm ci          # installs the exact versions from package-lock.json
```

## Commands

| What | Command |
| --- | --- |
| Run the page (dev server) | `npm run dev`, then open the printed `http://localhost:5173` |
| Tests (Vitest) | `npm test` |
| Lint (ESLint) | `npm run lint` |
| Type check | `npm run typecheck` |
| Production build | `npm run build` (output in `dist/`) |
| Dependency audit | `npm audit` |

## Layout

| Path | What it does |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | entry point and page layout |
| `src/components/AvailabilityChecker.tsx` | the form; turns typed text into a request |
| `src/components/DecisionCard.tsx`, `ExplainPanel.tsx` | show the decision and the explanation |
| `src/contract/` | validation, the availability calculation, the fixed data and the messages |
| `src/booking.ts`, `src/intervals.ts` | the booking rules (`availabilityReason`, `canBook`) and interval helpers |
| `src/explain.ts` | the explanation contract: input checks, output checks, mock adapter, fallback |
| `src/lib/` | older helpers (`parseTime`, `formatTime`, `describeDecision`, sample rooms) |
| `src/**/*.test.ts(x)` | the Vitest tests |
| `scripts/page-cases.mjs` | an optional browser script that types T1-T8 into the running page |

## The booking rules

1. Start and current time are `HH:MM`; the duration is a whole number of minutes > 0; the end is by 24:00.
2. The start must be later than the current time.
3. At most 120 minutes.
4. A blocked room is unavailable.
5. A request that overlaps a booking is unavailable; touching an endpoint is allowed.
6. Otherwise the room is available. A check never changes the bookings.
