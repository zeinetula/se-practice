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
| Vibe-coding platform and plan (`free` and its name) | Claude Code (Code tab of the Claude desktop app), plan: free |
| Assistant (tool) | Claude Code |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | static HTML5, one hand-written CSS file, vanilla JavaScript (ES2020) for the language switch, one small PHP script for the contact form; no CSS framework, no build step |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree free plan, account if0_43636248, subdomain ayan-zeinetula.infinityfreeapp.com |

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
| FR-05 | the life page shows my interests (cinema, gym, computer games, philosophy, music), each with my own photo that appears on hover or focus, and my sport: two Almaty half-marathons |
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
| AC-02 | US-02 | a visitor is on the projects page in English | they press Қаз | the projects page is shown in Kazakh, the address still points to projects.html, `<html lang>` is `kk`, and the next page they open is in Kazakh too |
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
| Page skeleton, shared header, menu and footer | FR-09, NFR-07 | must | 1 | done |
| i18n: kk / ru / en JSON files and the switch that keeps the page | FR-06, US-02, NFR-07 | must | 1 | done |
| Home page: introduction, education, plans | FR-01, FR-02, US-01 | must | 1 | done |
| Studies page | FR-03, US-04 | must | 1 | done |
| Projects page with GitHub link | FR-04, US-05 | must | 1 | done |
| Life page: interests and half-marathons | FR-05 | should | 1 | done |
| Responsive layout and mobile menu | NFR-01, US-03 | must | 1 | done |
| Contact form: client and server validation, saved messages | FR-07, US-06, NFR-05 | must | 2 | done |
| Privacy page and 404 page | FR-08, FR-10, US-07 | must | 2 | done |
| Accessibility pass: focus, contrast, alt texts | NFR-03, US-08 | should | 2 | done |
| Street-style visual design (unslop pass) | NFR-02 | should | 2 | done |
| My photo on the home page | FR-01 | could | 2 | done |
| Deploy to InfinityFree over HTTPS | NFR-05 | must | 2 | done |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | 33402d7 | none | first version of §2 and §3: baseline, 10 FR, 7 NFR, 8 stories, 9 criteria, backlog in two iterations, content inventory, privacy decisions, five risks, contact |
| CP2 Design | 2026-12-07 | 78dac27 | none | §4 and design/: sitemap, desktop and mobile wireframes (SVG), use-case, sequence and component diagrams in PlantUML, architecture, three decisions, reused parts |
| CP3 Prototype | 2026-12-07 | 776c8c3 | none | first AI output in site/, unchanged; then c7c156b fixed the overflow T-05 found at 360 px and translated the last English labels, 3f6a33e added a favicon |
| CP4 Quality | 2026-12-07 | 3d26a8c | none | §5–§8: clean-up, translations table, 17 executed tests, the agentic review and its ten findings applied or rejected (R1–R10) |
| CP5 Launch | 2026-12-07 | 2aeb1e1 | none | deployed to InfinityFree (if0_43636248) with deploy.py; T-19 and §9.2 checked on the public URL; launch and language screenshots in evidence/ (2026-12-12); T-18 on my phone and the user test on 2026-12-12; TO DO: tag |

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
| My photograph on the home page (site/img/ayan.jpg, alt text in kk / ru / en) | yes | yes | yes | my own photo, sent by me on 2026-12-07; owner: me | my own photo, I agree to publish it; nobody else is in it |
| Five interest photos on the life page (site/img/cinema.jpg, gym.jpg, games.jpg, philo.jpg, music.jpg; alt text in kk / ru / en) | yes | yes | yes | my own photos, sent by me on 2026-12-07; owner: me | my own photos, I agree to publish them; only I and my kitten are in them |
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
| Interest photos (cinema, climbing gym, my desk, graffiti wall, piano) | public | my own photos; resized to 480 px and saved without EXIF; the desk photo shows only the monitor, keyboard and the kitten |
| Photograph of me | public | my own photo, nobody else in it; cropped to 720×900 and saved without EXIF, so no GPS position or camera data is published |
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
├── life.html         Life: interests (cinema, gym, games, philosophy, music; photo on hover), half-marathons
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

**First usable output, committed unchanged:** 776c8c3

The exact initial prompt. These are my two messages to Claude Code, as I typed them. The assistant
also had report.md §2–§4 and design/ in the repository when it generated the site. Between the two
messages the assistant asked me 13 questions (ai-evidence.md, exchange 1):

```text
сделай тсис1 и использую скилл unslop
в тсис нужно много всего про меня если надо что то узнать спрашивай

1 Специальность Information Systems, 3 курс
2. школа Dostyq
3. интересы и хобби: кино спортзал компьютерные игры философия игра на гитаре
4. участвовал в двух полумарафонах алматы
5. все предметы 1-2 курса  принципы программирвания, линейная алгебра , калкулус 1-2, компьютерные сети, икт, статистика и тд
6. лабораторные работы по принципам программирвания PyGame, проект по веб разработке для регистрации на мероприятия университета
7. марафон
8. двигаться по академической линии магистратура и докторантура
9.github Zeinetula
10.фото потом скину
11.адрес проживания 
12.домен потом сделаю
13. street style на что то в стиле хип хоп граффити скейтборд и подобная фигня
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | a script listed every CSS class and searched the HTML and JS for it: only form-status--ok / --bad looked unused, and they are built in js/contact.js, so they stay. Removed: the screen-reader text used the honeypot class .hp, so I added a proper .sr-only; a comment in js/i18n.js showed a placeholder: attribute the site never uses, rewritten |
| Placeholder text | grep for lorem, ipsum, John Doe, TODO, placeholder, xxx in site/: none found. The commented photo slot in index.html stays on purpose until I add my photo |
| Fabricated claims | read every sentence of en.json against my answers: nothing invented. The assistant kept the half-marathons as participation with no times, gave the project with no tech stack because I gave none, and listed only the subjects I named plus "and the other required subjects" |
| Exposed secrets | grep for password, secret, api key, token, ftp in site/: none found; data/messages.log is in site/.gitignore so messages are never committed |
| Unnecessary packages | none: no package.json, no composer.json, no node_modules; the only external parts are two Google Fonts |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu item: home | navigation | Басты бет | Главная | Home |
| Menu item: interests | navigation | Қызығушылықтар | Увлечения | Interests |
| Menu button (phone) | button | Мәзір | Меню | Menu |
| Send button | button | Хабарлама жіберу | Отправить сообщение | Send message |
| Empty name | validation | Атыңызды жазыңыз | Введите имя | Enter your name |
| Bad e-mail | validation | name@example.com сияқты поштаны жазыңыз | Введите e-mail вида name@example.com | Enter an e-mail like name@example.com |
| Message too short | validation | Кемінде 10 таңба жазыңыз | Напишите не меньше 10 символов | Write at least 10 characters |
| Home page title | metadata | Ayan Zeinetula — ҚБТУ «Ақпараттық жүйелер» студенті | Ayan Zeinetula — студент «Информационных систем» КБТУ | Ayan Zeinetula — Information Systems student at KBTU |
| Contact page description | metadata | Ayan Zeinetula-ға форма арқылы жазыңыз немесе оны GitHub-тан табыңыз. | Напишите Ayan Zeinetula через форму или на GitHub. | Send Ayan Zeinetula a message through the form or on GitHub. |
| Major and year | content | Ақпараттық жүйелер · 3-курс · ҚБТУ | Информационные системы · 3 курс · КБТУ | Information Systems · 3rd year · KBTU |
| Plans | content | алдымен магистратура, содан кейін докторантура | сначала магистратура, потом докторантура | a master's degree first, then a doctorate |
| Form sent | content | Рақмет, хабарламаңыз сақталды. Поштаңызға жауап беремін. | Спасибо, сообщение сохранено. Отвечу на ваш e-mail. | Thank you, your message is saved. I will reply by e-mail. |
| 404 page | content | Бет табылмады | Страница не найдена | Page not found |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | the assistant (Claude Code) drafted all three JSON files; I read ru.json and kk.json line by line against en.json and corrected them: TO DO BY ME, list the corrections here. A script checks that the three files have the same 121 keys and that every data-i18n key used in the HTML exists |
| How the switch keeps the visitor on the same page | js/i18n.js never navigates: it replaces the texts in place and only changes ?lang= with history.replaceState; it also adds ?lang= to every internal link, so the next page opens in the same language; the choice is also kept in localStorage |
| `lang` attribute per language | the HTML starts as lang="en" (the English fallback text); js/i18n.js sets document.documentElement.lang to kk, ru or en after it loads the texts; each language button has its own lang attribute so screen readers pronounce Қаз and Рус correctly |
| UTF-8 and Kazakh letters checked on the deployed site | every page has <meta charset="utf-8">, .htaccess sends UTF-8 for HTML, JSON, CSS and JS; locally the letters ә ғ қ ң ө ұ ү і render in both fonts (checked in "Қызығушылықтар", "Ақпараттық", "Байланыс"); on the deployed site all 7 pages load i18n/kk.json and show ә ғ қ ң ө ұ ү і correctly ("Қызығушылықтар", "Ақпараттық жүйелер"); the server sends Content-Type text/html; charset=UTF-8; both fonts load (document.fonts: Rubik 400/500, Rubik Spray Paint 400) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-01 | T-02 | PASS |
| AC-02 | FR-06, NFR-07 | T-03, T-04 | PASS |
| AC-03 | FR-09, NFR-01 | T-06, T-07 | PASS |
| AC-04 | FR-03, FR-01 | T-16 | PASS |
| AC-05 | FR-04 | T-08 | PASS |
| AC-06 | FR-07, NFR-05 | T-09, T-10, T-11 (saving on the server: T-19) | PASS |
| AC-07 | FR-08 | T-17 | PASS |
| AC-08 | NFR-03 | T-12, T-13 | PASS |
| AC-09 | FR-10 | T-19 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | on each of the 7 pages, read the five menu links and open each one | each link opens its page; the current page has aria-current="page" and the orange underline | all 5 links open the right page from every page; the current item is underlined | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-02 | responsive layout | open index.html at 1440×900 (AC-01) | name, "Information Systems · 3rd year · KBTU" and the intro visible without scrolling | all three visible in the first screen, the buttons too | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-03 | language switching | on contact.html in Russian press Қаз (AC-02) | same page in Kazakh, lang=kk, links and storage carry kk | address contact.html?lang=kk, html lang=kk, title "Байланыс — Ayan Zeinetula", all menu links end in ?lang=kk, localStorage lang=kk | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-04 | language switching | script opens all 7 pages in kk, ru and en (21 loads) and reads html lang and the title | lang and title match the language every time | 21 of 21 correct, e.g. life kk: "Қызығушылықтар — Ayan Zeinetula" | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-05 | responsive layout | script opens all 21 page and language pairs at 360 px and compares scrollWidth with clientWidth | no page wider than the screen | life.html is 13 px too wide in every language: the spray-paint h1 "Қызығушылықтар" and the tilted race bib; defect fixed in c7c156b | FAIL | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-06 | responsive layout | repeat T-05 after c7c156b | no page wider than the screen | 0 px overflow on all 21 pairs | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-07 | responsive layout | at 360 px press the menu button (AC-03) | the menu opens with all five items inside the screen | aria-expanded=true, five items from 72 to 262 px down, right edge at 340 px of 360 | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-08 | links | link checker script over all 7 pages, plus the GitHub link attributes (AC-05) | every internal link and file answers 200; GitHub opens in a new tab | 14 internal paths all 200; both GitHub links target=_blank rel=noopener | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-09 | forms | contact in Russian: empty name, e-mail "abc", empty message, press Send (AC-06) | form not sent, an error in Russian under each bad field, focus on the first | "Введите имя", "Введите e-mail вида name@example.com", "Напишите не меньше 10 символов"; nothing sent; focus on the name | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-10 | forms | with the errors of T-09 still shown, press Қаз | the errors change to Kazakh; the hidden lang field becomes kk | "Атыңызды жазыңыз", "name@example.com сияқты поштаны жазыңыз", "Кемінде 10 таңба жазыңыз"; lang=kk | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-11 | forms | after review R5, type имя@пример.рф and press Send; then correct it to test@example.com | the browser refuses the Cyrillic address like the server does, and the error goes away once it is fixed | error shown in Russian; after typing the ASCII address the error is hidden | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-12 | accessibility | on contact.html press Tab from the top of the page (AC-08) | skip link first, then menu, language buttons, form fields, buttons, footer; focus always visible | order: skip link, logo, 5 menu items, Қаз, Рус, Eng, name, e-mail, message, Send, privacy, GitHub, footer links; orange outline 1.6 px on each | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-13 | accessibility | compute the contrast of every text and background pair in style.css | all at least 4.5:1 | lowest 5.0:1 (muted text on a card); body text 15.1:1; button text on orange 6.4:1; tape text 12.9:1 | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-14 | error handling | ask js/i18n.js to load a language file that does not exist (I18N.load('xx')) | no crash; the page keeps its text | fetch answers 404, the page keeps the English text, html gets the class i18n-failed, no script error | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-15 | error handling | open contact.html?status=sent&lang=ru, as contact.php redirects after saving | the confirmation in Russian | "Спасибо, сообщение сохранено. Отвечу на ваш e-mail." shown in the status box | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-16 | navigation | open studies.html and index.html in Kazakh (AC-04) | 7 subjects with descriptions, no grades; the plans on the home page | 7 subjects with one-line descriptions, no grade anywhere; home shows Бакалавриат → Магистратура → Докторантура | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-17 | navigation | press the privacy link in the footer of projects.html in Kazakh (AC-07) | the privacy page opens in Kazakh | privacy.html?lang=kk, title "Құпиялылық — Ayan Zeinetula" | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-20 | language switching | press Қаз on index.html in Russian, after the transitions were added | the texts cross-fade through a view transition and the page stays | document.startViewTransition was called, the texts became Kazakh, html lang=kk, the helper class lang-switch was removed after the animation | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-21 | responsive layout | overflow scan at 320 and 360 px on all 7 pages × 3 languages (42 pairs), after the transitions were added | no page wider than the screen | first run at 320 px: index.html 7 px too wide (the plans path: "Магистратура", "Докторантура" did not fit a third of the row); fixed by stacking the path under 480 px and a tighter header under 380 px; rerun: 0 on all 42 | PASS | local: python -m http.server, Claude desktop built-in browser (Chromium), 2026-12-07 |
| T-18 | browser compatibility | open the public site in my phone's own browser: the pages, the menu and the language switch (Firefox not run: there is no Firefox on my laptop) | same layout and switch as on the desktop | the site opens and works on my phone | PASS | deployed: https://ayan-zeinetula.infinityfreeapp.com, my phone's own browser, 2026-12-12 |
| T-19 | deployed-site | on the public URL: send a real message from the Russian contact page; open /data/messages.log; open /nothing-here?lang=kk (AC-09); open the http:// address; request every page and file | saved and confirmed in Russian; 403; our 404 page in Kazakh; redirect to https; all 200 | status=sent with "Спасибо, сообщение сохранено…"; /data/messages.log → 403 Forbidden; /nothing-here → 404 with "Бет табылмады — Ayan Zeinetula"; http://…/studies.html → https://…/studies.html; 15 pages and files 200; CSP and nosniff headers present, HSTS not sent by the host | PASS | deployed: https://ayan-zeinetula.infinityfreeapp.com, Claude desktop built-in browser (Chromium), 2026-12-07 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| tests/check_tsis.py (course checker) | site/: entry page, clean, no ID or phone, AGENTS.md, three languages, UTF-8, titles, alt | W1–W6 PASS |
| key diff script (Python) | that kk.json, ru.json and en.json have the same keys and every data-i18n key in the HTML exists | same 121 keys in kk, ru and en, none missing (re-run 2026-12-12 after the interest photos added 6 keys) |
| link checker script (JavaScript in the browser) | every href and src on all 7 pages | 14 internal paths, all 200; 4 external (Google Fonts, GitHub) |
| overflow scan (JavaScript, T-05/T-06) | scrollWidth against clientWidth on 21 page and language pairs at 360 px | first run 13 px on life.html, after c7c156b 0 everywhere |
| Lighthouse (Chrome DevTools) | performance, accessibility, best practices on the deployed site | TO DO BY ME after upload: paste the four scores below |

```text
$ python tests/check_tsis.py      (at 3d26a8c, W lines)
PASS   W1   site/: an entry page and a README                     site/index.html, site/README.md
PASS   W2   site/ is clean: no .env, node_modules, nested .git…   clean, 0.1 MB
PASS   W3   no student ID or phone number in site/ or in the URL  no student ID or phone number found
PASS   W4   site/: AGENTS.md or an equivalent                     site/AGENTS.md covers scope, commands, conventions, acceptance criteria
PASS   W5   site/: English and two more languages declared        languages: en, kk, ru
PASS   W6   site/: UTF-8, a page title, an alt text on every image  UTF-8, a title, every image with alt

key diff:      same keys: True 115      missing in json: []
link checker:  /contact.html 200, /css/style.css 200, /favicon.svg 200, /i18n/en.json 200, /i18n/kk.json 200,
               /i18n/ru.json 200, /index.html 200, /js/contact.js 200, /js/i18n.js 200, /js/menu.js 200,
               /life.html 200, /privacy.html 200, /projects.html 200, /studies.html 200
overflow scan (360 px, before c7c156b): life-en 13, life-kk 13, life-ru 13, every other pair 0
overflow scan (360 px, after c7c156b):  all 21 pairs 0
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| a friend, not a student of this course | opened the public site and used it | everything worked; no problems found | nothing |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | done | the free subdomain is covered by InfinityFree's system-wide certificate (custom certificates are not offered for free subdomains); http://…/studies.html redirects to https (T-19); on 2026-12-07 the HSTS header did not show up; on 2026-12-12 the public pages send HSTS (max-age=31536000), CSP, nosniff, X-Frame-Options DENY and Referrer-Policy (read with fetch() in the browser; curl gets only the host's anti-bot page) |
| Input validation | done on both sides | js/contact.js checks name, e-mail and length (T-09–T-11); contact.php checks them again with the same e-mail rule, length limits 100 / 254 / 2000, a honeypot, a 3-second timer, 5 messages per visitor per hour and a 1 MB cap on the log (R1, R2); nothing typed is printed back into a page; CSP allows only our own scripts |
| Secret handling | no secrets exist | the site needs no keys; grep for password, secret, token, api key, ftp in site/ found nothing; checker W2 PASS; data/messages.log and data/rate.json are in site/.gitignore; InfinityFree and GitHub passwords are only in my password manager |
| Authentication (`none`, or the threat model) | none | there is no login and nothing private on the site; messages are read only in the InfinityFree file manager, behind my account login |
| Graceful failure | done | a missing language file leaves the English text (T-14); without JavaScript the menu stays open and the form still posts (R1, R4); a failed save shows status.error in the visitor's language (T-15); an unknown address shows 404.html; no images can break (there are none yet) |
| Backup of source files | done | the whole source is in Git on the tsis-01 branch and pushed to GitHub; InfinityFree only holds a copy |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | report.md §2 was in the repository and the review prompt points to §2.2 and §2.3 by section; the first prompt was my 13 answers, and the assistant read §2–§4 before writing code |
| Repository map | the review prompt lists every file in site/ with one line on what it does |
| Constraints | named in the prompt: InfinityFree free plan (Apache + PHP, mail() off, no Node), no frameworks, no build step, no personal data beyond §3.2 |
| Relevant files | site/AGENTS.md holds scope, commands, conventions and the acceptance criteria for any assistant; design/component.puml shows how the files depend on each other |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
You are reviewing a small static personal website before it is deployed. Do not edit any file; only read and report.

Repository map: C:\Users\ayanz\se-practice\tsis-01\site\ contains index.html, studies.html, projects.html, life.html, contact.html, privacy.html, 404.html (same header/footer), css/style.css, js/i18n.js (language switch kk/ru/en from i18n/*.json), js/menu.js (mobile menu), js/contact.js (client validation), contact.php (server validation, appends JSON lines to data/messages.log), data/.htaccess (deny all), .htaccess (HTTPS redirect, ErrorDocument 404, headers), i18n/kk.json, ru.json, en.json, README.md, AGENTS.md.

Requirements: read C:\Users\ayanz\se-practice\tsis-01\report.md sections 2.2 and 2.3 (FR-01..FR-10, NFR-01..NFR-07, acceptance criteria AC-01..AC-09). Constraints: hosted on InfinityFree free plan (Apache + PHP, mail() disabled, no Node), no frameworks, no build step, no personal data beyond report section 3.2.

Review the code against: (1) the requirements and acceptance criteria, (2) security (form handling, injection, spam, data exposure, headers, secrets), (3) accessibility (WCAG 2.1 AA: semantics, labels, focus, contrast, aria use, language attributes), (4) maintainability (duplication, content separated from presentation, naming, dead code).

Report at most 10 findings, most important first. For each: an ID (R1, R2...), the file and line, what is wrong, why it matters, the requirement or quality it touches, and a concrete fix. Say which findings you are confident about and which are uncertain. Keep the whole report under 700 words. Plain text, no tables.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R4: on a phone without JavaScript the menu is hidden and the button does nothing (FR-09, AC-03) | accepted | a visitor must always be able to navigate; I confirmed it by reading the CSS: .site-nav was display:none under 760 px with no JS fallback | 3d26a8c: js/menu.js adds class js to html; CSS hides the menu only under .js; test T-07 still PASS |
| 2 | R2: contact.php has no rate limit and no size cap, so a bot can fill the disk (NFR-05) | accepted | InfinityFree has a disk and inode quota; one bot could break the form for everyone | 3d26a8c: 5 messages per visitor per hour (IP stored only as a hash), refuse once the log passes 1 MB |
| 3 | R3: no HSTS and no Content-Security-Policy (NFR-05) | accepted | HSTS closes the first-request downgrade; CSP blocks injected scripts; I moved the only inline style (404.html) into the CSS first | 3d26a8c: .htaccess sends both headers; checked on the public URL on 2026-12-12: both arrive |
| 4 | R7: the footer GitHub links open a new tab without saying so (WCAG 3.2.5) | accepted | the projects and contact links already said it; the footer was inconsistent | 3d26a8c: "(opens in a new tab)" in all 7 footers, translated |
| 5 | R1: without JavaScript the timer field is 0, so a real person is treated as a bot and told "sent" while nothing is saved (FR-07, AC-06) | corrected | the bug is real, but the suggested fix (a signed server time stamp or a session) is too much for this form; I kept the honeypot for everyone and apply the 3-second timer only when JS filled the field | 3d26a8c: contact.php line with ($started > 0 && …) |
| 6 | R5: the browser accepts имя@пример.рф but PHP refuses it, and the visitor loses the text (AC-06) | corrected | accepted the problem, not the whole fix: the browser now uses the same ASCII rule as PHP, so the error appears before sending; I did not add per-field errors from the server | 3d26a8c: new regex in js/contact.js; T-11 PASS |
| 7 | R8: three role="alert" errors can be read at once (WCAG) | accepted | focus moves to the first bad field and each field has aria-describedby to its error, so the alerts only repeat | 3d26a8c: role="alert" removed from contact.html |
| 8 | R6: English text is in the HTML and in en.json, the header is copied 7 times, there are 3 scripts; merge them or rewrite NFR-07 | rejected | the English text in the HTML is the deliberate no-JS fallback from design decision 1 (§4.4); 7 static pages with no build step means a copied header; the key diff script in §7.3 catches drift between the three languages | design decision 1; key diff output in §7.3; AGENTS.md says to change the header in all seven files |
| 9 | R9: muted text #8f897f may fall under 4.5:1 on the raised surface | rejected | no muted text sits on the raised surface: the hints and meta lines sit on the page and the cards | T-13: lowest pair is 5.0:1 (muted on card); muted on page 5.26:1 |
| 10 | R10: the privacy page gives no retention period for messages (FR-08, NFR-04) | accepted | a visitor should know how long the message is kept | 3d26a8c: "I delete every message within 6 months" in all three languages |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://ayan-zeinetula.infinityfreeapp.com |
| Final commit | 2aeb1e1 (site/ as uploaded with deploy.py; the interest photos and style.css?v=2 are the last change to the site) |
| Release tag | tsis-01-release (TO DO: create and push) |
| Launch date | 2026-12-07 |
| Hosting limitations | free subdomain only, with the host's shared certificate; first visits pass InfinityFree's anti-bot check, which adds ?i=1 to the address; a new domain can take up to 72 hours to reach every DNS resolver; mail() not used, messages are read in the file manager |
| Known limitations | without JavaScript only English is shown; page transitions animate only in Chromium browsers and Safari 18+; Firefox not tested (T-18 covers my phone only) |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | all 7 pages opened with ?lang=kk: html lang=kk and the Kazakh title on each; ru and en checked on the home page and the contact page |
| Every navigation path | PASS | 7 pages and 404 reached; menu links carry ?lang=; http redirects to https |
| Every asset (images, fonts, styles) | PASS | css, 3 js, 3 json, favicon all 200; Rubik and Rubik Spray Paint loaded |
| Every form | PASS | real message sent, status=sent shown in Russian; data/ answers 403 |
| Mobile layout | PASS | home at 375×812 on the public URL: scrollWidth 375 = viewport, menu button shown |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | 3 of 6 exchanges; testing, debugging and refactoring exchanges must be my own prompts, not yet sent |
| L1 | the plan line in §1 is still TO CONFIRM |
| L10 | T-18 (Firefox and a phone browser) not run yet; there is no Firefox on my laptop |
| L11 | the test with another person (§7.4) not done yet |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

At the beginning of the project, I asked Claude Code to create the TSIS 1 website using the `unslop` skill and to ask me questions about myself to make the result more personalized. Instead of immediately generating the website, Claude Code asked 13 clarifying questions. This helped establish the website's structure, content, and requirements. However, some tasks, including §10, user testing, and deployment to InfinityFree, remained my responsibility. The first version of the website was created in commit `776c8c3`.

During development, I discovered several mistakes made by AI. For example, responsive testing at a screen width of 360 px revealed that the website overflowed horizontally by 13 px on the interests page. This was caused by a long Kazakh heading and an angled race bib image. After fixing the issue, the overflow disappeared. A code review agent also identified a problem with the contact form: when JavaScript was disabled, the server could incorrectly identify a user as a bot. Another issue was that the navigation menu disappeared when JavaScript was disabled. Additionally, I encountered error 530 during deployment because the script did not correctly handle an incorrect FTP password.

I did not automatically accept every suggestion made by AI. For example, I decided to keep duplicated English text in HTML and JSON files because it provides a fallback when JavaScript is disabled. I also made my own decisions about which improvements were necessary. In particular, I changed the contact form logic and synchronized email validation rules between JavaScript and PHP. I paid special attention to privacy by removing personal information such as my address, phone number, Student ID, grades, GPA, and personal email address. I also removed EXIF metadata from the photographs.

After completing the main fixes, I tested the website locally and on InfinityFree. As a result, 19 tests from section §7.2 received a PASS status. I checked the contact form, file security, handling of non-existent pages, HTTPS, HSTS, and CSP. I also verified 115 language keys across the Kazakh, Russian, and English versions of the website. However, the project is not completely finished yet. Testing in Firefox and on a real mobile browser still needs to be completed. There are also some limitations: without JavaScript, the website is available only in English, and View Transitions are supported only in Chromium and Safari 18 or later.

Overall, this project showed me that artificial intelligence can significantly speed up the development process, but its results should never be accepted without verification. Even if a website looks finished, it may still contain problems related to responsiveness, security, or functionality. I learned that it is important not only to write clear prompts for AI but also to analyze its solutions, perform testing, and make the final decisions independently. In the future, I plan to connect my own domain and configure the contact form to send messages directly to my email instead of storing them in a log file. This project helped me better understand how to use AI effectively in web development while maintaining control over the quality of the final product.
