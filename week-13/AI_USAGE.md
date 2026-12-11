# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | the change and the regression test (Parts 3–4), all of it written by the assistant | `app/src/contract/messages.ts`, `app/src/contract/contract.test.ts`, `app/README.md`, `app/.gitignore` |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** no
<!-- Name anything you committed without reading. -->
The assistant wrote, tested and committed both files at my request.

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no. The assistant read the diff, ran the tests, wrote both comments and the approval, and posted them at my request. The review on GitHub says so

**I classified every AI finding in §8.2 after checking it myself:** no

The assistant ran the checks written in §8.2 and chose the labels.

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
<!-- If "yes": which one, the exact model, and for which part. -->
No other tool than Claude Code (Claude Opus 5.5). It also wrote the two issues, the PR description,
my two answers to the reviewer, lab-report.md sections 1-9, `submission.yml` and this file, ran every command, and took the screenshots.
The AI review and the agent-task answer come from the same session that wrote the change, so they are
not an independent second opinion. I supplied the reflection (§10); the assistant pasted it and cut two words ("before merging") to fit the limit.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
Nothing named yet.

Signed: Ayan Zeinetula
Date: 11 December 2026
