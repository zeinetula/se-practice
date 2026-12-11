# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | |
| The feature (one line) | |
| Starting version (`new`, or the commit hash of the unchanged starting version) | |
| Code-based stack (language, framework) | |
| Low-code platform and plan | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Environment (OS, browser, editor, runtime versions) | |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

**User.** The volunteer at the desk of a small student cinema club. The club shows one film a week in
a room with 12 seats, and the volunteer writes down who is coming.

**Problem.** The list is kept in a chat, so the same person is written down twice, somebody asks for
more seats than are left, and nobody notices until the screening starts.

**Feature.** Reserve 1 to 4 seats for one screening. The volunteer types a name and a number of
seats and presses *Reserve*. The page either saves the reservation and shows how many seats are
left, or says exactly why it did not and changes nothing. The current list is always visible.

**In scope.** One screening, 12 seats, two sample reservations, validation of both fields, one
reservation per name, the capacity check, a clear message when the saved list cannot be read, and a
button that restores the sample data so that every test starts from the same state.

**Out of scope.** Several screenings, choosing a particular seat, cancelling or changing a
reservation, sign-in, payments, e-mail, and several desks working at the same moment. All names are
fictional, and no contact details are collected.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid name and 1 to 4 seats, when enough are left, shows *Reserved N seats for NAME. M seats left.*, adds one row to the list and lowers the seats-left number by N | normal | T1, T2, T3 |
| AC2 | A name shorter than 2 or longer than 40 characters shows *Enter a name of 2 to 40 characters.* and the list does not change | invalid input | T6 |
| AC3 | Seats that are not a whole number from 1 to 4 (0, 5, 2.5, text, empty) show *Choose a whole number of seats from 1 to 4.* and the list does not change | invalid input | T4, T5, T7 |
| AC4 | A second request under the same name, in any letter case, shows *NAME already has a reservation. Nothing was changed.* and the list does not change | normal | T8, T9 |
| AC5 | A request for more seats than are left shows *Only M seats left. Nothing was saved.* and the list does not change | failure | T10 |
| AC6 | When the saved list is damaged, *Reserve* shows *The seat list cannot be read. Nothing was saved.*, seats left shows *unknown*, and the damaged data is not overwritten | failure | T11 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text, 2 to 40 characters after outer spaces are trimmed and inner runs of spaces become one. `seats`: typed text that, trimmed, is exactly one of `1`, `2`, `3`, `4` |
| Outputs | a result code (`reserved`, `invalid_name`, `invalid_seats`, `storage_error`, `duplicate`, `not_enough_seats`), a message, the seats-left number, the reservation list |
| Rules | Checked in this order, the first that fails wins: 1 name valid; 2 seats valid; 3 saved list readable; 4 no reservation under the same name (letter case ignored); 5 seats <= seats left. Then save. Capacity 12; seats left = 12 - the sum of the list. Sample list: Aruzhan 4, Daniyar 3, so 5 are left |
| Error feedback | `invalid_name`: *Enter a name of 2 to 40 characters.* `invalid_seats`: *Choose a whole number of seats from 1 to 4.* `storage_error`: *The seat list cannot be read. Nothing was saved.* `duplicate`: *NAME already has a reservation. Nothing was changed.* `not_enough_seats`: *Only M seats left. Nothing was saved.* (*Only 1 seat left.* for one) |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | sample data; `Timur`, `2` | `reserved`: *Reserved 2 seats for Timur. 3 seats left.* |
| 2 | sample data; `Timur`, `5` | `invalid_seats`: *Choose a whole number of seats from 1 to 4.*; still 5 left |
| 3 | sample data; `aruzhan`, `1` | `duplicate`: *aruzhan already has a reservation. Nothing was changed.*; still 5 left |
| 4 | Timur has 4, so 1 is left; `Aliya`, `2` | `not_enough_seats`: *Only 1 seat left. Nothing was saved.* |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `Timur`, `2` | `reserved`: *Reserved 2 seats for Timur. 3 seats left.*; Timur is in the list | | | | |
| T2 | boundary | `Timur`, `1` (first allowed) | `reserved`: *Reserved 1 seat for Timur. 4 seats left.* | | | | |
| T3 | boundary | `Timur`, `4` (last allowed) | `reserved`: *Reserved 4 seats for Timur. 1 seat left.* | | | | |
| T4 | boundary | `Timur`, `0`, then `Timur`, `5` (one past each edge) | both `invalid_seats`: *Choose a whole number of seats from 1 to 4.*; 5 left, list unchanged | | | | |
| T5 | invalid | `Timur`, `2.5` | `invalid_seats`, same message; 5 left | | | | |
| T6 | invalid | name of three spaces, `2` | `invalid_name`: *Enter a name of 2 to 40 characters.*; 5 left | | | | |
| T7 | invalid | `Timur`, `two` | `invalid_seats`, same message; 5 left | | | | |
| T8 | repeated | `Timur`, `2`, submitted twice, one after the other | first `reserved`, 3 left; second `duplicate`: *Timur already has a reservation. Nothing was changed.*; still 3 left, one Timur row | | | | |
| T9 | repeated | `Timur`, `2`, then ` TIMUR `, `1` | second `duplicate`: *TIMUR already has a reservation. Nothing was changed.*; still 3 left | | | | |
| T10 | error | `Timur`, `4`, then `Aliya`, `2` | second `not_enough_seats`: *Only 1 seat left. Nothing was saved.*; 1 left, no Aliya row | | | | |
| T11 | error | saved list replaced with the damaged text `[{"name":`, then `Timur`, `2` | `storage_error`: *The seat list cannot be read. Nothing was saved.*; seats left *unknown*; the damaged text is still there | | | | |

Every case starts from the sample data (Aruzhan 4, Daniyar 3, so 5 left) and uses the *Reserve* button.

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
