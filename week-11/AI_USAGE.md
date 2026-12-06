# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx`, `app/src/explain.test.ts` |
| Claude Code sub-agents, one fresh conversation per prompt | Claude Sonnet 5.5 (claude-sonnet-5-5) | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude Code, Explore sub-agent (no edit tools) | Claude Sonnet 5.5 (claude-sonnet-5-5) | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | the two fixes (Task 7) | `app/src/App.tsx` (V1), `app/src/lib/availability.ts` and `app/src/lib/availability.test.ts` (V2) |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->
The decisions in §4.2 were made in the same Claude Code session that wrote the code (the line-ending
problem in App.tsx and the package-lock.json churn were caught there by reading the diff).

**No API key, token or provider call is anywhere in `app/src/`:** yes (checker X4 and X5 pass; there is no `.env` and no server folder)

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes (an Explore sub-agent without Edit/Write tools; `git status --short week-11/app` was empty afterwards)
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes (each label comes from a run: the page in the browser, a throw-away Vitest probe, or grep; the reviewer's own word "confirmed" was not used, and V3's wrong reproduction is noted)

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
No other tool than Claude Code. At my request, Claude Opus 5.5 did the whole lab in my name: it ran
the commands and took the screenshots, and it drafted every section of lab-report.md, sections 9 and
10 included. It also wrote this file, the PR description and submission.yml.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes (runs on my computer with `NO_COLOR=1`, so there are no colour codes to remove)

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes
<!-- A timeout: a setTimeout raced against the adapter aborts the AbortController and rejects, the
     catch returns the fallback, finally clears the timer. A contradicting answer: validateOutput
     returns a reason, and the fallback is returned instead; isAvailable is copied from the input. -->

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The regular expressions in `app/src/explain.ts` (`countSentences`, `saysAvailable`, `saysUnavailable`
and the time check) were written by the assistant. I know what they are for from the tests (E9b,
E9c) and from V3, but I have not traced every case by hand.

Signed: Ayan Zeinetula
Date: 2026-11-29
