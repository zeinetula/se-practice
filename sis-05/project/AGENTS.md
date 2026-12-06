# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours. If a rule here and a request disagree,
stop and ask the human.

## Purpose

A React + TypeScript page (Vite) that tells a student whether the fictional room **Room A-101**
is free for a requested start time and duration, and why. It also shows a short explanation
from a **mock** adapter. One fictional room and fictional data only: no real room names,
timetables, people or KBTU portal data.

## Architecture

| Path | Responsibility |
| --- | --- |
| `src/booking.ts` | the booking rules: `availabilityReason` (the six reason codes, in order) and `canBook`. The only place the rules live. |
| `src/intervals.ts` | `isWellFormed`, `overlaps` (touching endpoints do not overlap) |
| `src/contract/validation.ts` | `parseDuration`, `validateRequest` (rule 1, `invalid_time`) |
| `src/contract/availability.ts` | `checkAvailability`: request in, `{ isAvailable, reasonCode, message }` out |
| `src/contract/messages.ts` | the sentence for each reason code. Wording only, never a decision. |
| `src/contract/fixedData.ts` | the frozen fixed data: Room A-101, bookings B1 10:00-11:00 and B2 14:00-15:00 |
| `src/explain.ts` | explanation contract: `validateInput`, `validateOutput`, `mockAdapter`, `fallbackExplanation` |
| `src/components/` | `AvailabilityChecker` (form), `DecisionCard`, `ExplainPanel`. Display only. |
| `src/lib/availability.ts` | `parseTime`, `formatTime`, and the older `describeDecision` |
| `src/App.tsx`, `src/main.tsx` | page layout and entry point |

Rules never go into a component; wording never goes into `booking.ts`.

## Setup

```text
npm ci        # exact versions from package-lock.json; never `npm install <pkg>`
```

Node.js 20+ and npm. No `.env`, no keys, no network.

## Safe commands

These exist in `package.json` and are safe to run at any time:

| Purpose | Command |
| --- | --- |
| Tests | `npm test` |
| Lint | `npm run lint` |
| Type check | `npm run typecheck` |
| Build | `npm run build` |
| Run locally | `npm run dev` (local dev server only) |
| Audit, read-only | `npm audit` |

## Coding conventions

- TypeScript strict, functional React components, Tailwind classes, icons from `lucide-react` only.
- Times are minutes after midnight (`600` = 10:00); use `MINUTES_PER_DAY` and `MAX_BOOKING_MINUTES`.
- The reason codes are spelled exactly: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`.
- Checks are pure: no clock, no I/O, and the bookings are never changed.
- Small, focused diffs; keep the existing comments that say why.

## Test expectations

- Before you say a change is done: `npm test`, `npm run lint`, `npm run typecheck` and `npm run build` all pass.
- A bug fix comes with a test that fails before the fix; name it after the risk (`R1 ...`).
- Never delete, skip (`.skip`, `.only`) or weaken an existing test to make a change pass.
- Report the real output of the commands; never claim a run you did not make.

## Forbidden actions

- **Never** commit secrets: no API keys, tokens, passwords or a `.env` file.
- **Never** deploy or publish to production (no Netlify, Vercel, `--prod`, `npm publish`).
- **Never** run destructive commands: no `rm -rf`, `git reset --hard`, `git push --force`, no deleting files outside the task.
- **Never** add, remove or upgrade dependencies without human review (no `npm install <pkg>`, no `npm audit fix --force`).
- Do not add a login page, a database or a real model call (no Supabase, no network).
- Do not merge or push to the main branch: a human reviews and approves every change before merge.
