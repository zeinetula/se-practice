# Week 13 — Lab report

**Name:** Ayan Zeinetula
**Group:** Monday 16:00
**Date:** 11 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | d43cebd |
| Stack (language, framework, test runner) | TypeScript, React 18 with Vite 5, Vitest 3.2.7 |
| Test command | `npm test` |
| My GitHub username | zeinetula |
| My reviewer's GitHub username (reviews my PR) | Hevilim |
| The classmate whose PR I review (GitHub username) | Hevilim |
| AI chat for Parts 7–8 (tool) | Claude Code (desktop app), the same session that wrote the change |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `node_modules/`, `dist/`, `dist-ssr/`, `coverage/`, logs, `*.local`, editor files |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:24:.env	week-13/app/.env
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/Users/ayanz/se-practice/week-13/app

 ✓ src/lib/availability.test.ts (3 tests) 2ms
 ✓ src/booking.test.ts (27 tests) 6ms
 ✓ src/explain.test.ts (12 tests) 61ms
 ✓ src/components/DecisionCard.test.tsx (2 tests) 9ms
 ✓ src/contract/contract.test.ts (33 tests) 9ms

 Test Files  5 passed (5)
      Tests  77 passed (77)
   Start at  22:26:22
   Duration  1.40s (transform 194ms, setup 0ms, collect 536ms, tests 87ms, environment 1ms, prepare 893ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #20 | #21 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | 11:30 with 121 minutes gives `too_long` and "A booking can last at most 120 minutes." It names the limit, but not what was entered or what to do | No test pins the whole 121-minute message: nothing fails if it loses the entered duration or what to do |
| Expected behaviour | The message names 120, the entered 121 and what to do. The reason code stays `too_long` | A test for 11:30 + 121 minutes (C3) that fails if the reason code or the message changes |
| Acceptance criteria | AC2: 121 is still `too_long`, 120 is still `available`. AC6: the message names 120, names 121 and says what to do. AC5: bookings still exactly B1 and B2 | AC6, C3: `too_long` and the message names 120 and 121. AC2, C2: 120 minutes is still `available`. The whole suite passes |
| Owner (assignee) | zeinetula | zeinetula |
| Labels | enhancement | enhancement |
| Status (board column or open / closed) | closed after the merge | closed after the merge |
| Linked to | #21, and PR #22 | Related to #20, and PR #22 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

The issue list of my repository with the labels visible (no project board): when it was taken, #20 and #21 were both open, labelled `enhancement` and assigned to me. The third one, #1, is an old issue from September that has nothing to do with this week.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | `week-13` at the baseline d43cebd |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 4d3f17b | Explain the 120-minute limit for long requests (#20) | #20 |
| 7af1dd9 | Add the C3 regression test for 121 minutes (#21) | #21 |
| 414603e | Pin the 120 and 24:00 boundaries after review (#21) | #21 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/contract/messages.ts` | The `too_long` sentence says the entered duration, the limit and what to do | #20 |
| `src/contract/contract.test.ts` | Five tests: C3 with 121 minutes, C3 with 300 minutes, C2 with 120 minutes, `messageFor` called directly, and 121 minutes at the end of the day | #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time`: Enter a duration from 1 to 120 minutes, as a whole number. | `invalid_time`: Enter a duration from 1 to 120 minutes, as a whole number. | PASS |
| C2 | 11:30, 120 min | `available` | `available`: Room A-101 is available 11:30-13:30. | `available`: Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | `too_long`: A booking can last at most 120 minutes. | `too_long`: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap`: Overlaps the booking B1 10:00-11:00. | `overlap`: Overlaps the booking B1 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked`: Room A-101 is blocked. | `room_blocked`: Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available`: Room A-101 is available 13:00-14:00. | `available`: Room A-101 is available 13:00-14:00. | PASS |
| C7 | after C1–C6, the bookings | `unchanged` | `unchanged`: B1 10:00-11:00, B2 14:00-15:00 | `unchanged`: B1 10:00-11:00, B2 14:00-15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`src/contract/contract.test.ts`, "C3: 121 minutes is too_long and says the limit". A second one, "C3: the message names the duration that was entered, not a fixed 121", uses 300 minutes. Both fail when the old message is put back; only the second fails when 121 is hard-coded. The output below is the final branch, 414603e, after the review; before the review it was 80 tests.

The test command and its **real** output on the branch:

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/Users/ayanz/se-practice/week-13/app

 ✓ src/booking.test.ts (27 tests) 9ms
 ✓ src/lib/availability.test.ts (3 tests) 4ms
 ✓ src/contract/contract.test.ts (38 tests) 10ms
 ✓ src/explain.test.ts (12 tests) 61ms
 ✓ src/components/DecisionCard.test.tsx (2 tests) 8ms

 Test Files  5 passed (5)
      Tests  82 passed (82)
   Start at  22:38:22
   Duration  1.09s (transform 241ms, setup 0ms, collect 523ms, tests 90ms, environment 1ms, prepare 682ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

The same page with 11:30, 121 minutes, now 09:00, not blocked. `before.png` is the baseline with the old sentence; `after.png` is the branch with the new one. Both show `reasonCode: too_long` and the bookings B1 and B2. C1–C7 were run on this page in headless Edge, by a script that typed the inputs and read the decision card.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/zeinetula/se-practice/pull/22 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Explain the 120-minute limit for a 121-minute request |
| Issues linked | #20, #21 |

The description as it stands on GitHub, pasted:

```text
## Problem
Issue #20, with its regression test in #21. For 11:30 and 121 minutes the page said only "A booking can last at most 120 minutes." It did not say what was entered or what to do, and no test pinned the message.

## Changed files
- `week-13/app/src/contract/messages.ts`: the `too_long` sentence now says the entered duration, the 120-minute limit and what to do (#20). Wording only: no rule, reason code or booking changes.
- `week-13/app/src/contract/contract.test.ts`: three tests, C3 with 121 minutes, C3 with 300 minutes (the duration is not hard-coded) and C2 with 120 minutes (#21).

## Test evidence
`npm test`: 5 test files, 80 tests passed (77 on the baseline, plus 3 new). With the old message put back, both C3 tests fail.

C1-C7 on the running page, baseline `d43cebd` and this branch. Every reason code is the same; only C3's message changes.

| Case | Input | Before | After |
| --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time |
| C2 | 11:30, 120 min | available | available |
| C3 | 11:30, 121 min | too_long | too_long, new message |
| C4 | 10:30, 60 min | overlap | overlap |
| C5 | 11:30, 60 min, blocked | room_blocked | room_blocked |
| C6 | 13:00, 60 min | available | available |
| C7 | bookings after C1-C6 | B1 and B2 | B1 and B2 |

Before:
![before](https://github.com/zeinetula/se-practice/blob/week-13/week-13/evidence/before.png?raw=true)

After:
![after](https://github.com/zeinetula/se-practice/blob/week-13/week-13/evidence/after.png?raw=true)

## Risks
- The duration is computed as end minus start, not read from the input. They are equal for every `too_long` request, because a duration that is not a whole number is already `invalid_time`.
- `messageFor` defaults start and end to 0, so a future `too_long` caller that leaves them out would show "0 minutes is too long". Today `checkAvailability` passes both.
- The Explain panel still words `too_long` in its own older way ("at most 120 minutes long"). It is out of scope here.
- This PR targets `week-13`, not the default branch, so #20 and #21 must be closed by hand after the merge.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Hevilim |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | The duration here is `end - start`, and your Risks section says `messageFor` defaults both to 0. If a future caller reaches `too_long` without them, the student would read "0 minutes is too long". Could you add a test that calls `messageFor` for `too_long` directly, or pass the entered duration explicitly instead of computing it? | Good point. I added a test that calls `messageFor` directly for `too_long` with a start and an end. I kept `end - start`: `checkAvailability` is the only caller today and always passes both, so the student cannot see "0 minutes". The test does not cover a future caller that leaves them out, so that stays in Risks. | yes, 414603e: the direct test |
| 2 | C2 only checks `reasonCode`. Could it also check `isAvailable` is true and the exact message "... is available 11:30-13:30", so the boundary at 120 is pinned the same way C3 is? A case like 23:30 + 121 (expected `invalid_time`, never a negative `too_long`) would also lock in the rule order the message relies on. | Agreed. C2 now also checks `isAvailable` and the exact message with 11:30-13:30. I added 23:30 + 121 as `invalid_time`, and 21:59 + 121, which ends exactly at 24:00, as `too_long`. | yes, 414603e: C2 and the two end-of-day cases |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->

The diff is focused: one message line and three tests, every C1-C7 reason code is unchanged, and the 300-minute test shows the duration is not hard-coded. My two comments are improvements, not blockers.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/Hevilim/se-practice/pull/22 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | Is "or split the booking" intended? A student could book 11:30-13:30 and then 13:30 for 1 minute, and each request passes AC2, so the message suggests a way around the 120-minute limit. "Choose 120 minutes or less" already says what to do. I would remove the last part, or explain in the PR why splitting is allowed. | No answer from Hevilim yet, at 22:46 on 11 December | Not known yet |
| 2 | The regression test only checks 121, so it does not prove that the message shows the entered duration. If I replace `${decision.end - decision.start}` with a hard-coded `121` in `availability.ts`, all 135 tests still pass, but a 300-minute request would say "121 minutes is too long". Could you add a second value, e.g. `check('11:30', '300')`, and expect the message to start with "300 minutes is too long"? | No answer from Hevilim yet, at 22:46 on 11 December | Not known yet |

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->

Approve: only the C3 message changes, the reason codes for C1-C6 match the expected ones, and all 135 tests pass. My two comments are not blocking, but please answer both before the merge. Also, this PR targets `week-13`, not the default branch, so "Closes #20 and #21" will not close the issues automatically. Please close them by hand after the merge. This review was prepared and posted with Claude Code (Claude Opus 5.5) at my request.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

[attached: week-13/evidence/fix.diff]
```

The answer, unedited:

```text
Read-only review of fix.diff (2 files, +22 -1). No file was changed.

SECURITY REVIEWER
1. messages.ts line 34, low. The sentence now includes `end - start`, a value that comes from what the user typed. If it could hold text, this would be an injection path. Evidence: the diff shows the interpolation, but not how start and end are validated. Check the parser and how the message is rendered.
No secrets, permissions or new dependencies in the diff.

PERFORMANCE REVIEWER
2. messages.ts line 27 (context, not changed by the diff), low. `span` is formatted on every call, also for `too_long`, which does not use it. Evidence: only the `available` case reads it. The change itself adds one subtraction, so there is no regression.

TEST REVIEWER
3. contract.test.ts line 109, low. The C2 test asserts only the reason code. Evidence: one expect on `reasonCode`. A broken `available` sentence for 120 minutes would pass it.
4. contract.test.ts line 102, medium. The new tests use only 11:30. There is no case for a long request that ends exactly at 24:00, where `too_long` and `invalid_time` meet. Evidence: the three new tests all start at 11:30.

The exact-string assertion in C3 (line 97) is strict: any rewording fails it. That is what issue #21 asks for.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The message now echoes a value that comes from the user, which could be an injection path | `src/contract/messages.ts` line 34 | low | unsupported | `parseDuration` turns anything that is not a plain number into NaN, and a probe with `<img src=x>` gave `invalid_time`, not the new message. Only an integer reaches line 34, and `DecisionCard` renders it as React text |
| performance | `span` is built on every call, also for `too_long`, which does not use it | `src/contract/messages.ts` line 27 | low | confirmed | Read lines 26-42: only the `available` case uses `span`. It was there before this change, and it is two short string formats, so it stays |
| tests | The C2 regression test checks only the reason code, not the sentence | `src/contract/contract.test.ts` line 109 | low | confirmed | Read the assertion: it compares `reasonCode` only. The T1 test pins the `available` sentence for 60 minutes, so the gap is small |
| tests | No test for a long request that ends exactly at 24:00, where `too_long` meets `invalid_time` | `src/contract/contract.test.ts` line 102 | medium | confirmed | Searched the test file: there is no such case. A probe showed the code is right: 21:59 + 121 gives `too_long`, 22:00 + 121 gives `invalid_time` |

The line numbers are those of 7af1dd9, the version that was reviewed. Both test findings were closed after the human review, in 414603e.

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files: week-13/app/src/contract/messages.ts, week-13/app/src/contract/availability.ts, week-13/app/src/contract/validation.ts, week-13/app/src/contract/contract.test.ts
Test command: npm test (in week-13/app)
```

The answer, unedited:

```text
Background-agent task: pin the 121-minute validation message

Goal. Add or tighten one regression test for a request at 11:30 lasting 121 minutes. It must assert the reason code too_long and a message that names the 120-minute limit and the entered 121 minutes.

Setup. Create an isolated branch from week-13, for example agent/121-minute-test. Use only the fictional data: Room A-101, B1 10:00-11:00, B2 14:00-15:00, current time 09:00.

Allowed. Inspect the repository. Edit week-13/app/src/contract/contract.test.ts, and messages.ts only if the test shows the message is wrong. Run npm ci and npm test in week-13/app.

Not allowed. Deploying, merging, pushing to week-13 or main, reading secrets or .env files, changing booking rules, reason codes, bookings or dependencies, weakening existing tests.

Stop when the tests pass, or after 30 minutes, or if the change needs a file outside the list. In that case report instead of widening the scope.

Return. The diff, the complete npm test output before and after, and a PR description with Problem, Changed files, Test evidence and Risks.

Approval. A human reviewer reads the PR and approves it before anyone merges. The agent does not approve or merge its own work.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #21: a regression test for 11:30 + 121 minutes (C3) that fails if the reason code `too_long` or the message changes |
| Allowed files | Edit only `week-13/app/src/contract/contract.test.ts`. Read anything in `week-13/app/` |
| Allowed commands | `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`, `git status`, `git diff`, `git add` and `git commit` on its own branch, and `git push` of that branch only |
| Runtime limit | 20 minutes, and at most 3 failed test runs; then stop and report |
| Sandbox | A fresh clone in a container, on the branch `agent/issue-21-c3-test` from `week-13`. Network only for the npm registry and this repository. Fictional data only: Room A-101, B1, B2 |
| Forbidden | Secrets, tokens and `.env` files; production access; any deployment; merging, or pushing to `week-13` or `main`; changes to booking rules, reason codes, bookings or dependencies; skipping or deleting a test |
| Must return | The branch, the diff, the full test logs (`npm test` before and after) and a pull request into `week-13` with Problem, Changed files, Test evidence and Risks |
| Human approval | zeinetula reads the diff, and Hevilim approves on GitHub before zeinetula merges. The agent never approves or merges |
| Rollback | Before the merge: close the PR and delete the branch. After it: `git revert -m 1` of the merge commit on `week-13`, then run `npm test` again |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #20 and #21 have behaviour and acceptance criteria; PR #22 names both |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff`: 2 files in `app/src/contract/`, +35 −1, no keys |
| Required tests pass and evidence is visible | yes | 82 of 82 tests pass on 414603e (5.2), C1–C7 7/7 with the same reason codes (5.1) |
| Reviewer questions are answered | yes | Both comments of Hevilim have an answer on PR #22 and a change in 414603e (7.1) |
| Human reviewer approves before merge | yes | Hevilim approved at 7af1dd9 before the merge. 414603e came after the approval: it adds only the tests Hevilim asked for, and was not approved again |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 551818a |
| Blocker and next step (if NO MERGE) | none, merged |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
$ git log --oneline --graph -n 12
*   551818a Merge pull request #22 from zeinetula/fix/duration-feedback
|\  
| * 414603e Pin the 120 and 24:00 boundaries after review (#21)
| * 7af1dd9 Add the C3 regression test for 121 minutes (#21)
| * 4d3f17b Explain the 120-minute limit for long requests (#20)
* | 7cdcca8 week-13: declaration (checker 18/3/0 at 27a7c68)
* | 27a7c68 week-13: reflection
* | d2d90a1 week-13: declaration (checker 17/4/0 at 22b9ac5)
* | 22b9ac5 week-13: worksheet, AI review, agent task, disclosure and evidence
* | 9c13e6c week-13: before and after screenshots, fix.diff
|/  
* d43cebd week-13: baseline with README and .gitignore
* 2fe5a01 Part 3
* 6adae3b Part 2
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #20, #21 |
| Branch | fix/duration-feedback |
| Commit IDs | 4d3f17b, 7af1dd9, 414603e, merge 551818a |
| Pull request | #22 |
| Reviewer | Hevilim (approved) |
| Test result | 82/82 tests, C1–C7 7/7 PASS |
| Final merge status | MERGED into `week-13` |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The run is clean. Still open: Hevilim has not answered the two comments in 7.2 yet |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

For issue #20 (case C3, 121 minutes), we changed only the too_long message: previously, the student saw "A booking can last at most 120 minutes." with neither the entered duration nor what to do, whereas now it states 121, the 120 limit, and asks to choose 120 minutes or less.

Checking showed that a test using only 121 minutes would pass even if 121 were hard-coded, so issue #21 added a 300-minute test to verify the duration calculation; the AI review also spotted a missing boundary case at 24:00.

On PR #22, Hevilim flagged that messageFor defaults to 0 ("0 minutes") and that C2 checked only reasonCode. After his approval, commit 414603e added a direct messageFor test, pinned C2's full output, and added 21:59 and 23:30 boundary tests.

Next time, I will invite my partner earlier and check the diff and AI findings myself before committing.
