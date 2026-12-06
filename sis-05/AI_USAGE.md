# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code, Explore sub-agent (read-only tools) | claude-sonnet-5-5 | read-only risk review (Task 4) | none — "do not modify files" (`git status` empty before and after) |
| Claude Code, main session (desktop app) | claude-opus-5-5 | the whole SIS in my name, at my request: baseline copy, commands, README and AGENTS.md, pattern experiment, verification of every finding, register, audit, both mitigations and their tests, report, this file, `submission.yml`, PR text | `project/README.md`, `project/AGENTS.md`, `project/package.json`, `project/package-lock.json`, `project/src/booking.ts`, `project/src/dependencies.test.ts`, `project/src/limits.test.ts`, `report.md`, `AI_USAGE.md`, `submission.yml` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no
<!-- Name anything you accepted without reading. -->
Each finding was opened or re-run (grep, npm ls, npm audit, probe tests) before it was labelled,
but by the Claude Code main session on my behalf, not by me by hand.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no
The diffs were produced and checked by the main session (they are in report §8); I review them in
the pull request before it is graded.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted it — more exactly, the review prompt told the sub-agent to read `project/AGENTS.md` first
(Claude Code loads `CLAUDE.md` by itself, not `AGENTS.md`), and the main session read it before
every change.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no
I asked Claude Code to do the whole SIS in my name, including the weaknesses, labels, scores and
decisions. The reflection in report §10 I wrote myself, after running `npm ci` and `npm test` and
reading `src/booking.ts` and the R2 diff.

**Every output in report.md was pasted from a real run, unedited:** yes
Long outputs are shortened where marked (`...` in the §2.3 audit and the §8.1 lockfile listing);
nothing was changed inside a line.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The Vite `import.meta.glob(..., { query: '?raw' })` reads in `project/src/dependencies.test.ts`
and `project/src/limits.test.ts`.

Signed: Ayan Zeinetula
Date: 6 December 2026
