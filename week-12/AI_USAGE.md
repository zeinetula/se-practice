# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app), a general-purpose sub-agent | Claude Opus 5.5 (claude-opus-5-5) | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/App.tsx`, `app/src/contract/*` (validation, availability, fixedData, messages, contract.test), `app/src/components/*` (AvailabilityChecker, DecisionCard, DecisionCard.test, ExplainPanel) |
| Excel's own AI (Copilot): **not used**. Claude Code (main session) configured the workbook through Excel COM | Claude Opus 5.5 (claude-opus-5-5); Microsoft Excel 16.0 (Microsoft 365 Apps), no paid plan bought | the low-code build (Task 4): the workbook, its formulas and the case runner | `lowcode/*` (SmartCampus_A101.xlsx, formulas.txt, bookings.csv, test-run.txt, automation/*.ps1) |
| Claude Code, a fresh general-purpose sub-agent told not to open files (a chat) | Claude Sonnet 5.5 (claude-sonnet-5-5) | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->
The review was done in the main Claude Code session (Claude Opus 5.5), which read every new file, re-ran the suite, lint, typecheck and build, and ran T1-T8 on the page itself, instead of trusting the sub-agent's report.

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
No other tool than Claude Code. At my request, Claude Opus 5.5 did the whole lab in my name: it
moved the project, ran every command and took the screenshots, built the Excel workbook, ran
T1-T8 on both builds, did the security checks, and drafted every section of lab-report.md,
sections 9.4, 9.5 and 10 included (the README asks for 10 to be mine, without the assistant). It
also wrote this file, `submission.yml` and the PR description.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
`app/scripts/page-cases.mjs` (the DevTools-protocol part: how it sets a React input's value) and
`lowcode/automation/*.ps1` (Excel COM calls such as `CopyPicture` and the validation constants).
I understand what they do, not every call in them.

Signed: Ayan Zeinetula
Date: 6 December 2026
