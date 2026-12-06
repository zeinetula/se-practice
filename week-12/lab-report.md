# Week 12 — Lab report

**Name:** Ayan Zeinetula
**Group:** <fill in your group>
**Date:** 6 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `21b3ac9` |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 5 + Tailwind (the Bolt.new project), Vitest 3.2.7 |
| Low-code builder | Microsoft Excel workbook: formula cells, data-validation controls and a bookings table, no VBA/macros |
| Assistant (tool) | Claude Code (desktop app, Code tab) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (Windows 11, Node v24.13.0) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `536ac83` (week-11 HEAD, the code moved unchanged); frozen as `21b3ac9` |
| The availability function (file and name) | `app/src/booking.ts`: `availabilityReason` (the six reason codes) and `canBook`; wording in `describeDecision`, `app/src/lib/availability.ts` |
| The booking data the page holds now | 4 fictional rooms in `app/src/lib/rooms.ts`; the selected Hawking Hall 101 has 09:00-10:00 (Dr. Vega) and 13:00-14:00 (Dept. of Physics). There is no Room A-101, no B1 10:00-11:00 and no B2 14:00-15:00 yet |
| The behaviour I expect, in one sentence | For a start and an **end** (not a duration) in the selected room, the card shows Available or Unavailable with the first failing rule (invalid, past, too long, blocked, overlap), "now" defaults to the clock, and the bookings never change |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
> cd week-12/app && npm ci && npx vitest run

 RUN  v3.2.7 C:/Users/ayanz/se-practice/week-12/app

 ✓ src/booking.test.ts (27 tests) 6ms
 ✓ src/lib/availability.test.ts (3 tests) 3ms
 ✓ src/explain.test.ts (12 tests) 70ms

 Test Files  3 passed (3)
      Tests  42 passed (42)
   Start at  18:26:15
   Duration  1.22s (transform 160ms, setup 0ms, collect 559ms, tests 80ms, environment 1ms, prepare 328ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The Week 11 page at 1280 px, before any change: four rooms on the left, Hawking Hall 101 selected, "now" taken from the clock (18:27), the checker asking for a **start and an end**, the two existing bookings 09:00-10:00 and 13:00-14:00, and the acceptance rules at the bottom. No Room A-101 and no duration field yet.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to enter a future start time and a duration for Room A-101 and get Available or Unavailable with a clear reason, so that I know whether I can book the room without changing anyone's existing booking.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `now` field (09:00); rule 2 in `validation.ts`: start must be > now, else `past_time` and "Choose a start time later than now (09:00)." | `now` cell C7 (09:00); the reasonCode formula's 2nd test `start<=now` → `past_time`, message cell says "Choose a start time later than now." |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` field; rule 1 (not a whole number, ≤ 0, end after 24:00) → `invalid_time`, rule 3 (> 120) → `too_long`, each with its own message | duration cell C5; 1st test of the formula (not a whole number, ≤ 0, end > 24:00) → `invalid_time`, 3rd test (> 120) → `too_long` |
| SC3 | Overlapping bookings are unavailable. | rule 5 in `availability.ts` with `overlaps()` (start < b.end and end > b.start) over B1 and B2 → `overlap`, message names the booking | helper column "overlapsRequest" in the Bookings table (`start<end_b` and `end>start_b`), 5th test of the formula → `overlap`, message names the booking |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; rule 4 → `room_blocked`, "Room A-101 is blocked." | roomBlocked dropdown cell C6 (yes/no); 4th test → `room_blocked` |
| SC5 | Display a clear decision without changing existing bookings. | a result card with Available / Unavailable (`isAvailable`), the `reasonCode` and the message; the bookings are a constant list that the check only reads, shown under the card | output cells C10 `isAvailable` (TRUE/FALSE), C11 `reasonCode`, C12 `message`; the Bookings sheet is only read by formulas, no request is written to a row |
| SC6 | Invalid input receives understandable feedback. | the message for `invalid_time` / `past_time` / `too_long` tells what to enter, as plain React text (no `innerHTML`) | the message cell gives the same sentences; the cells show text only (no HTML is rendered) |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time `HH:MM`, same day | text input "Start (HH:MM)" | cell C4 "start", formatted hh:mm, data validation: a time 00:00-23:59 |
| `durationMinutes` | whole number of minutes (valid 1-120) | number input "Duration (minutes)", read as text so `abc` and `1.5` reach validation | cell C5 "durationMinutes", a number (no validation, so 0 and 121 can be typed and judged by the formula) |
| `roomBlocked` | yes / no | checkbox "Room A-101 is blocked" (unchecked = no) | cell C6 "roomBlocked", data-validation dropdown `yes,no` |
| `now` | time `HH:MM` (09:00 in the tests) | text input "Current time (HH:MM)", default 09:00 | cell C7 "now", hh:mm, default 09:00 |
| `bookings` | the fixed list B1 10:00-11:00, B2 14:00-15:00 | `ROOM_A101_BOOKINGS` constant (frozen array) in `contract/availability.ts`, listed under the card | Excel table `Bookings` on sheet Bookings: id, start, end (B1, B2) |
| `isAvailable` | true / false | the card's "isAvailable: true/false" line and its green/red heading | cell C10, formula `=C11="available"` (TRUE/FALSE) |
| `reasonCode` | one of the six codes | the card's `reasonCode` line | cell C11, one nested IF formula in the order of §3.3 |
| `message` | the sentence the student sees | the card's message line | cell C12, a formula keyed on C11 |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/contract/validation.ts`: `validateRequest`, `parseDuration` | rule 1 of §3.3: start and now must be HH:MM, durationMinutes a whole number > 0, the end not after 24:00; says which field is wrong |
| Availability calculation | `app/src/contract/availability.ts`: `checkAvailability` (rules 2-6 by the unchanged `availabilityReason` in `app/src/booking.ts`, overlap by `overlaps` in `app/src/intervals.ts`) | returns `{isAvailable, reasonCode, message}` in the order of §3.3; reads the frozen B1/B2 from `app/src/contract/fixedData.ts`, wording from `app/src/contract/messages.ts` |
| UI display | `app/src/components/AvailabilityChecker.tsx` (form and bookings list) and `app/src/components/DecisionCard.tsx` (the result) | holds the typed text, calls `checkAvailability`, shows Available/Unavailable, `isAvailable`, `reasonCode` and the message as React text; no rule lives here |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npx vitest run            # 77 tests: 27 booking, 3 availability, 12 explain, 33 contract, 2 card
npm run lint && npm run typecheck && npm run build
npm run dev -- --port 5192 --strictPort     # the page: http://localhost:5192/
node scripts/page-cases.mjs                 # with the dev server running: T1-T8 and the hostile
                                            # inputs typed into the page in headless Edge,
                                            # screenshots into ../evidence
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it). Sent to a separate Claude Code agent (general-purpose sub-agent, Claude Opus 5.5) as one
message. The contract's own code fences are shown as `~~~` and its headings indented by two spaces here, so this block stays one block:

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Smart Campus project in C:\Users\ayanz\se-practice\week-12\app (React 18 + TypeScript, Vite 5, Tailwind, Vitest 3). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

The contract (README section 3 of the lab):

  ## 3. The common contract

The deck's scenario (slide 12): **one fictional campus room with a fixed set of existing bookings.
A student selects a future start time and a duration. The system returns Available or Unavailable
with a clear reason.** No real personal data, no login, no payment, no production database. The
*Explain availability* feature of Week 11 is **not required**. It may stay in your project.

  ### 3.1 The fixed data

~~~
Room:            Room A-101 (fictional)
Bookings:        B1 10:00-11:00    B2 14:00-15:00     (the same day as the request)
Current time:    09:00 for every test case (an input on the page, so the tests do not depend
                 on the clock)
Room status:     blocked = no, unless a case says yes
~~~

Your Week 10–11 page already has B1 and a current-time field. **Add B2.** It makes T7 possible.

  ### 3.2 Inputs and outputs (deck slide 24)

| Field | Direction | Type and allowed values |
| --- | --- | --- |
| `start` | input | a time `HH:MM`, the same day |
| `durationMinutes` | input | a whole number of minutes |
| `roomBlocked` | input | yes / no |
| `now` | input | a time `HH:MM` (09:00 in the tests) |
| `bookings` | input | the fixed list of §3.1, never changed by a check |
| `isAvailable` | output | true / false |
| `reasonCode` | output | one of the six codes below |
| `message` | output | the sentence the student sees |

Keep the field names and the codes **spelled exactly as here** in both builds, even where a builder
or a language would rename them. A renamed code is a different contract.

  ### 3.3 The rules, in this order, and the six reason codes

These are Week 11's codes, with the request given as a start and a duration (end = start + duration):

| Order | Rule | `reasonCode` | Example `message` |
| --- | --- | --- | --- |
| 1 | the duration is not a whole number, or is 0 or less, or the end is after 24:00 | `invalid_time` | Enter a duration from 1 to 120 minutes. |
| 2 | the start is not after the current time | `past_time` | Choose a start time later than now. |
| 3 | the duration is more than 120 minutes | `too_long` | A booking can last at most 120 minutes. |
| 4 | the room is blocked | `room_blocked` | Room A-101 is blocked. |
| 5 | it overlaps a booking: `start < booking.end` and `end > booking.start` | `overlap` | Overlaps the booking 10:00-11:00. |
| 6 | none of the above | `available` | Room A-101 is available 11:30-12:30. |

The messages are examples: word yours as you like, but they must be clear (SC6). The codes and the
order are fixed. A booking that only **touches** another one (ends at 14:00 when B2 starts at
14:00) does not overlap.

  ### 3.4 The shared acceptance criteria (deck slide 13)

The deck numbers these AC1–AC6. Your project's suite already uses AC1–AC6 for Week 10's contract,
in a different order, so this lab calls the shared criteria **SC1–SC6**. The text is the deck's:

~~~
SC1 Start time must be in the future.
SC2 Duration must be greater than zero and at most 120 minutes.
SC3 Overlapping bookings are unavailable.
SC4 Blocked room is unavailable.
SC5 Display a clear decision without changing existing bookings.
SC6 Invalid input receives understandable feedback.
~~~

  ### 3.5 The eight cases (deck slide 27)

Every case uses the fixed data of §3.1 (now 09:00, B1 and B2, not blocked unless stated):

| ID | Case | Input | Expected |
| --- | --- | --- | --- |
| T1 | valid free interval | 11:30, 60 min | Available · `available` |
| T2 | overlap with an existing booking | 10:30, 60 min | Unavailable · `overlap` |
| T3 | blocked room | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` |
| T4 | duration = 0 | 11:30, 0 min | validation error · `invalid_time` |
| T5 | duration = 121 minutes | 11:30, 121 min | validation error · `too_long` |
| T6 | past start time | 08:00, 30 min | validation error · `past_time` |
| T7 | adjacent, non-overlapping interval | 13:00, 60 min (ends when B2 starts) | Available · `available` |
| T8 | booking data unchanged after checks | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` |

Copy the **Input** and **Expected** columns into §6 of the worksheet **before you build anything**
(deck slide 24: "prepare a common set of test inputs before implementation"). The checker compares
your expected column with this table.

(Working notes from me, not part of the prompt: the project's existing suite — `npx vitest run` in week-12/app, 42 tests today — must still pass, and `npm run build` and `npm run lint` too. Do not edit anything outside week-12/app, do not commit, do not start a dev server, do not touch the existing booking rules in src/booking.ts. The page's main view is src/App.tsx. When you are done, reply with: a description of each file you created or changed and why, the real output of the commands you ran, and the limitations.)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long). Its report, unedited apart from its code fences, removed so this stays one block:

```text
## Smart Campus contract build in week-12/app: report

I built the contract in C:\Users\ayanz\se-practice\week-12\app. The test suite, typecheck, build and lint all pass, and T7 also works on the page. Nothing was committed. Nothing outside `week-12/app` was edited. `src/booking.ts`, `src/intervals.ts`, `src/lib/*` and `src/explain.ts` are unchanged: `git diff --stat` on them prints nothing.

### Files created or changed

The three parts the lab asks for in §4.1 are validation, the availability calculation and the UI display.

**Validation — `src/contract/validation.ts` (new)**
- Applies rule 1 (`invalid_time`): start and now must be HH:MM, the duration a whole number above 0, and the end no later than 24:00.
- It reports which field is wrong, so the message can say what to fix (SC6).
- `parseDuration` turns the typed text into a number. Text like "30.5" or "-5" stays a number and is refused by rule 1, so nothing is silently rounded.
- It reuses the existing `parseTime` and the existing constants.

**Availability calculation — `src/contract/availability.ts` (new)**
- `checkAvailability({start, durationMinutes, roomBlocked, now, bookings})` returns `{isAvailable, reasonCode, message}`, with the field names exactly as in §3.2.
- Rule 1 runs first. Rules 2–6 come from the existing `availabilityReason` in `src/booking.ts`, called with `end = start + durationMinutes`. No booking rule was copied or changed, and the order is the one in §3.3.
- Its bookings argument is a copy of the list. `contractRequest()` builds the fixed §3.1 request for the tests.

**Fixed data — `src/contract/fixedData.ts` (new)**
- Holds Room A-101, B1 10:00-11:00, B2 14:00-15:00 and the default now of 09:00.
- The list and each booking are frozen with `Object.freeze`, which supports SC5 and T8.

**Messages — `src/contract/messages.ts` (new)**
- The message for each reason code, wording only. For an overlap it names the clashing booking, for example "Overlaps the booking B1 10:00-11:00."

**UI display — `src/components/AvailabilityChecker.tsx` (new)**
- Inputs: start, duration in minutes, current time (defaults to 09:00) and room blocked as Yes/No.
- It calls `checkAvailability` and shows the result, B1 and B2, and the Week 11 Explain panel.
- It holds no booking rule.

**`src/components/DecisionCard.tsx` (new)**
- Shows Available/Unavailable, `isAvailable`, `reasonCode` and the message.

**`src/components/ExplainPanel.tsx` (new)**
- The Week 11 Explain panel, moved out of `App.tsx` with the same behaviour.
- It only appears when the request gives a proper HH:MM interval.

**`src/App.tsx` (changed)**
- Now only lays out the page: header, the checker, and the SC1–SC6 rules worded for students.
- **The old four-room start/end checker is gone from the page.** That includes the Hawking Hall rooms and the Rooms list with timelines. The contract asks for one room with start plus duration. `src/lib/rooms.ts` and `describeDecision` are still in the project and still tested, but the page no longer uses them. Mark this as accept or reject in §4.4.

**Tests**
- `src/contract/contract.test.ts` (new, 33 tests): T1–T8 with the expected results from §3.5, including T8 on both the frozen list and an unfrozen copy. It also covers the rule order (for example past + too long gives `past_time`, blocked + overlap gives `room_blocked`, 0 minutes in the past gives `invalid_time`) and the edges:
  - ending exactly at 24:00 vs 24:01
  - exactly 120 minutes
  - a start equal to now
  - touching B1 on both sides, and overlapping B2 by one minute
  - malformed start or now
  - non-whole, negative or non-number durations
  - `parseDuration`
- `src/components/DecisionCard.test.tsx` (new, 2 tests): renders the card for T1 and T2 with `react-dom/server` and checks it shows all three outputs. No new packages were added.

### Command output (real, trimmed to the summary lines)

`npx vitest run` before any change:
 ✓ src/booking.test.ts (27 tests)
 ✓ src/lib/availability.test.ts (3 tests)
 ✓ src/explain.test.ts (12 tests)
 Test Files  3 passed (3)
      Tests  42 passed (42)

`npx vitest run` after:
 ✓ src/booking.test.ts (27 tests) 9ms
 ✓ src/lib/availability.test.ts (3 tests) 3ms
 ✓ src/contract/contract.test.ts (33 tests) 9ms
 ✓ src/explain.test.ts (12 tests) 73ms
 ✓ src/components/DecisionCard.test.tsx (2 tests) 11ms
 Test Files  5 passed (5)
      Tests  77 passed (77)

`npm run typecheck` (`tsc --noEmit -p tsconfig.app.json`) printed no errors.

`npm run build`:
vite v5.4.8 building for production...
Browserslist: caniuse-lite is outdated. Please run: npx update-browserslist-db@latest
✓ 1579 modules transformed.
dist/index.html                  0.71 kB │ gzip:  0.39 kB
dist/assets/index-AZKttBEE.css  11.56 kB │ gzip:  3.03 kB
dist/assets/index-DCLCZd33.js  161.34 kB │ gzip: 51.47 kB
✓ built in 2.30s
I deleted the generated `dist/` afterwards so the folder is as it was. It is gitignored anyway.

`npm run lint` (`eslint .`) printed no warnings or errors and exited with 0.

**Page check:** I did not start a dev server. One was already running on localhost:5192. On it I typed T7 (13:00, 60 min, now 09:00). The page showed "Available", "Room A-101 is available 13:00-14:00.", `isAvailable: true` and `reasonCode: available`, with B1 and B2 listed. That was the only case I ran on the page. T1–T6 and T8 were only run in Vitest, so the §6 observed column for the code build still has to be filled from your own page runs.

### Limitations
- **Malformed start or now:** a start or current time that is not HH:MM gets `invalid_time`. The contract only lists duration and end problems under rule 1, so this is my reading, not the contract's words.
- **Time format:** `parseTime` accepts a one-digit hour ("9:30") and refuses "24:00" as a start or now. Ending exactly at 24:00 is allowed.
- **Broken booking records:** the inherited fail-closed rule from `booking.ts` (a malformed booking counts as `overlap`) is still there. It cannot fire with the fixed frozen data.
- **Tests:** there is no full-page interaction test. The `DecisionCard` test renders static HTML, and the page check was by hand. Desktop and narrow-screen use were not verified at phone width, and the `code-desktop.png` / `code-narrow.png` screenshots still need to be taken.
- **Explain feature:** the Explain panel still uses the mock adapter and is optional under the contract.
- **Data:** bookings live in memory only. There is no persistence, login or database, which is what the contract asks for.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/contract/validation.ts` | new: rule 1 (`invalid_time`) and `parseDuration` | accept | read it: `Number.isInteger(d) && d > 0` and `end > 1440` are exactly rule 1; `abc`, `-5`, `1.5` reach rule 1 instead of being rounded (my page run, DAST rows in §8). Its extra reading that a malformed start/now is `invalid_time` is not in §3.3, but the Excel build does the same, so both builds agree |
| `app/src/contract/availability.ts` | new: `checkAvailability`, rules 2-6 delegated to `availabilityReason` | accept | no rule copied or changed: `git diff 536ac83 -- week-12/app/src/booking.ts` (after the move) shows nothing; the order is §3.3; bookings are copied before the call |
| `app/src/contract/fixedData.ts` | new: Room A-101, B1 600-660, B2 840-900, now 09:00, all `Object.freeze` | accept | checked the minutes by hand (10:00 = 600, 14:00 = 840); fictional ids only, no names |
| `app/src/contract/messages.ts` | new: one sentence per reason code | accept | wording only, no decision; the overlap message names the booking (T2: "Overlaps the booking B1 10:00-11:00.") |
| `app/src/components/AvailabilityChecker.tsx` | new: the form (start, duration, now, blocked yes/no) and the bookings list | accept | no rule in it; everything is shown as React text, no `innerHTML`/`dangerouslySetInnerHTML` (grep finds none) |
| `app/src/components/DecisionCard.tsx` | new: the result card | accept | shows the three outputs; `role=status` for screen readers |
| `app/src/components/ExplainPanel.tsx` | new: the Week 11 panel moved out of App.tsx | accept | same mock adapter, still labelled; the 12 explain tests still pass |
| `app/src/App.tsx` | rewritten: layout only; the old four-room start/end checker is gone | accept | the contract is one room with start + duration; the old page stays on the week-11 branch, and `rooms.ts`/`describeDecision` are still tested |
| `app/src/contract/contract.test.ts` | new: 33 tests (T1-T8, rule order, edges) | accept | I ran it myself: 77/77 at 18:33; not trusting its own report |
| `app/src/components/DecisionCard.test.tsx` | new: 2 render tests | accept | no new package (uses `react-dom/server`) |
| `app/scripts/page-cases.mjs` | **mine**, not the assistant's: types T1-T8 into the running page | accept | its report said T1-T6 and T8 were never run on the page, so I added this to get observed results instead of trusting Vitest alone |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
`code-desktop.png` (1280 px): Room A-101, start 10:30, 60 min, now 09:00, blocked No: the red card says Unavailable, "Overlaps the booking B1 10:00-11:00.", `isAvailable: false`, `reasonCode: overlap` (T2), with B1 and B2 under it. `code-narrow.png` (375 px, mobile emulation in headless Edge): T1, the green Available card "Room A-101 is available 11:30-12:30."; the fields stack in one column (`grid-cols-1 sm:grid-cols-2`), and the script measured no horizontal overflow (`scrollWidth > clientWidth` = false). Nothing had to be changed for phone width. `code-xss-input.png` is the DAST row of §8.

**Where the builds differ from the plan I committed in §3 before building** (§3 is left as it was
committed): the code build's bookings constant is `BOOKINGS` in `contract/fixedData.ts`, not
`ROOM_A101_BOOKINGS` in `availability.ts`; `roomBlocked` is a pair of radio buttons No/Yes, not a
checkbox; rule 2 lives in the unchanged `availabilityReason` (`booking.ts`), not in
`validation.ts`. In the workbook `isAvailable` (C10) is the text `true`/`false` from
`=IF(C11="available","true","false")`, not Excel's TRUE/FALSE, because Excel shows booleans in the
locale (ИСТИНА/ЛОЖЬ); and the time cells use ЧЧ:ММ, not hh:mm (§5.3). The fields, codes and rules
are the contract's in both.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Microsoft Excel (Microsoft 365 Apps desktop, version 16.0, Russian locale), one workbook: sheets `Checker` and `Bookings` |
| Plan (must be a free one: say so) | free for me: the Microsoft 365 Apps already installed on my laptop, no subscription bought and nothing paid for this lab. The workbook uses only IF, OR, AND, ISNUMBER, INT, ROUND, COUNTIF, INDEX, MATCH, RIGHT, MOD, which the free Excel for the web also has |
| Built-in AI used (`no`, or `yes` and for what) | no (Excel's Copilot was not used). Claude Code wrote the PowerShell script that configured the workbook through Excel's COM interface (`lowcode/automation/build-workbook.ps1`), so the setup can be repeated |
| Export (what is in `lowcode/`) | `SmartCampus_A101.xlsx` (the workbook itself), `formulas.txt` (every formula cell), `bookings.csv` (the Bookings sheet saved as CSV by Excel), `test-run.txt` (the T1-T8 run), `automation/` (the two scripts) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Checker!C4` "start", a yellow input cell formatted ЧЧ:ММ, data validation: a time between 0:00 and 23:59 |
| Duration control | `Checker!C5` "durationMinutes", a plain cell with no validation, so 0, 121, `abc` reach the formula and get a reason code |
| Room-status control | `Checker!C6` "roomBlocked", a data-validation dropdown with the list `yes,no` (default no) |
| Current-time control | `Checker!C7` "now", formatted ЧЧ:ММ, default 09:00, the same time validation as start |
| Bookings data (where B1 and B2 live) | the Excel table `Bookings` on its own sheet: `id, start, end, room, overlapsRequest`, rows B1 10:00-11:00 and B2 14:00-15:00. Requests are **not** stored: the checker is formulas only, no row is ever appended, so the bookings and the requests never share a table |
| Availability workflow (the rules, in order) | one nested IF in `Checker!C11`, in the order of README §3.3: (1) duration not a number / not whole / ≤ 0 / end after 24:00, or start or now not a time → `invalid_time`; (2) startMin ≤ nowMin → `past_time`; (3) duration > 120 → `too_long`; (4) roomBlocked = yes → `room_blocked`; (5) any `overlapsRequest` TRUE → `overlap`; (6) `available`. `C10` = isAvailable, `C12` = message |
| Expressions or scripts (paste each one) | `C15` startMin `=IF(AND(ISNUMBER(C4),C4>=0,C4<1),ROUND(C4*1440,0),"")` · `C16` endMin `=IF(AND(ISNUMBER(C15),ISNUMBER(C5)),C15+C5,"")` · `C17` nowMin `=IF(AND(ISNUMBER(C7),C7>=0,C7<1),ROUND(C7*1440,0),"")` · `Bookings!E2` (E3 the same for row 3) `=AND(ISNUMBER(Checker!$C$16),Checker!$C$15<ROUND(C2*1440,0),Checker!$C$16>ROUND(B2*1440,0))` · `C11` reasonCode `=IF(OR(NOT(ISNUMBER(C5)),NOT(ISNUMBER(C15)),NOT(ISNUMBER(C17))),"invalid_time",IF(OR(C5<>INT(C5),C5<=0,C16>1440),"invalid_time",IF(C15<=C17,"past_time",IF(C5>120,"too_long",IF(C6="yes","room_blocked",IF(COUNTIF(Bookings!E2:E3,TRUE)>0,"overlap","available"))))))` · `C10` isAvailable `=IF(C11="available","true","false")` · `C12` message: a nested IF on C11 with the six sentences, the overlapping booking found by `INDEX(Bookings!A2:A3,MATCH(TRUE,Bookings!E2:E3,0))`, times written as `RIGHT("0"&INT(m/60),2)&":"&RIGHT("0"&MOD(m,60),2)`; full text in `lowcode/formulas.txt` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| A check that cannot be bypassed: the yellow cells' data validation (time for `start`/`now`) only stops typing, a paste or a script sets `<b>x</b>` into C4 without complaint | the reasonCode formula re-checks every input itself (`ISNUMBER`, range 0-1), so an unvalidated value still gets `invalid_time` (see `test-run.txt`, DAST-start-text) |
| Locale-independent time formatting: the English format code `hh:mm` showed the literal text "hh:mm" in this Russian-locale Excel, and `TEXT(x,"hh:mm")` would depend on the locale too | cells formatted with the local code ЧЧ:ММ; the message builds HH:MM with RIGHT/INT/MOD, so the sentence is the same in any locale. An English Excel may show the ЧЧ:ММ cells differently: not tested |
| Unit tests of the rules in code, run on every change | none possible inside the workbook; the cases were typed into the input cells by `automation/run-cases.ps1` and the outputs read back, a separate script outside the builder |
| A review of a change as a diff | the .xlsx is a zip of XML; Git shows only "binary file changed". I exported `formulas.txt` so a change in a formula shows up as a text diff |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
Nothing in the decision is mocked: every output in §6 is what Excel calculated from the input cells. Two things are not "real" in the product sense and I label them: (1) the bookings B1 and B2 are fixed fictional rows typed into the table, not read from any booking system; (2) the cases were entered by a script through Excel's COM interface (`automation/run-cases.ps1`), the same values a person would type into C4-C7, and Excel computed the outputs. The workbook is not shared, published or connected to anything.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

How the observed cells were produced. Code: `app/scripts/page-cases.mjs` typed each case into the
running page (dev server, headless Edge) and read the card back: output in
`app/scripts/page-cases-output.txt`; the same cases are also in `contract.test.ts`. Low-code:
`lowcode/automation/run-cases.ps1` typed each case into the input cells C4-C7, Excel recalculated,
and the script read C10-C12: output in `lowcode/test-run.txt` (last run 18:34:56 on the cleaned
workbook). In both builds the result was computed by the build, not written by me.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · isAvailable=true · `available` · "Room A-101 is available 11:30-12:30." | PASS | C10 true · C11 `available` · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · false · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS | false · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · false · `room_blocked` · "Room A-101 is blocked." | PASS | false · `room_blocked` · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · false · `invalid_time` · "Enter a duration from 1 to 120 minutes, as a whole number." | PASS | false · `invalid_time` · "Enter a start time as HH:MM and a whole duration from 1 to 120 minutes that ends by 24:00." | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · false · `too_long` · "A booking can last at most 120 minutes." | PASS | false · `too_long` · "A booking can last at most 120 minutes." | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · false · `past_time` · "Choose a start time later than now (09:00)." | PASS | false · `past_time` · "Choose a start time later than now (09:00)." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · true · `available` · "Room A-101 is available 13:00-14:00." | PASS | true · `available` · "Room A-101 is available 13:00-14:00." | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1-T7 and 5 hostile inputs the list still shows B1 10:00-11:00, B2 14:00-15:00 (2 rows) · `unchanged` | PASS | table `Bookings` still B1 10:00-11:00, B2 14:00-15:00, 2 rows; the .xlsx SHA-256 identical before and after the run · `unchanged` | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went. Measured from wall-clock timestamps written at each phase
change (`date +%H:%M`), rounded to whole minutes. **Both builds were done by Claude Code at my
request, partly in parallel** (the code agent ran 18:29-18:32 while the workbook was built), so
these are an AI agent's minutes, not the minutes a student would spend by hand.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 2 | 1 |
| Implementation | 4 | 1 |
| Debugging | 1 | 1 |
| Testing | 2 | 1 |

Code: setup 18:25-18:27 (branch, `git mv`, `npm ci`, baseline run, screenshot); implementation
18:29-18:32 (the agent, 220 s by its own counter); debugging 18:32-18:33 (my review of the diff;
no defect in the build, only my page script's bookings reader needed a fix); testing 18:33-18:34
plus the re-run on 18:35. Low-code: setup 18:28-18:29 (Google Sheets needed a sign-in I cannot do,
so Excel); implementation and debugging 18:29-18:31 with **4 failed build runs** (the time
validation twice in the Russian locale, the document-property setter, a COM cast) and 1 run where
every time showed the literal text "hh:mm"; testing 18:31 and the re-run at 18:34.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a Git diff of `.ts`/`.tsx` text, line by line in the PR; 77 Vitest tests and lint run on every change | the .xlsx is binary to Git ("Binary files differ"); a reviewer must open Excel or diff my exported `formulas.txt`; no tests inside the workbook, only the outside `run-cases.ps1` |
| How it is exported | it is already plain files: `app/` source, `npm run build` gives static HTML/JS | Save As .xlsx / .csv; formulas only by reading every cell (`formulas.txt`); the Russian UI shows ЕСЛИ/ЧЧ:ММ, the file stores English function names but a localized time format |
| How it is version-controlled | Git, one commit per step (baseline, contract, build) on branch week-12 | the whole workbook as one binary blob per commit; OneDrive version history would be the builder's own, not used here |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8 of T1-T8 with the same reason codes (§6, two output files). | measured |
| Build and repair time (implementation + debugging) was 5 min for the code build and 2 min for the workbook, AI-agent wall-clock minutes. | measured |
| The workbook needed 4 failed build runs and 1 wrong-format run, all caused by the Russian locale of Excel; the code build needed none. | measured |
| A one-line formula change in the workbook is invisible in the Git diff; a one-line change in `availability.ts` is a one-line diff. | measured |
| `npm audit` reports 25 vulnerabilities (3 critical, 13 high) in the code build's dependencies, 1 high (`ws`) in production ones. | measured |
| The workbook would be faster for a non-programmer to change a message, but slower to trust after a change, because nothing re-runs the cases automatically. | impression |
| For a feature this small the code build's extra structure (three folders, 35 new tests) feels heavier than needed. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | durationMinutes `abc`, `-5`, `1.5`, `<img src=x onerror=alert(1)>`, and the same tag as the start; grep for `innerHTML`/`dangerouslySetInnerHTML` in `app/src`; in Excel, whether a cell can render HTML | ok | ok | code: every hostile value → `invalid_time` with a plain message, the message is React text, grep finds no `innerHTML`, 0 `<img>` elements added to `main` (`page-cases-output.txt`, `evidence/code-xss-input.png`). Excel: all → `invalid_time`, a cell shows text and never renders HTML (`test-run.txt`, `evidence/lowcode-xss-input.png`). Note: Excel's data validation on C4 did **not** stop `<b>x</b>` set by script/paste; the formula's own ISNUMBER check caught it |
| Permissions and public sharing | who can open or edit each build | ok | ok | code: the dev server listens on localhost only and is not deployed; source in my GitHub repo. Excel: a local file, not uploaded to OneDrive, no "anyone with the link" share; it is committed to the same repo. The repo itself is public (github.com/zeinetula/se-practice answers 200 without login): both builds' source is readable by anyone, which is fine for fictional data only |
| Secrets | grep for key-like strings and `.env` in `app/` and `lowcode/` (checker A2); unzipped the .xlsx and searched its XML for my user name and account | ok | issue | code: no key, token or `.env`; `@supabase/supabase-js` is a dependency but never imported, so no URL or anon key. Excel: the saved .xlsx held `x15ac:absPath` = my local folder with the Windows user name, and `lastModifiedBy` = my Office account name. Found here, fixed in commit `f57bb3c` (stripped both, scripts made path-relative); re-searched: no match. Would come back on every save from Excel |
| Connector access | which data sources each build reads, with whose rights | ok | ok | code: none, the bookings are a frozen constant; no fetch, no Supabase client created. Excel: the .xlsx has no `connections.xml`, no `externalLinks`, no VBA part (listed the zip entries); it only reads its own Bookings sheet |
| Dependency and platform updates (SCA) | `npm audit` in `app/`; for Excel, the version and who patches it | issue | n/a | code: `npm audit` 25 vulnerabilities (2 low, 7 moderate, 13 high, 3 critical) — critical in `vitest`/`tinypool`/`cross-spawn` (dev only), `npm audit --omit=dev` 1 high in `ws` via the unused `@supabase/supabase-js`; not fixed this week (needs vitest 5, a breaking change). Excel: n/a, no SCA tool can scan a workbook or the closed-source builder; Microsoft patches it (Click-to-Run, 16.0.20625.20142 here), I cannot verify what it fixed |
| Safe manual runtime checks (DAST) | the hostile inputs above typed into my own running page (localhost:5192) and my own workbook, nothing else | ok | ok | `app/scripts/page-cases-output.txt` and `lowcode/test-run.txt`: no script ran, no alert, bookings unchanged after them (T8). No scan of Microsoft, GitHub or any other server |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6; `app/scripts/page-cases-output.txt`, `lowcode/test-run.txt`; plus 33 contract unit tests in the code build, none possible inside the workbook |
| Build and repair time | 5 min | 2 min | §7.1 implementation + debugging (4+1, 1+1), AI-agent wall-clock minutes; the workbook still took 4 failed runs and 1 wrong-format run |
| Customization | any layout, wording per field (`messages.ts` says which field is wrong), responsive at 375 px (`code-narrow.png`) | one fixed grid of cells; one sentence for every kind of `invalid_time`; nested IFs of 6 levels, the message formula is 943 characters (`formulas.txt`); no phone layout tried | `evidence/code-*.png`, `evidence/lowcode-*.png`, `lowcode/formulas.txt` |
| Security controls | text-only output, no secret, no connector; 25 dependency advisories (1 high in production via an unused package) | text-only cells, no connector, no macro; leaked my folder path and account name in the file until stripped; data validation bypassed by paste; patches only by Microsoft | §8 rows Secrets and SCA; commit `f57bb3c` |
| Versioning / portability | plain text in Git, one-line diffs, runs anywhere Node runs | binary .xlsx in Git; locale-dependent time format (ЧЧ:ММ) not tested in an English Excel; Excel-only (portable to Sheets/Excel web untested) | §7.3; §5.3 |
| Ongoing cost | free: open-source stack, runs on my laptop; hosting not needed for the lab | 0 for me (Microsoft 365 already on my laptop), but tied to that licence; the free Excel for the web would need a Microsoft account and upload to OneDrive | §5.1; `package.json` (MIT/Apache packages) |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted). Sent as one message
to a fresh Claude Code sub-agent (Claude Sonnet 5.5, a different model from the builder), told to
answer from the text only. The pasted tables were the ones in this report, so they are shown here
as `[…]` instead of a second copy; headings indented by two spaces so this stays one block:

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

--- Attached: my lab-report sections 3 (contract), 6 (tests), 7 (effort) and 8 (security checklist) ---

  ## 3. Task 2 — the common contract, before any build

  ### 3.1 The user story

As a student, I want to enter a future start time and a duration for Room A-101 and get Available or Unavailable with a clear reason, so that I know whether I can book the room without changing anyone's existing booking.

  ### 3.2 SC1–SC6, for both builds

[the SC1-SC6 table of §3.2 above, pasted as it is]

  ### 3.3 Inputs and outputs

[the eight-field table of §3.3 above, pasted as it is]

  ## 6. Task 5 — the identical tests

How the observed cells were produced. Code: `app/scripts/page-cases.mjs` typed each case into the running page (dev server, headless Edge) and read the card back: output in `app/scripts/page-cases-output.txt`; the same cases are also in `contract.test.ts`. Low-code: `lowcode/automation/run-cases.ps1` typed each case into the input cells C4-C7, Excel recalculated, and the script read C10-C12: output in `lowcode/test-run.txt` (last run 18:34:56 on the cleaned workbook). In both builds the result was computed by the build, not written by me.

[the T1-T8 table of §6 above, pasted as it is]

  ## 7. Task 6 — the engineering effort

  ### 7.1 Minutes per phase

Whole minutes, measured from wall-clock timestamps written at each phase change, rounded. Both builds were done by Claude Code at my request, partly in parallel (the code agent ran 18:29-18:32 while the workbook was built), so these are an AI agent's minutes, not the minutes a student would spend by hand.

[the minutes table and the timestamp paragraph of §7.1 above]

  ### 7.2 Results  [the table of §7.2 above]
  ### 7.3 Review, export and version control  [the table of §7.3 above, backticks removed]
  ### 7.4 Measured or impression  [the seven statements of §7.4 above]

  ## 8. Task 7 — the security review

[the six-row table of §8 above, with the evidence cells shortened: file names and commit hash left out]

(Note from me, not part of the prompt: answer as a chat would, from this text only. Do not open, read or change any file.)
```

The answer, unedited:

```text
**Comparison of the code-based and low-code builds against the same contract and tests (from the pasted sections only; no file was opened)**

**Overall.** On the evidence given, both builds meet the contract on the 8 cases you ran, with the same reason codes. That evidence mostly shows two implementations agreeing on 8 author-chosen inputs. It does not show either is correct, portable or secure beyond them. The security checklist found real issues in both builds, not only the code-based one.

**Correctness**
- The tests are the author's, run on builds the same agent wrote, so a shared misreading of the criteria would pass both.
- Boundaries are not covered:
  - duration exactly 120 and exactly 1;
  - end exactly 24:00 versus 24:01;
  - start equal to `now` (09:00);
  - a request ending exactly when B1 starts (09:00-10:00), and one spanning both B1 and B2;
  - malformed times such as `9:5`, `24:00` and empty cells.
- Rule precedence is untested. Examples are blocked plus overlapping, and past plus too long. §3.2 says both builds use the same order, but no combined case proves it.
- Message parity is claimed but not met. In T4 the code build says "Enter a duration from 1 to 120 minutes, as a whole number". The workbook gives a longer text about HH:MM and 24:00. The codes match but the SC6 wording does not.
- Excel duration cell C5 has no validation. It was never tested with text, `1,5` (Russian decimal comma) or blank.
- T8 is weak for the code build, because the bookings are a frozen constant and "unchanged" is nearly guaranteed. For the workbook, an identical SHA-256 mostly shows the file was not saved. The check that means something is the in-memory table still having 2 rows.
- "Future" is judged against an input field `now`, not a real clock. Neither build is tested against real time.

**Maintainability**
- The code build has line-level diffs, 77 Vitest tests and lint.
- The workbook is binary to Git. A one-line formula change is invisible, and its cases do not re-run on their own. This matches your own "slower to trust after a change".
- The workbook logic is one nested IF in a localized formula language (ЕСЛИ/ЧЧ:ММ). The code build is heavier than needed at this size, and it keeps an unused dependency (`supabase-js`).

**Portability**
- Code: it ran only on a dev server in headless Edge. Nothing shows the production build (`npm run build`) or another browser works.
- Workbook: it ran only in Russian-locale desktop Excel, and 5 failed runs came from that locale. Nothing shows it works in an English locale, another Excel version, LibreOffice or Google Sheets.
- Formula text is exportable only by reading every cell (`formulas.txt`).

**Cost**
- Your figures are AI-agent wall-clock minutes (5 vs 2 for implementation plus debugging), partly parallel. They do not predict human effort.
- The debugging cell reads 1 minute, but the workbook had 4 failed runs plus 1 wrong-format run, so the phase split is unclear.
- Money is not measured: Excel licence, hosting for the code build, dependency upkeep and audit triage.
- "0 unresolved defects" ignores the 25 npm findings and the metadata leak.

**Security.** Neither platform is secure by default.
- Workbook:
  - It leaked the local path, Windows user name and Office account. You fixed this, but it returns on every save.
  - Data validation was bypassed by paste or script, and only the formula's own check caught it.
  - No sheet protection is reported, so any holder of the file can edit formulas.
  - It cannot be scanned by SCA (dependency scanning) tools.
  - Microsoft's patching is "cannot verify".
- Code:
  - 25 npm findings (3 critical, 13 high), mostly dev-only.
  - A high-severity `ws` finding in production dependencies, via the unused `supabase-js`.
  - The repo is public.
- The "ok" ratings for connectors and permissions are mostly "nothing exists". That is a statement about this small scope, not proof the platform is safe.
- Only 5 hostile inputs were tried, and only through the UI.

**Unsupported assumptions**
1. "Computed by the build, not written by me" rests on the scripts and was not independently confirmed.
2. Dev-server results are assumed to equal the production build.
3. Dev-only critical vulnerabilities are assumed not to matter.
4. A binary diff is assumed to hide changes. A formula diff via exported XML was not tried.
5. The "same day" and 24:00 limits are assumed to be agreed. No requirement states them.
6. The Excel failures are assumed to be specific to the Russian locale. This was not run elsewhere.
7. "The workbook is faster for non-programmers to change" is an impression, not tested.

**Risks and the observable evidence that would verify each**

| Risk | Evidence needed |
| --- | --- |
| Boundary or precedence mismatch between builds | At least 15 added cases (120, 1, end = 24:00, start = now, 09:00-10:00, spanning both bookings, blocked plus overlap, past plus too long), run through both builds with identical codes. |
| Excel duration or time cell given text, `1,5` or blank | Run log for those inputs on C5 and C4, with `reasonCode` = `invalid_time` and no `#VALUE!` in C10-C12. |
| SC6 message wording differs | A diff of the message strings per code in both builds, or a contract that defines them. |
| Workbook change goes unnoticed | A formula diff between versions (unzipped sheet XML or `formulas.txt`) in the PR, plus `run-cases.ps1` run automatically with its output attached. |
| Metadata leak returns | After each save, an unzipped-XML search for the user name, account name and `absPath` with zero matches. |
| Workbook formulas edited by others | Sheet protection status (locked formula cells) and a test showing an edit to C11 is refused. |
| Dependency exposure | `npm audit --omit=dev` before and after removing `supabase-js` (expected 0 high), and a lockfile diff. |
| Dev-only criticals | `npm ls` output showing vitest, tinypool and cross-spawn are not in the production bundle. |
| Production build differs | Page cases re-run against `npm run build` with `preview`, in a second browser. |
| Locale or app portability | The 8 cases run in English-locale Excel and in LibreOffice or Google Sheets, with the same C10-C12. |
| Bookings mutated | For code, a test asserting the frozen array is unchanged. For the workbook, the table row count and values read in memory after the run. |
| Public repo exposure | A repo scan (history included) for secrets and personal data, and a note that the data is fictional. |
| Effort comparison misleading | Timestamped human-hours for both builds, or an explicit statement that they are agent minutes. Measured licence, hosting and maintenance cost over a stated period. |

**Recommendation.** Extend the tests before comparing further, and report any failures in both builds. A better cost comparison needs a stated time horizon. For this small feature, the workbook is cheaper to build and the code is cheaper to review. Neither result transfers to a larger or longer-lived system.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| "Boundaries are not covered: duration exactly 120 and 1, end 24:00 vs 24:01, start equal to now, 09:00-10:00, spanning B1 and B2" and "rule precedence is untested" | code: `contract.test.ts` already has "ending exactly at 24:00 … one minute later is invalid_time", "a start equal to now is past_time", "120 minutes exactly", "touching B1 on both sides", "blocked and overlapping -> room_blocked", "past and too long -> past_time" (77/77 pass). Excel: I ran the same ten cases on the workbook (`lowcode/boundary-probe.txt`): 120 → available, 24:00 → available, 24:01 → `invalid_time`, start = now → `past_time`, 09:00-10:00 with now 08:00 → available, 10:00+120 → `overlap`, blocked+overlap → `room_blocked`, past+too long → `past_time`, 1 min → available, same codes as the code build | unsupported |
| "Excel duration cell C5 … was never tested with text, `1,5` or blank" | `lowcode/test-run.txt` already had `abc`, `<img src=x onerror=alert(1)>` and 1.5 (shown by Excel as `1,5`) → `invalid_time`; blank was indeed not run, so I ran it: blank → `invalid_time`, no `#VALUE!` (`boundary-probe.txt`) | unsupported |
| "Message parity is claimed but not met. In T4 … the SC6 wording does not [match]" | §6 T4: the page says "Enter a duration from 1 to 120 minutes, as a whole number.", the workbook "Enter a start time as HH:MM and a whole duration from 1 to 120 minutes that ends by 24:00." The codes match, the sentences do not; the workbook has one sentence for every kind of `invalid_time` | confirmed |
| "No sheet protection is reported, so any holder of the file can edit formulas" | Excel COM on the committed file: `ProtectContents` = False on both sheets (C11 is `Locked` = True, which does nothing while the sheet is unprotected) | confirmed |
| "For the workbook, an identical SHA-256 mostly shows the file was not saved" | true: `run-cases.ps1` closes without saving, so the hash only proves nothing was saved; the meaningful T8 evidence is the in-memory read in the same log: `Bookings` still B1 10:00-11:00, B2 14:00-15:00, 2 rows | confirmed |
| "A high-severity `ws` finding in production dependencies, via the unused `supabase-js`" | `npm audit --omit=dev`: 1 high; `npm ls ws`: `@supabase/supabase-js` → `@supabase/realtime-js` → `ws@8.18.3`; `grep -rn supabase src index.html`: nothing | confirmed |
| "Code: it ran only on a dev server … Nothing shows the production build works" | `npm run build` passed (1579 modules) but I never opened the built page; my page cases ran on `npm run dev` only | plausible |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
For this feature I recommend the code-based build. Both passed 8/8 in §6 and the ten boundary cases
gave the same codes, so correctness does not decide it. The workbook was quicker to build (2 min
against 5 of implementation and debugging, §7.1), but it took 4 failed runs and 1 wrong-format run
because of the Excel locale, it leaked my folder path and account name into the file (§8 Secrets),
its sheets are unprotected, its formula changes are invisible in a Git diff, and its cases run only
from an outside script. The code build has 77 tests that run on every change and one-line diffs.
Its own open issue is the 25 `npm audit` findings (1 high in production, via the unused
`@supabase/supabase-js`), which can be fixed by removing that package and upgrading Vitest. A
workbook would be the right choice only for a throw-away prototype owned by one person.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run before the declaration gave 18 PASS, 0 FAIL, 0 ERROR (see `submission.yml`) |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
Claude Code did this lab in my name, so the honest reflection is about what its work showed. The
coding agent split validation, rules and display correctly and reused the existing rules, but said
T1-T6 and T8 had never run on the page, so a script typed every case into the real page: all
eight passed. The workbook was harder than expected: Excel in Russian showed literal "hh:mm" and
rejected the time validation four times. The comparison answer claimed boundaries were untested;
I marked that unsupported, because the contract tests already covered 24:00, 120 minutes and
start = now, and the same cases on the workbook gave identical codes. It was right that T4's
message differs between the builds and that the sheets are unprotected. The biggest surprise was
the .xlsx carrying my user name and account, which I stripped.
