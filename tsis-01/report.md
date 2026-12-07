# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Ayan Zeinetula
**Group:** Monday 16:00
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude Code (Code tab of the Claude desktop app), plan: TO CONFIRM |
| Assistant (tool) | Claude Code |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | static HTML5, one hand-written CSS file, vanilla JavaScript (ES2020) for the language switch, one small PHP script for the contact form; no CSS framework, no build step |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain: TO BE CREATED |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | KBTU teachers and possible master's supervisors; classmates; people from the running and student community; anyone who finds my GitHub profile |
| User goals | find out in a few seconds who I am and what I study; see the subjects I have completed and the projects I have built; read it in Kazakh, Russian or English; contact me without needing my phone number |
| Scope | a small static personal website of six pages (home, studies, projects, life, contact, privacy) plus a 404 page, in three languages, with a contact form that saves messages on the server |
| Constraints | free plans only (InfinityFree hosting and subdomain); InfinityFree serves static files and PHP, no Node.js; no database needed; deadline 11 December 2026; I have to be able to explain every line at the defence, so no framework I do not know |
| Risks | the assistant writes a claim about me that is not true; Kazakh translation mistakes; InfinityFree SSL takes time to issue; spam through the contact form; a private detail leaking into the source or the URL |
| Exclusions | no login or private area; no blog or CMS; no grades, transcripts or certificate files; no home address, phone number or student ID; no analytics or tracking |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | the home page shows my name, that I study Information Systems at KBTU (3rd year), a short introduction and my study plans (master's, then doctorate) |
| FR-02 | the home page shows my education: KBTU and my previous school, Dostyq |
| FR-03 | the studies page lists the subjects I completed in years 1–2 (Principles of Programming, Linear Algebra, Calculus 1 and 2, Computer Networks, ICT, Statistics …), each with a one-line description and no grades |
| FR-04 | the projects page describes my PyGame labs from Principles of Programming and my web project for registering for university events, with a link to my GitHub profile |
| FR-05 | the life page shows my interests (cinema, gym, computer games, philosophy, guitar) and my sport: two Almaty half-marathons |
| FR-06 | every page has a language switch (kk / ru / en) that keeps the visitor on the same page and remembers the choice for the next page |
| FR-07 | the contact page has a form (name, e-mail, message) with validation messages in the current language, and a link to my GitHub |
| FR-08 | a privacy page says what the site stores (the language choice in the browser, contact messages on the server) and what it does not publish |
| FR-09 | every page has the same navigation menu; on a phone it collapses into a menu button |
| FR-10 | a wrong address shows a 404 page in the three languages with a way back to the home page |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | every page works from 320 px to 1920 px wide with no horizontal scrolling; checked at 360, 768 and 1440 px |
| NFR-02 | Usability | every page is reachable in one click from any other page; the language switch is visible without scrolling on every page |
| NFR-03 | Accessibility | Lighthouse accessibility score ≥ 90 on every page; every image has an alt text; text contrast ≥ 4.5:1; everything works with the keyboard and focus is visible |
| NFR-04 | Privacy | no student ID, address, phone number, grades or documents in the source or on the site; no analytics and no cookies; only the language code is stored in localStorage |
| NFR-05 | Security | the site is served only over HTTPS; the form is validated on the server too (length limits, e-mail format, a honeypot field); messages are stored in a folder that cannot be opened from the web; no secrets in the repository |
| NFR-06 | Performance | Lighthouse performance ≥ 85 on mobile; each page with its CSS, JS and texts under 500 KB, not counting web fonts |
| NFR-07 | Maintainability | all visible texts live in i18n/kk.json, ru.json and en.json, never copied into the pages; one CSS file and one JS file shared by all pages; adding a language means one JSON file and one button |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a KBTU teacher, I want to see on the first screen who the site belongs to, what they study and where, so that I know in seconds whose site it is |
| US-02 | As a Kazakh-speaking visitor, I want to switch the site to Kazakh on any page and stay on that page, so that I can read everything in my language |
| US-03 | As a visitor on a phone, I want the menu and the text to fit my screen, so that I can read without zooming or scrolling sideways |
| US-04 | As a possible master's supervisor, I want to see the subjects the owner completed and their academic plans, so that I can judge whether they fit a research programme |
| US-05 | As a classmate or an employer, I want to see the owner's projects with a link to the code, so that I can check what was really built |
| US-06 | As a visitor, I want to send the owner a message through a form that explains my mistakes in my language, so that I can get in touch without a phone number |
| US-07 | As a careful visitor, I want to read what the site stores about me, so that I can trust the contact form |
| US-08 | As a keyboard user, I want to reach every link, the language switch and the form with the Tab key, so that I can use the site without a mouse |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | a visitor opens the home page on a 1440 px screen | the page has loaded | my name, "Information Systems, 3rd year, KBTU" and the introduction are visible without scrolling |
| AC-02 | US-02 | a visitor is on the projects page in English | they press ҚАЗ | the projects page is shown in Kazakh, the address still points to projects.html, `<html lang>` is `kk`, and the next page they open is in Kazakh too |
| AC-03 | US-03 | a visitor opens any page at 360 px wide | they open the menu button and scroll the page | all menu items are reachable and nothing is wider than the screen |
| AC-04 | US-04 | a visitor opens the studies page | they read the list | at least six completed subjects are listed, each with a description, no grade is shown, and the home page states the plan: master's, then doctorate |
| AC-05 | US-05 | a visitor opens the projects page | they press the GitHub link | github.com/Zeinetula opens in a new tab |
| AC-06 | US-06 | a visitor is on the contact page in Russian | they submit the form with an empty name and the e-mail "abc" | the form is not sent and two error messages appear in Russian next to the fields; with valid data the message is saved and a confirmation is shown in Russian |
| AC-07 | US-07 | a visitor is on any page | they press the privacy link in the footer | the privacy page explains what is stored and what is not published, in the current language |
| AC-08 | US-08 | a visitor uses only the keyboard | they press Tab through the contact page | every link, the language buttons, the form fields and the send button get a visible focus outline in a logical order |
| AC-09 | US-01 | a visitor opens an address that does not exist, such as /abc | the server answers | a 404 page in the current language with a link back to the home page is shown |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page skeleton, shared header, menu and footer | FR-09, NFR-07 | must | 1 | planned |
| i18n: kk / ru / en JSON files and the switch that keeps the page | FR-06, US-02, NFR-07 | must | 1 | planned |
| Home page: introduction, education, plans | FR-01, FR-02, US-01 | must | 1 | planned |
| Studies page | FR-03, US-04 | must | 1 | planned |
| Projects page with GitHub link | FR-04, US-05 | must | 1 | planned |
| Life page: interests and half-marathons | FR-05 | should | 1 | planned |
| Responsive layout and mobile menu | NFR-01, US-03 | must | 1 | planned |
| Contact form: client and server validation, saved messages | FR-07, US-06, NFR-05 | must | 2 | planned |
| Privacy page and 404 page | FR-08, FR-10, US-07 | must | 2 | planned |
| Accessibility pass: focus, contrast, alt texts | NFR-03, US-08 | should | 2 | planned |
| Street-style visual design (unslop pass) | NFR-02 | should | 2 | planned |
| My photo on the home page | FR-01 | could | 2 | waiting for the photo |
| Deploy to InfinityFree over HTTPS | NFR-05 | must | 2 | to do |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home page texts (intro, education, plans) | yes | yes | yes | written by me, with the assistant's help; owner: me | my own text |
| Studies page texts (subject list and descriptions) | yes | yes | yes | written by me from the KBTU curriculum; owner: me | my own text |
| Projects page texts | yes | yes | yes | written by me about my own work; owner: me | my own text |
| Life page texts (interests, half-marathons) | yes | yes | yes | written by me; owner: me | my own text |
| Contact form labels and validation messages | yes | yes | yes | written by me with the assistant; owner: me | my own text |
| Privacy statement | yes | yes | yes | written by me with the assistant; owner: me | my own text |
| My photograph (planned) | n/a | n/a | n/a | my own photo; owner: me | my own photo, I agree to publish it |
| Icons and graphic shapes (inline SVG, CSS textures) | n/a | n/a | n/a | drawn in code for this site by the assistant; owner: me | no third-party licence needed |
| Web fonts: Rubik and Rubik Spray Paint | n/a | n/a | n/a | Google Fonts; authors: Hubert and Fischer, NaN | SIL Open Font License 1.1 |
| Link to github.com/Zeinetula | yes | yes | yes | GitHub; my own profile | a link only, nothing copied |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (Ayan Zeinetula) | public | the site is my portfolio; a name is needed for anyone to recognise it |
| University, major and year (KBTU, Information Systems, 3rd year) | public | the main point of the site; already public in my GitHub profile |
| Previous school (Dostyq) | public | the brief asks for the previous high school; the name alone, no class, no years |
| Interests and hobbies | public | harmless and they describe me |
| Two Almaty half-marathons | public | participation only; no finishing times, no photos of other runners |
| GitHub username (Zeinetula) | public | the contact and projects link; it is meant to be public |
| Photograph of me | public | only my own photo, and only if I send it; nobody else is in it |
| Home address | omitted | nobody visiting a portfolio needs it, and it is a safety risk |
| Student ID | omitted | a private identifier; the brief forbids it on the site and in the URL |
| Phone number | omitted | the form replaces it; a phone number on a public page attracts spam calls |
| Grades and GPA | omitted | the brief forbids grades; the studies page lists subjects only |
| Personal e-mail address | omitted | the form and GitHub are enough; an e-mail on a page gets harvested by spam bots |
| Date of birth | omitted | not needed for any user goal |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | the assistant or I add my address, phone, ID or grades, or the photo shows something private | §3.2 decided first; the checker (W3) scans site/ for an ID and a phone number; I read every page in all three languages before each push |
| Copyright | a font, icon or image is used without a licence | fonts are OFL from Google Fonts; icons and textures are drawn in code for this site; my photo is my own; listed in §3.1 and §4.5 |
| False claims | the generated text invents an award, a project or a skill I do not have | I gave the assistant only my real facts and checked every sentence; the half-marathons are stated as participation, with no times |
| Bias in generated text | generated text sounds boastful or stereotyped, or the Kazakh version is weaker than the English one | the texts are short and factual; I review the Kazakh and Russian myself so that all three say the same thing |
| Account security | someone gets into my InfinityFree or GitHub account and changes the site | a unique password for InfinityFree, two-factor authentication on GitHub; no password or FTP data is ever committed; the source is backed up on GitHub |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

A contact form on the contact page (name, e-mail, message) and a link to my GitHub profile
github.com/Zeinetula. The form saves the message in a file on the server that cannot be opened from
the web, and I read it in the InfinityFree file manager, so no e-mail address or phone number of mine
appears anywhere on the site. The GitHub profile is already public and is where my code lives.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html)        Home: name tag, major and year, intro, education (KBTU, Dostyq), plans
├── studies.html      Studies: subjects completed in years 1–2, one line each, no grades
├── projects.html     Projects: PyGame labs, event registration web app, GitHub link
├── life.html         Life: interests (cinema, gym, games, philosophy, guitar), half-marathons
├── contact.html      Contact: form (name, e-mail, message) + GitHub
│   └── contact.php   saves the message, redirects back with ?sent=1 or ?error=…
├── privacy.html      Privacy statement (linked from every footer)
└── 404.html          Not found, with a link home
Every page: header (name, menu, ҚАЗ | РУС | ENG), footer (GitHub, privacy)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | design/use-case.puml (use case), design/sequence-language-switch.puml (sequence) |
| Structure | component or class | design/component.puml (component) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | seven static HTML pages that share one header, one footer, css/style.css and js/i18n.js; the contact page adds js/contact.js and posts to contact.php |
| Navigation | the same menu in every header (Home, Studies, Projects, Life, Contact), the current page marked with aria-current; under 760 px the menu folds behind a menu button; the footer links to GitHub and Privacy |
| Language switching | every visible text has a data-i18n key; js/i18n.js loads i18n/<lang>.json and fills the keys, sets html lang, the title and the meta description; the choice is saved in localStorage and in ?lang= so the page stays the same and links keep the language; English text is in the HTML as the no-JS fallback |
| Storage | no database: texts in three JSON files; the language code in localStorage; contact messages appended as JSON lines to data/messages.log, which .htaccess denies to the web |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | one set of HTML pages, texts in kk.json, ru.json and en.json filled in by JavaScript | three copies of every page (/kk/, /ru/, /en/) | one place per text and per layout change (NFR-07), but search engines and visitors without JavaScript see only English; I accept that for a portfolio |
| 2 | the contact form saves messages to a file with PHP | PHP mail(), or a third-party form service such as Formspree | InfinityFree's free plan blocks mail() and a form service is one more account that holds visitors' data; a file keeps the data on my host, but I have to open the file manager to read messages |
| 3 | web fonts from Google Fonts (Rubik, Rubik Spray Paint) | system fonts only | the spray-paint tag carries the street style and both fonts have Cyrillic and Kazakh letters, but each visit sends a request to Google; said on the privacy page, with system fonts as the fallback |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Rubik (Google Fonts) | all interface text, css/style.css | SIL Open Font License 1.1 |
| Rubik Spray Paint (Google Fonts) | the name tag in the hero and the 404 page | SIL Open Font License 1.1 |
| unslop skill (design guidance only, no code copied) | the visual pass over the site, §8 | CC BY 4.0, Damir Sokolovsky |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
