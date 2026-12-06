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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
