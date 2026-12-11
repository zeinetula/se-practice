# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app), main session | claude-opus-5-5 | the whole SIS in my name, at my request, except the reflection: requirements and test cases, both implementations (Tasks 2 and 3), the runs of T1-T11 and the screenshots, checking the findings, the fixes, the security checks, the comparison and the decision, this file, `submission.yml` and the PR text | `code/*`, `lowcode/*`, `evidence/*`, `report.md` (all except section 10), `AI_USAGE.md`, `submission.yml` |
| Claude Code, *Explore* sub-agent (read-only tools) | claude-sonnet-5-5 | read-only code review (Task 5) | none — "do not modify files" |

**The low-code platform's built-in AI:** not used.
Node-RED has no AI here. The flow was written as JSON by Claude Code and imported, not drawn by hand.

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no
Every finding was checked before it was labelled, but Claude Code (main session) opened the files and
ran the steps, not I by hand. The outputs are in `evidence/findings-before.txt` and `findings-after.txt`.

**The eight test cases in report.md §5 were written before I built either version:** yes (commit `3458539`)

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no
Claude Code drafted the criteria, labels, verdicts, threat model, selection and decision. Only the
reflection (section 10) is written by me.

**Every output in report.md was pasted from a real run, unedited:** yes
In 6.3 and 6.4 only chosen lines of the test output are shown; no line was changed.

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes (none are)

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The JSONata expressions and the node wiring in `lowcode/flows.json`.

Signed:
Date: 11 December 2026
