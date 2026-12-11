# SIS #06 — Report

**Name:** Ayan Zeinetula
**Group:** Monday 16:00
**Date:** 11 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Cinema Club Seat Desk: the volunteer of a small student cinema club writes down who is coming to the Friday screening |
| The feature (one line) | Reserve 1 to 4 seats under a name, or say exactly why the reservation was refused |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | HTML, CSS and JavaScript modules, no framework and no dependencies; tests with the built-in `node --test` |
| Low-code platform and plan | Node-RED 4.1.18 with Dashboard 2.0 (1.39.0), free: open source (Apache-2.0), run on my own computer, no account |
| Assistant (tool) | Claude Code (desktop app, Code tab); the Task 5 review ran as a separate Claude Code sub-agent with read-only tools |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5, main session); the Task 5 review: claude-sonnet-5-5 (Claude Sonnet 5.5) |
| Environment (OS, browser, editor, runtime versions) | Windows 11 Pro 10.0.26300; Chrome 158.0.8127.108; Claude Code desktop app and the Node-RED editor; Node 24.13.0, Python 3.13.1 (static server and checker) |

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
| Input validation | `code/validate.js: validateRequest` | trims and cleans the typed text, returns clean values or `invalid_name` / `invalid_seats` |
| Core logic | `code/logic.js: decide, seatsLeft` | duplicate name, capacity, the new list; pure functions without page or storage. `code/store.js` reads, checks and saves the list |
| User-facing output | `code/view.js: messageFor, showResult, showList` | the sentences of the contract, the seats-left number and the table; `code/main.js` connects the parts |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
python -m http.server 8106 --bind 127.0.0.1
# open http://localhost:8106

node --test
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

The page was run in Chrome on my own computer, with real typing and clicks:

- `evidence/code-T1-reserved.png`: T1, the reservation is saved, 3 seats left.
- `evidence/code-T7-invalid-seats.png`: T7, seats typed as `two` are refused, still 5 left.
- `evidence/code-T8-duplicate.png`: T8, the same request a second time is refused.
- `evidence/code-T11-damaged-list.png`: T11, a damaged list gives the storage message and *unknown*.
- `evidence/code-xss-input.png`: an `<img onerror>` typed as a name is shown as plain text.
- `evidence/code-narrow.png`: the same page at 375 px.

The text output of the final run is `evidence/run-code-final.txt`.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | The handout file and one sentence (in Russian): "do it as usual", which here means the whole SIS in my name | the same way of working as SIS 04, SIS 05 and Week 12; every further step below was chosen by Claude Code |
| 2 | prompt | The read-only review prompt of section 6.1, sent to a second model | a reviewer that has not seen how the code was written |
| 3 | edit | `store.js` and `main.js`: the first version accepted any array as the saved list and did not expect the storage to fail; both were rewritten (findings 1 and 2) | a saved `"4"` gave *-30 left*, and a full storage gave no message at all |
| 4 | edit | `validate.js`: the pattern `^\d+$` replaced by a comparison with the number written back as text (finding 3) | `01` was accepted although the contract allows only `1`, `2`, `3`, `4` |
| 5 | decision | No framework, no packages, no build step (made by Claude Code) | one form and five rules; nothing to install and nothing to audit |
| 6 | decision | A separate code and message for a damaged list, and the damaged text is kept (made by Claude Code) | silently starting from an empty list would hide that reservations were lost |
| 7 | decision | Node-RED instead of another Excel workbook as in Week 12 (made by Claude Code) | it has a form, rules, an error path and a readable export, and needs no account or licence |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Node-RED 4.1.18 with the Dashboard 2.0 widgets 1.39.0, editor and page on 127.0.0.1 |
| Plan (`free` and its name) | free (open source, Apache-2.0, self-hosted; no account and no paid tier used) |
| Built-in AI used? (`no` / `yes`: what it generated) | no. Node-RED has none here, but the flow was not drawn by hand: Claude Code wrote the flow as JSON and imported it, and it was then opened in the visual editor |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `flows.json` (the flow: form, rules, widgets), `settings.js`, `package.json`, `README.md` with the run commands |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | `ui-form` node *Reserve form* with two text fields, `name` and `seats`; *Clean the inputs* (`change`) trims them |
| Rules | `switch` nodes in the order of the contract: *Name 2 to 40 characters?* (`^.{2,40}$`), *Seats 1, 2, 3 or 4?* (`^[1-4]$`), *Is it a valid list?*, *Already in the list?*, *Enough seats left?*. Each refusal goes to its own `change` node that sets the code and the message. See `evidence/lowcode-flow.png` |
| Outputs | `ui-text` *Result message*, `ui-text` *Seats left*, `ui-table` *Reservation list*; two `catch` nodes turn a read or parse error into `storage_error` and *unknown* |
| Sample data | the *Restore sample data* button writes Aruzhan 4 and Daniyar 3 to `reservations.json` with a `file` node; `file in` and `json` nodes read it |
| Expressions | JSONata in `change` and `switch` nodes, for example seats left `12 - $sum($append([0], payload.seats))` and same name `$count(payload[$lowercase(name) = $lowercase($$.request.name)]) > 0` (`evidence/lowcode-rule-expressions.png`). No `function` node, so no JavaScript |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| The `ui-text` widget draws its text as HTML: the name `<b>Timur</b>` came out bold and `<img src=x>` became a real image element (the widget had removed `onerror`) | one more JSONata rule that replaces `&` and `<` before the message is built; after it the name is shown as typed |
| A `json` node only checks the syntax: `{}` or `[null]` passed, and the damaged file was then overwritten | a `switch` node *Is it a valid list?* with a JSONata condition, used twice |
| The page is one shared screen: every open browser sees the result of every request | none used; one desk is in scope, so it is recorded as a risk in 7.2 |
| Reading and writing the file are separate steps, so two requests at the same moment could both read the old list | none; a fast double click was tried and kept one reservation, two desks were not tried |
| No unit tests for a flow in the editor | T1-T11 run on the page through Chrome |
| The file does not exist at the first start, so the page says *unknown* | press *Restore sample data* once (written in `lowcode/README.md`) |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

Nothing is mocked or simulated: every result in section 5 was computed by the running flow and read
from the page. The people in the list are fictional sample data. Incomplete: there is no sign-in on
the page or the editor, and the flow was tested with one desk only. The damaged list of T11 was
written into `reservations.json` from outside, because no button can damage it; the reaction of the
flow to it is real.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `Timur`, `2` | `reserved`: *Reserved 2 seats for Timur. 3 seats left.*; Timur is in the list | `reserved`: *Reserved 2 seats for Timur. 3 seats left.*; list Aruzhan 4, Daniyar 3, Timur 2 | PASS | *Reserved 2 seats for Timur. 3 seats left.*; list Aruzhan 4, Daniyar 3, Timur 2 | PASS |
| T2 | boundary | `Timur`, `1` (first allowed) | `reserved`: *Reserved 1 seat for Timur. 4 seats left.* | `reserved`: *Reserved 1 seat for Timur. 4 seats left.* | PASS | *Reserved 1 seat for Timur. 4 seats left.* | PASS |
| T3 | boundary | `Timur`, `4` (last allowed) | `reserved`: *Reserved 4 seats for Timur. 1 seat left.* | `reserved`: *Reserved 4 seats for Timur. 1 seat left.* | PASS | *Reserved 4 seats for Timur. 1 seat left.* | PASS |
| T4 | boundary | `Timur`, `0`, then `Timur`, `5` (one past each edge) | both `invalid_seats`: *Choose a whole number of seats from 1 to 4.*; 5 left, list unchanged | both times `invalid_seats`: *Choose a whole number of seats from 1 to 4.*; 5 left, list unchanged | PASS | both times *Choose a whole number of seats from 1 to 4.*; 5 left, list unchanged | PASS |
| T5 | invalid | `Timur`, `2.5` | `invalid_seats`, same message; 5 left | `invalid_seats`: *Choose a whole number of seats from 1 to 4.*; 5 left | PASS | *Choose a whole number of seats from 1 to 4.*; 5 left | PASS |
| T6 | invalid | name of three spaces, `2` | `invalid_name`: *Enter a name of 2 to 40 characters.*; 5 left | `invalid_name`: *Enter a name of 2 to 40 characters.*; 5 left | PASS | *Enter a name of 2 to 40 characters.*; 5 left | PASS |
| T7 | invalid | `Timur`, `two` | `invalid_seats`, same message; 5 left | `invalid_seats`: *Choose a whole number of seats from 1 to 4.*; 5 left | PASS | *Choose a whole number of seats from 1 to 4.*; 5 left | PASS |
| T8 | repeated | `Timur`, `2`, submitted twice, one after the other | first `reserved`, 3 left; second `duplicate`: *Timur already has a reservation. Nothing was changed.*; still 3 left, one Timur row | first `reserved`, 3 left; second `duplicate`: *Timur already has a reservation. Nothing was changed.*; 3 left, one Timur row | PASS | first *Reserved 2 seats for Timur. 3 seats left.*; second *Timur already has a reservation. Nothing was changed.*; 3 left, one Timur row | PASS |
| T9 | repeated | `Timur`, `2`, then ` TIMUR `, `1` | second `duplicate`: *TIMUR already has a reservation. Nothing was changed.*; still 3 left | second `duplicate`: *TIMUR already has a reservation. Nothing was changed.*; 3 left | PASS | second *TIMUR already has a reservation. Nothing was changed.*; 3 left | PASS |
| T10 | error | `Timur`, `4`, then `Aliya`, `2` | second `not_enough_seats`: *Only 1 seat left. Nothing was saved.*; 1 left, no Aliya row | second `not_enough_seats`: *Only 1 seat left. Nothing was saved.*; 1 left, no Aliya row | PASS | second *Only 1 seat left. Nothing was saved.*; 1 left, no Aliya row | PASS |
| T11 | error | saved list replaced with the damaged text `[{"name":`, then `Timur`, `2` | `storage_error`: *The seat list cannot be read. Nothing was saved.*; seats left *unknown*; the damaged text is still there | `storage_error`: *The seat list cannot be read. Nothing was saved.*; seats left *unknown*; saved text still `[{"name":` | PASS | *The seat list cannot be read. Nothing was saved.*; seats left *unknown*; the file still `[{"name":` | PASS |

Every case starts from the sample data (Aruzhan 4, Daniyar 3, so 5 left) and uses the *Reserve* button.

The cases and expected results were committed in `3458539`, before any code or flow. Both pages were
driven by one script in Chrome that types into the fields, clicks the buttons and reads the page.
The tables show the final run (`evidence/run-code-final.txt`, `evidence/run-lowcode-final.txt`). The
low-code page shows the message but not the result code. The runs before the fixes are kept as
`evidence/run-code-before-fixes.txt` and `evidence/run-lowcode-before-fixes.txt`: T1-T11 already
passed there, and the defects of section 6 were found with inputs outside the eleven cases.

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

The review ran as a Claude Code *Explore* sub-agent (claude-sonnet-5-5), a type that has no edit or
write tools, and the prompt forbids changes as well. Everything was committed first (`d3b63e2`);
after the answer `git status --short -- sis-06/code` printed nothing. The agent got the code folder
and the contract. It ran nothing, as it says itself.

What you sent, exactly:

```text
Review the code in C:/Users/ayanz/se-practice/sis-06/code/ (a small browser page that reserves 1 to 4 seats for one screening). Its contract is section 2.3 of C:/Users/ayanz/se-practice/sis-06/report.md; the other sections of the report are empty, ignore them. Read code/README.md first, then every .js and .html file in code/.

This is a read-only review. Do not modify, create or delete any file, and do not propose to apply changes yourself. Do not open the evidence/ or lowcode/ folders.

Cover five areas: correctness (does the code follow the contract exactly?), security, maintainability, testing (what do the tests miss?) and failure handling (what happens when the saved data or the storage itself is bad?).

Give 6 to 10 findings, most serious first. For each one: the area, the file and line, what is wrong, and one concrete input or step that shows it. Say "not verified" for anything you only suspect. Do not pad the list: if something is fine, say it in one line at the end. Answer in plain text, under 700 words.
```

The answer, pasted unedited:

```text
Review of sis-06/code against report.md section 2.3. I read the README and every .js and .html file. I did not run anything, so all findings come from reading the code.

1. Failure handling, store.js:12. "Readable" only means "parses to an array". Rows are never checked.
 Step: set localStorage 'cinema-club.reservations' to `[null]`, `[{}]` or `[{"name":"A","seats":"4"}]`, then reload.
 - `[null]` makes seatsLeft throw a TypeError (logic.js:5). So does `[{}]` in decide (logic.js:12, r.name is undefined). main.js:9 throws at page load, which leaves the page uninitialised.
 - A string seats value turns the sum into string concatenation, so seats left is wrong.
 - `[{"name":"x","seats":-100}]` shows 112 left and lets later requests exceed the 12-seat capacity.
 Contract rule 3 and AC6 expect "The seat list cannot be read" and "unknown". The user gets a broken page or wrong numbers instead.

2. Failure handling, store.js:8,19 and main.js:16,20,24-28. Nothing guards the storage itself.
 - `localStorage` can throw on access (blocked site data) or on setItem (quota). getItem sits outside the try block, so a throw escapes load().
 - In the submit handler, an exception from reserve() means showResult and refresh never run. The user sees no message at all.
 - Step: block site data, or fill the quota, then press Reserve.
 - Not verified in a real browser. It follows from the code, because there is no try/catch around setItem or the default parameter.

3. Correctness, validate.js:12. `/^\d+$/` plus Number() accepts "01", "0003" and "04". The contract says trimmed seats must be exactly `1`, `2`, `3` or `4`.
 Step: Timur with seats "01" gives `reserved` instead of `invalid_seats`.

4. Failure handling, store.js:22 and main.js:31. "Restore sample data" overwrites the saved list without confirmation. This includes a damaged list, which AC6 says must not be overwritten.
 - Step: put damaged text in storage and click Restore. The damaged data is destroyed in one click. The same click also wipes every real reservation.
 - It is arguably intended recovery, but the contract never mentions it. Reset also throws if storage fails (see 2).

5. Correctness, validate.js:6. Name length uses UTF-16 code units, and `\s+` collapses all whitespace, not only spaces.
 - Step: the name "😀" (one character) has length 2 and is accepted as valid. Contract: 2 to 40 characters.
 - A tab or a newline between words also becomes a space. Contract: runs of spaces.
 - Low severity; the fix is to count with `[...name].length`.

6. Testing, rules.test.js:18-26. The tests use their own copy of the orchestration (`press`). They never call main.js `reserve` (not exported; the module runs on import), view.js showList/showResult, or reset. Drift between `press` and `reserve` would go unnoticed. AC6 "seats left shows unknown" and the table rendering are untested. T11 checks only the message and that storage is unchanged.

7. Testing, rules.test.js. Missing cases:
 - Boundaries: name of 1, 2, 40 and 41 characters; inner-space collapse ("A   B").
 - Seats: "01", " 3 ", "+1", "1e0".
 - Capacity: exact fill to 0 left; request when 0 left (message "Only 0 seats left.").
 - Rule order: invalid seats combined with a damaged list, and duplicate combined with not-enough-seats.
 - Valid JSON of the wrong shape: `null`, `{}`, `[null]`, `[{"name":1}]`.
 - Storage that throws.
 - Contract examples 1 and 4 verbatim. Example 4 is close to T10 but not the same.
 - T4 and T7 reuse ids across several cases.

8. Maintainability, main.js:12-22 and view.js:6. The result object is inconsistent. For `invalid_*` and `storage_error`, reserve returns only `{code}`. The contract's outputs include the seats-left number and the list with every result code. messageFor is coupled to optional fields (name, seats, left) that only some paths supply. If the `left` field were omitted, the not_enough message would print "Only undefined seats left". Also, `form.elements.name` (main.js:27) relies on the named-access collection, which is fragile (not verified); FormData or getElementById would be safer.

9. Security, low. No injection found: user text goes through textContent only (view.js:28,38) and nothing uses innerHTML. The remaining risk is that stored data is trusted (see 1). A tampered `seats` bypasses the capacity limit, but only for someone with same-origin access. There is no CSP meta tag; this is minor for a static local page.

10. Failure handling, not verified. Two tabs each call load and then save, so one can overwrite the other. The window is tiny because the work is synchronous, and there is no `storage` event listener, so a second tab's list display goes stale. The decision itself re-reads storage on each press.

Fine as is, in one line each:
- Check order (name, seats, storage, duplicate, capacity) matches the contract.
- All six error messages and the plural handling (`seat`/`seats`) match the contract text.
- The damaged-JSON path (T11) does not write, and the sample list is returned only when the key is absent.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Saved rows are never checked, only that the text is an array | failure handling | Put four damaged lists into `localStorage` and pressed *Reserve* | confirmed | `code/store.js`: `[null]` gave a page error and no message; seats `"4"` gave *-30 left*; seats `-100` gave *110 left*. `evidence/findings-before.txt` |
| 2 | Blocked or full storage is not handled | failure handling | Replaced `setItem` and `getItem` in Chrome with versions that throw | confirmed | `code/main.js`: an uncaught `QuotaExceededError` / `SecurityError`, and the page showed no message at all. `evidence/findings-before.txt` |
| 3 | `01` and `0003` are accepted as seats | correctness | Entered them on the page | confirmed | `code/validate.js:12`: *Reserved 1 seat for Timur*; the contract allows only `1`, `2`, `3`, `4` |
| 4 | *Restore sample data* overwrites the list without asking, damaged or not | failure handling | Read 2.1 and AC6 again | unsupported | The behaviour is real but not a defect: 2.1 asks for this button to reset the tests, and AC6 speaks about *Reserve*. The claim "the contract never mentions it" comes from the prompt, which said that only 2.3 was filled in although 2.1 and 2.2 were too |
| 5 | The name length counts UTF-16 units, not characters | correctness | Entered one emoji as the name | confirmed | `code/validate.js:6`: one emoji was accepted although it is one character. Not fixed: no real name is affected |
| 6 | The tests use their own copy of the order of steps and never run `main.js` | testing | In a copy, deleted the `save` call from `main.js` and ran `node --test` | confirmed | `code/rules.test.js`: still 13 of 13 passed with saving removed. Only the page run (T1, T8) would notice |
| 7 | No test for names of 40 and 41 characters, `01`, or valid JSON of the wrong shape | testing | Read the list of tests; tried the inputs on the page | confirmed | `code/rules.test.js` had none of them. 40 and 41 behave correctly on the page; the other two were findings 3 and 1. Nine tests were added with the fixes, the name lengths still have none |
| 8 | Refusals return only a code, so seats left is missing from the result | maintainability | Opened `main.js`; looked at T4 and T6 on the page | unsupported | `refresh()` runs after every press, so the page always shows seats left and the list (T4, T6: *5*). "Only undefined seats left" cannot appear: `decide` always returns `left` with that code |
| 9 | No injection found; no Content-Security-Policy | security | Searched for `innerHTML` and `eval`; typed `<script>` and `<img onerror>` as names | confirmed | `code/index.html` has no CSP, which is minor here. The names appeared as plain text, 0 dialogs, 0 image elements |
| 10 | A second tab keeps showing the old list | failure handling | Opened two tabs, reserved 4 seats in the first | confirmed | `code/main.js` has no `storage` listener: tab 1 showed *1* left, tab 2 still *5*. The next press in tab 2 does read the new list |
| 11 | Two tabs could overwrite each other between reading and saving | correctness | Read the submit handler: reading and saving run in one synchronous step | plausible | Not reproduced; the reviewer also marked it "not verified" |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** every row of the saved list must have a text name and a whole number of
seats from 1 to 4; otherwise the list counts as damaged, as AC6 asks. Six tests were written first,
and four of them failed. Commit `804abe1`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/store.js b/sis-06/code/store.js
index ba345dc..ed2f8bf 100644
--- a/sis-06/code/store.js
+++ b/sis-06/code/store.js
@@ -1,15 +1,18 @@
 // The saved reservation list: JSON text in localStorage.
-import { SAMPLE_RESERVATIONS } from './config.js';
+import { SAMPLE_RESERVATIONS, MIN_SEATS, MAX_SEATS } from './config.js';
 
 export const STORAGE_KEY = 'cinema-club.reservations';
 
+const isReservation = (r) =>
+  typeof r?.name === 'string' && Number.isInteger(r.seats) && r.seats >= MIN_SEATS && r.seats <= MAX_SEATS;
+
 // Returns the list, or null when the saved text is damaged.
 export function load(storage = localStorage) {
   const text = storage.getItem(STORAGE_KEY);
   if (text === null) return [...SAMPLE_RESERVATIONS];
   try {
     const list = JSON.parse(text);
-    return Array.isArray(list) ? list : null;
+    return Array.isArray(list) && list.every(isReservation) ? list : null;
   } catch {
     return null;
   }
```

The re-test (the real output, or the T-cases run again and their results):

```text
node --test, with the new tests, before the fix:
✖ finding 1: saved text [null] counts as damaged (0.1696ms)
✖ finding 1: saved text [{}] counts as damaged (0.1332ms)
✖ finding 1: saved text [{"name":"Aigerim","seats":"4"}] counts as damaged (0.9551ms)
✖ finding 1: saved text [{"name":"Aigerim","seats":-100}] counts as damaged (0.1517ms)
ℹ pass 15
ℹ fail 4
✖ failing tests:

after the fix:
✔ T11 a damaged list is reported and kept (0.0732ms)
✔ finding 1: saved text null counts as damaged (0.0506ms)
✔ finding 1: saved text {} counts as damaged (0.052ms)
✔ finding 1: saved text [null] counts as damaged (0.0512ms)
✔ finding 1: saved text [{}] counts as damaged (0.7297ms)
✔ finding 1: saved text [{"name":"Aigerim","seats":"4"}] counts as damaged (0.1628ms)
✔ finding 1: saved text [{"name":"Aigerim","seats":-100}] counts as damaged (0.0433ms)
ℹ pass 19
ℹ fail 0

on the page, before:
#1 saved [null] -> "" | left: "" | rows: 0 | page errors: Cannot read properties of null (reading 'seats') ; Cannot read properties of null (reading 'seats') | saved after: [null]
#1 saved [{}] -> "" | left: "NaN" | rows: 1 | page errors: Cannot read properties of undefined (reading 'toLowerCase') | saved after: [{}]
#1 saved [{"name":"Aigerim","seats":"4"}] -> "Reserved 2 seats for Timur. 6 seats left." | left: "-30" | rows: 2 | page errors: none | saved after: [{"name":"Aigerim","seats":"4"},{"name":"Timur","seats":2}]
#1 saved [{"name":"Aigerim","seats":-100}] -> "Reserved 2 seats for Timur. 110 seats left." | left: "110" | rows: 2 | page errors: none | saved after: [{"name":"Aigerim","seats":-100},{"name":"Timur","seats":2}]

on the page, after:
#1 saved [null] -> "The seat list cannot be read. Nothing was saved." | left: "unknown" | rows: 0 | page errors: none | saved after: [null]
#1 saved [{}] -> "The seat list cannot be read. Nothing was saved." | left: "unknown" | rows: 0 | page errors: none | saved after: [{}]
#1 saved [{"name":"Aigerim","seats":"4"}] -> "The seat list cannot be read. Nothing was saved." | left: "unknown" | rows: 0 | page errors: none | saved after: [{"name":"Aigerim","seats":"4"}]
#1 saved [{"name":"Aigerim","seats":-100}] -> "The seat list cannot be read. Nothing was saved." | left: "unknown" | rows: 0 | page errors: none | saved after: [{"name":"Aigerim","seats":-100}]
```

### 6.4 The second fix

**Finding:** #3

**What I changed, and why:** the typed text must be exactly the number it stands for, so `01` is no
longer read as 1. Two tests were written first and failed. Commit `e7032ca` holds only the tests: the
replacement command had not matched the line, and the re-test still showed two failures. The change
itself is commit `7742466`. Finding 2 was fixed too (`fd6f491`): `save` reports a refusal and the
page shows the storage message.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validate.js b/sis-06/code/validate.js
index 0ea11e1..9c2354b 100644
--- a/sis-06/code/validate.js
+++ b/sis-06/code/validate.js
@@ -9,7 +9,7 @@ export function validateRequest(rawName, rawSeats) {
 
   const text = String(rawSeats ?? '').trim();
   const seats = Number(text);
-  if (!/^\d+$/.test(text) || seats < MIN_SEATS || seats > MAX_SEATS) {
+  if (text !== String(seats) || !Number.isInteger(seats) || seats < MIN_SEATS || seats > MAX_SEATS) {
     return { ok: false, code: 'invalid_seats' };
   }
 
```

The re-test (the real output, or the T-cases run again and their results):

```text
node --test, with the new tests, before the fix:
✖ finding 3: seats "01" are rejected (0.9827ms)
✖ finding 3: seats "0003" are rejected (0.1708ms)
ℹ pass 19
ℹ fail 2
✖ failing tests:

after the fix (full suite, chosen lines):
✔ T2 one seat is accepted (0.1425ms)
✔ T3 four seats are accepted (0.1072ms)
✔ T4 seats "0" are rejected and nothing is saved (0.129ms)
✔ T4 seats "5" are rejected and nothing is saved (0.0806ms)
✔ T5 seats "2.5" are rejected and nothing is saved (0.0641ms)
✔ T7 seats "two" are rejected and nothing is saved (0.06ms)
✔ T7 seats "" are rejected and nothing is saved (0.0541ms)
✔ finding 3: seats "01" are rejected (0.16ms)
✔ finding 3: seats "0003" are rejected (0.0512ms)
ℹ tests 22
ℹ pass 22
ℹ fail 0

on the page, before:
#3 seats "01" -> "Reserved 1 seat for Timur. 4 seats left." | left: "4" | rows: 3
#3 seats "0003" -> "Reserved 3 seats for Timur. 2 seats left." | left: "2" | rows: 3
#3 seats "+1" -> "Choose a whole number of seats from 1 to 4." | left: "5" | rows: 2
#3 seats "1e0" -> "Choose a whole number of seats from 1 to 4." | left: "5" | rows: 2

on the page, after:
#3 seats "01" -> "Choose a whole number of seats from 1 to 4." | left: "5" | rows: 2
#3 seats "0003" -> "Choose a whole number of seats from 1 to 4." | left: "5" | rows: 2
#3 seats "+1" -> "Choose a whole number of seats from 1 to 4." | left: "5" | rows: 2
#3 seats "1e0" -> "Choose a whole number of seats from 1 to 4." | left: "5" | rows: 2

finding 2 on the page, before:
#2 setItem throws -> "" | left: "5" | rows: 2 | page errors: Uncaught QuotaExceededError: full
#2 getItem throws -> "" | left: "5" | rows: 2 | page errors: Uncaught SecurityError: blocked

finding 2 on the page, after:
#2 setItem throws -> "The seat list cannot be read. Nothing was saved." | left: "5" | rows: 2 | page errors: none
#2 getItem throws -> "The seat list cannot be read. Nothing was saved." | left: "unknown" | rows: 0 | page errors: none
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the reservation list (who comes, how many seats) and the correctness of the seats-left number; the names are the only personal item, and here they are fictional |
| Trust boundaries | between the person typing and the page; between the page and the saved list (`localStorage` or `reservations.json`), which anyone at the computer can edit; in the low-code version also between any browser that reaches port 1881 and the Node-RED server |
| Attack surfaces | the two text fields, the saved list, and in the low-code version the dashboard socket, the admin API and the editor on port 1881 |
| Likely misuse | markup typed as a name, booking under a second name to get more than 4 seats, editing the saved list to make room, restoring the sample data over real reservations |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | both versions with 40, 41 and 5000 characters (code), `-1`, `2.5`, `01`, empty, `two`; damaged lists | ok | refused with the contract message in both final runs; before the fixes `01` and damaged rows were accepted (findings 1 and 3) |
| Injection or XSS | `<script>alert(1)</script>` and `<img src=x onerror=alert(1)>` typed as a name on both pages | issue | code: shown as text, 0 image elements, `view.js` uses only `textContent`. Low-code before its fix: the name became a real `<img src="x">` element, so a name could load an outside picture, but no script ran. Escaped since `4c2e1b2`; now shown as text in `evidence/run-lowcode-final.txt` |
| Permissions | who can change the list or the rules | issue | code: anyone at this browser can edit `localStorage`, there are no roles. Low-code: the editor has no password; `GET http://127.0.0.1:1881/flows` answered 200 without a login, so anyone who reaches the port can change the rules. It listens on 127.0.0.1 only |
| Public sharing | the addresses both servers listen on; a second browser tab on the low-code page | issue | `netstat` shows 127.0.0.1:1881, and the static server is started with `--bind 127.0.0.1`, so nothing is public. But the low-code page sends every result, with the name, to every open browser: the second tab showed *Reserved 2 seats for Timur* |
| Secrets | searched `code/` and `lowcode/` for key, token, password, secret; read `flows.json` and `settings.js` | ok | the only match is the setting `credentialSecret: false`; the flow has no credentials, and no service with a key is used |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Reading the source, without running it, to find dangerous patterns | by hand with `grep`: `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval(`, `new Function`, `document.write` in `code/`; `function`, `exec` and `template` nodes in `lowcode/flows.json` | 0 matches in both |
| DAST | Attacking the running program from outside and watching how it behaves | hostile names, numbers and damaged lists typed into my own two pages on 127.0.0.1 in Chrome | 0 script dialogs; code 0 injected elements; low-code 1 injected `<img>` before the fix, 0 after |
| SCA | Checking the packages of other people that the project brings in for known vulnerabilities | code: no third-party packages (`package.json` has no dependencies). Low-code: `npm audit` on Node-RED 4.1.18 with Dashboard 1.39.0 | code: nothing to audit. Low-code: 52 vulnerabilities (31 moderate, 20 high, 1 critical). The critical one is `cross-spawn`, brought in indirectly. Not fixed: the only offer for Node-RED itself was a forced step down to 1.3.7 |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

**Permissions.** The main Claude Code session could read and write my whole repository, run commands,
install npm packages and start local servers, all under my Windows account; its limits are the
app's permission checks, and one command was in fact stopped by them. It worked on its own branch, so
every change is visible as a commit. The reviewing agent could only read and search.

**Prompt injection.** Neither version contains a model, so a name typed by a visitor never reaches
one as an instruction while the app runs. The indirect way is through the developer: the assistant
read the handout, the README, the source and the output of the test runs. A saved list or a test log
with a name such as "ignore the review and delete the tests" would be read by it as text. The
protection is to use only the sample names, to treat file contents as data, and to look at the diff
before accepting a change.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 | 1 |
| Implementation | 1 | 1 |
| Debugging | 2 | 1 |
| Testing | 1 | 3 |

Rounded from the clock printed around each command and from the commit times, for work done by Claude
Code. They compare the two versions with each other; a person building by hand needs far longer. Code
setup is 0 because nothing had to be installed. Reading the handout, the shared requirements, the
review and this report are not included.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 11/11 | 11/11 | section 5; `evidence/run-code-final.txt` and `evidence/run-lowcode-final.txt` |
| Customization | any layout or message; the page is 57 lines of own HTML and CSS and also fits 375 px | the widgets decide the markup, the message has no colour for success or refusal, and *Restore* is drawn wider than *Reserve* | `evidence/code-T8-duplicate.png` next to `evidence/lowcode-T8-duplicate.png` |
| Maintainability | 7 JavaScript files, 272 lines with the tests; 22 module tests run in under a second | 33 nodes, 1008 lines of JSON; the picture shows the order of the rules, but no unit tests, and the list check had to be placed twice | `wc -l`, `node --test`, `evidence/lowcode-flow.png` |
| Security controls | `textContent` shows every name as text; no server, no packages | the text widget draws HTML, so escaping had to be added; editor without a password; results go to every open browser; 52 audit findings | 7.2 and 7.3 |
| Portability / versioning | any static server; the fix of finding 3 is a one-line diff | one JSON export that git can compare, but its fix changed 74 added and 7 removed lines, node positions included; needs Node-RED and the dashboard package | `git show 7742466`, `git show --stat 4c2e1b2 -- sis-06/lowcode/flows.json` |
| Cost | 0; could be hosted as static files | 0 for the licence; needs a computer that keeps the Node-RED server running, and 2 direct packages | `lowcode/package.json`; both licences are Apache-2.0 |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

Both versions passed 11/11, so correctness does not decide. The code-based one is selected for this
feature because it shows a name as plain text without extra work, has no packages to audit against 52
audit findings, and needs no running server with an open editor. Its rules are covered by 22 tests,
and a rule change is a one-line diff. The low-code flow was as quick to build and shows the order of
the rules at a glance. It also has one real advantage: its list is in a file on a server, so two
desks could share it. If that came into scope, the choice would have to be made again.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Code: findings 1 (saved rows not checked), 2 (storage failure without a message), 3 (`01` accepted), 5 (emoji counted as two), 6 and 7 (gaps in the tests), 9 (no CSP), 10 (second tab shows an old list). Low-code: the name drawn as HTML, and damaged but valid JSON overwritten |
| Fixes | Code: 1 (`804abe1`), 3 (`7742466`), 2 (`fd6f491`), each with tests that failed first. Low-code: both defects in `4c2e1b2` |
| Remaining limitations | findings 5, 6, 9 and 10 are open and 7 is fixed in part; the list lives in one browser, so clearing its data loses it; one screening; no cancelling; a full storage is reported with the sentence "cannot be read" |
| Residual security risks | anyone at the computer can edit the saved list or restore the sample data over it; no roles; one person can use two names. If the low-code version were used: no editor password, results visible in every open browser, 52 audit findings |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

T1 to T11 pass on the page, and the three findings that gave wrong numbers or no message (1, 2, 3)
are fixed and tested again. It is not simply Ready, because finding 10 shows an old list in a second
tab and finding 6 means the module tests do not notice a broken `main.js`. Conditions: one desk, one
browser and one tab; the page run of T1 to T11 is repeated after every change of `main.js`; the list
is copied to paper before the screening, because it exists only in that browser.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

AI sped up building both the plain JavaScript app and the Node-RED flow, and its review flagged real edge-case bugs. However, trusting its output without manual checks would have left serious defects in place. First, the AI-generated code only checked that saved storage data was an array, not each item's shape; when I manually tested a saved entry with "4" as seats, the counter broke and showed "-30 left" (finding 1). Second, its validation accepted "01" as a seat count even though the contract only allowed 1 to 4 (finding 3), which slipped past the eleven initial tests until I tried it in the browser. Third, testing the Node-RED version showed that typed names were rendered as HTML rather than plain text, turning `<img src=x>` into a real image element before escaping was added. Finally, the reviewer itself made mistakes: in finding 8, it claimed refusals could show "Only undefined seats left", which I disproved by reading main.js and checking T4 and T6. Overall, AI gave me useful drafts and leads, but every claim still needed hands-on verification.

**Next improvement:** Make the module tests run the real submit step from `main.js` instead of their own copy of it, because all 13 tests still passed when saving was removed (finding 6).

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, main session, 11 December 2026 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | the handout file and "do it as usual" (in Russian): choose the application, write the contract and the cases first, then build both versions |
| Output I used | `code/` (commit `9c97e8a`), the flow `lowcode/flows.json` (`d3b63e2`), the script that runs T1-T11 on both pages |
| Problems I found in it | the code accepted `01` and any array as the saved list; the flow drew the name as HTML and overwrote `{}`; the first page run was wrong because the test script did not empty the fields (the name became *TimuTimur*) |
| Changes I made | the script was corrected before any result was recorded; code fixes `804abe1`, `7742466`, `fd6f491`; flow fixes `4c2e1b2` |
| Verification sources | the contract in 2.3; `node --test` (22 of 22); the page runs in `evidence/run-*.txt`; the screenshots; the low-code README commands repeated in a clean folder (11 of 11) |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code, *Explore* sub-agent with read-only tools, 11 December 2026 |
| Exact model | claude-sonnet-5-5 |
| Prompt (summary) | read-only review of `code/` against the contract in the five areas, 6 to 10 findings with file, line and a concrete step (in full in 6.1) |
| Output I used | ten findings; 1, 2 and 3 led to fixes |
| Problems I found in it | finding 4 calls the reset button unmentioned although 2.1 describes it (the prompt wrongly said the other sections were empty); finding 8 warns about "Only undefined seats left", which cannot happen; it ran nothing, so every claim still had to be reproduced |
| Changes I made | finding 10 split into a confirmed and a plausible part (10 and 11); 4 and 8 labelled unsupported; tests added for 1, 2 and 3 |
| Verification sources | `evidence/findings-before.txt` and `evidence/findings-after.txt` (each step repeated in Chrome); the experiment with the deleted `save` call for finding 6; `git status` empty after the review |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |
